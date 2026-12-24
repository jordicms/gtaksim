// Fotos de lo que se ve al levantarse el velo de un viaje, y del mismo sitio
// cuando ya no queda nada por hacer. Tienen que ser iguales.
//   npm run build && node scripts/acabado/llegadas.mjs [pc|movil] [sitio,sitio]
import {writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {abrir,salida} from './navegador.mjs'
const movil=process.argv[2]==='movil',solo=process.argv[3]?.split(',')
const {p,avisos,cerrar}=await abrir({movil,libre:true,ancho:1376,alto:860})
for(const [sitio,x,z] of [['heliopolis',-196,2600],['casco',-966,-420],['voramar',-560,-1500],['montornes',-2500,1500],['castello',-1010,300]]){
 if(solo&&!solo.includes(sitio))continue
 const r=await p.evaluate(async([x,z])=>{
   const {s,view}=ensayo,cuadro=()=>new Promise(requestAnimationFrame),velo=document.getElementById('velo'),P=acabadoPiloto,lona=view.renderer.domElement,pinta=view.draw
   s.free();s.time=708
   let ultima,fin=false
   const foto=()=>{const c=document.createElement('canvas');c.width=lona.width;c.height=lona.height;c.getContext('2d').drawImage(lona,0,0);return c}
   // La foto se hace al acabar de dibujar, antes de que se borre.
   view.draw=function(...q){pinta.apply(this,q);if(!fin&&!velo.classList.contains('puesto')&&velo.dataset.visto){fin=true;ultima=foto()}}
   delete velo.dataset.visto
   s.travel(s.net.snap([x,z],true,true))
   for(let i=0;i<900&&!fin;i++){await cuadro();if(velo.classList.contains('puesto'))velo.dataset.visto=1}
   for(let i=0;i<400;i++){s.speed=0;await cuadro();const q=view.stream.stats();if(i>90&&!(q.queued+q.pending+q.waiting+P.pendientes))break}
   view.draw=pinta;pinta.call(view,0,3*(s.riding()&&!s.foot),0,0);const despues=foto()
   return [ultima,despues].map(c=>c.toDataURL('image/jpeg',.85))
 },[x,z])
 for(const [i,k] of ['al-llegar','despues'].entries())await writeFile(join(salida,`llegada-${movil?'movil':'pc'}-${sitio}-${k}.jpg`),Buffer.from(r[i].split(',')[1],'base64'))
}
console.log(salida)
if(avisos().length)console.log(avisos().join('\n').slice(0,600))
await cerrar()
