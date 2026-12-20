const key='brisa-paseo-1'
const pair=p=>Array.isArray(p)&&p.length===2&&p.every(v=>Number.isFinite(v)&&Math.abs(v)<16000)
export function validCheckpoint(p,now){
 return p&&pair(p.car)&&(!p.foot||pair(p.foot))&&[p.angle,p.parkAngle,p.time,p.at].every(Number.isFinite)&&
   now>=p.at&&now-p.at<86400000&&Number.isInteger(p.cam)&&p.cam>=0&&p.cam<=3
}
export function checkpoint(){
 let saved,last=0
 try{saved=JSON.parse(localStorage.getItem(key))}catch{}
 function write(s,cam,force=false){
   const now=Date.now()
   if(!s||(!force&&now-last<15000))return
   last=now
   if(s.job>=0||s.race||s.lab||s.room||s.flight||s.tour||s.borrowed||s.underpass||s.dialog||s.photos.lens)return
   const data={at:now,car:s.car,foot:s.foot,angle:s.angle,parkAngle:s.parkAngle,time:s.time,cam,vehicle:s.vehicle.id}
   try{localStorage.setItem(key,JSON.stringify(data))}catch{}
 }
 function recover(s){
   if(!validCheckpoint(saved,Date.now()))return
   const pt=s.net.snap(saved.car,true,true)
   if(!pt?.e||pt.d>150)return
   s.free();s.travel(pt)
   if(s.safe(saved.car,1.05))s.car=saved.car.slice()
   if(saved.foot&&s.walkable(saved.foot))s.foot=saved.foot.slice()
   s.angle=s.foot||!saved.foot?saved.angle:saved.parkAngle
   s.parkAngle=saved.parkAngle;s.time=saved.time
   s.near=s.net.snap(s.player())
   s.tick(.01)
   return saved.cam
 }
 return {write,recover,available:!!validCheckpoint(saved,Date.now())}
}

// Exactly one owner of the animation loop, including BFCache restoration.
export function frameLoop(draw,raf=requestAnimationFrame,cancel=cancelAnimationFrame){
 let pending=null,running=false
 function next(now){
   pending=null
   if(!running)return
   draw(now)
   schedule()
 }
 function schedule(){if(running&&pending===null)pending=raf(next)}
 function stop(){running=false;if(pending!==null)cancel(pending);pending=null}
 return {start(){running=true;schedule()},stop}
}
