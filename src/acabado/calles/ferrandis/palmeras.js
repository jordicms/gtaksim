import * as T from 'three'
import {random} from '../../../geo.js'
import {texture} from '../../../art.js'

// Palmera canaria, datilera y washingtonia. Ocupan el sitio y la altura de las
// del juego: aquí solo cambia cómo están hechas. Sin fotos ni modelos.
const {cos,sin,PI,min,max,sqrt,hypot,round}=Math
const V=(x,y,z)=>new T.Vector3(x,y,z)

// Lámina de hojas: arriba, una palma de pluma; abajo, un abanico.
function mapaPalma(){
 const r=random(7741)
 const t=texture((c,w,h)=>{
   c.clearRect(0,0,w,h);c.lineCap='round'
   const M=h/2,y0=M/2
   // Pluma: folíolos finos a los dos lados del nervio, más cortos en las puntas.
   for(let i=0;i<150;i++){
     const f=i/150,x=w*(.03+.95*f),l=M*.47*min(1,.34+f*3.4)*sqrt(max(0,1-f**3.4))*(.9+r()*.13)
     for(const s of [-1,1]){
       const a=(.98-.52*f)+(r()-.5)*.1,u=x+cos(a)*l*1.02,v=y0+s*sin(a)*l,g=2.5+2.1*sin(PI*min(1,f+.2))
       const tono=74+r()*22,luz=23+r()*17
       c.fillStyle=`hsl(${tono} ${24+r()*16}% ${luz}%)`
       c.beginPath();c.moveTo(x-g*.7,y0);c.quadraticCurveTo((x+u)/2-g*.2,(y0+v)/2+s*g*.5,min(w-1,u),v);c.quadraticCurveTo((x+u)/2+g,(y0+v)/2-s*g*.5,x+g*.8,y0);c.fill()
     }
   }
   c.strokeStyle='#8d9160';c.lineWidth=5;c.beginPath();c.moveTo(0,y0);c.lineTo(w*.6,y0);c.stroke()
   c.lineWidth=2.4;c.beginPath();c.moveTo(w*.55,y0);c.lineTo(w*.97,y0);c.stroke()
   // Abanico: segmentos plegados que salen del final del pecíolo.
   const cx=w*.2,cy=M+M/2
   c.strokeStyle='#83874f';c.lineWidth=6;c.beginPath();c.moveTo(0,cy);c.lineTo(cx,cy);c.stroke()
   for(let i=0;i<46;i++){
     const a=(i/45-.5)*3.5+(r()-.5)*.03,l=(a>-1.1&&a<1.1?w*.76:w*.5)*(.86+r()*.13)*(.72+.28*cos(a*.8)),e=min(l,abs(M*.485/(sin(a)||1e-6)))
     const u=cx+cos(a)*e,v=cy+sin(a)*e,n=5.5
     c.fillStyle=`hsl(${76+r()*16} ${26+r()*14}% ${25+r()*16}%)`
     c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+(u-cx)*.62-sin(a)*n,cy+(v-cy)*.62+cos(a)*n);c.lineTo(u,v);c.lineTo(cx+(u-cx)*.62+sin(a)*n,cy+(v-cy)*.62-cos(a)*n);c.fill()
   }
 },1024,512)
 t.wrapS=t.wrapT=T.ClampToEdgeWrapping;t.name='Palma · Ferrandis'
 return t
}
const abs=Math.abs
// Tronco: a la izquierda, rombos de las palmas cortadas; a la derecha, anillos.
function mapaTronco(){
 const r=random(903)
 return texture((c,w,h)=>{
   c.fillStyle='#5b4a3c';c.fillRect(0,0,w,h)
   const W=w/2,nx=9,ny=26
   for(let j=-1;j<=ny;j++)for(let i=-1;i<=nx;i++){
     const x=(i+(j%2?.5:0))*W/nx,y=(j+(r()-.5)*.14)*h/ny,a=W/nx,b=h/ny*2,l=31+r()*9
     c.save();c.beginPath();c.rect(0,0,W,h);c.clip()
     for(const [k,q] of [[1,l*.74],[.9-r()*.08,l],[.55,l*1.1]]){
       c.fillStyle=`hsl(${27+r()*8} ${17+r()*7}% ${q}%)`;c.beginPath()
       c.moveTo(x+a/2,y+b/2-b/2*k);c.lineTo(x+a/2+a/2*k,y+b/2);c.lineTo(x+a/2,y+b/2+b/2*k*.9);c.lineTo(x+a/2-a/2*k,y+b/2);c.fill()
     }
     c.restore()
   }
   for(let y=0;y<h;y+=5+r()*7){
     c.strokeStyle=`hsl(${26+r()*8} ${12+r()*8}% ${28+r()*24}%)`;c.lineWidth=2+r()*4
     c.beginPath();c.moveTo(W+2,y);for(let x=W;x<=w;x+=16)c.lineTo(x,y+(r()-.5)*4);c.stroke()
   }
   for(let i=0;i<500;i++){const x=r()*w,y=r()*h;c.strokeStyle=r()<.5?'#2b221b44':'#c9b79a33';c.lineWidth=.8+r();c.beginPath();c.moveTo(x,y);c.lineTo(x+(r()-.5)*5,y+8+r()*26);c.stroke()}
 },512,512)
}
class Malla{
 p=[];n=[];uv=[];c=[]
 punto(p,n,u,v,c){this.p.push(p.x,p.y,p.z);this.n.push(n.x,n.y,n.z);this.uv.push(u,v);this.c.push(...(Array.isArray(c)?c:[c,c,c]))}
 geometria(nombre){const g=new T.BufferGeometry();for(const [k,v,s] of [['position',this.p,3],['normal',this.n,3],['uv',this.uv,2],['color',this.c,3]])g.setAttribute(k,new T.Float32BufferAttribute(v,s));g.name=nombre;return g}
}
// Copa en metros con el origen en la base de las palmas; el tronco va aparte y
// mide 1 de alto, para estirarlo a la altura de cada una.
const clases={
 canaria:{palmas:[74,40,20],largo:3.35,ancho:.66,cae:1.25,alza:1.42,baja:-.78,radio:.34,seca:9},
 datilera:{palmas:[46,28,15],largo:2.9,ancho:.58,cae:1.0,alza:1.35,baja:-.6,radio:.2,seca:6},
 washingtonia:{palmas:[62,36,20],largo:1.9,ancho:1.75,cae:.8,alza:1.4,baja:-.85,radio:.17,seca:16,abanico:true}
}
export const especies=Object.keys(clases)
function copa(e,nivel,semilla){
 const q=clases[e],r=random(semilla),hojas=new Malla(),N=q.palmas[nivel],pasos=[7,4,3][nivel],ensancha=[1,1.24,1.6][nivel],centro=V(0,.35,0)
 const palma=(az,el,largo,cae,tono,seca)=>{
   const d=V(cos(az),0,sin(az)),lado=V(-sin(az),0,cos(az)),filas=[]
   let p=V(cos(az)*q.radio*.5,.05+el*.16,sin(az)*q.radio*.5),a=el
   const torsion=(r()-.5)*(q.abanico?2.6:.5)
   for(let i=0;i<=pasos;i++){
     const f=i/pasos,t=d.clone().multiplyScalar(cos(a)).add(V(0,sin(a),0)),sube=d.clone().multiplyScalar(-sin(a)).add(V(0,cos(a),0))
     const w=q.ancho*ensancha*(q.abanico?.5:.5),g=torsion*f,L=lado.clone().multiplyScalar(cos(g)).addScaledVector(sube,sin(g))
     filas.push({p:p.clone(),L,sube,w,f})
     p=p.clone().addScaledVector(t,largo/pasos);a-=cae*(q.abanico?(f>.3?1.5:.3):.45+1.15*f)/pasos
   }
   const [v0,v1]=q.abanico?[0,.5]:[.5,1]
   // Quilla: los dos lados de la pluma caen en V desde el nervio.
   for(let i=1;i<=pasos;i++)for(const s of nivel===2?[0]:[-1,1]){
     const A=filas[i-1],B=filas[i],quilla=q.abanico?.3:.42
     const e=(F,k)=>F.p.clone().addScaledVector(F.L,k*F.w).addScaledVector(F.sube,-Math.abs(k)*F.w*quilla)
     const [k0,k1]=s?[0,s]:[-1,1],u=k=>v0+(v1-v0)*(.5+.5*k)
     const n=F=>F.p.clone().sub(centro).normalize().multiplyScalar(.75).add(F.sube).normalize()
     const tn=F=>tono.map(c=>c*(.55+.45*min(1,F.f*2.2+.12)))
     for(const [F,k] of [[A,k0],[A,k1],[B,k1],[A,k0],[B,k1],[B,k0]])hojas.punto(e(F,k),n(F),F.f*.985+.004,u(k),tn(F))
   }
 }
 for(let i=0;i<N;i++){
   const f=(i+.5)/N,el=q.alza-(q.alza-q.baja)*f**.8,t=.78+r()*.3-(f>.8?.12:0),viejo=f>.86?.16:0
   palma(i*2.39996+r()*.3,el+(r()-.5)*(q.abanico?.5:.14),q.largo*(q.abanico?.5+.6*r():1)*(.8+.24*sin(PI*min(1,f+.22)))*(.92+r()*.16),q.cae*(.75+r()*.4),[t*(1+viejo*1.6),t,t*(1-viejo)])
 }
 // Faldón de palmas secas pegado al tronco.
 const S=round(q.seca*[1,.7,.45][nivel])
 for(let i=0;i<S;i++)palma(i*2.4+r(),-1.02-r()*.36,q.largo*(.42+r()*.24),.3,[1.5,1.12,.72].map(c=>c*(.62+r()*.25)),true)
 return hojas.geometria('Palma '+e+' '+nivel)
}
function tronco(e,nivel){
 const lados=[14,9,6][nivel],pasos=[12,5,2][nivel],m=new Malla(),R=clases[e].radio
 // Radio a lo largo: pie ensanchado, caña y, en la canaria, la piña de arriba.
 const radio=f=>e==='canaria'?R*(1+.42*(1-f)**9+.3*T.MathUtils.smoothstep(f,.86,.97)-.34*T.MathUtils.smoothstep(f,.975,1)):e==='washingtonia'?R*(1.05+1.0*(1-f)**11-.16*f):R*(1+.5*(1-f)**12+.24*T.MathUtils.smoothstep(f,.93,1))
 const u0=e==='washingtonia'?.5:0,vueltas=1
 const P=(i,j)=>{const f=i/pasos,a=j/lados*2*PI,n=V(cos(a),0,sin(a)),ro=radio(f)*(1+.02*sin(5*a+f*9));return [V(n.x*ro,f,n.z*ro),n,u0+.5*(j/lados)*vueltas*.998+.001,f,.62+.38*min(1,f*14)]}
 for(let i=1;i<=pasos;i++)for(let j=0;j<lados;j++)for(const [a,b] of [[i-1,j],[i,j],[i,j+1],[i-1,j],[i,j+1],[i-1,j+1]])m.punto(...P(a,b))
 return m.geometria('Tronco '+e+' '+nivel)
}

let comun
function* preparar(small){
 if(comun)return comun
 const viento={value:0},haciaSol={value:new T.Vector3()},palma=mapaPalma();yield;const corteza=mapaTronco();yield
 corteza.wrapS=corteza.wrapT=T.RepeatWrapping
 const madera=new T.MeshLambertMaterial({map:corteza,vertexColors:true}),hojas=new T.MeshLambertMaterial({map:palma,vertexColors:true,side:T.DoubleSide,alphaTest:.36,alphaToCoverage:true})
 // El dibujo del tronco se repite cada 1,9 m, sea cual sea la altura.
 madera.customProgramCacheKey=()=>'palmera-tronco'
 madera.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvMapUv.y=uv.y*length(batchingMatrix[1].xyz)/1.9;')}
 hojas.customProgramCacheKey=()=>'palmera-hojas'
 hojas.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{vientoPalma:viento,haciaSolP:haciaSol})
   s.vertexShader='uniform float vientoPalma;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
     float faseP=batchingMatrix[3].x*.21+batchingMatrix[3].z*.13+atan(position.z,position.x)*2.;
     float bateP=sin(faseP+vientoPalma*1.05)+.45*sin(vientoPalma*2.9+faseP*3.);
     transformed.y+=.055*bateP*uv.x*uv.x;transformed.x+=.045*bateP*uv.x;`)
   s.fragmentShader='uniform vec3 haciaSolP;\n'+s.fragmentShader
     .replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
     .replace('#include <opaque_fragment>',`
       #if NUM_DIR_LIGHTS > 0
         float contraP=pow(max(0.,dot(normalize(-vViewPosition),haciaSolP)),3.);
         outgoingLight+=diffuseColor.rgb*vec3(1.1,1.12,.55)*directionalLights[0].color*(.04+.3*contraP)*RECIPROCAL_PI;
       #endif
       #include <opaque_fragment>`)
 }
 // El faldón y el revés de las palmas de lejos no necesitan más que tres versiones.
 const formas={};for(const e of especies){formas[e]=[];for(const n of [0,1,2].slice(small?1:0)){formas[e].push([tronco(e,n),copa(e,n,411+especies.indexOf(e)*97)]);yield}}
 return comun={viento,haciaSol,madera,hojas,formas}
}
// `puestos`: {x,y,z,h,especie}. Dos llamadas de dibujo, haya las que haya.
export function* palmeras({scene,sun,small},puestos,nombre){
 if(!puestos.length)return null
 const {madera,hojas,formas,viento,haciaSol}=yield* preparar(small)
 const usadas=[...new Set(puestos.map(p=>p.especie))],cuenta=k=>usadas.reduce((t,e)=>t+formas[e].reduce((s,f)=>s+f[k].attributes.position.count,0),0)
 const mallas=[madera,hojas].map((m,k)=>{const b=new T.BatchedMesh(puestos.length,cuenta(k),0,m);b.ids={};for(const e of usadas)b.ids[e]=formas[e].map(f=>b.addGeometry(f[k]));b.castShadow=b.receiveShadow=true;b.name='Palmeras · '+nombre+(k?' · hojas':' · tronco');return b})
 yield
 const o=new T.Object3D(),c=new T.Color(),ultimo=small?1:2
 for(const p of puestos){
   const r=random(round(p.x*37)*211+round(p.z*19)>>>0),t=.86+r()*.24,g=.9+r()*.2
   o.rotation.set((r()-.5)*.05,r()*2*PI,(r()-.5)*.05);o.position.set(p.x,p.y-.05,p.z)
   const q=o.quaternion,punta=V(0,p.h,0).applyQuaternion(q)
   o.scale.set(g,p.h,g);o.updateMatrix()
   mallas[0].addInstance(mallas[0].ids[p.especie][ultimo]);p.id=mallas[0].instanceCount-1
   mallas[0].setMatrixAt(p.id,o.matrix);mallas[0].setColorAt(p.id,c.setScalar(t))
   o.position.add(punta);o.scale.setScalar(g*(.92+p.h*.012));o.updateMatrix()
   mallas[1].addInstance(mallas[1].ids[p.especie][ultimo]);mallas[1].setMatrixAt(p.id,o.matrix);mallas[1].setColorAt(p.id,c.setRGB(t*(.96+r()*.12),t,t*(.9+r()*.12)));p.nivel=ultimo
 }
 for(const m of mallas){m.computeBoundingSphere();scene.add(m)}
 const sitio=V(1e6,0,0),alcances=small?[24]:[16,46]
 return {mallas,
   actualizar(t,camera){
     viento.value=t;haciaSol.value.subVectors(sun.position,sun.target.position).normalize().transformDirection(camera.matrixWorldInverse)
     if(sitio.distanceTo(camera.position)<2.5)return
     sitio.copy(camera.position)
     for(const p of puestos){
       const d=hypot(p.x-sitio.x,p.z-sitio.z);let k=alcances.findIndex(a=>d<a);if(k<0)k=ultimo
       if(k!==p.nivel){p.nivel=k;for(const m of mallas)m.setGeometryIdAt(p.id,m.ids[p.especie][k])}
     }
   },
   ver(si){for(const m of mallas)m.visible=si},
   soltar(){for(const m of mallas){scene.remove(m);m.dispose()}}}
}
