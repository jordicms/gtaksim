import {move,yaw} from './geo.js'

// The two road centrelines cross obliquely without a junction. Compute
// the four abutments in the lower road's frame, not from an axis-aligned box.
export const combaId=34379224
export function combaPlan(lower,upper,road,station,across){
 const [a,b]=lower.p,h=yaw(a,b),sn=Math.sin(h),cs=Math.cos(h)
 const lateral=(x,z)=>(x-a[0])*cs+(z-a[1])*sn
 const first=station(...upper.p[0]),last=station(...upper.p[1])
 const rate=(lateral(...road(last))-lateral(...road(first)))/(last-first)
 const t=first-lateral(...road(first))/rate,center=road(t)
 const along=(x,z)=>(x-center[0])*sn-(z-center[1])*cs
 const at=(u,d=0)=>move(center,h,u,d)
 const jamb=(d,y)=>road(t+(y-lateral(...road(t,d)))/rate,d)
 const width=d=>5.02+Math.max(0,Math.abs(d)-6.12)*.235
 const open=v=>Math.abs(v-t)<9.99
 const near=p=>!!p&&Math.abs(p[0]-center[0])<27&&Math.abs(p[1]-center[1])<32
 const offset=p=>across(...p,station(...p))
 return {lower,upper,h,center,t,at,jamb,along,lateral,offset,width,near,open}
}

// Follow the road of entry while the two surfaces overlap. A parked
// car and its driver can reach the same point on different levels.
export function bridgeLevels(s,pass,height){
 const c=pass?.comba
 if(!c)return
 const {near,lateral,offset,width,upper,lower}=c
 const position=v=>!v||v===s?s.car:v.p||v
 const deck=(p,wasHigh)=>near(p)&&Math.abs(offset(p))<5.96&&(wasHigh||Math.abs(lateral(...p))>7.5)
 let car=false,walker=false
 const update=()=>{
   car=deck(s.car,car)
   walker=deck(s.foot,walker)
 }
 const high=v=>{
   if(!v||v===s||v===s.car)return car
   if(v===s.foot)return walker
   return v.onBridge??(v.e?.r?.kind==='trunk')
 }
 const different=(a,b)=>near(position(a))&&near(position(b))&&high(a)!==high(b)
 const lowerRoad=v=>near(position(v))&&!high(v)&&Math.abs(lateral(...position(v)))<7.5
 const heightFor=v=>lowerRoad(v)?height:pass.roadHeight
 const under=v=>lowerRoad(v)&&Math.abs(offset(position(v)))<10.35
 const pavement=p=>{
   if(!near(p)||Math.abs(c.along(...p))>=21.8)return 0
   const y=Math.abs(lateral(...p))
   return y>=3.29&&y<=width(Math.min(10.73,Math.abs(offset(p))))?.128:0
 }
 const routeHeight=(a,b)=>{
   if(near(a)&&Math.abs(lateral(...b)-lateral(...a))<Math.abs(c.along(...b)-c.along(...a)))return height
   return pass.roadHeight
 }
 const matches=(v,r)=>!near(position(v))||(r!==upper&&r!==lower)||high(v)===(r===upper)
 const linkFor=p=>{
   if(!near(p)||p!==s.car&&p!==s.foot)return
   if(Math.abs(lateral(...p))<8&&Math.abs(offset(p))<9)return high(p)?upper:lower
 }
 const allows=(p,r,v=s)=>{
   if(!near(p))return true
   const d=Math.abs(offset(p)),y=Math.abs(lateral(...p))
   if(y>13||d>11.1)return true
   return high(v)?d+r<=4.32:y+r<=width(d)
 }
 return {update,high,under,different,matches,pavement,routeHeight,heightFor,linkFor,allows,
   travel(r){car=r===upper;walker=false;update()},
   exit(){walker=car},
   // En qué piso está quien va a pie. Con `v` se cambia: así vale para varios personajes.
   aPie(v){const era=walker;if(v!==undefined)walker=!!v;return era},
   board(v){car=high(v);walker=false;update()}}
}
