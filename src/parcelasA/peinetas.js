// Open ceramic panels in a straight parapet, with shallow segmental heads.
// Keep the openings when viewed from above or from the other pavement.
export function piercedParapet({quad,slab},{point,height,length},tiles,[bays,rise,shoulder,band,trim,clay]){
 const w=(length-.22)/bays,n=tiles?16:6
 slab(trim,0,height-.15,length,.215,.143,-.236)
 slab(trim,0,height+rise,length,.109,.114,-.216)
 for(let i=0;i<=bays;i++)slab(trim,(i-bays/2)*w,height+.035,.216,rise,.068,-.156)
 for(let i=0;i<bays;i++){
   const l=(i-bays/2)*w+.108,span=w-.216
   const h=t=>height+shoulder+4*t*(1-t)*band
   const p=(t,y,z)=>point(l+span*t,y,z)
   const top=height+rise
   for(let j=0;j<n;j++){
     const a=j/n,b=(j+1)/n,y=h(a),v=h(b)
     quad(trim,p(a,y,.063),p(b,v,.063),p(b,top,.063),p(a,top,.063))
     quad(trim,p(b,v,-.157),p(a,y,-.157),p(a,top,-.157),p(b,top,-.157))
     quad(clay,p(a,y,-.157),p(b,v,-.157),p(b,v,.063),p(a,y,.063))
     if(!tiles)continue
     const middle=height+.213
     const rib=(c,d,u,v)=>quad(clay,p(c,u,0),p(d,v,0),p(d,v+.037,0),p(c,u+.037,0))
     rib(a,b,middle,middle)
     rib(a,b,j%2?middle:height+.05,j%2?height+.05:middle)
     rib(a,b,j%2?y:middle,j%2?middle:v)
     if(j%2===0)slab(clay,l+span*a,height+.034,.039,y-height,.021,-.054)
   }
 }
}
