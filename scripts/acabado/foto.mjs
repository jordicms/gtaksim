// Fotos del acabado. Necesita npm run build antes.
//   node scripts/acabado/foto.mjs [nombres|archivo.json] [1|0|01] [movil]
// Sin nombres saca las ocho vistas de vistas.json. 0 es antes y 1 después.
// Vista: [x,y,z, miraX,miraY,miraZ, hora en minutos, campo, jugadorX, jugadorZ].
// Se guardan en BRISA_CAPTURAS o en la carpeta temporal brisa-acabado.
import {readFile} from 'node:fs/promises'
import {join} from 'node:path'
import {abrir,salida} from './navegador.mjs'

const [,,que='',modos='1',movil]=process.argv
const todas=JSON.parse(await readFile(que.endsWith('.json')?que:'scripts/acabado/vistas.json','utf8'))
const nombres=que&&!que.endsWith('.json')?que.split(','):Object.keys(todas)
const {p,avisos,cerrar}=await abrir({movil:!!movil})
for(const n of nombres)for(const m of modos){
 const v=todas[n]
 if(!v)throw Error('No existe la vista '+n)
 await p.evaluate(([v,m])=>{
   const {s}=ensayo
   window.__vista=v;s.time=v[6]||708;acabadoPiloto.poner(m==='1')
   s.car[0]=v[8]??-977.3;s.car[1]=v[9]??Math.min(-172,Math.max(-300,v[2]));s.speed=0
 },[v,m])
 await p.waitForTimeout(v[8]!==undefined?7000:2300)
 // Que esté todo montado: con el ordenador cargado tarda más.
 await p.waitForFunction(m=>m==='0'||!(acabadoPiloto.pendientes>0),m,{timeout:40000,polling:200}).catch(()=>console.log(n+': quedaba algo por montar'))
 await p.waitForTimeout(300)
 const file=join(salida,`${n}-${m}.jpg`)
 await p.screenshot({path:file,type:'jpeg',quality:88});console.log(file)
}
if(avisos().length)console.log('AVISOS\n'+avisos().join('\n').slice(0,4000))
await cerrar()
