// Release GPU copies only: the canvas, labels, UVs and map state remain
// intact. On the next visit Three uploads the same pixels on first use.
// Shared roofs and walls may already have left the current frustum.
export function releaseAtlases(scene,renderer){
 const maps=new Set(),seen=new Set()
 const properties=renderer?.properties
 function consider(map){
   if(!map?.isCanvasTexture||map.isRenderTargetTexture||map.version===0)return
   // Mirar la imagen de una lámina ya suelta la volvería a pintar.
   const image=map.userData.puntos===undefined&&map.image
   if((map.userData.puntos??(image?image.width*image.height:0))>=1024**2)maps.add(map)
 }
 function remember(material){
   if(!material||seen.has(material))return
   seen.add(material)
   consider(material.map)
   // The optional Three r182 cache also holds generated flight and
   // storefront atlases supplied to onBeforeCompile. Never modify it.
   const uniforms=material.uniforms??(properties?.has?.(material)?properties.get(material).uniforms:null)
   if(uniforms)for(const u of Object.values(uniforms))consider(u?.value)
 }
 scene.traverse(m=>{
   if(Array.isArray(m.material))m.material.forEach(remember)
   else remember(m.material)
 })
 for(const texture of maps)texture.dispose()
 return maps.size
}

export function releaseShadow(sun){
 sun.shadow.map?.dispose()
 sun.shadow.map=null
 sun.shadow.needsUpdate=true
}
