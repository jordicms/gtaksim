// Three's Material.clone() omits custom onBeforeCompile callbacks. Preserve
// the previous shader and its cache key, then apply deterministic extensions.
export function extend(material,key,patch){
 const before=material.onBeforeCompile
 const base=material.customProgramCacheKey()
 material.customProgramCacheKey=()=>base+'|brisa:'+key
 material.onBeforeCompile=function(shader,renderer){
   before.call(this,shader,renderer)
   patch(shader,renderer)
 }
 material.needsUpdate=true
 return material
}
export function derived(source){
 const copy=source.clone()
 copy.onBeforeCompile=source.onBeforeCompile
 const key=source.customProgramCacheKey()
 copy.customProgramCacheKey=()=>key
 return copy
}
export function inject(source,anchor,code){
 const offset=source.indexOf(anchor)
 if(offset<0)throw Error('Falta el punto de shader '+anchor)
 const end=offset+anchor.length
 return source.slice(0,end)+'\n'+code+'\n'+source.slice(end)
}
