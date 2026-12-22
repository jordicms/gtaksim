// Compara lo que cuesta dibujar la bici y el coche en el mismo sitio, por
// tandas alternas para repartir el ruido de la máquina.
//   node scripts/bici-fluidez.mjs [movil]
import {pathToFileURL} from 'node:url'
import {rehearsal,browse} from './bici-pagina.mjs'
const phone=process.argv[2]==='movil',file=await rehearsal(),browser=await browse()
try{
 const context=await browser.newContext(phone?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:3}:{viewport:{width:1280,height:720}})
 const page=await context.newPage()
 await page.goto(pathToFileURL(file).href,{waitUntil:'commit'})
 await page.waitForFunction(()=>window.ensayo?.ready&&document.querySelector('#load')?.hidden,null,{timeout:240000,polling:200})
 await page.waitForTimeout(4000)
 for(const high of phone?[false]:[false,true]){
   const rows=await page.evaluate(high=>{
     const {s,view}=ensayo,gl=view.renderer.getContext(),dot=new Uint8Array(4),data={}
     ensayo.quality(high)
     const mean=l=>l.reduce((a,b)=>a+b,0)/l.length
     for(let turn=0;turn<6;turn++)for(const [name,bike,cam] of [['bici, primera persona',true,3],['coche, interior',false,3],['bici, desde atrás',true,0],['coche, desde atrás',false,0]]){
       s.free();s.own(bike);ensayo.jump('centro');s.own(bike)
       const times=[]
       for(let i=0;i<44;i++){
         s.tick(1/60,{up:1})
         const t=performance.now();view.draw(1/60,cam,0,0);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,dot)
         if(i>7)times.push(performance.now()-t)
       }
       const row=data[name]??={ms:[],llamadas:0,triangulos:0}
       row.ms.push(times.sort((a,b)=>a-b)[times.length>>1]);row.llamadas=view.renderer.info.render.calls;row.triangulos=view.renderer.info.render.triangles
     }
     return Object.entries(data).map(([caso,r])=>({caso,calidad:high?'Alta':'Eco','ms (mediana)':+r.ms.sort((a,b)=>a-b)[3].toFixed(2),'ms (mejor)':+Math.min(...r.ms).toFixed(2),llamadas:r.llamadas,triangulos:r.triangulos}))
   },high)
   console.table(rows)
 }
}finally{await browser.close()}
