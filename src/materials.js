import {streetFinish} from './pbr.js'
import * as T from 'three'
import {random} from './geo.js'
import {texture,Surface,PI,sin,cos} from './art.js'

// Texture coordinates in metres keep joints continuous across road segments.
export function planar(mesh,scale){
 const {position,uv}=mesh.geometry.attributes
 for(let i=0;i<position.count;i++)uv.setXY(i,position.getX(i)/scale,position.getZ(i)/scale)
}
function noise(c,w,h,r,amount){
 const data=c.getImageData(0,0,w,h),a=data.data
 for(let i=0;i<a.length;i+=4){
   const f=(r()+r()+r()-1.5)*amount
   for(let j=0;j<3;j++)a[i+j]+=f
 }
 c.putImageData(data,0,0)
}
export function slabs(){
 return texture((c,w,h)=>{
   const r=random(84)
   c.fillStyle='#867863';c.fillRect(0,0,w,h)
   for(let i=0;i<8;i++)for(let j=0;j<8;j++){
    c.fillStyle='hsl('+(31+6*r())+' 25% '+(73+r()*9)+'%)'
    c.fillRect(i*64+1,j*64+1,63,63)
    c.fillStyle='#fff9eb96';c.fillRect(i*64+1,j*64+1,63,1.8);c.fillRect(i*64+1,j*64+1,1.5,62)
   }
   for(let j=0;j<1300;j++){
     const x=r()*w,y=r()*h,size=1+r()**3*37
     const g=c.createRadialGradient(x,y,0,x,y,size)
     g.addColorStop(0,j%2?'#8c644b26':'#fff8e937');g.addColorStop(1,'#b49a7000')
     c.fillStyle=g;c.fillRect(x-size,y-size,size*2,size*2)
   }
   noise(c,w,h,r,24)
 })
}
export function tarmac(glow){
 const map=texture((c,w,h)=>{
   const r=random(638)
   c.fillStyle='#585a60';c.fillRect(0,0,w,h)
   for(let i=0;i<3200;i++){
    const x=r()*w,y=r()*h,size=1+r()**4*115
    const grad=c.createRadialGradient(x,y,0,x,y,size)
    grad.addColorStop(0,r()>.52?'#c4bcb614':'#24263211');grad.addColorStop(1,'#585a6000')
    c.fillStyle=grad;c.fillRect(x-size,y-size,size*2,size*2)
   }
   for(let i=0;i<6;i++){
    let x=r()*w,y=r()*h,a=r()*6
    c.beginPath();c.moveTo(x,y)
    for(let j=0;j<26;j++){a+=r()*1.8-.9;x+=cos(a)*r()*14;y+=sin(a)*r()*14;c.lineTo(x,y)}
    c.strokeStyle='#2623307d';c.lineWidth=1.35;c.stroke()
   }
   noise(c,w,h,r,36)
   for(let i=0;i<48000;i++){
    c.fillStyle=r()<.5?'#161c2648':'#f9eacf54';c.fillRect(r()*w,r()*h,1.7,r()*2.2)
   }
 },1024)
 return streetFinish(map,'road',8.4,glow)
}
// A folded spine and tapered leaflets give perforated shadows without alpha sorting.
export function plume(){
 const s=new Surface(),r=random(76)
 const p=(u,v=0,t=0)=>[u*3.55,3.8*u-4.85*u*u-Math.abs(v)*.77-t,v]
 for(let j=0;j<40;j++){
   const u=j/40,f=u+1/40,w=.04*(1-u)+.008
   s.quad(p(u,-w),p(u,w),p(f,w),p(f,-w),'#c4b058')
   for(const k of [-1,1]){
    const v=k*(.23+.46*sin(PI*u))*(.72+.35*r())*(1-u**6)
    const b=u+.052+.075*r(),t=p(b,v,.12*r())
    const m=p((u+b)*.5,v*.54,-.055)
    const c=['#e1e9aa','#9db860','#f9ef99','#cae291'][Math.floor(r()*4)]
    s.tri(p(u),m,t,c);s.tri(p(u),p(f-.004),m,c);s.tri(m,p(f-.004),t,c)
   }
 }
 const g=s.geometry()
 g.name='Palmera.Hoja'
 return g
}
export function bark(){
 const s=new Surface(),r=random(8)
 const p=(u,a,d)=>[cos(a)*d,u-.5+sin(a*3+u*24)*.003,sin(a)*d]
 for(let j=0;j<33;j++)for(let i=0;i<10;i++){
   const u=j/33,v=(j+1)/33,a=(i+j*.5)*PI/5,b=a+PI/5
   const d=1+.44*(1-u)**8+.32*u**6
   const c=['#88674b','#946b45','#755035','#ac8051'][Math.floor(r()*4)]
   const pt=p((u+v)*.5,(a+b)*.5,d*(1.07+r()*.14))
   s.tri(p(u,a,d),p(u,b,d),pt,'#513927')
   s.tri(p(u,a,d),pt,p(v,a,d),c);s.tri(p(v,a,d),pt,p(v,b,d),'#ba8d5f');s.tri(pt,p(u,b,d),p(v,b,d),c)
 }
 const g=s.geometry()
 g.name='Palmera.Tronco'
 return g
}
export function foliage(){
 const s=new Surface(),r=random(32)
 for(let i=0;i<295;i++){
   const a=r()*PI*2,y=r()*2-1,w=Math.sqrt(1-y*y)*(.64+.36*r()),x=w*cos(a),z=w*sin(a)
   const l=.068+.135*r(),b=r()*PI
   const shade=new T.Color().setScalar((.68+.32*r())*(.85+.30*y))
   s.tri([x-l*cos(b),y,z-l*sin(b)],[x+l*cos(b),y+.04,z+l*sin(b)],[x+.12*cos(a),y+l,z+.12*sin(a)],shade)
 }
 return s.geometry()
}

// Irregular, stratified stone for the rock cuttings and coastal protection.
export function weatheredStone(soil,detail=1){
 const outcrop=new T.IcosahedronGeometry(1,detail)
 const pos=outcrop.attributes.position
 const facets=[]
 for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
   const size=1+.088*Math.cos(8*x+7*y+5*z)+.073*Math.sin(11*x-8*z)
   pos.setXYZ(i,x*size+y*.21,(y>.35?.37+(y-.35)*.52:y)*size,z*size)
   const t=.74+.13*y+.105*Math.cos(y*14+x*7+z*2)
   facets.push(t,.91*t,.82*t)
 }
 outcrop.setAttribute('color',new T.Float32BufferAttribute(facets,3))
 outcrop.computeVertexNormals()
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 mat.onBeforeCompile=shader=>{
   shader.uniforms.strata={value:soil}
   shader.vertexShader='varying vec3 crag;\n'+shader.vertexShader.replace(
     '#include <begin_vertex>','#include <begin_vertex>\n crag=position;')
   shader.fragmentShader='varying vec3 crag; uniform sampler2D strata;\n'+shader.fragmentShader
     .replace('#include <color_fragment>',`
       #include <color_fragment>
       vec2 p=vec2(crag.x+.87*crag.z,crag.y-.18*crag.x);
       vec3 grain=texture2D(strata,p*.18).rgb;
       float layer=sin(crag.y*27.+.84*crag.z+3.*grain.r);
       diffuseColor.rgb*=.57+.56*grain.g+.43*grain.b+.093*layer;
     `)
 }
 outcrop.userData.finishMaterial=mat
 return outcrop
}
