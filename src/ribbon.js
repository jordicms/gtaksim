import {dist} from './geo.js'

// Join consecutive ribbons on a bisector so the planks stay edge to
// edge, even where the promenade turns away from the sand.
export function ribbon(points,width,step,emit){
 const normals=points.slice(1).map(([x,z],i)=>{
   const a=points[i],d=dist(a,[x,z])
   return [(a[1]-z)/d,(x-a[0])/d]
 })
 const joins=points.map((_,i)=>{
   const a=normals[i-1]||normals[0],b=normals[i]||normals.at(-1)
   const m=1+a[0]*b[0]+a[1]*b[1]
   return a.map((v,k)=>(v+b[k])*width/(2*Math.max(1.13,m)))
 })
 let index=0
 for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i],u=joins[i-1],v=joins[i]
   const n=Math.ceil(dist(a,b)/step)
   const p=(j,s)=>a.map((x,k)=>x+u[k]*s+(b[k]-x+(v[k]-u[k])*s)*j/n)
   for(let j=0;j<n;j++)emit((t,s)=>p(j+t,s),index++)
 }
}
