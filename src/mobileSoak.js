import {downloadReport} from './mobileDiagnostics.js'

// Run with the ordinary game clock, player inputs and original travel points.
// Time in a hidden page, a menu or a lost context never advances the test.
export function endurance({minutes,s,view,diag,travel,quality,profile,finish}){
 const hud=document.createElement('button')
 hud.id='soakProgress';document.body.append(hud)
 const short=minutes===0,idle=short?2:180,duration=idle+(short?67:minutes*60)
 const stops=['centro','torreon','gran-avinguda-217','voramar']
 const rows=[],summary={minutes,idle,frames:0,turns:0,changes:0,jumps:0,topSpeed:0,walked:0,driven:0,
   worst:0,over100:0,maxGPU:0,maxJS:0,contextTest:'no solicitado'}
 let last=0,time=0,next=0,phase='',done=false,step=-1,previous,fast=0
 const move=id=>{travel(id);summary.jumps++;previous=null}
 function stop(complete=false){
   done=true;summary.elapsed=time;summary.complete=complete
   diag.event('endurance-end',complete,true)
   hud.textContent='Descargar resistencia'
   hud.onclick=()=>downloadReport({...diag.report(),summary,rows},'Brisa-resistencia-'+Date.now())
   finish()
 }
 hud.onclick=()=>stop()
 function tick(now,active){
   if(done||!active){last=0;return}
   if(last){
     const dt=now-last
     time+=dt/1000;summary.worst=Math.max(dt,summary.worst)
     if(dt>100)summary.over100++
   }
   last=now;summary.frames++
   if(time>=duration)return stop(true)
   const position=s.player()
   if(previous){
     const d=Math.hypot(previous[0]-position[0],previous[1]-position[1])
     if(d<8)summary[s.foot?'walked':'driven']+=d
   }
   previous=[...position]
   summary.topSpeed=Math.max(Math.abs(s.speed),summary.topSpeed)
   if(time>=next){
     const row=diag.sample(view,s,profile())
     rows.push({...row,phase,seconds:+time.toFixed(2)})
     summary.maxGPU=Math.max(summary.maxGPU,row.gpu?.total||0)
     summary.maxJS=Math.max(summary.maxJS,row.js||0)
     next+=short?2:10
   }
   const t=time-idle,round=Math.floor(t/120),part=t%120
   const id=t<0?'quieto':part<20?'paseo':part<28?'puertas':part<shortDrive()?'costa':
     part<shortDrive()+8?'saltos':part<shortDrive()+15?'perfiles':'vuelta'
   if(phase!==id){
     phase=id;step=-1
     if(id==='quieto')move('centro')
     if(id==='paseo')move('plaza')
     if(id==='puertas')move('centro')
     if(id==='costa')move('aeroclub')
     if(id==='vuelta'){quality('manual');summary.turns++}
   }
   function shortDrive(){return short?45:81}
   const action=(n,fn)=>{if(n!==step){step=n;fn(n)}}
   if(id==='puertas')action(Math.floor(part-20),()=>{
     const before=!!s.foot
     s.toggle()
     if(before!==!!s.foot)summary.changes++
   })
   if(id==='saltos')action(Math.floor((part-shortDrive())*2),()=>move(stops[fast++%4]))
   if(id==='perfiles')action(Math.floor((part-shortDrive()-8)/2),n=>{
     quality(['stable','auto','manual','stable'][n])
     if(n===0&&round===0){
       const ext=view.renderer.getContext().getExtension('WEBGL_lose_context')
       summary.contextTest=ext?'solicitado':'no disponible'
       if(ext){
         diag.event('simulated-loss',null,true)
         ext.loseContext();setTimeout(()=>ext.restoreContext(),800)
       }
     }
   })
   if(id==='vuelta')action(Math.floor((part-shortDrive()-15)/6),n=>move(stops[n%4]))
   const label='Prueba · '+Math.floor(time)+' / '+duration+' s · '+phase+' · Parar'
   if(hud.textContent!==label)hud.textContent=label
   if(id==='paseo')return {up:true,left:part%5<.4}
   if(id==='costa')return {up:true}
   return {}
 }
 return {tick,suspend(){last=0}}
}
