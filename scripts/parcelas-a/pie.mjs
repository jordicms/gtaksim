import {dist,yaw,move} from '../../src/geo.js'

// Walk the actual simulation. No position correction on the path. Only the
// direction the player faces is steered. A miss smaller than the collision
// radius is still a failure (e.g. getting caught on a projecting gatepost).
export function walk(s,path,place=true,dt=.038){
 if(place){
   s.foot=path[0].slice()
   s.near=s.net.snap(s.foot)
 }
 if(!s.walkable(s.foot)||dist(path[0],s.foot)>1e-5)throw Error('Inicio ocupado '+path[0])
 let metres=0,ticks=0
 for(const end of path.slice(1)){
   const start=s.foot.slice(),length=dist(start,end)
   if(length<.00001)continue
   const n=Math.ceil(length/(4*dt))
   const angle=yaw(start,end)
   s.angle=angle
   for(let j=1;j<=n;j++){
     const target=move(start,angle,length*j/n)
     s.tick(length/(4*n),{up:1})
     if(!s.foot||dist(s.foot,target)>.0001)throw Error('Paso bloqueado '+target+' desde '+start+' a '+end)
     ticks++
   }
   metres+=length
 }
 return {metres,ticks}
}
export function lineSafe(s,a,b,r=.334){
 const n=Math.max(1,Math.ceil(dist(a,b)/.07))
 for(let i=0;i<=n;i++)if(!s.walkable(a.map((x,j)=>x+(b[j]-x)*i/n),r))return false
 return true
}

