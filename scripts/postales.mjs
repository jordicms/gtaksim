// End-to-end album with normal keyboard/touch controls. Only browser APIs
// are used, including the download and the reload of the four prints.
import {chromium} from 'playwright-core'
import {mkdir,readFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {subjects} from '../src/photos.js'

const base=process.env.BRISA_URL||'http://127.0.0.1:5198/'
const shots=process.env.BRISA_CAPTURAS
if(shots)await mkdir(shots,{recursive:true})
const executablePath=process.env.BRISA_CHROME
const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu']})
async function run(touch,flat=false){
 const name=flat?'Cenital':touch?'Eco':'Alta'
 const errors=[],offline=touch&&!process.env.BRISA_TACTIL_WEB
 const viewport=touch?{width:844,height:390}:{width:1280,height:720}
 const page=await browser.newPage({viewport,isMobile:touch,hasTouch:touch,deviceScaleFactor:touch?2:1,acceptDownloads:true})
 page.setDefaultTimeout(25000)
 const cdp=await page.context().newCDPSession(page)
 const press=key=>page.keyboard.press(key)
 const hit=selector=>touch?page.tap(selector):page.click(selector)
 const action=(key,button)=>touch?hit(button):press(key)
 const snap=async label=>{
   if(shots)await page.screenshot({path:shots+'/'+name+'-'+label+'.jpg',quality:94})
 }
 const shape=async (width,height)=>{
   await page.setViewportSize({width,height})
   await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h&&
     Math.abs(document.querySelector('#frame').clientWidth/document.querySelector('#frame').clientHeight-1.5)<.013,[width,height])
   await page.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok()))))
   const check=await page.evaluate(()=>{
     const ids=['#frame','#finderTip','#subject','#closeFinder','#shutter','#center','#zoom','#switchPrint']
     const list=ids.map(id=>[id,document.querySelector(id)]).filter(([,n])=>n.getClientRects().length)
     const boxes=list.map(([id,n])=>[id,n.getBoundingClientRect()])
     const canvas=document.querySelector('#view:not([hidden]), #aerial:not([hidden])')
     const frame=boxes[0][1],screen=canvas.getBoundingClientRect()
     if(canvas.width!==900||canvas.height!==600)return 'resolución'
     if(['left','top','width','height'].some(k=>Math.abs(frame[k]-screen[k])>.6))return 'encuadre desalineado'
     for(const [id,b] of boxes){
       if(b.top<0||b.left<0||b.right>innerWidth+.5||b.bottom>innerHeight+.5)return id+' fuera'
       for(const [other,r] of boxes){
         if(id!==other&&b.left<r.right-.5&&r.left<b.right-.5&&b.top<r.bottom-.5&&r.top<b.bottom-.5)return id+' sobre '+other
       }
     }
     return ''
   })
   assert.equal(check,'',width+' × '+height+' · '+check)
   // A gradient on a zero-height body can leave white controls on white.
   // Check a few actual pixels outside the finder after rotating the screen.
   const pixels=await page.screenshot({clip:{x:1,y:1,width:5,height:5},scale:'css'})
   const contrast=await page.evaluate(async data=>{
     const image=new Image()
     image.src='data:image/png;base64,'+data
     await image.decode()
     const c=document.createElement('canvas').getContext('2d')
     c.drawImage(image,0,0)
     const [r,g,b]=c.getImageData(1,1,1,1).data
     const l=v=>v<11?v/3294.6:((v/255+.055)/1.055)**2.4
     return 1.05/(.05+.2126*l(r)+.7152*l(g)+.0722*l(b))
   },pixels.toString('base64'))
   assert.ok(contrast>=4.5,'Fondo del visor a '+width+' px, contraste '+contrast)
   await snap('visor-'+width)
 }
 async function waitText(selector,value){
   await page.waitForFunction(([selector,value])=>{
     const node=document.querySelector(selector)
     return node?.getClientRects().length&&node.textContent.includes(value)
   },[selector,value])
 }
 const init=async()=>{
   await page.waitForSelector('#load',{state:'hidden',timeout:55000})
   await page.waitForSelector(flat?'#aerial':'#view')
   assert.deepEqual(errors,[])
 }
 async function align(){
   const p=await page.locator('#aim').boundingBox(),q=await page.locator('#frame').boundingBox()
   const x=p.x+p.width/2,y=p.y+p.height/2,dx=q.x+q.width/2,dy=q.y+q.height/2
   if(touch){
     const gesture=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points})
     await gesture('touchStart',[{x,y,id:1}])
     for(let i=1;i<=6;i++)await gesture('touchMove',[{x:x+(dx-x)*i/6,y:y+(dy-y)*i/6,id:1}])
     await gesture('touchEnd',[])
   }else{
     await page.mouse.move(x,y);await page.mouse.down()
     await page.mouse.move(dx,dy,{steps:6});await page.mouse.up()
   }
 }
 page.on('pageerror',err=>errors.push(String(err)))
 page.on('console',m=>{if(m.type()==='error'||/GL_INVALID|CONTEXT_LOST|WebGL.*ERROR/.test(m.text()))errors.push(m.text().slice(-270))})
 page.on('request',r=>{if(offline&&/^https?:/.test(r.url()))errors.push(r.url())})
 page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])})
 if(flat)await page.addInitScript(()=>{
   const original=HTMLCanvasElement.prototype.getContext
   HTMLCanvasElement.prototype.getContext=function(type,...args){
     return type==='webgl2'?null:original.call(this,type,...args)
   }
 })
 await page.route('**/favicon.ico',route=>route.fulfill({status:204}))
 if(offline)await page.context().setOffline(true)
 const url=offline?pathToFileURL('Brisa.html'):new URL('index.html',base)
 url.searchParams.set('mision','album')
 try{
   await page.goto(url.href);await init()
   await waitText('#speak','Abrir cámara')
   await action('q','#speak');await page.waitForSelector('#finder')
   if(touch){
     const p=await page.locator('#shutter').boundingBox()
     await page.touchscreen.tap(p.x+p.width/2,p.y+p.height/2)
   }else await press('q')
   await waitText('#finderTip','Primero')
   await action('Escape','#closeFinder')
   await waitText('#jobNo','1/4')
   assert.ok(await page.locator('#finder').isHidden())
   await action('Escape','#pause')
   await waitText('#count','0 / 10')
   await hit('[data-mission=album]')
   for(const [i,t] of subjects.entries()){
     await waitText('#speak','Abrir cámara')
     await waitText('#jobNo',(i+1)+'/4')
     await action('q','#speak')
     await waitText('#subject',t.name)
     if(!i){
       if(touch){
         for(const [w,h] of [[320,568],[390,844],[568,320],[740,360],[844,390]])await shape(w,h)
       }else{
         for(const [w,h] of [[1440,900],[1280,720]])await shape(w,h)
       }
       if(!flat){
         await action('v','#switchPrint')
         await waitText('#medium','Ilustración')
         await action('v','#switchPrint')
         await waitText('#medium','Foto 3D')
       }
       await action('z','#zoom');await waitText('#zoom','1,3')
       await action('z','#zoom');await waitText('#zoom','1×')
     }
     if(i===0)await align()
     else{
       if(!touch&&i===1){
         const left=await page.locator('#aim').boundingBox()
         await page.keyboard.down('ArrowLeft');await page.waitForTimeout(140);await page.keyboard.up('ArrowLeft')
         assert.ok((await page.locator('#aim').boundingBox()).x>left.x)
       }
       await action('f','#center')
     }
     await waitText('#finderTip','Enfocado')
     await snap('plano-'+i)
     await action('q','#shutter')
     await waitText('#character',t.name)
     await page.locator('#proof').evaluate(img=>img.decode())
     assert.ok(await page.locator('#proof').evaluate(img=>img.naturalWidth===900&&img.naturalHeight===600))
     await snap('entrega-'+i)
     if(i===0){
       await action('2','#answers button:nth-child(2)')
       await waitText('#speak','Ir al encuadre')
       await action('q','#speak')
     }else await action('1','#answers button:first-child')
   }
   await waitText('#albumCount','4 / 4')
   assert.equal(new URL(page.url()).searchParams.has('mision'),false)
   const urls=await page.locator('#cards img').evaluateAll(async list=>{
     await Promise.all(list.map(i=>i.decode()))
     return list.map(i=>i.src)
   })
   assert.equal(new Set(urls).size,4)
   assert.ok(urls.every(u=>u.startsWith('data:image/jpeg;base64,')&&u.length>7500&&u.length<=390000))
   assert.ok(await page.locator('#saveSheet').evaluate(b=>{
     const box=b.getBoundingClientRect(),pages=document.querySelector('#pages').getBoundingClientRect()
     return box.top>=pages.top&&box.bottom<=pages.bottom
   }),'El botón de descarga debe estar a la vista')
   await snap('album')
   const download=async(selector)=>{
     const [file]=await Promise.all([page.waitForEvent('download'),hit(selector)])
     if(shots)await file.saveAs(shots+'/'+name+'-'+file.suggestedFilename())
     return readFile(await file.path())
   }
   const img=await download('#cards a:first-child')
   assert.equal(img.toString('base64'),urls[0].split(',')[1])
   const sheet=await download('#saveSheet')
   assert.equal(sheet.toString('ascii',1,4),'PNG')
   assert.equal(sheet.readUInt32BE(16),1968)
   assert.equal(sheet.readUInt32BE(20),1712)
   await page.reload();await init()
   await action('Escape','#pause')
   await waitText('#count','1 / 10');await waitText('#cash','160')
   await hit('#openAlbum')
   await waitText('#albumCount','4 / 4')
   assert.deepEqual(await page.locator('#cards img').evaluateAll(list=>list.map(i=>i.src)),urls)
   assert.deepEqual(errors,[])
   console.log(name,offline?'archivo sin red':'web','4 tomas, JPEG y PNG, premio y recarga',urls.map(u=>u.length))
 }catch(err){
   console.error(errors)
   await snap('error')
   throw err
 }finally{await page.close()}
}
try{
 const all=!process.argv.slice(2).length
 if(all||process.argv.includes('--alta'))await run(false)
 if(all||process.argv.includes('--eco'))await run(true)
 if(all||process.argv.includes('--cenital'))await run(true,true)
}finally{await browser.close()}
