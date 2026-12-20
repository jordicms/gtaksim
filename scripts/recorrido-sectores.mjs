import {setTimeout as wait} from 'node:timers/promises'
import assert from 'node:assert/strict'
import {geometryBytes} from '../src/graphics/diagnostics/metrics.js'
import {jump,trips} from '../src/trips.js'
import {ranges} from '../src/stream.js'
import {settings} from '../src/mobileQuality.js'

// Wall clock, not a browser FPS test. Run the game in 1/60 s substeps,
// sample the scene at 10 Hz and never count time skipped by the simulation
// as metres travelled. Synchronous local generation exercises the fallback.
export async function tour(minutes,s,w,scene,canvases){
 const stops=['centro','torreon','gran-avinguda-217','voramar']
 const stable=settings(5,true).ground
 const t0=performance.now(),rows=[]
 const summary={minutes,steps:0,moves:0,changes:0,driven:0,walked:0,topSpeed:0,peakBlocks:0}
 let prior=t0,step='',next=0,settle=false,place
 const round=x=>+x.toFixed(2),mb=n=>round(n/1048576)
 function move(id){
   jump(s,trips.find(t=>t.id===id));place=id;summary.moves++
 }
 while(true){
   const now=performance.now(),time=(now-t0)/1000,part=time%120,lap=Math.floor(time/120)
   if(time>=minutes*60)break
   const driving=part>=28&&part<83
   const phase=part<20?'paseo':part<28?'puertas':driving?'costa':part<96?'saltos':'vuelta'
   const n=phase==='puertas'?Math.floor(part-20):phase==='saltos'?Math.floor(part-83):phase==='vuelta'?Math.floor((part-96)/6):0
   if(step!==phase+n){
     step=phase+n
     if(phase==='paseo')move('plaza')
     if(phase==='puertas'){
       if(place!=='centro')move('centro')
       const before=!!s.foot
       s.toggle()
       if(before!==!!s.foot)summary.changes++
     }
     if(driving)move('aeroclub')
     if(phase==='saltos'||phase==='vuelta')move(stops[n%4])
     settle=phase==='vuelta'
   }
   const input=driving?{up:true}:phase==='paseo'?{up:true,left:part%5<.4}:{}
   for(let left=Math.min(.1,(now-prior)/1000);left>1e-8;left-=1/60){
     const [x,z]=s.player()
     s.tick(Math.min(left,1/60),input)
     const [u,v]=s.player(),d=Math.hypot(u-x,v-z)
     if(d<3)summary[s.foot?'walked':'driven']+=d
     summary.topSpeed=Math.max(Math.abs(s.speed),summary.topSpeed)
     summary.steps++
   }
   prior=now
   const r=phase==='saltos'&&n%2===0?stable:ranges.eco
   w.signs.update(...s.player(),r.draw)
   w.updateBulbs(...s.player(),r.draw)
   w.stream.update(...s.player(),false,s.time,false,r,s.speed,s.angle)
   canvases.length=0
   const q=w.stream.stats()
   assert.equal(q.created-q.released,q.blocks)
   summary.peakBlocks=Math.max(q.blocks,summary.peakBlocks)
   if((time>=next&&phase!=='vuelta')||(settle&&!q.queued&&!q.pending&&!q.waiting)){
     const geometry=geometryBytes(scene)
     global.gc()
     const row={seconds:round(time),lap:lap+1,phase,place,blocks:q.blocks,queued:q.queued,
       created:q.created,released:q.released,heapMiB:mb(process.memoryUsage().heapUsed),geometryMiB:mb(geometry)}
     rows.push(row)
     console.error(JSON.stringify(row))
     settle=false;next=time+20
   }
   await wait(Math.max(1,100-(performance.now()-now)))
 }
 summary.elapsed=round((performance.now()-t0)/1000)
 for(const k of ['driven','walked','topSpeed'])summary[k]=round(summary[k])
 w.stream.dispose()
 const q=w.stream.stats()
 assert.equal(q.created,q.released)
 console.log(JSON.stringify({summary:{...summary,created:q.created,released:q.released},rows},null,2))
}
