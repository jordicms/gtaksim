import {edge} from './curbs.js'

// Tangencies are the ends of the openings. The third point is the
// intersection of the two kerb lines, estimated on the orthophoto.
// Only round corners for which we have a legible public boundary.
export function corners(runs,table){
 const returns=[]
 function end(id,n,k){
   const r=runs.get(id)
   if(!r)return
   const s=r.chain(n),d=edge(r,s,k)
   const outside=Math.min(k<0?r.left:r.right,d+2.22)
   return [r.at(s,k*d),r.at(s,k*outside),r.at(s)]
 }
 const upper=(x,k)=>end(297971729,x,k),lower=(x,k)=>end(224867485,x,k)
 const corte=(z,k)=>end(169409381,z,k)
 function join(u,v,c,inside){
   if(!u||!v)return
   const [a,A]=u,[b,B]=v
   const C=c.map((x,j)=>x+(A[j]-a[j])+(B[j]-b[j]))
   const arc=(p,q,r)=>Array.from({length:11},(_,i)=>{
     const t=i*.1
     return p.map((x,j)=>x*(1-t)**2+2*t*(1-t)*q[j]+r[j]*t*t)
   })
   const curb=arc(a,c,b),back=arc(A,C,B)
   returns.push({curb,back,inside,first:u[2],last:v[2],p:[...curb,...back.slice().reverse()]})
 }
 if(table){
   for(const [a,b,c,p] of table)join(end(...a),end(...b),c,p)
   return returns
 }
 // The diagonal continuation at Mossén Elíes, towards the old station.
 const bend=[-758.4,-92.57]
 join(upper(-752.03,-1),end(23957917,-86.74,1),[-756.08,-88.73],bend)
 join(upper(-764.7,-1),end(23957917,-86.74,-1),[-763.11,-93.48],bend)
 // On Torre the two cycle crossings are offset from the side streets.
 const tirant=[-697.2,-88.1],ocean=[-541.1,-80.1],tram=[-545.7,-80.4]
 join(upper(-702.27,1),end(24002847,-93.58,-1),[-698.57,-89.7],tirant)
 join(upper(-691.8,1),end(24002847,-93.58,1),[-695.58,-89.55],tirant)
 join(upper(-546.34,1),end(24003243,-84.63,1),[-542.58,-81.69],ocean)
 join(upper(-536.18,1),end(24003243,-84.63,-1),[-539.32,-81.52],ocean)
 join(upper(-551.36,-1),end(24003378,-73.72,-1),[-548.04,-76.82],tram)
 join(upper(-540.19,-1),end(24003378,-73.72,1),[-543.29,-76.58],tram)
 // Gran Avinguda and the entrance to the pedestrian continuation.
 const gran=[-455.3,-75.7],turn=[-179.3,-61]
 join(upper(-465.48,1),end(467794284,-82.8,-1),[-460.21,-77.46],gran)
 join(lower(-445.34,1),end(467794284,-82.8,1),[-450.34,-77.02],gran)
 join(upper(-465.48,-1),end(467794281,-66.55,-1),[-460.36,-72.19],gran)
 join(lower(-445.34,-1),end(467794281,-65.51,1),[-450.45,-71.91],gran)
 join(lower(-184,1),corte(-65.1,-1),[-182.18,-62.59],turn)
 join(lower(-184,-1),corte(-55.53,-1),[-181.28,-57.42],turn)
 return returns
}

export function cornerSurfaces({viario,paving,asphalt,height}){
 const at=([x,z],h)=>[x,height(x,z)+h,z]
 const lip=(p,q)=>at(p.map((x,j)=>x+(q[j]-x)*.086),.032)
 for(const {curb,back,inside,first,last} of viario.corners){
   for(const [a,b] of [[first,curb[0]],[curb.at(-1),last]])
     asphalt.tri(at(a,.013),at(b,.013),at(inside,.013),'#fafafa')
   for(let i=1;i<curb.length;i++){
     const a=curb[i-1],b=curb[i],A=back[i-1],B=back[i]
     asphalt.tri(at(a,.013),at(b,.013),at(inside,.013),'#fafafa')
     paving.quad(at(a,.013),at(b,.013),at(b,.022),at(a,.022),'#a2a19a')
     paving.quad(at(a,.022),at(b,.022),at(B,.022),at(A,.022),'#e2d9c8',.22,.55)
     paving.quad(at(a,.031),at(b,.031),lip(b,B),lip(a,A),'#f7f1df')
   }
 }
}
