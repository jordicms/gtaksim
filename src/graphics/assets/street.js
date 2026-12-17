import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {bin} from './furniture.js'
import {palmTrunk} from '../vegetation/palm.js'
import {avenueLeaf} from '../vegetation/palmLod.js'
import {disposeModel} from './models.js'

// Keep the hood and footprint of the original bin. Bake the metal and
// wood settings in the same format as v2, so the four finishes draw once.
export function streetBin(){
 const base=bin('street'),pieces=[]
 for(const {geometry,material} of base.children){
   geometry.deleteAttribute('uv')
   const count=geometry.attributes.position.count
   const values=new Uint8Array(4*count)
   for(let i=0;i<count;i++){
     values[i*4]=Math.round(255*material.roughness)
     values[i*4+1]=Math.round(255*material.metalness)
     values[i*4+2]=material.name==='teak'?12:0
   }
   geometry.setAttribute('_brisa',new T.Uint8BufferAttribute(values,4,true))
   pieces.push(geometry)
 }
 const merged=mergeGeometries(pieces)
 disposeModel({scene:base})
 const m=new T.MeshStandardMaterial({name:'slatted',vertexColors:true,roughness:.65})
 const mesh=new T.Mesh(merged,m)
 mesh.name='Papelera'
 return mesh
}
export function streetModel(kind){
 const scene=new T.Group()
 if(kind==='coast-bin')scene.add(streetBin())
 else if(kind==='avenue-palm')scene.add(palmTrunk(),avenueLeaf())
 else throw Error('Modelo urbano desconocido '+kind)
 return {scene,animations:[]}
}
