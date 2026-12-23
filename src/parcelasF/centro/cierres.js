import {fila} from '../../parcelasC/casco/cierres.js'
import {vallas} from './vallas.js'
import {lindes,cortesLindes,calles} from './lindes.js'

// F centro · Heliòpolis centro y El Palmerar. vallas.js dice cómo es cada
// cierre y lindes.js, por dónde pasa y dónde abre. Al paseo de Ferrandis
// Salvador ya le ponen su valla terrers.js, hasta Z 2805, y heliopolis.js,
// desde Z 3140: esos frentes no se repiten.
const delPaseo=(cp,j,[a,b])=>calles.get(cp)?.[j]?.includes('Ferrandis')&&((a[1]+b[1])/2<2805||(a[1]+b[1])/2>3140)
// Delante de los comercios de las torres 4238 y 4161 el paseo entra en la finca.
// En 3847 y 3850 el linde del Catastro cruza Ibn al-Abbar.
const abiertos=new Set(['4238/0','4161/2','3847/0','3850/0'])
// Calles interiores y pasos que cruzan el linde: [finca, x, z, medio ancho].
const pasos=[[3763,-523.4,2978.4,3.3],[3767,-669,2885.9,3.4],[3629,-374,3202.6,3.3],[4008,-328.4,2772.2,1.7],[3860,-344.9,2921.1,1.8]]
// Un frente con un paso se parte en los trozos que quedan a cada lado.
function trozos(cp,[a,b],gates){
 const l=Math.hypot(b[0]-a[0],b[1]-a[1]),en=u=>a.map((v,i)=>+(v+(b[i]-v)*u/l).toFixed(2))
 let q=[[0,l]]
 for(const [c,x,z,r]of pasos){
   if(c!==cp)continue
   const u=((x-a[0])*(b[0]-a[0])+(z-a[1])*(b[1]-a[1]))/l,d=Math.abs((x-a[0])*(b[1]-a[1])-(z-a[1])*(b[0]-a[0]))/l
   if(d<r){const m=Math.sqrt(r*r-d*d);q=q.flatMap(([s,t])=>[[s,Math.min(t,u-m)],[Math.max(s,u+m),t]]).filter(([s,t])=>t-s>.6)}
 }
 return q.map(([s,t])=>[s||t<l?[en(s),en(t)]:[a,b],gates.filter(g=>g[1]>s&&g[1]<t).map(g=>[g[0],+(g[1]-s).toFixed(2),g[2]])])
}
export const limitesFCentro=[...lindes].flatMap(([cp,[lines,gates,yards]])=>lines.flatMap((line,j)=>delPaseo(cp,j,line)||abiertos.has(cp+'/'+j)?[]:trozos(cp,line,gates.filter(g=>g[0]===j)).map(([l,g],n)=>{const r=fila(cp,vallas.get(cp),l,j,g,n?undefined:yards[j],'f-centro');return n?{...r,id:r.id+'b'}:r})))
export const cortesFCentro=cortesLindes
