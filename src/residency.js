import {vivero} from './acabado/piloto/zona.js'
import {descompacta,packSurface} from './packSurface.js'
import * as T from 'three'
import {makeTiles} from './parcelasA/azulejos.js'
import {detailMaterials,sectorDetails} from './sectorDetails.js'
import {recipe} from './blocks.js'
import {distantFronts} from './horizon.js'
import {jobs} from './jobs.js'
import {trabajador} from './trabajador.js'
import {localFiles} from './files.js'

function attributes(data,small){
 if(data.piezas)return descompacta(data)
 const g=new T.BufferGeometry()
 for(const [name,array] of Object.entries(data))g.setAttribute(name,new T.BufferAttribute(array,name==='uv'?2:3))
 if(small)packSurface(g)
 g.computeBoundingSphere()
 return g
}
function drop(mesh){
 mesh.removeFromParent()
 if(mesh.isInstancedMesh)mesh.dispose()
 else mesh.geometry.dispose()
 if(!mesh.material.userData.sharedBlock)mesh.material.dispose()
}

export function residency({props,height,edge,wallMap,materials,source,manifest,base,fronts,townMap,shopMap,small=false}){
 // Atlas compartido de carpinterías caladas. Se libera con la residencia.
 let tiles
 // `pasos=no` en la dirección hace todo el montaje en el hilo del juego, como antes.
 const aparte=new URLSearchParams(globalThis.location?.search).get('pasos')!=='no',pool=jobs(source,undefined,small&&aparte)
 if(pool.counters.worker&&aparte){
   const nadie=new AbortController().signal
   trabajador.pide=(op,receta,listo,prisa=false)=>pool.run(op,receta,nadie,listo,prisa)
 }
 const plain=detailMaterials()
 const wallMaterials=new Map()
 function getMaterial(name,far){
   const key=far?'skyline':name
   if(wallMaterials.has(key))return wallMaterials.get(key)
   const mat=name==='tops'?new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}):
     new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,map:name==='town'?townMap:name==='shops'?shopMap:wallMap,roughness:.88})
   if(far)mat.onBeforeCompile=distantFronts
   else if(name==='tops'&&materials.coating)mat.onBeforeCompile=materials.coating
   if(name==='skin')mat.onBeforeCompile=materials.building
   if(name==='town')mat.onBeforeCompile=materials.town
   if(name==='carpentry'){
     mat.map=tiles??=makeTiles()
     mat.alphaTest=.2
     mat.onBeforeCompile=materials.pierced
   }
   if(name==='shops')mat.onBeforeCompile=materials.retail
   mat.userData.sharedBlock=true
   wallMaterials.set(key,mat)
   return mat
 }
 const files=manifest?localFiles(manifest,base,null,fetch,small?1:4):null
 let waiting=0,revision=0
 const states=new Set()
 function sector(root,group,x,z,id){
   const spec=recipe(group,x,z,height,edge,fronts)
   const soltar=vivero.levantar?.(spec.group,group)
   const state={lod:-1}
   states.add(state)
   let shellJob,detailJob,level,parts=[],extra=[],hasDetail=false
   function install(packet,far){
     for(const m of parts)drop(m)
     parts=[]
     for(const [name,data] of Object.entries(packet)){
       if(!data)continue
       const mat=getMaterial(name,far)
       const m=new T.Mesh(attributes(data,small),mat)
       m.castShadow=!far;m.receiveShadow=!far
       parts.push(m);root.add(m)
     }
     state.lod=far?2:hasDetail?0:1
     revision++
   }
   function installDetail(data){
     sectorDetails(data,props.Balcon,plain,m=>{m.computeBoundingSphere();extra.push(m);root.add(m)})
     hasDetail=true
     state.lod=0;revision++
   }
   function more(){
     detailJob=new AbortController()
     const {signal}=detailJob
     const accept=data=>{if(!signal.aborted)installDetail(data)}
     const generate=()=>{if(!signal.aborted)pool.run('details',spec,signal,accept,true)}
     if(!files)return generate()
     waiting++
     files.load(id,signal).then(data=>accept(data||new Float32Array()),error=>{
       if(!signal.aborted){
         files.counters.misses++;generate()
         globalThis.brisaAlerts?.sector?.(id,error)
       }
     }).finally(()=>waiting--)
   }
   function clearDetail(){
     detailJob?.abort();detailJob=null
     for(const m of extra)drop(m)
     extra=[];hasDetail=false
     if(state.lod===0)state.lod=1
   }
   // `calma`: todavía no se dibuja, así que nada corre prisa.
   function update(d,r,calma=false){
     const far=d>r.draw*.65+(level==='shell'?32:0)
     const next=far?'skyline':'shell'
     if(spec.group.length&&(level!==next||(!calma&&state.lod<0&&d<105))){
       shellJob?.abort()
       shellJob=new AbortController()
       level=next
       pool.run(next,spec,shellJob.signal,p=>install(p,far),!calma&&d<105)
     }
     if(spec.group.length&&d<r.detail+42&&!detailJob)more()
     else if(d>r.detail+94&&detailJob)clearDetail()
   }
   function retire(){
     if(!states.delete(state))return
     shellJob?.abort()
     detailJob?.abort()
     soltar?.()
   }
   return {update,retire,installed:()=>parts.length>0,
     // Las paredes puestas y, de cerca, también verjas y balcones.
     ready:near=>!spec.group.length||parts.length>0&&(!near||hasDetail)}
 }
 function stats(){
   const lod=[0,0,0]
   for(const s of states)if(s.lod>=0)lod[s.lod]++
   return {...pool.counters,...files?.counters,io:files?.stats(),waiting,pending:pool.pending(),lod,revision}
 }
 return {sector,stats,dispose(){
   pool.dispose();trabajador.pide=null;tiles?.dispose()
   for(const mat of [...plain,...wallMaterials.values()])mat.dispose()
   wallMaterials.clear()
 }}
}
