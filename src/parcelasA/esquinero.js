import {cornerArches} from '../parcelasB3/perfiles.js'
import {dist} from '../geo.js'
import {tile} from './piezas.js'

// The roof of these wings reaches the corner, but both facades stop
// short of it. Interpolate on the two actual BU edges, even when the
// measured footprint is not quite rectangular. A stoop can be surveyed
// as several short runs. Retain all those vertices on the roof outline.
export function cornerPlan(p,i,spec){
 const {width,depth,post=.294,segments=1}=spec
 const origin=p[i],end=p[(i+1)%p.length],start=p[(i+p.length-segments)%p.length]
 const x=dist(origin,end),z=dist(origin,start)
 const at=(u,d)=>origin.map((v,k)=>v+u/x*(end[k]-v)+d/z*(start[k]-v))
 const a=at(0,depth),b=at(width,depth),c=at(width,0)
 const pillar=[at(0,0),at(post,0),at(post,post),at(0,post)]
 const body=p.flatMap((v,k)=>k===i?[a,b,c]:(i-k+p.length)%p.length<segments?[]:[v])
 const step=spec.stair?raisedBay(at,width,depth,spec.stair):null
 return {at,x,z,body,pillar,step}
}

// Walk, draw and collide with the same stair. The long rail faces
// the lawn and the flight usually faces the side gate. Use the actual
// skew of the plot for both, and keep the open slot between the rails.
function raisedBay(at,width,depth,[side,offset,w,n,tread,rise,material,paint,rail,colour]){
 const swap=side==='side',point=(x,d)=>swap?at(d,x):at(x,d)
 const length=swap?depth:width,run=swap?width:depth,total=(n-1)*tread
 const l=offset-w*.5,r=l+w,foot=.024,deck=foot+rise*n
 const flights=Array.from({length:n-1},(_,j)=>[j*tread-total,(j+1)*tread-total,foot+(j+1)*rise])
 const rails=[[0,0,0,run,deck,deck]]
 if(l>.34)rails.push([0,0,l,0,deck,deck])
 if(length-r>.119)rails.push([r,0,length,0,deck,deck])
 for(const x of [l,r])rails.push([x,-total,x,0,rise+foot,deck])
 const guards=rails.map(([x,z,a,b])=>{
   const dx=b===z?0:.044,dz=a===x?0:.044
   return [point(x-dx,z-dz),point(a-dx,b-dz),point(a+dx,b+dz),point(x+dx,z+dz)]
 })
 const origin=point(0,0),a=point(1,0),b=point(0,1)
 const ux=a[0]-origin[0],uz=a[1]-origin[1],vx=b[0]-origin[0],vz=b[1]-origin[1],det=ux*vz-vx*uz
 function elevation(x,z){
   const dx=x-origin[0],dz=z-origin[1]
   const u=(dx*vz-dz*vx)/det,d=(dz*ux-dx*uz)/det
   if(u<0||u>length)return
   if(d>=0&&d<=run)return deck
   if(d<0&&d>=-total&&u>=l&&u<=r)return flights[Math.min(n-2,Math.floor((total+d)/tread))][2]
 }
 return {point,length,run,l,r,flights,deck,guards,rails,material,paint,rail,colour,origin,elevation}
}

function raisedFloor(quad,tiles,s,base){
 const {point,length,run,l,r,deck,flights,rails,material,paint,rail,colour}=s
 const p=(u,d,h)=>{
   const [x,z]=point(u,d)
   return [x,base+h,z]
 }
 function plane(c,pattern,...v){
   if(tiles&&pattern)tile(tiles,pattern,...v,c)
   else quad(c,...v)
 }
 function slab(a,b,c,d,h,tint,front,pattern){
   plane(tint,null,p(a,c,h),p(b,c,h),p(b,d,h),p(a,d,h))
   const n=Math.ceil((b-a)/1.754)
   for(let j=0;j<n;j++){
     const x=a+(b-a)*j/n,u=a+(b-a)*(j+1)/n
     plane(front,pattern,p(x,c,-.294),p(u,c,-.294),p(u,c,h),p(x,c,h))
   }
   for(const x of [a,b])for(let j=0;j<Math.ceil((d-c)/2);j++){
     const z=c+2*j,k=Math.min(d,z+2)
     plane(front,pattern,p(x,z,-.331),p(x,k,-.331),p(x,k,h),p(x,z,h))
   }
 }
 slab(0,length,0,run,deck,'#dbbd9e',paint,material)
 for(const [a,b,h] of flights){
   slab(l,r,a,b,h,'#e1cab2',rail==='barras'?'#dddcd5':'#e5d6bd')
   if(tiles&&material==='azulejo')for(let j=0;j<8;j++){
     const x=l+(r-l)*j/8,b=x+(r-l)/8
     plane('#a3b6d2','azulejo',p(x,a-.011,h-.145),p(b,a-.011,h-.145),p(b,a-.011,h-.024),p(x,a-.011,h-.024))
   }
   quad('#faeee2',p(l,a-.018,h-.041),p(r,a-.018,h-.041),p(r,a-.018,h),p(l,a-.018,h))
 }
 for(const [x,z,a,b,y,h]of rails){
   const v=(t,k,off=0)=>p(x+(a-x)*t+(x===a?off:0),z+(b-z)*t+(z===b?off:0),y+(h-y)*t+k)
   const w=Math.hypot(x-a,z-b)
   const wood=rail==='tablones',metal=rail==='barras',ink=wood?'#423331':colour
   const top=wood?.968:.912,posts=Math.max(1,Math.round(w/1.26))
   const band=(u,r,c,lo,hi,d,pattern)=>plane(c,pattern,v(u,lo,d),v(r,lo,d),v(r,hi,d),v(u,hi,d))
   if(wood){
     for(const k of [.088,.367,.653]){
       for(const off of [-.027,.027])band(0,1,colour,k,k+.174,off)
       quad('#c18b61',v(0,k+.174,-.027),v(1,k+.174,-.027),v(1,k+.174,.027),v(0,k+.174,.027))
     }
   }else if(tiles){
     const n=Math.max(1,Math.round(w/(metal?1.52:1.027)))
     for(let j=0;j<n;j++)band(j/n,(j+1)/n,colour,.044,top,0,rail)
     band(0,1,colour,.019,.084,.013)
   }
   for(let j=0;j<=posts;j++){
     const k=(metal||wood?.013:.049)/w
     band(j/posts-k,j/posts+k,ink,-.02,top+.011,-.014)
     quad(ink,v(j/posts,0,-.024),v(j/posts,0,.024),v(j/posts,top,.024),v(j/posts,top,-.024))
   }
   const t=wood||metal?.021:.073
   for(const d of [-t,t])band(0,1,ink,top-t,top+t,d)
   quad(ink,v(0,top+t,-t),v(1,top+t,-t),v(1,top+t,t),v(0,top+t,t))
 }
}
export function gardenPorch({quad},block,i,a,f,low,tiles){
 const spec=f.cornerPorch,{width:w,depth:d,post=.294,soffit=.247}=spec
 const {at,x,z,step}=cornerPlan(block.p,+i,spec)
 const k=(spec.high?a.height:Math.min(a.level,a.height))-soffit,y=low
 const v=(u,d,h)=>{
   const [x,z]=at(u,d)
   return [x,h+a.bottom,z]
 }
 function wall(c,u,r,s,t,base=y,top=k){
   quad(c,v(u,r,base),v(s,t,base),v(s,t,top),v(u,r,top))
 }
 const {tone,trim=tone}=f
 wall(tone,0,0,x,0,k,a.height)
 wall(tone,0,z,0,0,k,a.height)
 wall(tone,w,0,x,0)
 wall(tone,0,z,0,d)
 wall(spec.inside||'#f2eade',w,d,w,0)
 wall(spec.inside||'#e5decd',0,d,w,d)
 if(tiles&&spec.insideFinish){
   const [pattern,col]=spec.insideFinish
   const count=Math.ceil(k/1.741)
   for(let j=0;j<count;j++){
     const l=(k+.284)*j/count-.284,b=l+(k+.284)/count
     tile(tiles,pattern,v(.01,d-.014,l),v(w,d-.014,l),v(w,d-.014,b),v(.01,d-.014,b),col)
   }
 }
 quad('#cec2b1',v(0,0,k),v(w,0,k),v(w,d,k),v(0,d,k))
 if(spec.arches)cornerArches(quad,v,w,d,post,k,tone,spec.arches,!!tiles)
 const [finish,shade=trim]=spec.pier||[]
 for(const [u,r,s,t]of [[0,0,post,0],[post,0,post,post],[post,post,0,post],[0,post,0,0]]){
   wall(shade,u,r,s,t)
   if(tiles&&finish){
     const m=finish==='flor'?3:1,n=m>1?Math.max(3,Math.round(k*m/post)):3
     const edge=(i,h)=>v(u+(s-u)*i/m+(t-r)*.023,r+(t-r)*i/m-(s-u)*.023,h)
     for(let j=0;j<n;j++)for(let i=0;i<m;i++){
       const b=(k+.276)*j/n-.276,h=b+(k+.276)/n
       tile(tiles,finish,edge(i,b),edge(i+1,b),edge(i+1,h),edge(i,h),shade)
     }
   }
 }
 if(step)raisedFloor(quad,tiles,step,a.bottom)
 for(const [u,width,sill,h,name,shade,side]of spec.windows??[]){
   const left=u+width/2,right=u-width/2
   const pt=(x,y)=>side?v(w-.04,x,y):v(x,d-.04,y)
   const pts=[pt(left,sill),pt(right,sill),pt(right,sill+h),pt(left,sill+h)]
   if(tiles)tile(tiles,name,...pts,shade)
   else quad('#7a6152',...pts)
 }
}
