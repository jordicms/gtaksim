// Nearest-rank percentiles. Keep genuine stalls, including the slowest sample.
export function distribution(values){
 if(!values.length||values.some(v=>!Number.isFinite(v)))throw Error('Serie ausente o inválida')
 const sorted=values.slice().sort((a,b)=>a-b)
 const at=q=>+sorted[Math.ceil(q*sorted.length)-1].toFixed(3)
 return {median:at(.5),p95:at(.95),p99:at(.99),max:at(1)}
}

export function summarize(frames){
 const ms=frames.map(f=>f.ms)
 if(ms.some(v=>v<=0))throw Error('Reloj no monótono')
 return {n:frames.length,ms:distribution(ms),
   fps:+(1000*ms.length/ms.reduce((a,b)=>a+b,0)).toFixed(2),
   fpsDistribution:distribution(ms.map(t=>1000/t)),
   calls:distribution(frames.map(f=>f.calls)),
   triangles:distribution(frames.map(f=>f.triangles))}
}

// Three resets info after shadows and between render targets. Collect the
// deltas on both sides of each reset without changing the engine's counters.
export function countPasses(info){
 const original=info.reset
 let beforeCalls=info.render.calls,beforeTriangles=info.render.triangles
 let calls=0,triangles=0
 function flush(){
   calls+=info.render.calls-beforeCalls
   triangles+=info.render.triangles-beforeTriangles
 }
 info.reset=function(){
   flush()
   original.call(info)
   beforeCalls=beforeTriangles=0
 }
 return {
   take(){
     flush()
     const result={calls,triangles}
     beforeCalls=info.render.calls;beforeTriangles=info.render.triangles
     calls=triangles=0
     return result
   },
   dispose(){info.reset=original}
 }
}

// Distinguish shared CPU storage (a backing buffer once) from separate GPU
// uploads. Include interleaved, skinned, morph and instance attributes.
export function geometryBytes(root){
 const buffers=new Set()
 let bytes=0
 function add(a){
   const buffer=(a?.data??a)?.array?.buffer
   if(!buffer||buffers.has(buffer))return
   buffers.add(buffer);bytes+=buffer.byteLength
 }
 root.traverse(m=>{
   if(!m.geometry)return
   for(const a of Object.values(m.geometry.attributes))add(a)
   for(const list of Object.values(m.geometry.morphAttributes??{}))for(const a of list)add(a)
   add(m.geometry.index);add(m.instanceMatrix);add(m.instanceColor)
 })
 return bytes
}

export function mipBytes(width,height,depth,levels,bpp){
 let total=0
 for(let i=0;i<levels;i++){
   total+=bpp===.5?Math.ceil(width/4)*Math.ceil(height/4)*8*depth:width*height*depth*bpp
   width=Math.max(1,width>>1);height=Math.max(1,height>>1)
 }
 return total
}
