import {dist,yaw,move} from '../src/geo.js'

export const farcha=p=>dist(p,[-68.93,151.88])

// Keep right on two-way streets. Interpolate through the short links
// at junctions and stay on the GPS arc around Farcha.
export function keepRight(s,path){
 const orig=path.slice(),gaps=orig.map((p,i)=>i?dist(p,orig[i-1]):0)
 const offsets=orig.map((p,i)=>{
   if(!i||i===orig.length-1)return 0
   const {e,d}=s.net.snap(p)
   if(farcha(p)<12)return 0
   // A node shared with a one-way side street may snap to that
   // street instead of the two-way road passing through it.
   if(!s.rhythm.school&&e.r.one&&gaps[i]>=6&&gaps[i+1]>=6){
     const sides=[i-1,i+1].map(j=>s.net.snap(p.map((n,k)=>(n+orig[j][k])/2)))
     if(sides.every(q=>q.d<.2&&!q.e.r.one&&q.e.r.w>=5.4))return Math.min(1.66,...sides.map(q=>q.e.r.w*.24))
   }
   if(e.r.one&&gaps[i]>3&&gaps[i]<6&&i>1){
     const mid=p.map((n,k)=>(n+orig[i-1][k])/2)
     const prev=s.net.snap(mid)
     if(!prev.e.r.one&&prev.e.r.w>=5.4&&prev.d<.2)return Math.min(1.6,prev.e.r.w*.235)
   }
   if(Math.min(gaps[i],gaps[i+1])<2.1||d>.86)return null
   return e.r.one||e.r.w<4.2?0:Math.min(e.r.w*.24,1.66)
 })
 for(let i=1;i<path.length-1;i++){
   let side=offsets[i]
   if(side===null){
     let u=i,w=i,du=0,dw=0
     while(offsets[u]===null){du+=gaps[u];u--}
     while(offsets[w]===null){w++;dw+=gaps[w]}
     side=(dw*offsets[u]+du*offsets[w])/(du+dw)
   }
   if(!side)continue
   const a=yaw(orig[i-1],orig[i+1])
   let step=side
   while(step>.12&&!s.safe(move(orig[i],a,0,step),s.vehicle.size[1]+.28))step-=.13
   if(step>.12)path[i]=move(orig[i],a,0,step)
 }
}
