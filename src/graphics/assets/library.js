import {Matrix4,Quaternion,Vector3,Euler} from 'three'

function freeze(value){
 if(value&&typeof value==='object'){
   Object.values(value).forEach(freeze)
   Object.freeze(value)
 }
 return value
}
function vector(v){return Array.isArray(v)&&v.length===3&&v.every(Number.isFinite)}
function validate(d){
 const fail=reason=>{throw Error('Asset '+d.id+' · '+reason)}
 if(!/^[a-z]+(\.[a-z][a-z0-9-]*)+$/.test(d.id)||!d.label)fail('identificador')
 if(!d.credits?.author||!d.credits.source||!d.credits.license)fail('procedencia')
 const p=d.placement
 if(!vector(p?.anchor)||!vector(p?.rotation)||!Number.isFinite(p.metresPerUnit)||p.metresPerUnit<=0)fail('anclaje')
 if(p.stretch&&(!vector(p.stretch)||p.stretch.some(x=>x<=0)))fail('ajuste de escala')
 if(d.cluster&&(!(d.cluster.span>0)||Object.values(d.bindings).some(n=>!vector(d.cluster.pivot[n]))))fail('copa')
 if(!d.collision?.owner||!d.fallback?.kind||d.lod?.at(-1)?.kind!=='existing')fail('alternativa')
 let prior=0
 for(const lod of d.lod.slice(0,-1)){
   if(!Number.isFinite(lod.distance)||lod.distance<=prior||!(lod.minPixels>=0))fail('distancia')
   if(lod.kind==='procedural'){
     if(!/^[a-z][a-z0-9-]*$/.test(lod.factory??''))fail('generador')
   }else if(lod.kind!=='model'||!lod.url?.match(/\.(glb|gltf)(?:\?|$)/i))fail('modelo')
   prior=lod.distance
 }
 if(prior){
   if(!d.node&&!Object.keys(d.bindings??{}).length)fail('piezas')
   for(const k of ['triangles','downloadBytes','residentBytes','draws']){
     const min=k==='downloadBytes'&&d.lod[0].kind==='procedural'?0:1
     if(!Number.isSafeInteger(d.budget?.[k])||d.budget[k]<min)fail('presupuesto')
   }
 }
}

// Lookups are immutable per world. Replacing a descriptor does not mutate
// another scene, and the same binding cannot accidentally own two classes.
export function library(definitions){
 const index=new Map(),parts=new Map()
 for(const item of definitions){
   const d=structuredClone(item)
   validate(d)
   if(index.has(d.id))throw Error('Identificador repetido '+d.id)
   index.set(d.id,freeze(d))
   for(const [name,node] of Object.entries(d.bindings??{})){
     if(!node||parts.has(name))throw Error('Pieza ambigua '+name)
     parts.set(name,Object.freeze({asset:d,node}))
   }
 }
 const list=Object.freeze([...index.values()])
 const get=id=>{
   if(!index.has(id))throw Error('Recurso desconocido '+id)
   return index.get(id)
 }
 return {get,list,match:name=>parts.get(name),replace(id,changes){
   const next={...get(id),...changes,id}
   return library(list.map(d=>d.id===id?next:d))
 }}
}

// Rotate and scale around the model's authoring anchor, then apply the
// existing instance transform. Euler YXZ agrees with art.Batch.
export function placementMatrix({anchor,rotation,metresPerUnit,stretch}){
 const rotationQ=new Quaternion().setFromEuler(new Euler(...rotation,'YXZ'))
 const scale=new Vector3().setScalar(metresPerUnit)
 if(stretch)scale.multiply(new Vector3(...stretch))
 return new Matrix4().compose(new Vector3(),rotationQ,scale)
   .multiply(new Matrix4().makeTranslation(...anchor.map(n=>-n)))
}
