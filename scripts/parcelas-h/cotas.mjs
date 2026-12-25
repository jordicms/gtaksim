// Apoya las casas de una zona de H en la ladera. Para cada volumen busca un punto del
// terreno que tenga la cota de su planta baja: los cuerpos que se tocan comparten suelo
// y, si la cuesta es mucha, bajan escalonados. Escribe src/parcelasH/<zona>/cotas.js.
//   node scripts/parcelas-h/cotas.mjs refugi
// Con ../singulares/campo mide las casas sueltas de src/singulares/campo.
// En la Parreta (`este`) solo entran las casas del relieve corregido (viario/ap7/relieve.js).
import {writeFileSync as write} from 'node:fs'
import data from '../../data/benicassim.json' with {type:'json'}
import {elevation} from '../../src/geo.js'
import {leer} from '../../src/parcelasC/casco/fachada.js'
import {enParreta} from '../../src/viario/ap7/relieve.js'

const zona=process.argv[2],h=elevation(data)
const {default:plano}=await import(`../../src/parcelasH/${zona}/plano.js`)
const contorno=({ring})=>ring.flatMap((q,i)=>{const r=ring[(i+1)%ring.length],n=Math.max(2,Math.ceil(Math.hypot(r[0]-q[0],r[1]-q[1])/1.5));return Array.from({length:n},(_,k)=>q.map((v,j)=>v+(r[j]-v)*k/n))})
const seg=([x,z],[a,b],[c,d])=>{const l=(c-a)**2+(d-b)**2||1,t=Math.max(0,Math.min(1,((x-a)*(c-a)+(z-b)*(d-b))/l));return Math.hypot(x-a-(c-a)*t,z-b-(d-b)*t)}
const toca=(a,b)=>a.pts.some(p=>b.ring.some((q,i)=>seg(p,q,b.ring[(i+1)%b.ring.length])<.3))
// Lo que se puede hundir un cuerpo en el lado alto: menos de una ventana.
const tope=v=>v.levels>1?.5*v.levels+.6:.75
const propia=v=>{const d=v.hi-v.lo,b=v.hi-Math.min(tope(v),.55*d);return b-v.lo>4.5?Math.max(v.hi-tope(v)*1.3,v.lo+4.5):b}
// Punto del terreno con esa cota: en el contorno si la hay; si no, bajando o subiendo la ladera.
function punto(v,cota){
 const ys=v.pts.map(p=>h(...p)),alto=v.pts[ys.indexOf(Math.max(...ys))],bajo=v.pts[ys.indexOf(Math.min(...ys))]
 let [a,b]=[bajo,alto]
 for(const k of [1,2,4,8,16]){
   const dx=alto[0]-bajo[0],dz=alto[1]-bajo[1]
   if(h(...a)>cota)a=[bajo[0]-dx*k,bajo[1]-dz*k]
   if(h(...b)<cota)b=[alto[0]+dx*k,alto[1]+dz*k]
 }
 if(h(...a)>cota||h(...b)<cota)return alto
 for(let i=0;i<40;i++){const m=a.map((q,j)=>(q+b[j])/2);if(h(...m)<cota)a=m;else b=m}
 return b
}
const filas=[]
let sueltos=0
for(const [,vs]of leer(plano)){
 const quedan=vs.filter(v=>!v.hecho&&(zona!=='este'||enParreta(...v.ring[0])))
 for(const v of quedan){v.pts=contorno(v);const y=v.pts.map(p=>h(...p));v.lo=Math.min(...y);v.hi=Math.max(...y)}
 while(quedan.length){
   const grupo=[quedan.shift()]
   for(let i=0;i<grupo.length;i++)for(let j=quedan.length-1;j>=0;j--)if(toca(grupo[i],quedan[j])||toca(quedan[j],grupo[i]))grupo.push(...quedan.splice(j,1))
   const manda=grupo.reduce((m,v)=>v.area*v.levels>m.area*m.levels?v:m),cota=propia(manda)
   for(const v of grupo){
     const comun=v===manda||v.hi-cota<=tope(v)+.25&&cota-v.lo<=Math.max(3,v.hi-v.lo+1)
     if(!comun)sueltos++
     filas.push([v.bu,punto(comun?manda:v,comun?cota:propia(v)).map(q=>+q.toFixed(2))])
   }
 }
}
write(new URL(`../../src/parcelasH/${zona}/cotas.js`,import.meta.url),`// Generado por scripts/parcelas-h/cotas.mjs a partir del terreno. No editar.
// Volumen: punto de la ladera que da la cota de su planta baja.
export const cotas=new Map([
${filas.sort((a,b)=>a[0]-b[0]).map(f=>' '+JSON.stringify(f)).join(',\n')}
])
`)
console.log(filas.length,'volúmenes ·',sueltos,'con suelo propio dentro de su casa')
