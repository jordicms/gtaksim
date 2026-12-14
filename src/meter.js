// Count complete frame intervals while 3D is actually running. Neither asset
// loading, a menu, nor a hidden tab contributes seconds to the next reading.
export function frameCounter(){
 let before,count=0
 return (now,running)=>{
   if(!running){
     before=undefined;count=0
     return
   }
   if(before===undefined){before=now;return}
   count++
   const elapsed=now-before
   if(elapsed<1500)return
   const fps=Math.round(1000*count/elapsed)
   before=now;count=0
   return fps
 }
}

export function meterLabel(fps,view){
 const stats=view.stream.stats(),n=stats.queued+stats.pending+stats.waiting
 const count=(value,word)=>value+' '+word+(value===1?'':'s')
 return [fps+' FPS',count(view.renderer.info.render.calls,'llamada'),
   stats.blocks+(stats.blocks===1?' sector':' sectores'),count(stats.resident,'edificio'),
   count(n,'pendiente'),'LOD '+stats.lod.join('/'),stats.worker?'Worker':'Local',view.format,
   count(stats.downloads??0,'descarga'),(stats.hits??0)+' caché',count(stats.misses??0,'fallo')
 ].join(' · ')
}
