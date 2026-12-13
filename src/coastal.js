import {dist,lineX,random} from './geo.js'
import {Batch,Surface,box,tube,ball,label} from './art.js'
import {streetFinish} from './pbr.js'

export function walkLine(map){
 const points=map.roads.filter(r=>r.kind==='pedestrian'&&/Ferrandis|Bernat Artola|Pilar Coloma/.test(r.name)&&r.p[0][0]>-90&&r.p[0][1]<151&&r.p[0][1]>-1670&&!(r.p[0][1]===-816.3||r.p[0][1]===-771.6)).flatMap(r=>r.p)
 return [[-23.9,-1668.6],...points,[-55.5,-716.4],[-60,-730.2],[-67.6,148]].sort((a,b)=>a[1]-b[1]).filter((p,i,l)=>!i||p[1]!==l[i-1][1])
}
export function parking(street){
 for(let i=0;i<27;i++){
  const z=185+i*5.31,x=-75.3-(z-161.5)*.61
  const p=[x+5.73,z+3.49],a=1.97
  street.parked.push({p,a,v:0,parked:true,seed:((i*37+7)%97)/97})
  const point=(u,v)=>[p[0]+u*Math.cos(a)+v*Math.sin(a),p[1]+u*Math.sin(a)-v*Math.cos(a)]
  street.obstacles.push({parked:true,p:[point(-.94,-2.14),point(.94,-2.14),point(.94,2.14),point(-.94,2.14)]})
 }
}
export function coast(scene,map,height,props,tile,lights,trees){
 const route=walkLine(map),road=z=>lineX(route,z)
 const b=new Batch(scene,148),surface=new Surface(),rng=random(716)
 const put=(shape,c,x,z,y,w,h,d,a=0)=>b.add(shape,c,x,height(x,z)+y,z,w,h,d,a)
 const block=(...args)=>put(box,...args)
 const pt=(x,z,h)=>[x,height(x,z)+h,z]
 const strip=(a,z,u,v,y,c)=>surface.quad(pt(road(a)+u,a,y),pt(road(z)+u,z,y),pt(road(z)+v,z,y),pt(road(a)+v,a,y),c)
 const clear=z=>[8,-364,-828,-1601,-1705,-49,-135,-716,-1050,124].every(k=>Math.abs(k-z)>12)
 for(let z=-1668.6;z<148;z+=2){
  const end=Math.min(z+2,148)
  strip(z,end,-4.43,4.43,-.018,'#e1c8a9')
  strip(z,end,-3.14,3.14,-.011,'#ede1c7')
  for(let s of [-1,1])strip(z,end,3.14*s,3.43*s,-.005,'#a4664b')
  strip(z,z+.12,-4.36,4.36,-.002,'#b79579')
 }
 for(let z=-1667,i=0;z<145;z+=8,i++){
  const x=road(z),a=Math.atan2(road(z+2)-road(z-2),4)
  if(clear(z)&&z< -100&&z> -1650){
   const u=x-4.56
   block('#d3b694',u,z,.34,.34,.8,8.07,a)
   block('#eee1cb',u,z,.77,.45,.11,8.09,a)
   if(i%4){
    block('#56723c',u-.56,z,1.05,1,1.58,8.1,a)
   }else{
    for(let k=-15;k<16;k++)put(tube,'#3f504c',u+Math.sin(a)*k*.256,z+Math.cos(a)*k*.256,1.27,.024,1.13,.024)
    block('#3c524d',u,z,1.76,.08,.08,8.1,a)
   }
  }
  if(clear(z)&&i%2===0&&z<100){
   const u=x+3.75
   if(i%4)trees.pine(u,z,5.3+rng()*1.7)
   else trees.palm(u,z,6.4+rng()*2.2)
   block('#ad8755',u,z,.034,1.34,.1,1.34,a)
  }
  if(i%3===0&&clear(z)){
   const u=x-3.68
   put(tube,'#314845',u,z,1.94,.062,3.93,.062)
   put(tube,'#233c3c',u,z,.39,.148,.8,.148)
   put(tube,'#344a48',u,z,3.79,.245,.17,.245)
   put(ball,'#fff4c9',u,z,4.09,.24,.31,.24)
   put(tube,'#324d49',u,z,4.38,.29,.12,.29)
   lights.push([u,height(u,z)+4.08,z])
   for(let j=0;j<4;j++)block('#926246',u+.18*j,z+2,.5,.159,.085,2.06,a)
   for(let j=0;j<3;j++)block('#966449',u,z+2,.68+j*.14,.065,.12,2.06,a)
   for(let k of [-1,1])block('#263e38',u+.24,z+2+k*.81,.24,.7,.49,.11,a)
  }
 }
 for(const [x,z,w,d]of [[-1,10,38,53],[-940,-265,34,11]]){
   for(let u=-w/2;u<w/2;u++)for(let v=-d/2;v<d/2;v++){
    const p=(a,c)=>pt(x+a,z+c,-.056)
    surface.quad(p(u,v),p(u+1,v),p(u+1,v+1),p(u,v+1),(u+v)%6?'#e1ccb0':'#b78764')
   }
 }
 for(let i=0;i<28;i++){
  let z=182.35+i*5.31
  block('#f1eddb',-75.3-(z-161.5)*.61+5.73,z+3.49,.029,5.45,.027,.1,.4)
 }
 for(const [x,z,r,h,c]of [[-69.7,152.4,6.93,.026,'#747679'],[-69.7,152.4,2.74,.17,'#e6d5bd'],[-69.7,152.4,2.46,.22,'#708348']])put(tube,c,x,z,h/2,r,h,r)
 trees.palm(-69.7,152.4,6.5)
 const mesh=surface.flush(scene,tile)
 streetFinish(tile,'pavers',3.3)(mesh)
 label(scene,'VORAMAR',8.67,height(4,-1713)+3.62,-1692.49,.225,5.82,.79,'#14676e')
 b.flush()
}
