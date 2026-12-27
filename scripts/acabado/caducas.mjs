// Qué listas de lo visible han caducado. Pasa por cada calle que tiene lista, mira
// qué piezas hay montadas y las compara con las suyas:
//   perdidas  nombres de la lista que ya no son de ninguna pieza
//   nuevas    piezas que hay y que la lista no conoce: se dibujan siempre
// Una lista recién hecha también tiene «nuevas»: lo que se ve desde toda la calle
// no se apunta. Por eso se ordena por lo que se aparta de lo normal.
//   npm run build && node scripts/acabado/caducas.mjs [calle,calle]
// Recién hecha, una lista tiene del 6 al 9 % sin conocer. Por encima del 20 %, está
// caducada. No cambia nada: se rehacen con oculto.mjs. Tarda unos 6 s por calle.
import {abrir} from './navegador.mjs'
import {calles} from '../../src/acabado/calles/indice.js'
const solo=process.argv[2]?.split(','),CADA=80,LADO=8,t0=Date.now()
const extra="import * as F3 from './acabado/vista/firma.js'\nimport {ritmo} from './acabado/piloto/obra.js'\nObject.assign(window,{F3,ritmo})\n"
const {p,cerrar}=await abrir({libre:true,ancho:640,alto:400,extra,mas:'&alivio=no'})
await p.evaluate(()=>{ensayo.s.free?.();acabadoPiloto.recorte.poner(false);ensayo.view.antelar.poner(false)})
const filas=[]
for(const c of calles.filter(c=>c.vista&&(!solo||solo.includes(c.id)))){
 // Puntos repartidos por sus casillas: el primero, y cada uno lejos de los demás.
 const puntos=[]
 for(const k of Object.keys(c.vista.casillas)){const q=k.split(',').map(n=>(+n+.5)*LADO);if(puntos.every(r=>Math.hypot(r[0]-q[0],r[1]-q[1])>CADA))puntos.push(q)}
 const hay=new Map()
 for(const [x,z] of puntos){
   const l=await p.evaluate(async([x,z])=>{
     const {s}=ensayo,st=()=>{const q=__ctx.world.stream.stats();return q.queued+q.pending+q.waiting+acabadoPiloto.pendientes},cuadro=()=>{ritmo.prisa=20;return new Promise(requestAnimationFrame)}
     s.car[0]=x;s.car[1]=z;s.speed=0;s.time=708
     for(let k=0;k<8;k++)await cuadro()
     for(let k=0;k<900&&st();k++)await cuadro()
     const l=[];__ctx.scene.traverseVisible(o=>{if(F3.vale(o)&&o.layers.isEnabled(0))l.push(F3.firma(o))});return l
   },[x,z])
   for(const n of new Set(l))hay.set(n,(hay.get(n)??0)+1)
 }
 const suyas=c.vista.nombres.split(' '),conoce=new Set(suyas)
 // Lo que solo sale en un punto de varios puede estar lejos de la calle.
 const comunes=[...hay].filter(([,n])=>n*2>=puntos.length).map(([n])=>n)
 const perdidas=suyas.filter(n=>!hay.has(n)).length,nuevas=comunes.filter(n=>!conoce.has(n)).length
 filas.push({id:c.id,casillas:Object.keys(c.vista.casillas).length,puntos:puntos.length,suyas:suyas.length,perdidas,hay:comunes.length,nuevas,parte:nuevas/comunes.length})
}
await cerrar()
filas.sort((a,b)=>b.parte-a.parte)
console.log('calle                casillas  lista  perdidas  montadas  sin conocer')
for(const f of filas)console.log(`${f.id.padEnd(22)}${String(f.casillas).padStart(6)}${String(f.suyas).padStart(8)}${String(f.perdidas).padStart(6)} ${(100*f.perdidas/f.suyas).toFixed(0).padStart(2)} %${String(f.hay).padStart(8)}${String(f.nuevas).padStart(8)} ${(100*f.parte).toFixed(0).padStart(3)} %`)
console.log(`${filas.length} calles en ${((Date.now()-t0)/1000).toFixed(0)} s`)
