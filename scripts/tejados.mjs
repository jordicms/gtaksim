// Match a footprint to its roof rather than the leaning facade in the
// orthophotograph. Fit only a translation proportional to the building
// height. The cadastral footprint and the positions in the game never move.
import {collides,dist,segment,clamp} from '../src/geo.js'
import {roofPalette,worldPoint,floorPoint,roofFrame} from '../src/roofPlan.js'
import {eastNorth} from './ortofotos.mjs'

const red=p=>p>>16,green=p=>(p>>8)&255,blue=p=>p&255
const colours=roofPalette.map(x=>x?parseInt(x.slice(1),16):0)
export const lum=p=>red(p)*.32+green(p)*.54+blue(p)*.14
export function plausible(p){
 const r=red(p),g=green(p),b=blue(p)
 if(r<77||g<49||g>r+6||b>r+28||b>g+19||g*2>r+b+32||g*2<r+b-39)return false
 return true
}
const quantile=(a,q)=>a[Math.min(a.length-1,Math.floor(a.length*q))]
function density(b,u,v){
 const pt=worldPoint(b.frame,u,v)
 return collides(b.p,...pt,0)&&!b.holes?.some(r=>collides(r,...pt,0))?eastNorth(pt):null
}
export function probe(block,i){
 const frame=roofFrame(block.p),{w,d}=frame
 const n=Math.max(.5,Math.sqrt(w*d/61)),nx=Math.ceil(w/n),ny=Math.ceil(d/n)
 const sample=[],border=[]
 const b={...block,i,frame,sample,border}
 if(w<.05||d<.05||!block.h)return b
 for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){
   const point=density(b,(x+.5)*w/nx,(y+.5)*d/ny)
   if(point)sample.push(point)
 }
 b.area=w*d*sample.length/(nx*ny)
 const [e,f]=eastNorth(worldPoint(frame,w/2,d/2))
 b.e=e;b.n=f
 if(b.area<32||b.h<5.4)return b
 for(let j=0;j<b.p.length;j++){
   const a=b.p[j],c=b.p[(j+1)%b.p.length],len=dist(a,c)
   if(len<2)continue
   const count=clamp(Math.round(len/3),1,6)
   const [e,n]=eastNorth(a),[f,m]=eastNorth(c),dx=(f-e)/len,dy=(m-n)/len
   for(let q=0;q<count;q++){
     const x=e+(q+.5)/count*(f-e),y=n+(q+.5)/count*(m-n)
     border.push([x-dy*.74,y+dx*.74,x+dy*.74,y-dx*.74])
   }
 }
 return b
}
function score(rgb,b,u,v){
 let value=0,count=0,brightness=0
 const stride=Math.ceil(b.sample.length/27)
 for(let i=0;i<b.sample.length;i+=stride){
   const [x,y]=b.sample[i],p=rgb(x+u,y+v)
   count++
   if(!plausible(p))continue
   value++
   brightness+=Math.min(190,lum(p))
 }
 const fields=(value*.7+brightness*(.3/190))/count
 if(!b.border.length)return fields
 let contour=0
 for(const [x,y,z,w] of b.border){
   const a=rgb(x+u,y+v),c=rgb(z+u,w+v)
   contour+=Math.min(1,(Math.abs(red(a)-red(c))+Math.abs(green(a)-green(c))+Math.abs(blue(a)-blue(c)))/178)
 }
 return fields+.48*contour/b.border.length
}
export function align(b,rgb){
 if(b.h<8||b.area<47||!b.border.length||!b.sample.length)return null
 let bx=0,by=0,top=-1
 // First find a coarse displacement. Refine near the best match.
 for(const step of [.115,.045,.018]){
   const ox=bx,oy=by,n=step>.1?3:2
   for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){
     const u=ox+step*i,v=oy+step*j
     if(Math.hypot(u,v)>.449)continue
     const value=score(rgb,b,u*b.h,v*b.h)-.19*Math.hypot(u,v)
     if(value>top){top=value;bx=u;by=v}
   }
 }
 if(top<.832)return null
 return {x:b.e,y:b.n,dx:bx,dy:by,strength:Math.min(b.h,36)*Math.sqrt(b.area)*(top-.79)}
}
function displacement(b,rgb,anchors){
 const near=[]
 for(const a of anchors){
   if(Math.abs(b.e-a.x)>260||Math.abs(b.n-a.y)>260)continue
   const r=(b.e-a.x)**2+(b.n-a.y)**2
   if(r<260**2)near.push({a,w:a.strength/(940+r)})
 }
 let best=0,offset=[0,0]
 for(const {a} of near){
   let total=0,x=0,y=0
   for(const {a:q,w} of near){
     const weight=w*Math.max(0,1-((a.dx-q.dx)**2+(a.dy-q.dy)**2)/.024)
     total+=weight;x+=weight*q.dx;y+=weight*q.dy
   }
   if(total>best){best=total;offset=[x/total,y/total]}
 }
 let [u,v]=offset.map(n=>n*b.h)
 let top=score(rgb,b,u,v),x=u,y=v
 if(b.area<6||b.h<4)return [u,v]
 const radius=Math.min(.095*b.h,2.9)
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
   const tx=u+i*radius/2,ty=v+j*radius/2
   const value=score(rgb,b,tx,ty)-.03*Math.hypot(i,j)
   if(value>top){x=tx;y=ty;top=value}
 }
 return [x,y]
}
export function match(b,rgb,anchors){
 if(!b.sample.length)return
 const [du,dv]=displacement(b,rgb,anchors)
 const points=b.sample.map(([x,y])=>rgb(x+du,y+dv)).filter(plausible).sort((a,b)=>lum(a)-lum(b))
 if(points.length<Math.max(1,b.sample.length*.34))return
 const avg=f=>points.slice(Math.floor(points.length*.22),Math.ceil(points.length*.91))
   .reduce((a,p,i,arr)=>a+f(p)/arr.length,0)
 const r=avg(red),g=avg(green),a=avg(blue)
 let colour=0,best=Infinity
 for(let i=1;i<colours.length;i++){
   const k=colours[i]
   const d=(r+14-red(k))**2+(g+10-green(k))**2+(a+6-blue(k))**2+
     1.74*((r-a+12)*1.24-(red(k)-blue(k)))**2
   if(d<best){best=d;colour=i}
 }
 const light=lum(quantile(points,.61)),pale=lum(quantile(points,.81))
 const warm=r-a>35&&r-g>16
 return {du,dv,light,pale,warm,colour}
}

// A dark patch alone may be a tree or a shadow. Restrict roof access
// structures to wide, tall plates with a bright patch and clear edges.
// Any adjoining, taller cadastral volume takes precedence over an estimate.
export function features(b,rgb,near,fit){
 const {w,d}=b.frame
 if(b.area<39||b.h<3||b.holes?.length)return {}
 const {du,dv,warm}=fit
 if(b.h<=10&&warm&&b.p.length===4&&d>4.5&&d<14&&w>=d&&w<28&&b.area>w*d*.968){
   const corners=b.p.map(p=>floorPoint(b.frame,...p))
   const regular=corners.every(([x,z])=>Math.min(x,w-x)<.25&&Math.min(z,d-z)<.25)
   const clear=regular&&!near.some(q=>q!==b&&q.h>=b.h-.4&&b.p.some(p=>collides(q.p,...p,.83)))
   // Eight houses along Ferrandis already have their own pitched roofs.
   if(clear&&!(b.p[0][0]>-240&&b.p[0][0]<-70&&b.p[0][1]>651&&b.p[0][1]<1056))return {hip:true}
 }
 if(b.h<11.2||b.area<88||Math.min(w,d)<6.6)return {}
 let stair=0,best=21
 for(let k=1;k<=9;k++){
   const u=w*(.5+((k-1)%3-1)*.25),v=d*(.5+(Math.floor((k-1)/3)-1)*.25)
   const pt=worldPoint(b.frame,u,v)
   if(!collides(b.p,...pt,0)||b.p.some((p,i)=>segment(...pt,p,b.p[(i+1)%b.p.length]).d<2.82))continue
   if(near.some(q=>q!==b&&q.h>b.h-.7&&collides(q.p,...pt,2.82)))continue
   let sum=0,n=0
   for(let x=-1.2;x<=1.2;x+=.6)for(let y=-.82;y<=.82;y+=.41){
     const [a,c]=eastNorth(worldPoint(b.frame,u+x,v+y))
     const p=rgb(a+du,c+dv)
     if(plausible(p)){sum+=lum(p);n++}
   }
   if(n<17)continue
   const score=sum/n-fit.light
   if(score>best){best=score;stair=k}
 }
 return {stair}
}
