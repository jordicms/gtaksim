import {paintPoint,steppedRows} from './painterRows.js'
import {dist} from './geo.js'

const frames=new WeakMap()

// Each street is a single cadastral lot with a continuous edge. Project
// the party walls onto that edge to locate the individual drives. Keep
// the existing metal gate at the west end of Ribera and the wider garden
// between the two runs on Murillo.
function layout(map){
 const homes=steppedRows(map.buildings||[])
 const rows=[],obstacles=[]
 let previous
 for(const t of homes.values()){
   if(t.part||t.id===7953)continue
   const {w,id,external,order}=t
   const road=map.roads?.find(r=>r.id===(external?24869434:24757562))
   const j=external?1:0,a=road?.p[j],b=road?.p[j+1]
   if(!a||!b||a.join(',')!==(external?'-77.7,3816.3':'-147.3,3654')||
      b.join(',')!==(external?'156.5,3635.3':'-18.7,3562.5'))continue
   const l=dist(a,b),dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l
   const depth=external?3.762:3.558
   const point=(u,v=0)=>[a[0]+u*dx-(depth+v)*dz,a[1]+u*dz+(depth+v)*dx]
   const project=([x,z])=>[(x-a[0])*dx+(z-a[1])*dz,(z-a[1])*dx-(x-a[0])*dz-depth]
   const axis=u=>{
     const [x,z]=project(paintPoint(t,u))
     const [r,s]=project(paintPoint(t,u,1))
     return x-(r-x)*z/(s-z)
   }
   const start=id===7957?17.15:id===7746?13.96:id===7743?-8.07:previous
   const end=axis(0)
   const parts=[]
   function part(kind,from,to,thick){
     const length=dist(from,to),u=(to[0]-from[0])/length,v=(to[1]-from[1])/length
     const at=(x,z=0)=>[from[0]+x*u-z*v,from[1]+x*v+z*u]
     const angle=-Math.atan2(v,u)
     const p=[at(0,-thick),at(length,-thick),at(length,thick),at(0,thick)]
     obstacles.push({p,painter:id})
     parts.push({kind,point:at,length,angle,p})
   }
   if(external){
     const q=(x,z)=>paintPoint(t,w-1.11+x,z)
     obstacles.push({p:[q(-.664,.074),q(.664,.074),q(.664,6.32),q(-.664,6.32)],stair:id})
   }
   previous=end
   if(id===7743)continue
   const width=end-start,span=Math.min(3.35,width-.732)
   const left=Math.max(start+.269,Math.min(end-span-.35,axis(id===8002?3.48:1.75)-span/2))
   part('rail',point(start),point(left),.11)
   part('drive',point(left),point(left+span),.094)
   part('rail',point(left+span),point(end),.11)
   const to=paintPoint(t,.016,external?1.27:.358)
   if(dist(point(end),to)>1)part('return',point(end),to,.103)
   const lower=id===8002?1.67:.365,upper=id===8002?5.39:3.34
   const bottom=external?.87:id===8002?4.201:.039
   const drive=[point(left+.036,-.461),point(left+span-.036,-.461),paintPoint(t,lower,bottom),paintPoint(t,upper,bottom)]
   const anchor=point((start+end)*.5)
   const garden=id===7745||id===7751
   const hedge=garden?point(end+3.611,3.98):null
   if(garden)part('hedge',point(end),point(end+(id===7745?7.69:10.45)),.204)
   rows.push({painter:true,id,external,order,parts,drive,start,end,point,anchor,hedge})
 }
 return {rows,obstacles}
}
export function painterGates(map){
 if(!frames.has(map))frames.set(map,layout(map))
 return frames.get(map)
}
