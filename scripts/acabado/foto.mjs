// Fotos del acabado. Necesita npm run build antes.
//   node scripts/acabado/foto.mjs [nombres|archivo.json] [1|0|01] [movil]
// Sin nombres saca las ocho vistas de vistas.json. 0 es antes y 1 después.
// Vista: [x,y,z, miraX,miraY,miraZ, hora en minutos, campo, jugadorX, jugadorZ].
// BRISA_ANCHO=1376 las saca al tamaño de las fichas.
// Se guardan en BRISA_CAPTURAS o en la carpeta temporal brisa-acabado.
import {readFile} from 'node:fs/promises'
import {join} from 'node:path'
import {abrir,salida} from './navegador.mjs'

const [,,que='',modos='1',movil]=process.argv
const todas=JSON.parse(await readFile(que.endsWith('.json')?que:'scripts/acabado/vistas.json','utf8'))
const nombres=que&&!que.endsWith('.json')?que.split(','):Object.keys(todas)
const {p,avisos,cerrar}=await abrir({movil:!!movil,...process.env.BRISA_ANCHO&&{ancho:+process.env.BRISA_ANCHO,alto:Math.round(process.env.BRISA_ANCHO*.625)}})
for(const n of nombres)for(const m of modos){
 const v=todas[n]
 if(!v)throw Error('No existe la vista '+n)
 await p.evaluate(([v,m])=>{
   const {s}=ensayo
   window.__vista=v;s.time=v[6]||708;acabadoPiloto.poner(m==='1')
   s.car[0]=v[8]??-977.3;s.car[1]=v[9]??Math.min(-172,Math.max(-300,v[2]));s.speed=0
 },[v,m])
 // Hasta siete segundos, o menos si lleva uno y medio sin cambiar nada.
 await p.waitForTimeout(1500)
 await p.evaluate(tope=>new Promise(f=>{
   const casas=()=>acabadoPiloto.casas.casas.reduce((t,c)=>t+c.hecho[0]+2*c.hecho[1]+4*c.hecho[2]+8*c.nivel,0)
   const seña=()=>[acabadoPiloto.pendientes,__ctx.renderer.info.memory.geometries,__ctx.renderer.info.programs.length,__ctx.scene.children.length,casas()].join()
   let antes='',quieto=0,t=0
   const id=setInterval(()=>{const a=seña();quieto=a===antes?quieto+250:0;antes=a;t+=250;if(t>=tope||quieto>=1500){clearInterval(id);f()}},250)
 }),v[8]!==undefined?5500:1000)
 // Que esté todo montado: con el ordenador cargado tarda más.
 await p.waitForFunction(m=>m==='0'||!(acabadoPiloto.pendientes>0),m,{timeout:40000,polling:200}).catch(()=>console.log(n+': quedaba algo por montar'))
 await p.waitForTimeout(300)
 const file=join(salida,`${n}-${m}.jpg`)
 await p.screenshot({path:file,type:'jpeg',quality:88});console.log(file)
}
if(avisos().length)console.log('AVISOS\n'+avisos().join('\n').slice(0,4000))
await cerrar()
