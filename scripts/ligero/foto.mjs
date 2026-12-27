// Fotos del acabado ligero, antes y después. Necesita npm run build antes.
//   node scripts/ligero/foto.mjs <carpeta> <vistas.json> [01|0|1] [movil|eco|pc] [ids]
// 0 es ?ligero=no y 1 el juego tal cual. Vista: {id, de:[x,alto,z], a:[x,alto,z],
// hora?, campo?}; los altos se cuentan desde el suelo. BRISA_MAS añade opciones
// a la dirección: BRISA_MAS='&junta=no'.
import {readFileSync,mkdirSync} from 'node:fs'
import {join} from 'node:path'
import {survey} from '../../src/survey.js'
const [,,carpeta,lista,modos='01',movil,ids]=process.argv
const vistas=JSON.parse(readFileSync(lista,'utf8')).filter(v=>!ids||ids.split(',').includes(v.id)),alto=survey(JSON.parse(readFileSync('data/benicassim.json'))).height
mkdirSync(carpeta,{recursive:true})
const {abrir}=await import('../acabado/navegador.mjs'),chico=movil==='movil'
for(const m of modos){
 const {p,avisos,cerrar}=await abrir({movil:chico,ancho:1376,alto:774,mas:(m==='0'?'&ligero=no':'')+(process.env.BRISA_MAS??'')})
 if(movil==='eco')await p.evaluate(()=>{const b=document.querySelector('#quality');if(!/eco/.test(b.textContent))b.click();if(!/eco/.test(b.textContent))b.click();if(!/eco/.test(b.textContent))throw Error('No entra en Eco')})
 for(const {id,de:[x,y,z],a:[u,v,w],hora=655,campo=62} of vistas){
   await p.evaluate(q=>{const {s}=ensayo;window.__vista=q;s.time=q[6];s.car[0]=q[8];s.car[1]=q[9];s.speed=0;s.traffic.length=0},[x,alto(x,z)+y,z,u,alto(u,w)+v,w,hora,campo,x,z])
   // Sin tráfico que se cruce por delante de la cámara.
   await p.evaluate(()=>{clearInterval(window.__vacia);window.__vacia=setInterval(()=>{ensayo.s.traffic.length=0},30)})
   await p.waitForTimeout(1500)
   await p.evaluate(()=>new Promise(f=>{
     const seña=()=>{const {pending,queued,waiting}=ensayo.view.stream.stats();return [pending,queued,waiting,acabadoPiloto.pendientes,__ctx.renderer.info.memory.geometries,acabadoPiloto.casas.casas.reduce((t,c)=>t+c.hecho[0]+2*c.hecho[1]+4*c.hecho[2]+8*c.nivel,0)].join()}
     let antes='',quieto=0,t=0
     const n=setInterval(()=>{const a=seña();quieto=a===antes?quieto+250:0;antes=a;t+=250;if(t>45000||quieto>=2000&&/^0,0,0,0/.test(a)||quieto>=6000){clearInterval(n);f()}},250)
   }))
   const casas=await p.evaluate(()=>{const c=acabadoPiloto.casas;return [c.casas.filter(q=>q.nivel>=0).length,(c.bytes/1e6).toFixed(1)+' MB',__ctx.renderer.info.render.triangles,__ctx.renderer.info.render.calls]})
   await p.screenshot({path:join(carpeta,`${id}-${m}.jpg`),type:'jpeg',quality:84});console.log(id,m,...casas)
 }
 if(avisos().length)console.log('AVISOS\n'+avisos().join('\n').slice(0,3000))
 await cerrar()
}
