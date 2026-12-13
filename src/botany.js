import * as T from 'three'
import {Surface,texture,cos,sin,PI} from './art.js'
import {random} from './geo.js'
import shoots from '../assets/shoots.json' with {type:'json'}

// Paint a cutout branch once per species. Only the twig tips move in the wind.
function foliageMap(kind){
 const r=random(837),needle=kind==='Cipres',olive=kind==='Olivo'
 const map=texture(c=>{
   const line=(x,y,u,v,size)=>{
     c.lineWidth=size;c.strokeStyle=olive?'#907857':'#536038'
     c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
   }
   for(let j=0;j<13;j++){
     const x=256,y=466-j*29,side=j%2?1:-1
     const u=x+side*(needle?144:156)*(1.2-j*.05)*(.68+r()*.45)
     const v=Math.max(36,y-52-r()*(needle?154:89))
     line(x,y,x,y-36,4);line(x,y,u,v,3)
     for(let i=0;i<24;i++){
       const t=r(),a=Math.atan2(v-y,u-x)+(i%2?.72:-.72)+(r()-.5)*.8
       const l=12+r()*16
       const px=x+(u-x)*t+l*cos(a),py=y+(v-y)*t+l*sin(a)
       c.fillStyle='hsl('+(olive?70+r()*26:85+r()*36)+' '+(olive?19:36)+'% '+(26+t*17+r()*20)+'%)'
       c.beginPath();c.ellipse(px,py,l,l*(needle?.23:olive?.28:.64),a,0,PI*2);c.fill()
       if(kind==='Flor'&&i%7===1&&t>.39){
         c.fillStyle=['#da4567','#fe90a0','#b52b65'][j%3]
         for(let q=0;q<3;q++){
           c.beginPath();c.ellipse(px+9*cos(q*2.1),py+9*sin(q*2.1),14,9,q*2.1,0,2*PI);c.fill()
         }
       }
     }
   }
 })
 map.wrapS=map.wrapT=T.ClampToEdgeWrapping
 return map
}

export function foliageGeometry(kind){
 const r=random(75),s=new Surface(),olive=kind==='Olivo',needle=kind==='Cipres'
 const centres=shoots[kind]||[[0,0,0,1]]
 for(const [x,y,z,scale] of centres){
   const phase=r()*2*PI
   for(let i=0;i<(olive?8:needle?10:13);i++){
     const a=phase+i*2.4,tilt=needle?.47+r()*.51:.34+r()*1.7
     const w=scale*(.52+.34*r()),h=scale*(1.12+r()*.5)
     const base=needle?-.24:olive?-.22:-.62
     const point=(u,t)=>[
       x+cos(a)*(t+base)*h*sin(tilt)-sin(a)*w*u,
       y+(t+base)*h*cos(tilt)+(needle?.04:.13)*u*w,
       z+sin(a)*(t+base)*h*sin(tilt)+cos(a)*w*u]
     const c=new T.Color().setScalar(.63+r()*.6)
     s.quad(point(-1,0),point(1,0),point(1,1),point(-1,1),c)
   }
 }
 return s.geometry()
}

export function vegetation(){
 const result={}
 for(const key of ['Olivo','Cipres','Seto','Flor']){
   const g=foliageGeometry(key)
   const mat=new T.MeshLambertMaterial({map:foliageMap(key),side:T.DoubleSide,alphaTest:.32,vertexColors:true})
   mat.userData.sharedBlock=true
   const time=mat.userData.breeze={value:0}
   mat.onBeforeCompile=shader=>{
     shader.uniforms.windTime=time
     shader.vertexShader='uniform float windTime;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
       #include <begin_vertex>
       float offset=position.x*2.+position.z+position.y;
       #ifdef USE_INSTANCING
         offset+=instanceMatrix[3].x*.31+instanceMatrix[3].z*.14;
       #endif
       transformed.x+=.035*uv.y*sin(offset+windTime*1.6);
       transformed.z+=.024*uv.y*cos(offset*.53+windTime*2.1);
     `)
   }
   g.userData.finishMaterial=mat
   result[key]=g
 }
 return result
}

// A spreading Mediterranean crown. The coarse branches and the alpha-tested
// outer sprays share one placement, scale and orientation per tree.
export function umbrella(sprig){
 const trunk=new Surface(),foliage=new Surface(),r=random(561)
 const p=(a,d,y)=>[cos(a)*d,y,sin(a)*d]
 function limb(a,b,r0,r1){
  const u=new T.Vector3(...a),v=new T.Vector3(...b),dir=v.clone().sub(u).normalize()
  const t=new T.Vector3(1,0,0).cross(dir).normalize(),s=t.clone().cross(dir)
  const pt=(o,i,R)=>o.clone().addScaledVector(t,R*cos(i*PI/3)).addScaledVector(s,R*sin(i*PI/3)).toArray()
  for(let i=0;i<6;i++)trunk.quad(pt(u,i,r0),pt(u,i+1,r0),pt(v,i+1,r1),pt(v,i,r1),i%2?'#755848':'#604b3e')
 }
 const fork=[.042,.454,-.026]
 limb([0,-.045,0],fork,.033,.024)
 for(let j=0;j<10;j++){
  const a=j*2.4,d=j===9?.045:.246+r()*.167,h=.989-d*.52+r()*.066
  const centre=p(a,d,h),elbow=p(a,d*.61,h-.222)
  limb(fork,elbow,.015,.009);limb(elbow,centre,.009,.004)
  const crown=(i,k,y)=>centre.map((v,l)=>v+p(i*PI/4,k*(1+.11*sin(j+i*2.36)),y)[l])
  for(let i=0;i<8;i++){
   trunk.tri(crown(0,0,-.121),crown(i,.216,-.021),crown(i+1,.216,-.021),'#384c2a')
   trunk.tri(crown(i,.216,-.021),crown(0,0,.126),crown(i+1,.216,-.021),i%2?'#496733':'#536e38')
   const angle=i*PI/4+j,phase=r()*1.92+.19
   const pt=(w,t)=>centre.map((v,l)=>v+[cos(angle)*(.048+t*.334*sin(phase))-sin(angle)*w,.326*t*cos(phase)-.045+w*.34,sin(angle)*(.048+t*.334*sin(phase))+cos(angle)*w][l])
   foliage.quad(pt(-.203,0),pt(.203,0),pt(.203,1),pt(-.203,1),'#d0e7bb')
  }
 }
 const g=trunk.geometry(),tips=foliage.geometry()
 tips.userData.finishMaterial=sprig.userData.finishMaterial
 g.userData.crown=tips
 return g
}
