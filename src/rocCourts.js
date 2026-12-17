// Remains of the old playing surfaces opposite the five gardens. The
// orthophoto shows bare patches across the court. No playable net or
// planned development is inferred from the outline of this site.
import {dist,random} from './geo.js'

export function rocLot(map,obstacles){
 const r=map.roads.find(t=>t.id===24884197)
 const [q,p]=r.p,w=dist(p,q),x=(q[0]-p[0])/w,z=(q[1]-p[1])/w
 const point=(u,v)=>[p[0]+u*x-v*z,p[1]+u*z+v*x]
 const segments=[[8.46,18.05],[21.5,44.22],[48.74,86.05]]
 for(const [a,b]of segments){
   const outline=[point(a,6.01),point(a,6.23),point(b,6.23),point(b,6.01)]
   obstacles.push({p:outline,oldCourt:true})
 }
 const bounds=[[4,4],[88,4],[88,36],[44,36]].map(t=>point(...t))
 const trees=[[11.5,12,8],[15,9.3,6],[19.4,11.3,5.6],[24.8,12,7],[37.6,10,7.3],[42,8,6],[49.4,24,7.5],[47.4,28,5.6],[78.9,24.3,8.4]]
 return {point,p,x,z,segments,bounds,trees:trees.map(([u,v,h])=>[...point(u,v),h])}
}
export function lotMarkings(ctx,{x,z,p}){
 ctx.save()
 ctx.transform(x,z,-z,x,...p)
 ctx.fillStyle='#bba584'
 ctx.fillRect(46,4.93,42.4,24.6)
 for(let i=0;i<2;i++){
   const k=i===0?54.36:67.04
   ctx.fillStyle=i?'#869065':'#819461'
   ctx.fillRect(k-5.62,6.43,11.24,21.32)
   ctx.lineWidth=.147;ctx.strokeStyle='#e2d9afbb'
   ctx.strokeRect(k-5.38,6.51,10.76,21.18)
   ctx.strokeRect(k-4.08,6.51,8.16,21.18)
   ctx.strokeRect(k-4.08,11.42,8.16,11.36)
   ctx.beginPath();ctx.moveTo(k,11.42);ctx.lineTo(k,22.78);ctx.stroke()
 }
 ctx.fillStyle='#ad7962';ctx.fillRect(74,6.43,12.76,19.5)
 ctx.strokeStyle='#f0d7b191';ctx.lineWidth=.168;ctx.strokeRect(74.29,6.68,12.12,19)
 const rng=random(247)
 ctx.fillStyle='#b1987866'
 for(let i=0;i<64;i++){
   const u=48+rng()*38,v=9+rng()*17
   ctx.beginPath()
   ctx.ellipse(u,v,.64+rng()*2.2,.46+rng()*1.23,rng()*Math.PI,0,Math.PI*2);ctx.fill()
 }
 ctx.beginPath();ctx.moveTo(45,5.88);ctx.lineTo(51.48,12.08);ctx.lineTo(70.63,19.27);ctx.lineTo(81,28.2)
 ctx.strokeStyle='#bdac91ac';ctx.lineWidth=2.9;ctx.stroke()
 ctx.restore()
}

export function oldFence({segments,point,x,z},b,near,props,height){
 const yaw=-Math.atan2(z,x)
 for(const [i,[start,stop]]of segments.entries()){
   const n=Math.ceil((stop-start)/3.96),w=(stop-start)/n
   for(let j=0;j<n;j++){
     const l=start+w*j,r=l+w
     const h0=height(...point(l,6.12)),h1=height(...point(r,6.12))
     const roll=Math.atan2(h1-h0,w)
     const [u,v]=point((l+r)*.5,6.12),base=(h0+h1)/2
     const level=i===2?1.162:1.415
     b.block(i===2?'#c5b495':'#d6ccac',u,base+level*.5-.144,v,w+.013,level+.288,.209,yaw,0,roll)
     b.block('#bdaa95',u,base+level,v,w+.013,.067,.256,yaw,0,roll)
     if(i!==2){
       for(let m=0;m<3;m++){
         const [a,d]=point(l+w*(m+.5)/3,6.263)
         b.add(props.Seto,m%2?'#506b38':'#516f38',a,base+1.758+.142*Math.sin(j+m),d,w*.38,.924,.887,yaw)
       }
       continue
     }
     const pole='#475e56'
     for(const pos of j?[r]:[l,r]){
       const [a,d]=point(pos,6.12)
       b.block(pole,a,height(a,d)+2.054,d,.062,2.214,.062,yaw)
     }
     b.block(pole,u,base+3.095,v,w+.024,.049,.043,yaw,0,roll)
     for(let k=1;k<=8;k++)near.block('#486356',u,base+level+.211*k,v,w,.012,.021,yaw,0,roll)
     for(let k=1;k<=17;k++){
       const [a,d]=point(l+w*k/18,6.12)
       near.block('#536f61',a,base+2.123,d,.012,1.924,.018,yaw)
     }
   }
 }
}
