import {mipBytes} from './metrics.js'

// Test-only estimate of requested WebGL storage. Avoid getParameter inside
// upload loops, retaining handles or counting the same reallocation twice.
export function observeStorage(gl){
 const stores=new Map(),refs=new WeakMap(),bindings=new Map(),unknown=new Set()
 let unit=0
 gl.canvas?.addEventListener?.('webglcontextlost',()=>{stores.clear();bindings.clear();unknown.clear();unit=0})
 function hook(name,observe){
   const original=gl[name]
   gl[name]=function(...args){
     const result=original.apply(gl,args)
     observe(...args)
     return result
   }
 }
 function set(object,kind,size,key=0){
   if(!object)return
   let ref=refs.get(object)
   if(!ref){ref=new WeakRef(object);refs.set(object,ref)}
   if(!stores.has(ref))stores.set(ref,{kind,parts:new Map()})
   stores.get(ref).parts.set(key,size)
 }
 function forget(o){stores.delete(refs.get(o))}
 function bytes(format){
   switch(format){
    case gl.RED:case gl.R8:return 1
    case gl.R16F:case gl.RG8:case gl.DEPTH_COMPONENT16:return 2
    case gl.RGB:case gl.RGB8:case gl.SRGB8:return 3
    case gl.RGBA16F:case gl.RG32F:case gl.DEPTH32F_STENCIL8:return 8
    case gl.RGBA32F:return 16
    case 0x83f0:case 0x83f1:return .5 // BC1
    case gl.RGBA:case gl.RGBA8:case gl.SRGB8_ALPHA8:case gl.RG16F:case gl.R32F:
    case gl.DEPTH_COMPONENT24:case gl.DEPTH_COMPONENT32F:case gl.DEPTH24_STENCIL8:return 4
    default:unknown.add(format);return 4
   }
 }
 // ELEMENT_ARRAY_BUFFER is VAO state. Three explicitly binds it before upload.
 hook('bindBuffer',(target,o)=>bindings.set(target,o))
 hook('bufferData',(target,data,usage,offset=0,length)=>{
   const size=typeof data==='number'?data:length?length*data.BYTES_PER_ELEMENT:
     data.byteLength-offset*(data.BYTES_PER_ELEMENT||1)
   set(bindings.get(target),'buffers',size)
 })
 hook('deleteBuffer',forget)
 hook('bindRenderbuffer',(target,o)=>bindings.set(target,o))
 hook('renderbufferStorage',(target,f,w,h)=>set(bindings.get(target),'renderbuffers',bytes(f)*w*h))
 hook('renderbufferStorageMultisample',(target,s,f,w,h)=>set(bindings.get(target),'renderbuffers',bytes(f)*w*h*Math.max(1,s)))
 hook('deleteRenderbuffer',forget)
 hook('activeTexture',n=>{unit=n-gl.TEXTURE0})
 const cube=t=>t>=gl.TEXTURE_CUBE_MAP_POSITIVE_X&&t<=gl.TEXTURE_CUBE_MAP_NEGATIVE_Z
 const slot=t=>unit*65536+(cube(t)?gl.TEXTURE_CUBE_MAP:t)
 hook('bindTexture',(t,o)=>bindings.set(slot(t),o))
 hook('texStorage2D',(t,n,f,w,h)=>set(bindings.get(slot(t)),'textures',mipBytes(w,h,t===gl.TEXTURE_CUBE_MAP?6:1,n,bytes(f))))
 hook('texStorage3D',(t,n,f,w,h,d)=>set(bindings.get(slot(t)),'textures',mipBytes(w,h,d,n,bytes(f))))
 hook('texImage2D',(t,l,f,...args)=>{
   const [w,h]=args.length===3?[args[2]?.width,args[2]?.height]:args
   if(w&&h)set(bindings.get(slot(t)),'textures',bytes(f)*w*h,t*32+l)
 })
 hook('compressedTexImage2D',(t,l,f,w,h,b,data)=>set(bindings.get(slot(t)),'textures',data.byteLength??data,t*32+l))
 hook('deleteTexture',forget)
 return ()=>{
   const totals={buffers:0,textures:0,renderbuffers:0,unknownFormats:[...unknown]}
   for(const [ref,{kind,parts}] of stores){
     if(!ref.deref()){stores.delete(ref);continue}
     for(const size of parts.values())totals[kind]+=size
   }
   totals.total=totals.buffers+totals.textures+totals.renderbuffers
   return totals
 }
}
