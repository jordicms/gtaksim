// ¿Falta algo con el recorte puesto? Fotos del mismo instante con y sin él a lo
// largo de cada calle que lo lleva: en bici, a pie, desde la cabina con su
// retrovisor, de noche y por encima de los tejados. Avisa si aparece
// alguna mancha distinta, descontando lo que cambia solo, y guarda esa pareja.
// Acaba con error si falta algo o si la gráfica se queja.
//   npm run build && node scripts/acabado/faltas.mjs [pc|movil] [calle,calle] [cada] [parejas]
// Con `parejas` guarda todas las fotos, no solo las que fallan, a 1376 de ancho.
import {writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {abrir,salida} from './navegador.mjs'
import {vias} from './vias.mjs'
import {calles} from '../../src/acabado/calles/indice.js'
const movil=process.argv[2]==='movil',solo=process.argv[3]&&process.argv[3].split(','),CADA=+(process.argv[4]||60),parejas=process.argv.includes('parejas')
const sitios=[]
for(const c of calles){
 if(!c.vista||solo&&!solo.includes(c.id))continue
 const {tramos,dentro}=vias(c)
 let falta=CADA/3,n=0
 for(const [a,b] of tramos){
   const L=Math.hypot(b[0]-a[0],b[1]-a[1])
   for(;falta<L;falta+=CADA){
     const t=falta/L,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t
     if(!dentro(x,z))continue
     const modo=['bici','pie','noche','cabina','aire'][n%5],rumbo=Math.atan2(b[0]-a[0],a[1]-b[1])+[0,Math.PI,.9,-.9,2.2][n++%5]
     sitios.push({calle:c.id,x,z,a:rumbo,modo})
   }
   falta-=L
 }
}
// Si algo manda a la gráfica un dibujo imposible, que diga qué malla es: el aviso
// del navegador no lo cuenta.
const trampa=p=>p.addInitScript(()=>{
 const P=WebGL2RenderingContext.prototype,vistos=new Set(),mira=(n,modo,tipo)=>{
   if(modo<7&&(tipo===5121||tipo===5123||tipo===5125))return
   const [,,g,m,o]=window.__dibujo??[],k=n+tipo+o?.name+m?.name
   if(!vistos.has(k)){vistos.add(k);console.error('Dibujo malo',n,JSON.stringify({modo,tipo,malla:o?.name,clase:o?.type,padre:o?.parent?.name,material:m?.name||m?.type,indice:g?.index&&[g.index.array.constructor.name,g.index.count],datos:g&&Object.entries(g.attributes).map(([q,b])=>q+' '+b.array?.constructor.name+' '+b.count+'x'+b.itemSize)}),Error().stack.slice(0,500))}
 }
 for(const [n,i] of [['drawElements',2],['drawElementsInstanced',2]]){const f=P[n];P[n]=function(...a){mira(n,a[0],a[i]);return f.apply(this,a)}}
})
const {p,avisos,cerrar}=await abrir({movil,libre:true,ancho:parejas?1376:1200,alto:parejas?860:750,antes:trampa})
await p.evaluate(()=>{const r=ensayo.view.renderer,f=r.renderBufferDirect;r.renderBufferDirect=function(...a){window.__dibujo=a;return f.apply(this,a)}})
// Sin la lista no se tapa nada y saldrían cero faltas sin haber mirado.
await p.waitForFunction(()=>acabadoPiloto.recorte.estado.lista,null,{timeout:60000,polling:200}).catch(()=>{throw Error('No ha llegado la lista de lo visible')})
let peor=0
for(const q of sitios){
 const mira=()=>p.evaluate(async({x,z,a,modo,parejas})=>{
   const {s,view}=ensayo,{renderer}=__ctx,lona=renderer.domElement,P=acabadoPiloto,R=P.recorte,cam=modo==='cabina'?3:0
   const y=view.camera.position.y,fija=()=>{s.time=modo==='noche'?1330:708;s.car[0]=x;s.car[1]=z;s.angle=s.parkAngle=a;s.speed=0;s.foot=modo==='pie'?[x+1.6,z]:null}
   window.__vista=null
   const pinta=n=>{for(let i=0;i<n;i++){fija();view.draw(0,cam,0,0)}}
   for(let i=0;i<25;i++){fija();await new Promise(requestAnimationFrame)}
   // Con el ordenador cargado tarda: si no, una foto sale a medio montar.
   const falta=()=>{const q=__ctx.world.stream.stats();return P.pendientes+q.queued+q.pending+q.waiting}
   for(let i=0,bien=0;i<900&&bien<12;i++){bien=falta()?0:bien+1;fija();await new Promise(requestAnimationFrame)}
   if(modo==='aire'){const c=view.camera.position;window.__vista=[c.x,c.y+16,c.z,x+Math.sin(a)*30,c.y-2,z-Math.cos(a)*30,0]}
   const foto=()=>{const c=document.createElement('canvas');c.width=lona.width;c.height=lona.height;c.getContext('2d',{willReadFrequently:true}).drawImage(lona,0,0);return c}
   R.repartir(false)
   // La sombra fija se queda como está: solo se compara lo que se deja de dibujar.
   R.tapar(false);pinta(3);const A=foto();pinta(1);const A2=foto()
   R.tapar(true);pinta(3);const B=foto(),tapadas=R.estado.tapadas
   R.repartir(true);window.__vista=null
   const datos=c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data
   // Una pieza que falta deja una mancha: se mira por cuadros de 16 puntos.
   const dif=(p,q,quita)=>{const u=datos(p),w=datos(q),W=p.width,L=16,m=new Map();let n=0;for(let i=0,k=0;i<u.length;i+=4,k++)if(Math.abs(u[i]-w[i])+Math.abs(u[i+1]-w[i+1])+Math.abs(u[i+2]-w[i+2])>48){n++;const c=(k%W/L|0)+4096*(k/W/L|0);m.set(c,(m.get(c)??0)+1)}
     let manchas=0;for(const [c,v] of m)if(v>L*L*.3&&!quita?.has(c))manchas++
     return {n:400*n/u.length,m,manchas}}
   const solo=dif(A,A2),d=dif(A2,B,solo.m)
   return {tapadas,manchas:d.manchas,cambia:+d.n.toFixed(3),sola:+solo.n.toFixed(3),guarda:d.manchas||parejas?[A2,B].map(c=>c.toDataURL('image/jpeg',.9)):null}
 },{...q,parejas})
 // Una sombra o un reflejo que se rehacen entre foto y foto no se repiten; una
 // pieza que falta, sí.
 let r=await mira()
 for(let i=0;i<2&&r.manchas;i++)r=await mira()
 const mal=!!r.manchas;peor+=mal
 console.log(`${mal?'✖':'✔'} ${q.calle.padEnd(18)}${q.modo.padEnd(7)}${q.x.toFixed(0)},${q.z.toFixed(0)} · ${r.tapadas} tapadas · ${r.manchas} manchas · cambia ${r.cambia} %, sola ${r.sola} %`)
 if(r.guarda)for(const [i,k] of ['sin','con'].entries())await writeFile(join(salida,`falta-${q.calle}-${q.x.toFixed(0)}_${q.z.toFixed(0)}-${q.modo}-${k}.jpg`),Buffer.from(r.guarda[i].split(',')[1],'base64'))
}
console.log(`${sitios.length} sitios · ${peor} con alguna falta · ${salida}`)
const malos=avisos().filter(a=>/WebGL|GL_|Dibujo malo/.test(a))
if(avisos().length)console.log([...malos,...avisos().filter(a=>!malos.includes(a))].join('\n').slice(0,3000))
await cerrar()
process.exitCode=peor||malos.length?1:0
