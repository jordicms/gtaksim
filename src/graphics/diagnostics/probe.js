import {gotoScene} from './scenes.js'
import {countPasses,geometryBytes} from './metrics.js'

export function probe(view,s,storage,visit,sectorTimes){
 const {renderer,stream}=view,gl=renderer.getContext(),canvas=renderer.domElement
 const count=countPasses(renderer.info)
 const gpu=gl.getExtension('WEBGL_debug_renderer_info')
 let pending
 const position=()=>({p:[...s.player()],time:s.time,speed:s.speed,altitude:s.flight?.h})
 function frame(now){
   const work=count.take()
   if(!pending)return
   const run=pending
   if(!run.ready){
     const q=stream.stats()
     const assets=view.graphicsStats?.()
     if(assets?.errors.length)throw Error(assets.errors.join(' · '))
     if(assets?.pending||q.pending+q.queued+q.waiting||canvas.dataset.materials==='loading'||
        (s.flight&&(!canvas.dataset.roofs||!canvas.dataset.fields))){
       if(now-run.start>30000)throw Error('La escena no se estabiliza '+JSON.stringify(q))
       return
     }
     run.ready=now-run.start
     run.sectors=sectorTimes.splice(0)
   }
   if(run.warm-->0)return
   if(run.n===0){
     pending=null
     run.done({...work,graphics:view.graphicsStats?.(),pose:position(),buffer:[canvas.width,canvas.height],
       camera:[...view.camera.matrixWorld.elements,...view.camera.projectionMatrix.elements],
       png:canvas.toDataURL('image/png')})
     return
   }
   if(!run.last){
     run.last=now
     run.from=position()
     return
   }
   run.samples.push({ms:now-run.last,...work})
   run.last=now
   if(run.samples.length>=run.n){
     pending=null
     run.done({readyMs:run.ready,sectors:run.sectors,from:run.from,to:position(),
       samples:run.samples,graphics:view.graphicsStats?.(),buffer:[canvas.width,canvas.height],stats:stream.stats()})
   }
 }
 return {
   frame,
   get hold(){return !pending||!pending.last},
   get accelerate(){return !!pending?.last&&(pending.id==='centro-noche'||pending.id==='heliopolis')},
   system:{
     renderer:gpu?gl.getParameter(gpu.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER),
     webgl:gl.getParameter(gl.VERSION),samples:gl.getParameter(gl.SAMPLES),userAgent:navigator.userAgent,
     dpr:devicePixelRatio,coarse:matchMedia('(pointer:coarse)').matches,format:view.format,
     hdr:renderer.extensions.has('EXT_color_buffer_float')
   },
   sample(id,n,warm){
     if(pending)throw Error('Ya se está midiendo')
     visit(gotoScene(s,id))
     sectorTimes.length=0
     return new Promise(done=>{pending={id,start:performance.now(),done,samples:[],n,warm}})
   },
   memory:()=>({...renderer.info.memory,geometryBytes:geometryBytes(view.scene),gpu:storage()})
 }
}
