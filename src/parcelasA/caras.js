import {pregunta} from '../trazado/cinta.js'
import {surveyedFaces} from './alzados.js'
import {corte52} from './corte52.js'
import {lee} from './tabla.js'

// La tabla de caras se fabrica al compilar (scripts/caras.mjs) y el juego la lee ya
// hecha: fabricarla en el teléfono costaba cientos de megas al abrir. La marca de una
// cara que cuadra con el mapa no viaja: se saca de él.
export function ponCaras(bytes,buildings){
 if(surveyedFaces.length)return
 lee(bytes,surveyedFaces)
 for(const f of surveyedFaces)f[2]??=edgeId(buildings[f[0]],f[1])
}
// Con la ciudad montada ya nadie recorre la tabla: cada edificio guarda sus caras.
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
export function elevations(buildings,joints){
 const joined=validCorte(buildings)
 const map=new Map(),faces=new Map()
 // Una cara igual en veinte paños es un solo objeto. Nadie la modifica.
 const face=(spec,source)=>{
   if(!faces.has(spec))faces.set(spec,new Map())
   const known=faces.get(spec)
   if(!known.has(source))known.set(source,{...spec,source})
   return known.get(source)
 }
 for(const [id,i,mark,source,spec] of surveyedFaces){
   const b=buildings[id]
   if(!matches(b,i,mark,spec)||spec.joint&&!joined)continue
   if(spec.align&&joints)joints.set(b,spec.align)
   if(spec.whole){
     const faces={},continuation=spec.rest?{...spec.rest,source}:{source,ground:[],plain:true,continuation:true}
     for(let j=0;j<b.p.length;j++)faces[j]=continuation
     map.set(b,faces)
   }
   if(!map.has(b))map.set(b,{})
   map.get(b)[i]=face(spec,source)
 }
 return map
}
