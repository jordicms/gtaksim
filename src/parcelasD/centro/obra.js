// Compositor de fachadas de D · centro. Usa el del casco con el plano medido
// de esta zona y le añade dos piezas que aquí se repiten: la visera plana de
// las villas de los sesenta y la cochera abierta sobre postes.
import plano from './plano.js'
import {finca as compone,leer,color} from '../../parcelasC/casco/fachada.js'

const lotes=leer(plano),salida=[]
const largo=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
const alto=n=>({1:3.5,2:6.5,3:9.7})[n]??3.1*n+.4
const firma=ring=>{const n=ring.length;return [n,...[...new Set([0,n>>2,n>>1])].flatMap(j=>[j,...ring[j]])]}

// visera [canto, vuelo, color, altura si no va en el remate].
// Four corners of a volume along its longest edge, in the order of its ring.
function esquinas(ring){
 const n=ring.length,sides=ring.map((a,i)=>[a,ring[(i+1)%n]]).sort((p,q)=>largo(...q)-largo(...p)),[a,b]=sides[0],l=largo(a,b)
 const u=[(b[0]-a[0])/l,(b[1]-a[1])/l],v=[-u[1],u[0]],on=(p,d)=>p[0]*d[0]+p[1]*d[1]
 const [s,e]=[Math.min(...ring.map(p=>on(p,u))),Math.max(...ring.map(p=>on(p,u)))],[f,g]=[Math.min(...ring.map(p=>on(p,v))),Math.max(...ring.map(p=>on(p,v)))]
 const [near,far]=Math.abs(on(a,v)-f)<Math.abs(on(a,v)-g)?[f,g]:[g,f]
 const at=(p,q)=>[+(u[0]*p+v[0]*q).toFixed(2),+(u[1]*p+v[1]*q).toFixed(2)]
 return [at(s,near),at(e,near),at(e,far),at(s,far)]
}
function cochera(v,source,o){
 const {ring}=v,n=ring.length,[a,b,c,d]=esquinas(ring),base={tone:color(o.tone??'#8f9290'),ground:[],plain:true,porticoSide:true}
 ring.forEach((p,i)=>{
   const q=ring[(i+1)%n],spec={...base}
   if(!i)Object.assign(spec,{whole:firma(ring),align:p,shelter:{points:[a,d,c,b],n:o.n??Math.max(1,Math.round(largo(a,b)/(o.paso??5))),
     top:o.top??2.413,tilt:o.tilt??.213,fall:0,colour:color(o.chapa??'#5a5c5b'),metal:color(o.postes??'#6d7173')}})
   salida.push([v.bu,i,[p,q,v.levels].join('/'),source,spec])
 })
}
export function finca(cp,source,s){
 const from=salida.length,volumes=lotes.get(cp)??[],sheds=s.cocheras??{},top=Math.max(...volumes.map(v=>v.levels))
 compone(cp,source,{...s,salta:[...s.salta??[],...Object.keys(sheds).map(Number)]},{lotes,salida})
 for(const row of salida.slice(from)){
   const v=volumes.find(v=>v.bu===row[0]),own=s.vol?.[v.bu]??{},k=v.kinds[row[1]]
   const lip='visera' in own?own.visera:v.levels<top&&s.bajos&&'visera' in s.bajos?s.bajos.visera:s.visera
   if(!lip||k.c==='m'||k.c==='l'||k.from>=v.levels)continue
   const [h,out,c,y=alto(v.levels)-h]=lip,l=largo(v.ring[row[1]],v.ring[(row[1]+1)%v.ring.length])
   if(l>.7)(row[4].ledges??=[]).push([.5,+(l+2*out).toFixed(3),+y.toFixed(3),h,out,color(c)])
 }
 for(const [bu,o]of Object.entries(sheds))cochera(volumes.find(v=>v.bu===+bu),source,o)
}
export const filas=()=>salida
