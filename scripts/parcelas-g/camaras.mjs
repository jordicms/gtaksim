// Fotografía Montemolino y Termalisme con cámara libre, en Alta, después de npm run build.
//   node scripts/parcelas-g/camaras.mjs <salida> [vistas.json] [id…]
// Cada vista: {id, camara:[X, alto sobre el suelo, Z], mira:[X, alto, Z], campo?, hora?}.
// BRISA_HTML apunta a otra compilación para la imagen anterior, con su src en BRISA_SRC.
import {readFile,writeFile,unlink,mkdir} from 'node:fs/promises'
import {join,resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {build} from 'esbuild'
import {sinListas} from '../listas.mjs'
import {chromium} from 'playwright-core'
import {watch} from '../graphics/browser.mjs'

const [salida,lista='docs/fidelidad/parcelas/g-montemolino/camaras.json',...ids]=process.argv.slice(2)
const vistas=JSON.parse(await readFile(lista,'utf8')).filter(v=>!ids.length||ids.includes(v.id))
const src=resolve(process.env.BRISA_SRC??'src'),html=await readFile(process.env.BRISA_HTML??'Brisa.html','utf8')
const opt={plugins:[sinListas],bundle:true,minify:true,write:false,target:'es2022',legalComments:'inline'}
const texto=async o=>(await build({...opt,...o})).outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
// BRISA_ECO=1 enseña la calidad Eco, para mirarla: no se archiva.
const eco=!!process.env.BRISA_ECO
const original=await texto({entryPoints:[join(src,'main.js')]})
if(html.split(original).length!==2)throw Error('Brisa.html no coincide con '+src+'. Ejecuta npm run build.')
const main=await readFile(join(src,'main.js'),'utf8')+`
const ECO=${eco}
window.foto=async t=>{
 const [x,,z]=t.camara,[u,,w]=t.mira
 jump(s,{point:[x,z],walk:[x,z],look:Math.atan2(u-x,z-w),lift:0,time:t.hora??655,mode:3});resetCamera();keys={};cam=3;lift=0;orbit=0
 if(high===ECO){high=!ECO;resize()}
 window.aire=t
 s.t=0;s.tick(.01);hud();if(paused)resume()
 for(let n=0,k=0;n<2500;n++){
   await new Promise(r=>requestAnimationFrame(r))
   const {pending,queued,waiting}=view.stream.stats()
   k=pending||queued||waiting?0:k+1
   if(k===9)return view.renderer.info.render.triangles
 }
 throw Error('Carga sin estabilizar en '+t.id)
}
`
const camara={name:'aire',setup(b){b.onLoad({filter:/\/src\/render\.js$/},async({path})=>{
 const c=await readFile(path,'utf8'),n=c.split('post.render(scene').length-1
 if(!n)throw Error('Punto de dibujo ausente')
 return {loader:'js',contents:c.replaceAll('post.render(scene','(window.aire&&(()=>{const {camara:[x,y,z],mira:[u,v,w],campo=62}=window.aire;camera.fov=campo;camera.near=.12;camera.position.set(x,height(x,z)+y,z);camera.lookAt(u,height(u,w)+v,w);camera.updateProjectionMatrix();camera.updateMatrixWorld()})(),post).render(scene')}
})}}
const guion=await texto({stdin:{contents:main,resolveDir:src,loader:'js'},plugins:[sinListas,camara]})
await mkdir(salida,{recursive:true})
const pagina=resolve(salida,'copia.html')
await writeFile(pagina,html.replace(original,()=>guion))
const browser=await chromium.launch({executablePath:process.env.BRISA_CHROME,channel:process.env.BRISA_CHROME?undefined:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])],headless:true})
try{
 const page=await browser.newPage({viewport:{width:1376,height:774},deviceScaleFactor:1}),check=watch(page)
 page.setDefaultTimeout(190000)
 await page.context().setOffline(true)
 await page.addInitScript(()=>{const raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>raf(t=>f(window.quieto?100:t))})
 await page.goto(pathToFileURL(pagina).href+'?vista=plaza',{waitUntil:'domcontentloaded'})
 await page.waitForSelector('#load',{state:'hidden',timeout:180000})
 await page.evaluate(()=>{window.quieto=true})
 await page.addStyleTag({content:'#hud,#perf,#velo{display:none!important}'})
 for(const v of vistas){
   const n=await page.evaluate(t=>window.foto(t),v)
   check()
   await page.screenshot({path:join(salida,v.id+'.jpg'),quality:88})
   console.log(v.id,n)
 }
}finally{await browser.close();await unlink(pagina)}
