import {isletaJaume,amarillasJaume} from './isletas.js'
import {marcasCasco} from './casco.js'
import {dist,move,yaw} from '../geo.js'
import {lotAngle,lotPoint} from './sections.js'
import {edge,opening} from './curbs.js'

const ivory='#fffdf2',yellow='#ffca44'
export function roadArrow(line){
 return function arrow(p,a,turn=0,scale=1,y=.043){
   const q=(u,d=0)=>move(p,a,u*scale,d*scale)
   const ink=(v,w,b)=>line(v,w,b*scale,ivory,y)
   ink(q(-1.68),q(turn?.36:1.55),.171)
   if(turn){
     ink(q(.31),q(.86,.95*turn),.23)
     ink(q(.93,.99*turn),q(1.12,.36*turn),.181)
     ink(q(.93,.99*turn),q(.28,.71*turn),.19)
   }else for(const k of [-1,1])ink(q(1.54),q(.53,k*.49),.214)
 }
}
export function roadStop(line){
 return function stop(p,a,scale=1,y=.047){
   // Compact road stencil, oriented towards the oncoming rider/driver.
   const glyphs=[[[1,1],[0,1],[0,.5],[1,.5],[1,0],[0,0]],
     [[0,1],[1,1],[.5,1],[.5,0]],[[1,1],[0,1],[0,0],[1,0],[1,1]],
     [[0,0],[0,1],[1,1],[1,.48],[0,.48]]]
   glyphs.forEach((g,i)=>{
     const q=([x,z])=>move(p,a,(z-.5)*scale,((i-1.5)*.57+(x-.5)*.362)*scale)
     for(let j=1;j<g.length;j++)line(q(g[j-1]),q(g[j]),.103*scale,ivory,y)
   })
 }
}
export function roadCycle(line){
 return function cycle(p,a,y){
   const q=(v,d)=>move(p,a,v,d)
   for(const v of [-.47,.47]){
     const rim=i=>move(q(v,0),i*Math.PI/6,.227)
     for(let j=0;j<12;j++)line(rim(j),rim(j+1),.049,ivory,y)
   }
   for(const [u,v] of [[[-.47,0],[-.2,.25]],[[-.2,.25],[.26,.24]],[[.26,.24],[-.08,-.04]],
    [[-.08,-.04],[-.47,0]],[[-.08,-.04],[-.25,.35]],[[.47,0],[.22,.36]],[[.22,.36],[.35,.36]],
    [[-.36,.35],[-.16,.35]]])line(q(...u),q(...v),.057,ivory,y)
 }
}
export function markings({viario,strip,paint,paving,asphalt,height}){
 const line=(a,b,w=.115,c=ivory,y=.036)=>strip(paint,a,b,w,0,y,c)
 function dashes(a,b,length,gap,w,c=ivory,y){
   const angle=yaw(a,b),l=dist(a,b)
   for(let i=0;i<l;i+=length+gap)line(move(a,angle,i),move(a,angle,Math.min(l,i+length)),w,c,y)
 }
 const arrow=roadArrow(line)
 const stop=roadStop(line)
 const cycle=roadCycle(line)
 function taper(a,b,c,shade=ivory){
   line(a,b,.137,shade);line(a,c,.137,shade)
   const l=Math.max(dist(a,b),dist(a,c))
   const t=(p,x)=>a.map((v,i)=>v+(p[i]-v)*x/l)
   for(let x=1.1;x<l-.6;x+=1.07)line(t(b,x),t(c,x+.59),.28,shade)
 }
 for(const r of viario.runs.values()){
   const {id,kind,length:l,at,chain,angle,w}=r
   const high=kind==='high',torre=high||kind==='low',corte=kind==='corte'
   if(kind==='tomas'||id===105892228||kind==='elies'){
     for(let s=1.36;s<l-2.8;s+=6.17){
       if(r.marks.some(m=>Math.abs(m.s-s-1.14)<3.05))continue
       line(at(s),at(s+2.28),.112)
     }
   }
   for(const b of r.bays){
     if(b.type==='unpainted'||b.type==='visto'||b.type==='angle'||b.type==='existing')continue
     const {k,lo,hi}=b,d=k*(w/2+.033),bus=b.type==='bus'
     if(bus){
       for(let s=lo;s<hi-1.55;s+=2.74){
         const q=at(s+1.37,d+k*1.67)
         line(at(s,d),q,.12,yellow)
         line(q,at(Math.min(hi,s+2.74),d),.12,yellow)
       }
     }else{
       for(let s=lo;s<hi;s+=3.8){
         if(r.cuts.some(c=>c.k===k&&Math.abs(s+.95-c.s)<c.width/2+1))continue
         line(at(s,d),at(Math.min(s+1.89,hi),d),.1)
       }
       for(const s of [lo,hi])line(at(s,d),at(s,d+k*(b.width-.19)),.108)
     }
   }
   if(id===23911143||id===97410879){
     for(let s=1;s<l-1;s++)if(!opening(r,s+.5,1)&&!r.marks.some(m=>Math.abs(m.s-s-.5)<2.1))line(at(s,3.12),at(s+1,3.12),.13,'#dcae45')
     const [a,b]=id===23911143?[-223.44,-214.15]:[-325.7,-317.54]
     for(let s=chain(b);s<chain(a);s+=1.02)line(at(s,-3.4),at(s+.58,-5.11),.089)
     if(id===23911143)taper(at(chain(-230),-3.08),at(chain(-243.44),-3.11),at(chain(-243.44),-1.52))
   }
   if(id===24002847){
     for(let s=chain(-101);s<chain(-111);s+=1.08)line(at(s,1.56),at(s+.24,3.35),.086)
   }
   if(kind==='gran'){
     const south=id===467794281,north=id===467794284
     const start=north?chain(-83.9):0,end=south?chain(-56.33):l
     if(id===467794289){
       for(const k of [-1,1]){
         line(at(0,1.65+k*.16),at(29,k*.16),.116)
         line(at(29,k*.16),at(l,k*.16),.116)
       }
       taper(at(10,-1.65),at(31,-3.16),at(31,-1.13))
       arrow(at(42,-1.65),angle(42)+Math.PI)
       arrow(at(44,1.65),angle(44))
     }else{
       const d=south||id===468909405?-1.65:1.65
       for(const k of [-1,1])line(at(start,d+k*.168),at(end,d+k*.168),.115)
       dashes(at(start,-d),at(end,-d),1.81,2.14,.11)
       if(north||south){
         const s=south?end-6.46:start+9.04,t=south?end:start
         const a=angle(s)+(south?0:Math.PI)
         arrow(at(s,south?3.3:0),a)
         arrow(at(s,south?0:-3.3),a,south?-1:1)
         line(at(t,d),at(t,south?4.88:-4.88),.39)
         stop(at(south?t-1.61:t+1.61,south?0:-3.3),a,1.05)
       }
     }
   }
   if(torre||corte){
     const k=corte?1:-1,start=high?11.2:corte?0:5.68,end=high?297.61:corte?54.92:l-11.06
     const guide=(s,t,d,w,c=ivory)=>line(at(s,k*d),at(t,k*d),w,c)
     for(let s=start;s<end;s+=2.24){
       const t=Math.min(end,s+2.24),m=(s+t)/2
       if(r.marks.some(v=>Math.abs(m-v.s)<2.54)||opening(r,m,k))continue
       if(high)guide(s,t,1.39,.094)
       else for(const n of [1.39,1.67])guide(s,t,n,.113)
       if(!opening(r,m,-k)&&!corte)guide(s,t,-1.39,.093)
       if(!high)guide(s,Math.min(s+.73,t),2.65,.079)
     }
     for(const m of r.marks){
       for(const dir of [-1,1]){
         const s=m.s-dir*3.12
         if(s<start-.7||s>end+.7)continue
         const d=k*2.65+.51*dir
         const y=high?.104:.05
         stop(at(s,d),angle(s)+(dir<0?Math.PI:0),.387,y)
         line(at(s+.57*dir,d-.438),at(s+.57*dir,d+.438),.121,ivory,y)
       }
     }
     for(const s of (high?[67,148,259]:corte?[30]:[26,79,158,222,247]))for(const dir of [-1,1]){
       const a=angle(s)+(dir<0?Math.PI:0),d=k*2.65+.5*dir,y=high?.103:.049
       arrow(at(s,d),a,0,.49,y)
       cycle(at(s-dir*2.28,d),a,y)
     }
     if(torre)for(const s of (high?[42,127,204,273]:[49,134,231])){
       const d=1.207
       line(at(s,d),at(s+.64,d),.42,'#424946')
       for(let i=0;i<8;i++)line(at(s+.055+i*.074,d-.186),at(s+.055+i*.074,d+.186),.029,'#868984',.044)
     }
     if(!high&&!corte){
       line(at(l-9.45,-1.48),at(l-9.45,1.47),.347)
       stop(at(l-16.84),angle(l-16.84),.98)
     }
   }
   if(id===1075174454){
     for(const k of [-1,1])arrow(lotPoint(6.11,k*9.08),lotAngle+(k>0?Math.PI:0),0,1.18)
     arrow(lotPoint(-17.48,1),lotAngle-Math.PI/2,0,.91)
   }
   if(kind==='tramuntana'){
     line(at(l-5.73,.14),at(l-5.73,2.22),.29)
     stop(at(l-7.37,1.14),angle(l-7.37),.86)
     arrow(at(l-12.31,1.12),angle(l-12.31),-1,.87)
   }
   if(kind==='oceania'){
     line(at(l-2.36,-1.54),at(l-2.36,1.54),.312)
     stop(at(l-4.1),angle(l-4.1),1.09)
   }
 }
 // Gran and La Corte have different elbows. The bicycle crossing at
 // Tramuntana has white blocks on ochre, not a second pedestrian zebra.
 for(const [path,col,y] of [
   [[[-445.1,-72.4],[-447.1,-71.49],[-449.5,-69.4],[-451.22,-63.7],[-455.6,-64],[-461.2,-64.4],[-461.7,-68.7],[-466.92,-73.54]],'#598b76',.027],
   [[[-177.78,-54.23],[-177.41,-56.91],[-180.18,-57.74],[-185.57,-58.63]],'#588e79',.033],
   [[[-541.6,-77.61],[-549.66,-78.01]],'#b0604c',.041]
 ]){
   for(let i=1;i<path.length;i++){
     const a=path[i-1],b=path[i],turn=yaw(a,b)
     strip(paint,a,b,2.17,0,y,col,.29)
     for(const k of [-1,1])dashes(move(a,turn,0,k*1.1),move(b,turn,0,k*1.1),.47,.51,.245,ivory,y+.018)
   }
 }
 if(viario.runs.has(468909405))isletaJaume(line)
 marcasCasco({viario,strip,paint,asphalt})
 if(viario.runs.has(467794289))amarillasJaume(line,viario.runs.get(467794289),edge)
 for(const {p,a,enter,leave,id} of viario.marks){
   const span=leave-enter,n=Math.max(3,Math.round(span/.944))
   // El carril bici de la rotonda de l'Estació cruza entre dos filas de cuadros.
   if(id===62295055){
     // Lo verde se queda en las aceras: en la calzada sigue el asfalto.
     strip(asphalt,move(p,a,-1.3),move(p,a,1.3),leave-enter,(enter+leave)/2,.03,'#ffffff')
     for(const e of [-1.35,1.35])for(let d=enter+.45;d<leave-.2;d+=.95)line(move(p,a,e,d-.25),move(p,a,e,d+.25),.5,ivory,.054)
     continue
   }
   for(let i=0;i<n;i++){
     const d=enter+(i+.5)*span/n
     const high=id===297971729&&d< -1.5
     line(move(p,a,0,d-.237),move(p,a,0,d+.237),3.12,ivory,high?.063:.054)
   }
 }
}
