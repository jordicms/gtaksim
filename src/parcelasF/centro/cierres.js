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
const pasos=[[3763,-523.4,2978.4,3.3],[3767,-669,2885.9,3.4],[3629,-374,3202.6,3.3],[4008,-328.4,2772.2,1.7],[3860,-344.9,2921.1,1.8],
 [3639,-781.4,3011.8,3],[3639,-748,2905.9,3],[3428,-940.1,2924.6,2.9],[3439,-946.1,2954.6,2.5],
 // El jardín del 206 de Ferrandis Salvador, entre sus dos celosías.
 [4041,250.95,3110.85,1.42]]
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
// Azuébar pasa por dentro de la finca 3639: sus vallas a la calle no están en
// el linde del Catastro. Van entre las cocheras, que dan a la misma calle.
// `azuebar(k,s,t)`: tramo a un lado del eje, en metros desde Mohíno.
const azuebar=(k,...st)=>(k>0?st.sort((p,q)=>q-p):st.sort((p,q)=>p-q)).map(s=>[-784+.3015*s+k*2.6*.9535,3020-.9535*s+k*2.6*.3015].map(v=>+v.toFixed(2)))
// [finca, línea, puertas, jardín deducido]
const interiores=[
 [3639,azuebar(1,20.6,34.6),[[3,3.413],[7.5,1.113]]],[3639,azuebar(1,40.2,52.6),[[4,1.113],[8,3.413]]],[3639,azuebar(1,68.4,73),[[2.3,1.113]]],
 [3639,azuebar(1,80,82.5),[[1.25,1.113]]],[3639,azuebar(1,97.9,100.6),[[1.35,1.113]]],[3639,azuebar(1,110.4,116.6),[]],
 [3639,azuebar(-1,64,116.6),[[6,3.413],[10,1.113],[30,3.413],[34,1.113]]],
 [3640,azuebar(-1,12.2,57),[[22,1.113],[28,3.413]],9578]
]
for(const [i,[cp,[a,b],g,yard]]of interiores.entries())limitesFCentro.push(fila(cp,vallas.get(cp),[a,b],20+i,g.map(q=>[20+i,...q]),yard,'f-centro'))
export const cortesFCentro=cortesLindes
