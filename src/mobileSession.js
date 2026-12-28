const key='brisa-paseo-1'
const pair=p=>Array.isArray(p)&&p.length===2&&p.every(v=>Number.isFinite(v)&&Math.abs(v)<16000)
export function validCheckpoint(p,now){
 return p&&pair(p.car)&&(!p.foot||pair(p.foot))&&[p.angle,p.parkAngle,p.time,p.at].every(Number.isFinite)&&
   now>=p.at&&now-p.at<86400000&&Number.isInteger(p.cam)&&p.cam>=0&&p.cam<=3
}
export function checkpoint(){
 let saved,last=0,origin,accepted=false
 try{saved=JSON.parse(localStorage.getItem(key))}catch{}
 function write(s,cam,force=false){
   const now=Date.now()
   if(!s||(!force&&now-last<15000)||force&&now-last<1000)return
   // A crash loop at spawn must not replace the only usable checkpoint.
   if(!accepted&&validCheckpoint(saved,now)){
     const [x,z]=s.foot||s.car
     origin??=[x,z]
     if(Math.hypot(x-origin[0],z-origin[1])<2)return
     accepted=true
   }
   last=now
   if(s.job>=0||s.race||s.lab||s.room||s.flight||s.tour||s.borrowed||s.underpass||s.dialog||s.photos.lens)return
   const data={at:now,car:s.car,foot:s.foot,angle:s.angle,parkAngle:s.parkAngle,time:s.time,cam,vehicle:s.vehicle.id,fija:!s.reloj}
   try{localStorage.setItem(key,JSON.stringify(data))}catch{}
 }
 function recover(s){
   if(!validCheckpoint(saved,Date.now()))return
   let pt
   try{pt=s.net.snap(saved.car,true,true)}catch{return}
   if(!pt?.e||pt.d>150)return
   s.free();s.own?.(saved.vehicle==='bici');s.travel(pt)
   if(s.safe(saved.car,1.05))s.car=saved.car.slice()
   s.parkAngle=saved.parkAngle
   if(saved.foot&&s.walkable(saved.foot))s.foot=saved.foot.slice()
   s.angle=s.foot||!saved.foot?saved.angle:saved.parkAngle
   // Una hora de cuando el reloj corría solo puede ser cualquiera, también de noche.
   if(s.reloj||saved.fija)s.time=saved.time
   accepted=true;last=0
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
   // Un fallo en un cuadro sale en los avisos, pero no deja el juego parado para siempre.
   try{draw(now)}finally{schedule()}
 }
 function schedule(){if(running&&pending===null)pending=raf(next)}
 function stop(){running=false;if(pending!==null)cancel(pending);pending=null}
 return {start(){running=true;schedule()},stop}
}
