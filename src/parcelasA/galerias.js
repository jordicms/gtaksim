import {dist} from '../geo.js'
import {tile} from './piezas.js'

// The BU is the outside outline of a gallery. Use the actual four
// points, including the slight skew, so that one can see (and walk)
// through from either side. The three front piers support both levels.
export function porticoPlan(p,i,{n=2,width=.41,depth=.436,centres}){
 const l=p[(i+1)%4],r=p[i],a=p[(i+2)%4],b=p[(i+3)%4]
 const along=(x,y,t)=>x.map((v,k)=>v+(y[k]-v)*t)
 const w=dist(l,r)
 const supports=Array.from({length:n+1},(_,j)=>{
   const u=centres?.[j]??(width*.5/w+j*(1-width/w)/n)
   return [u-width*.5/w,u+width*.5/w]
 })
 const d=depth/Math.min(dist(l,a),dist(r,b))
 const point=(t,z)=>along(along(l,r,t),along(a,b,t),z)
 const piers=supports.map(([x,y])=>[point(x,0),point(y,0),point(y,d),point(x,d)])
 const arcs=supports.slice(1).map(([v],j)=>[point(supports[j][1],0),point(v,0)])
 return {l,r,a,b,piers,arcs:[...arcs,[a,point(0,d)],[point(1,d),b]]}
}

export function portico({quad},block,i,f,tiles){
 const {tone,trim='#fffff6',colonnade}=f
 const {l,r,a,b,piers,arcs}=porticoPlan(block.p,i,colonnade)
 const at=([x,z],h)=>[x,h,z]
 const {base,h}=block,level=h/block.levels
 const inside=colonnade.inside??'#a9814a',dim=colonnade.shade??'#c88e54'
 const rail=colonnade.rail??trim
 const faced=(c,u,v,low,top)=>quad(c,at(u,low),at(v,low),at(v,top),at(u,top))
 for(const p of piers)for(let j=0;j<4;j++)faced(j===0?tone:dim,p[j],p[(j+1)%4],base-2.27,base+h)
 for(let n=0;n<block.levels;n++){
   const y=base+n*level,top=y+level,z=top-.237
   quad(inside,at(l,z),at(r,z),at(b,z),at(a,z))
   quad('#e2bd98',at(l,top-.004),at(a,top-.004),at(b,top-.004),at(r,top-.004))
   for(const [p,q] of arcs){
     const length=dist(p,q),dx=(q[0]-p[0])/length,dz=(q[1]-p[1])/length
     const point=(t,h,d=0)=>[p[0]+t*dx*length+dz*d,h,p[1]+t*dz*length-dx*d]
     const drop=colonnade.rise??Math.min(1.194,length*.394)
     // A straight lintel needs only one panel in either level of detail.
     const m=drop===0?1:tiles?16:8
     const arc=(j,d,k=0)=>{
       const a=j*Math.PI/m
       return point(.5-.5*Math.cos(a),z-drop*(1-Math.sin(a))+k,d)
     }
     for(let j=0;j<m;j++){
       const u=(1-Math.cos(j*Math.PI/m))*.5,v=(1-Math.cos((j+1)*Math.PI/m))*.5
       quad(tone,arc(j,0),arc(j+1,0),point(v,top),point(u,top))
       quad(inside,arc(j,.249),arc(j+1,.249),arc(j+1,0),arc(j,0))
       quad(dim,arc(j+1,.249),arc(j,.249),point(u,z,.249),point(v,z,.249))
       if(tiles)quad(trim,arc(j,-.006),arc(j+1,-.006),arc(j+1,-.006,.032),arc(j,-.006,.032))
     }
     if(!n||colonnade.guard===false)continue
     const width=Math.ceil(length/1.49)
     for(let j=0;j<width;j++){
       const t=j/width,r=(j+1)/width
       if(tiles)tile(tiles,'balaustre',point(t,y+.073,.112),point(r,y+.073,.112),
         point(r,y+.921,.112),point(t,y+.921,.112),rail)
       else for(let k=0;k<4;k++){
         const x=t+(r-t)*(k+.5)/4
         quad(rail,point(x-.04/length,y,.112),point(x+.04/length,y,.112),point(x+.04/length,y+.94,.112),point(x-.04/length,y+.94,.112))
       }
     }
     for(const b of [y+.031,y+.866]){
       quad(rail,point(0,b,.032),point(1,b,.032),point(1,b+.094,.032),point(0,b+.094,.032))
       quad(rail,point(0,b+.094,.032),point(1,b+.094,.032),point(1,b+.094,.184),point(0,b+.094,.184))
     }
   }
 }
}
