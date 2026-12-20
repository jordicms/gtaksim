import {strokes} from './placas.js'

// Painted arch with an inscription read along its centre line. The
// ring, its thickness and the bars share one origin at the landing.
export function letterArch(gate,{at,grade,face,block}){
 const {u,w,h,recess:d,c,archText}=gate
 const [spring,depth,border,words,offset=.081]=archText
 const r=w*.5,outer=r+border,base=grade(u,d),y=base+spring
 const pt=(a,b,z=0)=>at(u-b*Math.cos(a),y+b*Math.sin(a),offset+z)
 const quad=(c,...p)=>face(c,null,...p),n=32
 for(const s of [-1,1]){
   const x=u+s*(r+border*.5)
   block(c,x,base+(spring-.142)*.5,offset+depth/2,border,spring+.148,depth)
   block('#c87867',x,base+(spring-.052)*.5,offset-.012,border-.064,spring-.092,.031)
   block(c,x,base+spring-.021,offset+.014,border+.017,.044,.094)
 }
 for(let i=0;i<n;i++){
   const a=Math.PI*i/n,b=Math.PI*(i+1)/n
   for(const z of [0,depth])quad(c,pt(a,r,z),pt(b,r,z),pt(b,outer,z),pt(a,outer,z))
   for(const rad of [r,outer])quad('#eae4db',pt(a,rad),pt(b,rad),pt(b,rad,depth),pt(a,rad,depth))
 }
 // Preserve the stroke widths as letters turn down the sides.
 const count=words.reduce((a,[word])=>a+word.length+1,0)-1
 const step=(Math.PI-.112)/count,size=border*.625,rad=r+(border-size)*.5
 let i=0
 for(const [text,ink]of words){
   for(const letter of text){
     const t=.056+(i++ +.5)*step,path=strokes[letter]??[]
     const p=([x,h],s,v)=>pt(t+((x-.5)*size*.485+s)/(r+border*.5),rad+h*size+v,-.013)
     for(let k=1;k<path.length;k++){
       const a=path[k-1],b=path[k],dx=(b[0]-a[0])*.485,dy=b[1]-a[1]
       const scale=size*.057/Math.hypot(dx,dy),s=dx*scale,v=dy*scale
       quad(ink,p(a,-v,s),p(b,-v,s),p(b,v,-s),p(a,v,-s))
     }
   }
   i++
 }
 // The gate is set back and its bowed top is independent of the arch.
 const top=t=>h+.212*Math.sin(Math.PI*t)
 const m=2*Math.round(w/.256)
 for(let j=0;j<=m;j++){
   const x=u+w*(j/m-.5),head=top(j/m),leg=gate.steps?.[4]*gate.steps?.[5]||0
   block(c,x,base+(head+leg)/2,d,.024,head-leg,.031)
   const p=(a,b)=>at(x+a,base+head+b,d-.021)
   quad(c,p(-.034,.025),p(0,.122),p(.034,.025),p(0,-.015))
   if(j===m)continue
   const q=(k,b)=>at(u+w*(k/m-.5),base+top(k/m)+b,d-.01)
   quad(c,q(j,-.07),q(j+1,-.07),q(j+1,-.043),q(j,-.043))
 }
 for(const x of [u-r,u,u+r])block(c,x,base+h*.539,d-.016,.049,h*.918,.042)
 for(const z of [.331,1.172])block(c,u,base+z,d,w,.036,.025)
}

// A band of original flat lozenges at the foot of a wrought iron
// screen. Each opening cuts through the whole fired-clay panel.
export function grilles(row,{face,grade,at}){
 const [rows,bay,dy,tint,rise,iron]=row.fret
 const [sill,depth]=row.wall,back=.87*depth
 const quad=(c,...p)=>face(c,null,...p)
 for(const [l,r]of row.spans){
   const count=Math.max(1,Math.round((r-l)/bay)),w=(r-l)/count
   const base=grade(l)+sill,slope=(grade(r)-grade(l))/(r-l)
   const p=(u,y,v=.01)=>at(u,base+slope*(u-l)+y,v)
   for(let j=0;j<rows;j++){
     const off=j%2?.5:0
     for(let i=0;i<count+off;i++){
       const a=Math.max(l,l+w*(i-off)),b=Math.min(r,l+w*(i+1-off)),h=j*dy
       const ring=[[0,0],[.5,0],[1,0],[1,.5],[1,1],[.5,1],[0,1],[0,.5]]
       const hole=[[.142,.238],[.5,.187],[.858,.238],[.922,.5],[.858,.762],[.5,.813],[.142,.762],[.078,.5]]
       const v=([t,y],d)=>p(a+(b-a)*t,h+dy*y,d)
       for(let k=0;k<8;k++){
         const next=(k+1)%8
         for(const d of [.01,back])quad(tint,v(ring[k],d),v(ring[next],d),v(hole[next],d),v(hole[k],d))
         quad('#954e42',v(hole[k]),v(hole[next]),v(hole[next],back),v(hole[k],back))
       }
     }
   }
   const lo=rows*dy,h=lo+rise
   const plank=(u,v,a,b,d)=>quad(iron,p(u,a,d),p(v,a,d),p(v,b,d),p(u,b,d))
   quad(tint,p(l,lo),p(r,lo),p(r,lo,back),p(l,lo,back))
   for(const y of [lo,h-.174])plank(l,r,y,y+.036,.055)
   const n=Math.ceil((r-l)/.119)
   for(let i=0;i<=n;i++){
     const u=l+(r-l)*i/n
     plank(u-.011,u+.011,lo,h-.054,.074)
     quad(iron,p(u-.033,h-.099,.072),p(u,h,.072),p(u+.033,h-.099,.072),p(u,h-.148,.072))
   }
 }
}
