// Original two-tone cameo. The observed elements are the circular rim,
// position, light mass and shadow. No photography or identifiable subject.
export function medallion({quad},{at,point},[t,y,r],near){
 const x=at(t)
 const p=(u,v,d=.05)=>point(x+r*u,y+r*v,d)
 const n=near?20:8
 const disc=(rx,ry,radius,c,z,m=n)=>{
   const dot=k=>p(rx+radius*Math.cos(k*2*Math.PI/m),ry+radius*Math.sin(k*2*Math.PI/m),z)
   for(let j=0;j<m;j+=2)quad(c,dot(j),dot(j+1),dot(j+2),p(rx,ry,z))
 }
 if(near)disc(-.068,-.067,1,'#615952',.053)
 disc(0,0,1,'#ece8de',.067)
 disc(0,0,.832,'#243b43',.081)
 const shape=(c,d,...q)=>quad(c,...q.map(([u,v])=>p(u,v,d)))
 shape('#bd824b',.092,[-.479,.399],[.34,.545],[.776,-.417],[-.568,-.466])
 disc(-.064,.26,.525,'#ebc98e',.097,near?14:6)
 shape('#cf8569',.103,[-.458,.166],[.358,.204],[.206,-.664],[-.328,-.523])
 shape('#f6c7a6',.109,[-.337,.243],[.341,.371],[.265,-.454],[-.161,-.561])
 shape('#ffe8ce',.115,[-.507,.03],[-.448,.544],[.264,.48],[-.174,.226])
 if(!near)return
 shape('#51342b',.119,[-.262,.017],[-.039,.044],[-.128,-.029],[-.224,-.016])
 shape('#51342b',.119,[.084,.062],[.305,.118],[.236,.051],[.163,.031])
 shape('#cc6157',.118,[-.093,-.31],[.152,-.227],[.132,-.286],[.01,-.342])
 shape('#fffbdb',.113,[.241,.452],[.567,.099],[.73,-.346],[.529,-.185])
}
