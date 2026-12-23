import * as T from 'three'
import {random} from '../../../geo.js'
import {texture} from '../../../art.js'

// Adelfas, setos y matas de jardinera: ramitas con hoja de verdad en vez de
// bolas. Una sola forma con dos densidades, repetida con giro y talla.
let comun
function preparar(small){
 if(comun)return comun
 const r=random(5521),mapa=texture((c,w)=>{
   c.clearRect(0,0,w,w);c.lineCap='round'
   for(let k=0;k<7;k++){
     const x0=w*(.5+(r()-.5)*.16),y0=w*.98,x1=w*(.12+.76*k/6),y1=w*(.08+r()*.2)
     c.strokeStyle='#6b6a42';c.lineWidth=2.6;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo((x0*2+x1)/3,(y0+y1)/2,x1,y1);c.stroke()
     for(let i=2;i<17;i++){
       const f=i/16,x=(1-f)*(1-f)*x0+2*f*(1-f)*(x0*2+x1)/3+f*f*x1,y=(1-f)*(1-f)*y0+f*(1-f)*(y0+y1)+f*f*y1
       for(const s of [-1,1]){const a=-Math.PI/2+s*(.5+r()*.5)+(x1-x0)/w,l=w*(.09+r()*.05),g=l*.13;c.fillStyle=`hsl(${82+r()*24} ${24+r()*18}% ${24+r()*20}%)`;c.beginPath();c.moveTo(x,y);const u=x+Math.cos(a)*l,v=y+Math.sin(a)*l;c.quadraticCurveTo((x+u)/2-Math.sin(a)*g*2,(y+v)/2+Math.cos(a)*g*2,u,v);c.quadraticCurveTo((x+u)/2+Math.sin(a)*g*2,(y+v)/2-Math.cos(a)*g*2,x,y);c.fill()}
     }
   }
 },256)
 mapa.wrapS=mapa.wrapT=T.ClampToEdgeWrapping
 const forma=N=>{
   const p=[],n=[],uv=[],col=[],o=new T.Vector3(),u=new T.Vector3(),v=new T.Vector3()
   for(let i=0;i<N;i++){
     const f=(i+.5)/N,a=i*2.39996,y=1-f*.98,s=Math.sqrt(1-y*y*.96),k=.55+.4*r()
     o.set(Math.cos(a)*s*k,y*.78*k+.05,Math.sin(a)*s*k);const N1=o.clone().setY(o.y+.25).normalize()
     u.set(-Math.sin(a),(r()-.5)*.5,Math.cos(a)).normalize();v.copy(N1).multiplyScalar(.6).add(new T.Vector3((r()-.5)*.5,.75,(r()-.5)*.5)).normalize()
     const w=.27*Math.sqrt(48/N),l=.5*Math.sqrt(48/N),t=.45+.55*Math.min(1,Math.max(0,o.y*1.1+k-.45))
     const e=(x,z)=>[o.x+u.x*x*w+v.x*z*l,Math.max(-.02,o.y+u.y*x*w+v.y*z*l),o.z+u.z*x*w+v.z*z*l]
     for(const [x,z,q,j] of [[-1,-.45,0,0],[1,-.45,1,0],[1,.55,1,1],[-1,-.45,0,0],[1,.55,1,1],[-1,.55,0,1]]){p.push(...e(x,z));n.push(N1.x,N1.y,N1.z);uv.push(q,j);col.push(t,t,t)}
   }
   const g=new T.BufferGeometry();for(const [k,a,s] of [['position',p,3],['normal',n,3],['uv',uv,2],['color',col,3]])g.setAttribute(k,new T.Float32BufferAttribute(a,s))
   return g
 }
 const mat=new T.MeshLambertMaterial({map:mapa,vertexColors:true,side:T.DoubleSide,alphaTest:.4,alphaToCoverage:true})
 mat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')}
 mat.customProgramCacheKey=()=>'matas-ferrandis'
 return comun={mat,forma:forma(small?20:46)}
}
// `puestas`: {x,y,z,ancho,alto,largo,giro,tono}
export function matas({scene,small},puestas,nombre){
 if(!puestas.length)return null
 const {mat,forma}=preparar(small),m=new T.InstancedMesh(forma,mat,puestas.length),o=new T.Object3D(),c=new T.Color()
 puestas.forEach((q,i)=>{const r=random(Math.round(q.x*41)*97+Math.round(q.z*23)>>>0),t=.8+.35*r();o.position.set(q.x,q.y,q.z);o.rotation.set(0,(q.giro??0)+(q.largo?0:r()*6.3),0);o.scale.set(q.ancho*(.9+.2*r()),q.alto*(.88+.24*r()),(q.largo??q.ancho)*(.92+.16*r()));o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,q.tono?c.set(q.tono).multiplyScalar(t):c.setRGB(t*(.95+.15*r()),t,t*(.85+.15*r())))})
 m.name='Matas · '+nombre;m.castShadow=m.receiveShadow=true;m.computeBoundingSphere();scene.add(m)
 return m
}
