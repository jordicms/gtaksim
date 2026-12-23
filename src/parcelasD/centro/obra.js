// Compositor de fachadas de D · centro y E · centro. Usa el del casco con el
// plano medido de cada zona y le añade lo que aquí se repite:
//   visera    losa plana volada [canto, vuelo, color, altura si no es el remate]
//   cocheras  {BU: cubierta abierta sobre postes}; con vigas, pérgola
//   suelos    [BU] que Catastro cuenta como cuerpo y es suelo: calle interior,
//             pista o piscina. Queda abierto y no se dibuja
//   deja      ['BU/cara'] conserva el frente que ya tenía esa cara
//   rumbos    {E:{a,b…}} huecos según a dónde mira la cara, para las torres
import plano from './plano.js'
import {finca as compone,leer,lienzos,color} from '../../parcelasC/casco/fachada.js'

const largo=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
const alto=n=>({1:3.5,2:6.5,3:9.7})[n]??3.1*n+.4
const firma=ring=>{const n=ring.length;return [n,...[...new Set([0,n>>2,n>>1])].flatMap(j=>[j,...ring[j]])]}

// Four corners of a volume along its longest edge, in the order of its ring.
function esquinas(ring){
 const n=ring.length,sides=ring.map((a,i)=>[a,ring[(i+1)%n]]).sort((p,q)=>largo(...q)-largo(...p)),[a,b]=sides[0],l=largo(a,b)
 const u=[(b[0]-a[0])/l,(b[1]-a[1])/l],v=[-u[1],u[0]],on=(p,d)=>p[0]*d[0]+p[1]*d[1]
 const [s,e]=[Math.min(...ring.map(p=>on(p,u))),Math.max(...ring.map(p=>on(p,u)))],[f,g]=[Math.min(...ring.map(p=>on(p,v))),Math.max(...ring.map(p=>on(p,v)))]
 const [near,far]=Math.abs(on(a,v)-f)<Math.abs(on(a,v)-g)?[f,g]:[g,f]
 const at=(p,q)=>[+(u[0]*p+v[0]*q).toFixed(2),+(u[1]*p+v[1]*q).toFixed(2)]
 return [at(s,near),at(e,near),at(e,far),at(s,far)]
}
const rosa=['N','NE','E','SE','S','SO','O','NO']
// Every face takes the text written for the nearest bearing, 46° at most.
function orienta(volumes,s){
 const caras={}
 for(const v of volumes){
   const rumbos=s.vol?.[v.bu]?.rumbos??(v.levels<Math.max(...volumes.map(v=>v.levels))?s.bajos?.rumbos:undefined)??s.rumbos
   if(!rumbos)continue
   for(const r of lienzos(v)){
     const [d,k]=Object.keys(rumbos).map(k=>[Math.abs((r.mira-rosa.indexOf(k)*45+540)%360-180),k]).sort((a,b)=>a[0]-b[0])[0]
     if(d<46&&r.c!=='m'&&r.c!=='S')caras[v.bu+'/'+r.edges[0]]=rumbos[k]
   }
 }
 return caras
}
// The game keeps one collision ring per volume. Ground gets a stub hidden
// inside a house of the same plot, and its own outline stays walkable.
function guarda(volumes){
 for(const {ring}of volumes.toSorted((a,b)=>b.levels*b.area-a.levels*a.area)){
   const [x,z]=[0,1].map(k=>+(ring.reduce((s,p)=>s+p[k],0)/ring.length).toFixed(2))
   let odd=false
   ring.forEach(([c,d],i)=>{const [e,f]=ring[(i+1)%ring.length];if(d>z!==f>z&&x<(e-c)*(z-d)/(f-d)+c)odd=!odd})
   if(odd)return {points:[[x,z],[x+.4,z],[x+.4,z+.4],[x,z+.4]],n:1,stem:.5,posts:true,top:.1}
 }
}
export function obra(plano){
const lotes=leer(plano),salida=[]
function cochera(v,source,o){
 const {ring}=v,n=ring.length,[a,b,c,d]=esquinas(ring),base={tone:color(o.tone??'#8f9290'),ground:[],plain:true,porticoSide:true}
 ring.forEach((p,i)=>{
   const q=ring[(i+1)%n],spec={...base}
   if(!i)Object.assign(spec,{whole:firma(ring),align:p,shelter:{points:[a,d,c,b],n:o.n??Math.max(1,Math.round(largo(a,b)/(o.paso??5))),
     top:o.top??2.413,tilt:o.tilt??(o.vigas?0:.213),fall:0,colour:color(o.chapa??'#5a5c5b'),metal:color(o.postes??'#6d7173'),...(o.vigas&&{rafters:o.vigas})}})
   if(!i&&o.suelo)spec.shelter=o.suelo
   salida.push([v.bu,i,[p,q,v.levels].join('/'),source,spec])
 })
}
function finca(cp,source,s){
 const from=salida.length,volumes=lotes.get(cp)??[],sheds={...s.cocheras,...Object.fromEntries((s.suelos??[]).map(bu=>[bu,{suelo:guarda(volumes.filter(v=>!s.suelos.includes(v.bu)&&!s.cocheras?.[v.bu]))}]))},top=Math.max(...volumes.map(v=>v.levels))
 compone(cp,source,{...s,caras:{...orienta(volumes,s),...s.caras},salta:[...s.salta??[],...Object.keys(sheds).map(Number)]},{lotes,salida})
 for(const row of salida.slice(from)){
   const v=volumes.find(v=>v.bu===row[0]),own=s.vol?.[v.bu]??{},k=v.kinds[row[1]]
   const lip='visera' in own?own.visera:v.levels<top&&s.bajos&&'visera' in s.bajos?s.bajos.visera:s.visera
   if(!lip||k.c==='m'||k.c==='l'||k.from>=v.levels)continue
   const [h,out,c,y=alto(v.levels)-h]=lip,l=largo(v.ring[row[1]],v.ring[(row[1]+1)%v.ring.length])
   if(l>.7)(row[4].ledges??=[]).push([.5,+(l+2*out).toFixed(3),+y.toFixed(3),h,out,color(c)])
 }
 for(let i=salida.length-1;i>=from;i--)if(s.deja?.includes(salida[i][0]+'/'+salida[i][1]))salida.splice(i,1)
 for(const [bu,o]of Object.entries(sheds))cochera(volumes.find(v=>v.bu===+bu),source,o)
}
 return {lotes,finca,filas:()=>salida}
}
export const {finca,filas}=obra(plano)
