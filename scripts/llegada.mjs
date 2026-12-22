// Prepara la ciudad ligera que se ve durante la carga: relieve, volúmenes
// del Catastro como cajas, copas de los árboles y el suelo pintado con el propio mapa.
import {readFile} from 'node:fs/promises'
import {gzipSync} from 'node:zlib'
import {elevation,lineX} from '../src/geo.js'
import {installSurvey} from '../src/roofPlan.js'
import {pack,columns,leaves} from '../src/llegada/paquete.js'
import {ground,patch,frame} from '../src/llegada/marco.js'

// Malla más densa en el casco y abierta hacia la sierra y el horizonte.
export function spread(from,to,focus,count,step){
 const line=[focus]
 for(const [end,side] of [[from,-1],[to,1]]){
   const n=Math.round((count-1)*(side<0?(focus-from)/(to-from)*.5+.25:(to-focus)/(to-from)*.5+.25))
   const total=Math.abs(end-focus)
   // Paso inicial fijo y crecimiento geométrico hasta el borde.
   let low=1,high=1.4
   for(let i=0;i<50;i++){
     const g=(low+high)/2,sum=g===1?n*step:step*(g**n-1)/(g-1)
     if(sum<total)low=g;else high=g
   }
   for(let i=1,at=0,d=step;i<=n;i++){at+=d;d*=low;line.push(focus+side*(i===n?total:at))}
 }
 return line.sort((a,b)=>a-b).map(n=>Math.round(n*10)/10)
}
// Rectángulo de menor área que contiene la planta.
export function enclose(p){
 let best
 for(let i=0;i<p.length;i++){
   const [ax,az]=p[i],[bx,bz]=p[(i+1)%p.length],l=Math.hypot(bx-ax,bz-az)
   if(l<.8)continue
   const c=(bx-ax)/l,s=(bz-az)/l
   let l0=1e9,l1=-1e9,d0=1e9,d1=-1e9
   for(const [x,z] of p){const u=x*c+z*s,v=z*c-x*s;l0=Math.min(l0,u);l1=Math.max(l1,u);d0=Math.min(d0,v);d1=Math.max(d1,v)}
   const area=(l1-l0)*(d1-d0)
   if(!best||area<best.area)best={area,w:l1-l0,d:d1-d0,a:Math.atan2(s,c),x:(l0+l1)/2*c-(d0+d1)/2*s,z:(l0+l1)/2*s+(d0+d1)/2*c}
 }
 return best
}
const areaOf=p=>Math.abs(p.reduce((n,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return n+x*v-u*z},0))/2
export async function arrivalPack(map){
 map={...map,buildings:map.buildings.map(b=>({...b}))}
 const survey=JSON.parse(await readFile('data/cubiertas.json','utf8'))
 installSurvey(map.buildings,survey)
 const height=elevation(map),edge=z=>lineX(map.shore,z)
 const xs=spread(-9000,9000,-900,176,30),zs=spread(-9000,9000,-150,196,30)
 const heights=new Int16Array(xs.length*zs.length)
 for(const [j,z] of zs.entries())for(const [i,x] of xs.entries())
   heights[j*xs.length+i]=x>edge(z)-6?0:Math.round(Math.max(.3,height(x,z))*10)
 const list=[],within=(x,z)=>x>frame.x0&&x<frame.x1&&z>frame.z0&&z<frame.z1
 const place=(x,z)=>[Math.round((x-frame.x0)/(frame.x1-frame.x0)*65535),Math.round((z-frame.z0)/(frame.z1-frame.z0)*65535)].flatMap(v=>[v>>8,v&255])
 for(const b of map.buildings){
   const q=enclose(b.p)
   if(!q||b.h<2.6)continue
   const {x,z}=q
   if(!within(x,z))continue
   const area=areaOf(b.p)
   if(area<34)continue
   // Una planta en L ocupa menos que su rectángulo.
   const fit=Math.sqrt(Math.max(.45,Math.min(1,area/q.area)))
   list.push({x,z,w:q.w*fit,d:q.d*fit,a:q.a,h:b.h,y:height(x,z),roof:(b.roofRecord||0)&31})
 }
 // Orden por celdas: los vecinos comparten bytes altos.
 const cell=b=>Math.floor(b.z/160)*4096+Math.floor(b.x/160)
 list.sort((a,b)=>cell(a)-cell(b)||a.x-b.x)
 const n=list.length,boxes=new Uint8Array(n*columns)
 const byte=v=>Math.max(0,Math.min(255,Math.round(v)))
 list.forEach((b,i)=>{
   const turn=((b.a%Math.PI)+Math.PI)%Math.PI
   ;[...place(b.x,b.z),byte(b.w*2.5),byte(b.d*2.5),byte(turn/Math.PI*255),byte(b.h*4),byte(b.y),b.roof].forEach((v,k)=>boxes[k*n+i]=v)
 })
 const grove=survey.trees.filter(([x,z])=>within(x,z)&&x<edge(z)-12).sort((a,b)=>cell({x:a[0],z:a[1]})-cell({x:b[0],z:b[1]})||a[0]-b[0])
 const trees=new Uint8Array(grove.length*leaves)
 grove.forEach(([x,z,size],i)=>[...place(x,z),byte(height(x,z)),byte(size*8)].forEach((v,k)=>trees[k*grove.length+i]=v))
 const shore=[]
 for(let z=-9000;z<=9000;z+=20)shore.push(Math.round(edge(z)*10)/10)
 const images=await Promise.all([ground,patch].map(({file})=>readFile('assets/'+file)))
 return gzipSync(pack({nx:xs.length,nz:zs.length,xs,zs,shore,count:n,grove:grove.length},heights,boxes,trees,images),{level:9})
}
