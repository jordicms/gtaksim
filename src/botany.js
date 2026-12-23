import * as T from 'three'
import {Surface,texture,cos,sin,PI} from './art.js'
import {random} from './geo.js'
import shoots from '../assets/shoots.json' with {type:'json'}

// Paint a cutout branch once per species. Only the twig tips move in the wind.
function foliageMap(kind){
 const needle=kind==='Cipres',olive=kind==='Olivo',pine=kind==='Pino'
 const map=texture(c=>{
   const r=random(837)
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
       const hue=olive?70+r()*26:pine?79+r()*23:78+r()*32
       const lum=(pine?21:24)+t*15+r()*19
       c.fillStyle='hsl('+hue+' '+(olive?19:pine?35:32)+'% '+lum+'%)'
       c.beginPath();c.ellipse(px,py,l,l*(needle?.23:olive?.28:pine?.38:.54),a,0,PI*2);c.fill()
       if(pine){
         c.strokeStyle='hsl('+(hue-5)+' 39% '+(lum+8)+'%)';c.lineWidth=1.6
         for(let q=-2;q<=2;q++){
           const th=a+.193*q
           c.beginPath();c.moveTo(px,py);c.lineTo(px+cos(th)*l*1.63,py+sin(th)*l*1.63);c.stroke()
         }
       }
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
 for(const key of ['Olivo','Cipres','Seto','Flor','Pino']){
   const g=foliageGeometry(key)
   g.name=key+'.Copa'
   const mat=new T.MeshLambertMaterial({map:foliageMap(key),side:T.DoubleSide,alphaTest:.32,vertexColors:true})
   mat.userData.sharedBlock=true
   const time=mat.userData.breeze={value:0}
   mat.onBeforeCompile=shader=>{
     shader.uniforms.windTime=time
     shader.vertexShader='uniform float windTime;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
       #include <begin_vertex>
       float offset=position.x*2.+position.z+position.y;
       float wind=uv.y*uv.y;
       #ifdef USE_INSTANCING
         offset+=instanceMatrix[3].x*.31+instanceMatrix[3].z*.14;
         wind/=max(.88,length(instanceMatrix[1].xyz)*.52);
       #endif
       transformed.x+=.037*wind*sin(offset+windTime*1.6);
       transformed.z+=.025*wind*cos(offset*.53+windTime*2.1);
     `)
   }
   g.userData.finishMaterial=mat
   result[key]=g
 }
 return result
}

// A spreading Mediterranean crown. The coarse branches and the alpha-tested
// outer sprays share one placement, scale and orientation per tree.
export function umbrella(sprig,soil){
 const trunk=new Surface(),foliage=new Surface(),r=random(561)
 const p=(a,d,y)=>[cos(a)*d,y,sin(a)*d]
 function limb(a,b,r0,r1){
  const u=new T.Vector3(...a),v=new T.Vector3(...b),dir=v.clone().sub(u).normalize()
  const t=new T.Vector3(1,0,0).cross(dir).normalize(),s=t.clone().cross(dir)
  const pt=(o,i,R)=>o.clone().addScaledVector(t,R*cos(i*PI/3)).addScaledVector(s,R*sin(i*PI/3)).toArray()
  for(let i=0;i<6;i++)trunk.quad(pt(u,i,r0),pt(u,i+1,r0),pt(v,i+1,r1),pt(v,i,r1),i%2?'#755848':'#604b3e')
 }
 const fork=[.037,.42,-.029],bend=[.015,.227,-.038]
 limb([0,-.071,0],bend,.031,.023);limb(bend,fork,.023,.019)
 for(let j=0;j<9;j++){
  const a=j*2.4,d=j===8?.047:.205+r()*.16,h=.99-d*.51+r()*.058
  const head=p(a,d,h),elbow=p(a-.135,d*.54,h-.231)
  limb(fork,elbow,.012,.008);limb(elbow,head,.009,.003)
  for(let l=0;l<2;l++){
   const angle=a+(l?.32:-.3),radius=d+(l?.042:-.054)
   const centre=p(angle,radius,h+(l?-.014:.037))
   const w=.128+r()*.064
   const pt=i=>{
     const angle=i*PI/3+1.6*j
     return [centre[0]+cos(angle)*w,centre[1]+.027*sin(i*2.73+j),centre[2]+sin(angle)*w]
   }
   for(let i=0;i<6;i++){
     const top=[centre[0],centre[1]+.102,centre[2]],base=[centre[0],centre[1]-.044,centre[2]]
     trunk.tri(base,pt(i),pt((i+1)%6),i%2?'#475637':'#506239')
     trunk.tri(pt(i),top,pt((i+1)%6),i%2?'#697943':'#5f753d')
     const th=i*PI/3+j+l*.55,tilt=.67+1.65*r()
     const scale=.17+.11*r(),shade=new T.Color().setScalar(.69+r()*.46)
     const spray=(u,t)=>{
       const ext=t*scale*Math.sin(tilt)+.026
       return [centre[0]+cos(th)*ext-sin(th)*u,
               centre[1]+scale*t*cos(tilt)+.36*u-.021,
               centre[2]+sin(th)*ext+cos(th)*u]
     }
     foliage.quad(spray(-.139,0),spray(.139,0),spray(.139,1),spray(-.139,1),shade)
   }
  }
 }
 const g=trunk.geometry(),tips=foliage.geometry()
 g.name='Pino';tips.name='Pino.Copa'
 if(soil){
   const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
   mat.userData.sharedBlock=true
   mat.onBeforeCompile=shader=>{
     shader.uniforms.pineGrain={value:soil}
     shader.vertexShader='varying vec3 woodPos; varying float needles;\n'+shader.vertexShader.replace(
       '#include <begin_vertex>',`
         #include <begin_vertex>
         woodPos=position;
         needles=step(color.r,color.g);
       `)
     shader.fragmentShader='varying vec3 woodPos; varying float needles;uniform sampler2D pineGrain;\n'+shader.fragmentShader
       .replace('#include <color_fragment>',`
         #include <color_fragment>
         vec2 bark=vec2(woodPos.x+woodPos.z*.67,woodPos.y*.22);
         vec2 tuft=woodPos.xz+woodPos.y*vec2(.64,-1.07);
         vec3 grain=texture2D(pineGrain,mix(bark*4.2,tuft*.98,needles)).rgb;
         if(needles>.5 && grain.g+grain.b*.6<.781)discard;
         diffuseColor.rgb*=.46+.76*grain.g+.33*grain.b;
         diffuseColor.rgb*=mix(vec3(.74+.53*grain.r),vec3(.99,1.04,.89),needles);
       `)
   }
   g.userData.finishMaterial=mat
 }
 tips.userData.finishMaterial=sprig.userData.finishMaterial
 g.userData.crown=tips
 return g
}
