import {packSurface} from './packSurface.js'
import * as T from 'three'
import {makeTiles} from './parcelasA/azulejos.js'
import {Batch,box} from './art.js'
import {recipe,STRIDE} from './blocks.js'
import {distantFronts} from './horizon.js'
import {jobs} from './jobs.js'
import {localFiles} from './files.js'

function attributes(data,small){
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
 const pool=jobs(source)
 const files=manifest?localFiles(manifest,base,null,fetch,small?1:4):null
 let waiting=0,revision=0
 const states=new Set()
 function sector(root,group,x,z,id){
   const spec=recipe(group,x,z,height,edge,fronts)
   const state={lod:-1}
   states.add(state)
   let shellJob,detailJob,level,parts=[],extra=[],hasDetail=false
   function install(packet,far){
     for(const m of parts)drop(m)
     parts=[]
     for(const [name,data] of Object.entries(packet)){
       if(!data)continue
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
       const m=new T.Mesh(attributes(data,small),mat)
       m.castShadow=!far;m.receiveShadow=!far
       parts.push(m);root.add(m)
     }
     state.lod=far?2:hasDetail?0:1
     revision++
   }
   function installDetail(data){
     const batch=new Batch({add(m){m.computeBoundingSphere();extra.push(m);root.add(m)}},64)
     for(let i=0;i<data.length;i+=STRIDE){
       batch.add(data[i]?props.Balcon:box,...data.subarray(i+1,i+STRIDE))
     }
     batch.flush();hasDetail=true
     state.lod=0;revision++
   }
   function more(){
     detailJob=new AbortController()
     const {signal}=detailJob
     const accept=data=>{if(!signal.aborted)installDetail(data)}
     const generate=()=>{if(!signal.aborted)pool.run('details',spec,signal,accept,true)}
     if(!files)return generate()
     waiting++
     files.load(id,signal).then(data=>accept(data||new Float32Array()),()=>{
       if(!signal.aborted){files.counters.misses++;generate()}
     }).finally(()=>waiting--)
   }
   function clearDetail(){
     detailJob?.abort();detailJob=null
     for(const m of extra)drop(m)
     extra=[];hasDetail=false
     if(state.lod===0)state.lod=1
   }
   function update(d,r){
     const far=d>r.draw*.65+(level==='shell'?32:0)
     const next=far?'skyline':'shell'
     if(spec.group.length&&(level!==next||(!parts.length&&d<105))){
       shellJob?.abort()
       shellJob=new AbortController()
       level=next
       pool.run(next,spec,shellJob.signal,p=>install(p,far),d<105)
     }
     if(spec.group.length&&d<r.detail+42&&!detailJob)more()
     else if(d>r.detail+94&&detailJob)clearDetail()
   }
   function retire(){
     shellJob?.abort()
     detailJob?.abort()
     states.delete(state)
   }
   return {update,retire,installed:()=>parts.length>0}
 }
 function stats(){
   const lod=[0,0,0]
   for(const s of states)if(s.lod>=0)lod[s.lod]++
   return {...pool.counters,...files?.counters,io:files?.stats(),waiting,pending:pool.pending(),lod,revision}
 }
 return {sector,stats,dispose(){pool.dispose();tiles?.dispose()}}
}
