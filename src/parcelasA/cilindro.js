import {dist} from '../geo.js'
import {tile} from './piezas.js'

// The private rotunda in the restaurant garden is not the municipal
// watchtower. Use its own BU chords, with a continuous running bond
// over the short edges. Two selected chords bound the window recesses.
export function drum({quad},block,tiles,spec){
 const {base,p,h}=block,n=p.length
 const {centre,from,to,openings,cornice,stone,trim}=spec
 const m=[0]
 for(let i=0;i<n;i++)m.push(m[i]+dist(p[i],p[(i+1)%n]))
 const turns=Math.round(m[n]/1.766),height=h/6
 const pt=(i,y,d=0)=>{
   const a=p[i%n],k=1+d/dist(a,centre)
   return [centre[0]+(a[0]-centre[0])*k,base+y,centre[1]+(a[1]-centre[1])*k]
 }
 function run(i,lo,hi){
   const corner=(s,v)=>{
     const a=pt(i,v),b=pt(i+1,v)
     return a.map((x,j)=>x+(b[j]-x)*s)
   }
   if(!tiles){
     quad(stone,pt(i,lo),pt(i+1,lo),pt(i+1,hi),pt(i,hi))
     return
   }
   // Cut the UVs at each return to the start of the atlas insert,
   // keeping the scale in metres when chords are of unequal lengths.
   const a=m[i]*turns/m[n],b=m[i+1]*turns/m[n]
   for(let j=Math.floor(a);j<b;j++)for(let k=Math.floor(lo/height);k<hi/height;k++){
     const x=Math.max(j,a),u=Math.min(j+1,b),y=Math.max(lo,k*height),v=Math.min(hi,(k+1)*height)
     const l=(x-a)/(b-a),r=(u-a)/(b-a)
     tile(tiles,'rodeno',corner(l,y),corner(r,y),corner(r,v),corner(l,v),'#fff9ee',[x-j,y/height-k,u-j,v/height-k])
   }
 }
 for(let i=0;i<n;i++){
   let lo=-.67
   if(i>=from&&i<to)for(const [y,v]of openings){run(i,lo,y);lo=v}
   run(i,lo,h)
   for(const [z,d,w]of cornice){
     quad('#8d5342',pt(i,z,d),pt(i+1,z,d),pt(i+1,z+w,d),pt(i,z+w,d))
     for(const y of [z,z+w])quad(trim,pt(i,y),pt(i+1,y),pt(i+1,y,d),pt(i,y,d))
   }
 }
 const span=dist(p[from],p[to])
 const q=(t,y,d=0)=>{
   const a=pt(from,y,d),b=pt(to,y,d)
   return a.map((v,k)=>v+(b[k]-v)*t)
 }
 const band=(l,r,b,t,d,c)=>quad(c,q(l,b,d),q(r,b,d),q(r,t,d),q(l,t,d))
 const glass='#262331',frame='#302926',jamb=.108/span
 for(const [bottom,top]of openings){
   band(0,1,bottom,top,-.228,glass)
   for(const t of [0,1]){
     const a=t?t-jamb:t-.043,b=t?t+.043:t+jamb
     band(a,b,bottom,top,.061,trim)
     const e=t?a:b
     quad('#98684c',q(e,bottom,.063),q(e,bottom,-.241),q(e,top,-.241),q(e,top,.063))
   }
   for(const v of [bottom,top]){
     const d=v===bottom?.249:.171
     band(-.1,1.1,v-.056,v+.073,d,trim)
     for(const y of [v-.056,v+.073])quad('#ba8869',q(-.1,y,d),q(1.1,y,d),q(1.1,y,-.235),q(-.1,y,-.235))
   }
   if(!tiles)continue
   for(let j=1;j<=6;j++){
     const t=j/7,y=bottom+j*(top-bottom)/7
     band(t-.012,t+.012,bottom,top,-.069,frame)
     band(jamb,1-jamb,y-.012,y+.012,-.066,frame)
   }
   if(bottom>h*.55)for(const t of [.18,.82]){
     band(t-.092,t+.092,bottom-.34,bottom-.021,.154,'#a67357')
     for(const u of [t-.092,t+.092])quad(trim,q(u,bottom-.335),q(u,bottom-.063),q(u,bottom-.063,.16),q(u,bottom-.335,.16))
   }
 }
}
