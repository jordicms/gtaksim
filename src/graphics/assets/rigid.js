import {placementMatrix} from './catalog.js'

// The full scene stays intact. Only the instancing path flattens transforms,
// with one draw per primitive and all the original vertex attributes.
export function rigidParts(model,asset,node){
 const root=model.scene.getObjectByName(node)
 if(!root)throw Error('Falta la pieza '+node)
 if(model.animations?.length)throw Error('Las animaciones requieren instantiate()')
 const basis=placementMatrix(asset.placement),parts=[]
 root.updateWorldMatrix(true,true)
 root.traverseVisible(o=>{
   if(!o.isMesh)return
   if(o.isSkinnedMesh||o.morphTargetInfluences||o.isInstancedMesh)throw Error('La pieza no es rígida')
   parts.push({name:o.name,geometry:o.geometry,material:o.material,local:basis.clone().multiply(o.matrixWorld)})
 })
 if(!parts.length)throw Error('Pieza vacía '+node)
 return parts
}
