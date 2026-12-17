import * as T from 'three'
import {collection,wheelNames} from '../../../src/graphics/assets/collection.js'
import {decodeModel,disposeModel} from '../../../src/graphics/assets/models.js'
import {MeshoptEncoder} from './meshopt.mjs'

// A wheel receives its own pivot. All other rigid objects can share draws
// within surface classes. The original GLB is never mutated or overwritten.
function wheelOf(mesh){
 for(let node=mesh;node;node=node.parent)if(wheelNames.includes(node.name))return node
}
function group(key,material,wheel){
 if(wheel)return wheel.name
 const n=material.name
 if(collection[key].group==='vehicle'){
   if(n.startsWith('paint_')&&!(key==='suv'&&n.startsWith('paint_negro')))return 'paint'
   if(material.transparent)return 'glass'
   return 'trim'
 }
 if(/bark/.test(n))return 'trunk'
 if(/frond|needles|tuft|leav|leaf|fruit|flower/.test(n))return 'foliage'
 if(n.startsWith('wood'))return 'teak'
 if(n.startsWith('lamp_glass'))return 'lantern'
 return 'finish'
}

// Fourth byte stores relative radiance. IDs 1–4 and 11 are electrical channels.
// 5–8 mark textile, trunk, living leaf and dry leaf. 9 is a lamp diffuser.
function channel(n){
 if(/^headlight|^drl/.test(n))return 1
 if(n.startsWith('taillight_')&&!n.includes('dark'))return 2
 if(n.startsWith('indicator_'))return 3
 if(/^taxi(sign|_green)/.test(n))return 4
 if(n.startsWith('parasol_stripe'))return 5
 if(n.includes('bark'))return 6
 if(n.includes('dry'))return 8
 if(/frond|needles|tuft|leav|leaf|fruit|flower/.test(n))return 7
 if(n.startsWith('lamp_glass'))return 9
 if(n.startsWith('straw'))return 10
 if(n.startsWith('reverse_lamp'))return 11
 return 0
}

const unitByte=v=>Math.min(255,Math.max(0,Math.round(v*255)))
function start(name,origin,mat){
 const glass=name==='glass',paint=name==='paint'
 const material={
   name:name.startsWith('wheel_')?'wheel':name,
   pbrMetallicRoughness:{
     baseColorFactor:[...(paint||glass?mat.color.toArray():[1,1,1]),glass?mat.opacity:1],
     metallicFactor:paint||glass?mat.metalness:0,
     roughnessFactor:paint||glass?mat.roughness:.65
   }
 }
 if(paint)material.extensions={KHR_materials_clearcoat:{clearcoatFactor:.76,clearcoatRoughnessFactor:.13}}
 if(glass)material.alphaMode='BLEND'
 return {name,origin,material,positions:[],normals:[],colors:[],params:[],index:[]}
}

// Roll a polygonal tire onto one vertex. A translation would lower the
// body and displace the wheel hubs when changing levels of detail.
function contactRotation(wheel,origin){
 const p=new T.Vector3()
 let radius=0,angle=0
 wheel.traverse(m=>{
   if(!m.isMesh)return
   const a=m.geometry.attributes.position
   for(let i=0;i<a.count;i++){
     p.fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld).sub(origin)
     const d=Math.hypot(p.y,p.z),theta=Math.atan2(p.z,-p.y)
     if(d>radius+.0001||Math.abs(d-radius)<.0001&&Math.abs(theta)<Math.abs(angle)){
       radius=d;angle=theta
     }
   }
 })
 return angle
}

function compact(part){
 const {positions,normals,colors,params,index}=part
 const ids=Uint32Array.from(index)
 const [order,count]=MeshoptEncoder.reorderMesh(ids,true,true)
 if(count>65535)throw Error('Demasiados vértices en una primitiva')
 const scale=Math.max(.125,Math.ceil(positions.reduce((n,x)=>Math.max(n,Math.abs(x)),0)*8)/8)
 const pos=new Int16Array(4*count),normal=new Int8Array(4*count),surface=new Uint8Array(8*count)
 const min=[32767,32767,32767],max=[-32767,-32767,-32767]
 for(let i=0;i<order.length;i++){
   const j=order[i]
   if(j===0xffffffff)continue
   for(let k=0;k<3;k++){
     const x=Math.round(32767*positions[i*3+k]/scale)
     min[k]=Math.min(min[k],x);max[k]=Math.max(max[k],x)
     pos[j*4+k]=x
     normal[j*4+k]=Math.round(127*normals[i*3+k])
     surface[j*8+k]=colors[i*3+k]
   }
   for(let k=0;k<4;k++)surface[j*8+4+k]=params[i*4+k]
 }
 return {name:part.name,material:part.material,origin:part.origin.toArray(),scale,count,min,max,
   position:pos,normal,surface,index:new Uint16Array(ids)}
}

export async function makeParts({key,style,raw}){
 if(style==='toon')throw Error('Cartoon reservado')
 const model=await decodeModel({bytes:raw.slice().buffer,offline:true})
 const parts=new Map(),hubs=new Map()
 try{
   const {scene}=model
   scene.updateMatrixWorld(true)
   const bottom=new T.Box3().setFromObject(scene,true).min.y
   const p=new T.Vector3(),n=new T.Vector3(),normalMatrix=new T.Matrix3()
   scene.traverse(m=>{
     if(!m.isMesh)return
     if(m.isSkinnedMesh||m.morphTargetInfluences||m.isInstancedMesh||model.animations.length)throw Error('Se requiere una escena rígida')
     const wheel=wheelOf(m)
     if(wheel&&!hubs.has(wheel)){
       const center=wheel.getWorldPosition(new T.Vector3())
       hubs.set(wheel,{center,axis:new T.Matrix4().makeRotationX(style==='low'?contactRotation(wheel,center):0)})
     }
     const hub=hubs.get(wheel)
     const mat=m.material
     if(mat.map||mat.normalMap||mat.roughnessMap||mat.metalnessMap||mat.aoMap)throw Error('No descartar mapas PBR')
     const name=group(key,mat,wheel)
     if(!parts.has(name))parts.set(name,start(name,hub?.center??new T.Vector3(),mat))
     const out=parts.get(name)
     out.material.doubleSided=!!out.material.doubleSided||mat.side===T.DoubleSide
     const {position,normal}=m.geometry.attributes
     if(!normal||!position)throw Error('Faltan posiciones o normales')
     const first=out.positions.length/3
     normalMatrix.getNormalMatrix(m.matrixWorld)
     const code=channel(mat.name)
     const tint=name==='glass'||name==='paint'?[255,255,255]:mat.color.toArray().map(unitByte)
     const light=mat.emissiveIntensity*Math.max(...mat.emissive.toArray())
     const properties=[unitByte(mat.roughness),unitByte(mat.metalness),code,unitByte(light/4)]
     for(let i=0;i<position.count;i++){
       p.fromBufferAttribute(position,i).applyMatrix4(m.matrixWorld).sub(out.origin)
       n.fromBufferAttribute(normal,i).applyNormalMatrix(normalMatrix)
       if(hub){p.applyMatrix4(hub.axis);n.transformDirection(hub.axis)}
       // Preserve seat and tabletop. Only shorten the projecting feet.
       if(key==='mesa_picnic'&&p.y<.38)p.y=(p.y-bottom)*.38/(.38-bottom)
       out.positions.push(p.x,p.y,p.z)
       out.normals.push(n.x,n.y,n.z)
       out.colors.push(...tint);out.params.push(...properties)
     }
     const idx=m.geometry.index
     for(let i=0;i<(idx?.count??position.count);i++)out.index.push(first+(idx?idx.getX(i):i))
   })
   if(collection[key].group==='vehicle'&&hubs.size!==4)throw Error('Bujes incompletos '+key)
   return [...parts.values()].map(compact)
 }finally{disposeModel(model)}
}
