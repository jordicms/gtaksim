import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {launch,serve,watch} from './browser.mjs'

export async function session({width=1280,height=720,mobile=false,offline=false,profile='alto',
  scene='paseo-lab',mode='enhanced',memory=false}={},use){
 const server=await serve(await readFile('.graphics/Brisa-Graphics.html'))
 let browser
 try{
   browser=await launch()
   const page=await browser.newPage({viewport:{width,height},hasTouch:mobile,isMobile:mobile,deviceScaleFactor:1})
   const check=watch(page)
   const remote=[]
   page.on('request',req=>{if(/^https?:/.test(req.url()))remote.push(req.url())})
   await page.context().setOffline(offline)
   const url=offline?pathToFileURL('Brisa-Graphics.html'):new URL(server.url)
   url.search=new URLSearchParams({prueba:'1',perfil:profile,modo:mode,vista:scene})
   if(memory)url.searchParams.set('memoria','1')
   await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:90000})
   await page.waitForFunction(()=>window.brisaGraphics?.().ready||!document.getElementById('reload').hidden,null,{timeout:90000})
   check()
   const system=await page.evaluate(()=>window.brisaGraphics.system)
   const cdp=await page.context().newCDPSession(page)
   async function heap(){
     await cdp.send('HeapProfiler.collectGarbage')
     const {usedSize,backingStorageSize}=await cdp.send('Runtime.getHeapUsage')
     return {usedSize,backingStorageSize,gpu:await page.evaluate(()=>window.brisaGraphics.gpu?.())}
   }
   function read(){return page.evaluate(()=>window.brisaGraphics())}
   async function settle(steps=15){
     await page.evaluate(async n=>{
       const next=()=>new Promise(ok=>requestAnimationFrame(ok))
       const start=performance.now()
       let stable=0
       do{
         await next()
         if(performance.now()-start>60000)throw Error('Escena pendiente '+JSON.stringify(window.brisaGraphics()))
         const {city,sectors,materials,models}=window.brisaGraphics()
         if(models.pending||materials==='loading'||city&&(sectors.pending+sectors.queued+sectors.waiting))stable=0
         else stable++
       }while(stable<n)
     },steps)
     check()
     const state=await read()
     assert.ok(state.matched)
     assert.equal(state.glError,0)
     assert.deepEqual(state.models.errors,[])
     return state
   }
   async function select({scene,profile,mode,values={},steps}={}){
     await page.evaluate(({scene,profile,mode,values})=>{
       const ui=window.brisaGraphics
       if(profile)ui.profile(profile)
       if(scene)ui.scene(scene)
       if(mode)ui.mode(mode)
       for(const [key,value] of Object.entries(values)){
         const input=document.getElementById(key)
         if(!input||input.disabled)throw Error('Control no disponible '+key)
         if(input.type==='checkbox')input.checked=!!value
         else input.value=value
         input.dispatchEvent(new Event(input.type==='range'?'input':'change',{bubbles:true}))
       }
     },{scene,profile,mode,values})
     return settle(steps)
   }
   const photo=async(type,quality)=>Buffer.from((await page.evaluate(
     ([type,q])=>window.brisaGraphics.photo(type,q),[type,quality])).split(',')[1],'base64')
   const measure=(count,warm)=>page.evaluate(([n,w])=>window.brisaGraphics.measure(n,w),[count,warm])
   try{
     await use({page,heap,read,select,settle,measure,photo,system,chrome:browser.version()})
     check()
     if(offline)assert.deepEqual(remote,[])
   }finally{await page.close()}
 }finally{await browser?.close();server.close()}
}

export async function picture(dir,photo,id,png=false){
 if(!/^[a-z0-9._-]+$/.test(id))throw Error('Nombre de captura no válido')
 await mkdir(dir,{recursive:true})
 const buffer=await photo(png?'image/png':'image/jpeg',.925)
 if(!buffer||buffer.length<1200)throw Error('Captura vacía '+id)
 await writeFile(join(dir,id+(png?'.png':'.jpg')),buffer)
}

// A full-size lossless readback outside the timed frames. Measure changed
// area and absolute values, not perceived quality or a preference score.
export async function difference(page,first,keep=false){
 return page.evaluate(async ([first,keep])=>{
   const url=await window.brisaGraphics.photo('image/png')
   const img=new Image()
   img.src=url
   await img.decode()
   const c=document.createElement('canvas')
   c.width=img.width;c.height=img.height
   const ctx=c.getContext('2d')
   ctx.drawImage(img,0,0)
   const image=ctx.getImageData(0,0,c.width,c.height).data
   if(first){window.samplePicture=image;return}
   const previous=window.samplePicture
   if(!keep)delete window.samplePicture
   if(previous.length!==image.length)throw Error('Resolución distinta')
   let sum=0,changed=0,visible=0,max=0
   for(let i=0;i<image.length;i+=4){
     const a=Math.abs(image[i]-previous[i]),b=Math.abs(image[i+1]-previous[i+1]),d=Math.abs(image[i+2]-previous[i+2])
     const high=Math.max(a,b,d)
     if(high)changed++
     if(high>=6)visible++
     max=Math.max(max,high);sum+=a+b+d
   }
   return {pixels:image.length/4,changed,max,mae:sum/(.75*image.length),delta6:visible}
 },[first,keep])
}
