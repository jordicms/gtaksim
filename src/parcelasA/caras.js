import {pregunta} from '../trazado/cinta.js'
import {surveyedFaces} from './alzados.js'
import {corte52} from './corte52.js'

// La tabla de caras se fabrica al compilar (scripts/caras.mjs) y el juego la lee ya
// hecha: fabricarla en el teléfono costaba cientos de megas al abrir. La marca de una
// cara que cuadra con el mapa no viaja: se saca de él.
export function ponCaras(bytes,buildings){
 if(!surveyedFaces.length)surveyedFaces.pon(bytes,(id,i)=>edgeId(buildings[id],i))
}
// Con la ciudad montada ya nadie recorre la tabla: solo se saca cada edificio al hacer falta.
export const sueltaCaras=()=>{surveyedFaces.length=0}
export function edgeId({p,levels},i){
 return [p[i],p[(i+1)%p.length],levels].join('/')
}
// Only combine surveyed adjoining rings if every signature still matches.
// A missing wing must never leave a floating slab or a phantom obstacle.
export function validCorte(buildings){
 return corte52.every(([id,i,key,,f])=>!f.joint||buildings[id]&&edgeId(buildings[id],i)===key)
}
// A curved perimeter may include over a hundred very short chords.
// Pin the whole ring to separated survey vertices before replacing any
// edge, including in the collision plan of its open ground floor.
export const matches=(b,i,key,spec)=>!!b&&pregunta(b.p[0][0],i,()=>coincide(b,i,key,spec))
function coincide(b,i,key,{whole}){
 if(edgeId(b,i)!==key)return false
 if(!whole)return true
 if(b.p.length!==whole[0])return false
 for(let j=1;j<whole.length;j+=3){
   const q=b.p[whole[j]]
   if(!q||q[0]!==whole[j+1]||q[1]!==whole[j+2])return false
 }
 return true
}
// En el juego, las caras de un edificio se sacan de la tabla cada vez que se piden: son de
// solo lectura y solo se guardan las de lo que está montado.
class Alzados extends Map{
 constructor(tabla){super();this.tabla=tabla;this.sigue=new Int32Array(tabla.altas).fill(-1)}
 // Las filas de un edificio van enlazadas, de la primera a la última.
 apunta(b,j){const f=super.get(b);if(f){this.sigue[f.ultima]=j;f.ultima=j}else super.set(b,{primera:j,ultima:j,enlace:true})}
 get(b){
   const f=super.get(b)
   if(!f?.enlace)return f
   const hechos=new Map(),face=unaPorCara();let caras={}
   for(let j=f.primera;j>=0;j=this.sigue[j])caras=pon(caras,b,this.tabla.valor(j,1),this.tabla.valor(j,3),this.tabla.valor(j,4,hechos),face)
   return caras
 }
}
// Una cara igual en veinte paños es un solo objeto. Nadie la modifica.
function unaPorCara(){
 const faces=new Map()
 return (spec,source)=>{
   if(!faces.has(spec))faces.set(spec,new Map())
   const known=faces.get(spec)
   if(!known.has(source))known.set(source,{...spec,source})
   return known.get(source)
 }
}
// La cara `i` del edificio, sobre las que ya tiene. `whole` empieza el edificio de nuevo.
function pon(caras,b,i,source,spec,face){
 if(spec.whole){
   const continuation=spec.rest?{...spec.rest,source}:{source,ground:[],plain:true,continuation:true}
   caras={};for(let j=0;j<b.p.length;j++)caras[j]=continuation
 }
 caras[i]=face(spec,source)
 return caras
}
export function elevations(buildings,joints,filas=surveyedFaces){
 const joined=validCorte(buildings)
 const map=filas.tabla?new Alzados(filas.tabla):new Map(),face=unaPorCara()
 for(const [id,i,mark,source,spec,j] of filas){
   const b=buildings[id]
   if(!matches(b,i,mark,spec)||spec.joint&&!joined)continue
   if(spec.align&&joints)joints.set(b,spec.align)
   if(filas.tabla)map.apunta(b,j)
   else map.set(b,pon(map.get(b)??{},b,i,source,spec,face))
 }
 return map
}
