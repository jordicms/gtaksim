import * as T from 'three'
import {random} from '../../geo.js'
import {texture} from '../../art.js'

const {cos,sin,PI,sqrt,min}=Math
const V=(x,y,z)=>new T.Vector3(x,y,z)

// Una rama con hojas pequeñas de verdad: bordes finos y huecos entre ellas.
function mapaHojas(){
 const t=texture((c,w)=>{
   const r=random(4411)
   c.clearRect(0,0,w,w);c.lineCap='round'
   const hoja=(x,y,a,l,g)=>{
     const u=cos(a)*l,v=sin(a)*l,n=g*l
     const verde=r()<.1?[57,27]:[84+r()*25,22+r()*14],luz=19+r()*20
     c.fillStyle=`hsl(${verde[0]} ${verde[1]}% ${luz}%)`
     c.beginPath();c.moveTo(x,y)
     c.quadraticCurveTo(x+u*.45-sin(a)*n,y+v*.45+cos(a)*n,x+u,y+v)
     c.quadraticCurveTo(x+u*.45+sin(a)*n,y+v*.45-cos(a)*n,x,y);c.fill()
     c.strokeStyle=`hsl(${verde[0]-8} ${verde[1]}% ${luz+11}%)`;c.lineWidth=.9
     c.beginPath();c.moveTo(x,y);c.lineTo(x+u*.9,y+v*.9);c.stroke()
   }
   const rama=(x,y,a,l,n)=>{
     c.strokeStyle='#5d5140';c.lineWidth=n?1.7:3.2
     const u=x+cos(a)*l,v=y+sin(a)*l
     c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
     const k=n?9:7
     for(let i=1;i<=k;i++){
       const f=i/k,px=x+(u-x)*f,py=y+(v-y)*f,s=i%2?1:-1
       if(!n)rama(px,py,a+s*(.6+r()*.5),l*(.52-.22*f)*(.8+r()*.5),1)
       hoja(px,py,a+s*(.45+r()*.8),w*(.038+r()*.028),.36+r()*.14)
       hoja(px,py,a-s*(.4+r()*.9),w*(.034+r()*.026),.36+r()*.14)
     }
   }
   for(const [x,y,a,l] of [[.5,.98,-PI/2,.74],[.48,.9,-2.25,.55],[.52,.9,-.88,.55],[.49,.72,-2.75,.4],[.51,.7,-.4,.4]])
     rama(x*w,y*w,a+(r()-.5)*.14,l*w*.94,0)
 },512)
 t.wrapS=t.wrapT=T.ClampToEdgeWrapping;t.name='Rama · piloto'
 return t
}
function mapaCorteza(){
 return texture((c,w,h)=>{
   const r=random(612)
   c.fillStyle='#6d5f51';c.fillRect(0,0,w,h)
   for(let i=0;i<900;i++){
     let x=r()*w,y=r()*h;const l=18+r()*70,oscuro=r()<.56
     c.strokeStyle=oscuro?`rgba(38,31,25,${.14+r()*.4})`:`rgba(172,157,136,${.08+r()*.27})`
     c.lineWidth=.7+r()*2.6;c.beginPath();c.moveTo(x,y)
     for(let j=0;j<5;j++){x+=(r()-.5)*6;y+=l/5;c.lineTo(x,y)}
     c.stroke()
   }
   for(let i=0;i<50;i++){
     const x=r()*w,y=r()*h,s=4+r()*20,g=c.createRadialGradient(x,y,0,x,y,s)
     g.addColorStop(0,r()<.5?'#8f8f7244':'#40362b55');g.addColorStop(1,'#6d5f5100');c.fillStyle=g;c.fillRect(x-s,y-s,2*s,2*s)
   }
 },256,512)
}

class Malla{
 p=[];n=[];uv=[];c=[]
 punto(p,n,u,v,c){this.p.push(p.x,p.y,p.z);this.n.push(n.x,n.y,n.z);this.uv.push(u,v);this.c.push(c,c,c)}
 geometria(nombre){
   const g=new T.BufferGeometry()
   for(const [k,v,s] of [['position',this.p,3],['normal',this.n,3],['uv',this.uv,2],['color',this.c,3]])
     g.setAttribute(k,new T.Float32BufferAttribute(v,s))
   g.name=nombre
   return g
 }
}
// Mismas proporciones que la copa anterior: 1 de alto, cruz a .42 y la misma
// anchura. No se cambia la especie ni el sitio, solo cómo están hechas.
// `porRacimo` son las ramitas de cada racimo: cuantas menos, más grandes. La
// semilla cambia el porte: altura de la cruz, ramas, huecos y anchura de la copa.
// La tipuana de Sant Tomàs y Castelló se abre antes, se ladea y deja caer las
// puntas: copa alta y honda, no una sombrilla.
export const tipuana=7001
export function formas(porRacimo=56,semilla=3307){
 const cae=semilla===tipuana
 const r=random(semilla),lejos=porRacimo<20,minimo=porRacimo<6,madera=new Malla(),hojas=new Malla()
 const tramo=(puntos,radios,lados=9)=>{
   // A más de cien metros una ramita no llega a un punto de pantalla.
   if(minimo&&lados===3)return
   if(lejos)lados=lados>6?6:3
   const curva=new T.CatmullRomCurve3(puntos),pasos=puntos.length*(lejos?1:lados>6?3:2),anillos=[]
   for(let i=0;i<=pasos;i++){
     const f=i/pasos,o=curva.getPoint(f),d=curva.getTangent(f),q=f*(radios.length-1),k=Math.min(radios.length-2,Math.floor(q))
     const rr=radios[k]+(radios[k+1]-radios[k])*(q-k),a=V(1,0,.3).cross(d).normalize(),b=a.clone().cross(d)
     anillos.push(Array.from({length:lados+1},(_,j)=>{
       const w=j/lados*2*PI,n=a.clone().multiplyScalar(cos(w)).addScaledVector(b,sin(w))
       return [o.clone().addScaledVector(n,rr*(1+.09*sin(3*w+f*4)+.05*sin(7*w))),n,j/lados*2,o.y*5.2,.72+.28*Math.min(1,Math.max(0,o.y+.07)*5)]
     }))
   }
   for(let i=1;i<=pasos;i++)for(let j=0;j<lados;j++)
     for(const [u,v] of [[i-1,j],[i,j],[i,j+1],[i-1,j],[i,j+1],[i-1,j+1]])madera.punto(...anillos[u][v])
 }
 const cruz=V(.03+(r()-.5)*.03,.43+.07*r(),-.024+(r()-.5)*.03),chata=.9+.2*r(),hueco=1+(r()*3|0)
 if(cae)cruz.set(.085,.315,.03)
 // El tronco ladeado sigue un poco más allá de la cruz: si no, se ve el cielo por ella.
 tramo([V(0,-.071,0),V(.006,.08,-.02),V(.013,.25,-.034),cruz,...cae?[cruz.clone().add(V(.003,.05,.001))]:[]],[.036,.025,.021,.02,...cae?[.009]:[]],11)
 const racimos=[]
 for(let j=0;j<11;j++){
   const a=j*2.4,d=j>8?.07+.04*(j-9):.2+r()*.17,h=cae?.97-2.5*d*d+r()*.05-(j%3===1?.12:0):1.0-d*.5+r()*.05
   const fin=V(cos(a)*d,h*(.93+.07*chata),sin(a)*d),codo=V(cos(a-.2)*d*.5,cae?.5+.4*(h-.4)+r()*.05:h-.26+r()*.04,sin(a-.2)*d*.5)
   tramo([cruz,codo,fin],[.0125,.0085,.0035],5)
   racimos.push([fin,.15+r()*.05])
   for(let k=0;k<2;k++){
     const b=a+(k?.5:-.46),e=d*(.78+r()*.42)+.03,q=V(cos(b)*e,h-.03-r()*(cae?.2:.07),sin(b)*e)
     tramo([codo,codo.clone().lerp(q,.6).add(V(0,.02,0)),q],[.006,.0045,.002],3)
     // Algún racimo falta: por ahí se ve el cielo.
     if(k&&j%5===hueco)continue
     racimos.push([q,.125+r()*.055])
   }
 }
 const centro=V(.01,.8,0)
 for(const [o,rad] of racimos)for(let i=0;i<porRacimo;i++){
   // Repartidas por la piel del racimo, aplastado como una nube baja.
   const y=1-2*(i+.5)/porRacimo,a=i*2.39996+r()*.5,s=sqrt(1-y*y),f=.55+.45*sqrt(r())
   const fuera=V(cos(a)*s,y*.62,sin(a)*s),p=o.clone().addScaledVector(fuera,rad*f)
   const lado=V(r()-.5,(r()-.5)*.7,r()-.5).normalize(),alza=fuera.clone().add(V((r()-.5)*.9,(cae?-.75:.35)+r()*.5,(r()-.5)*.9)).normalize()
   const u=lado.cross(alza).normalize(),talla=min(minimo?2.3:1.5,sqrt(30/porRacimo)*(lejos?.92:1.04)),w=(.062+r()*.03)*talla,l=(.115+r()*.06)*talla
   // La normal sale de la copa entera, no de cada hoja: luz suave y con volumen.
   const n=fuera.clone().normalize().multiplyScalar(.55).add(p.clone().sub(centro).multiply(V(1,2.1,1)).normalize()).normalize()
   const hondo=.44+.56*Math.min(1,Math.max(0,(f-.5)*1.5+.38*y+.35)),tono=hondo*(.86+r()*.28)
   const e=(x,y)=>p.clone().addScaledVector(u,x*w).addScaledVector(alza,(y-.35)*l)
   const [A,B,C,D]=[e(-1,0),e(1,0),e(1,1),e(-1,1)]
   for(const [q,x,y] of [[A,0,0],[B,1,0],[C,1,1],[A,0,0],[C,1,1],[D,0,1]])hojas.punto(q,n,x,y,tono)
 }
 return {madera:madera.geometria('Árbol piloto · madera'),hojas:hojas.geometria('Árbol piloto · hojas')}
}

// Más allá, los árboles se quedan como antes: el coste no crece con las calles.
// Se cambia por casillas, las mismas en que centre.js agrupa los suyos.
const CASILLA=112,ALCANCE=420
const casillaDe=(x,z)=>[Math.floor(x/CASILLA),Math.floor(z/CASILLA)]
export function arboles(scene,sol,huerto,small){
 const portes=small?[3307,811,tipuana]:[3307,811,5209,tipuana],niveles=small?[16,11,4]:[56,26,11,4],alcances=small?[18,70]:[15,38,120]
 const corteza=mapaCorteza(),viento={value:0}
 const matMadera=new T.MeshLambertMaterial({map:corteza,vertexColors:true})
 const matHojas=new T.MeshLambertMaterial({map:mapaHojas(),vertexColors:true,side:T.DoubleSide,alphaTest:.42,alphaToCoverage:true})
 const haciaSol={value:new T.Vector3()}
 matHojas.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,{vientoPiloto:viento,haciaSol})
   shader.vertexShader='uniform float vientoPiloto;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     float fase=batchingMatrix[3].x*.3+batchingMatrix[3].z*.17;
     float bate=sin(fase+vientoPiloto*1.3+position.x*5.+position.y*3.)+.5*sin(vientoPiloto*3.7+position.z*23.+uv.x*4.);
     transformed.x+=.0042*bate*(.3+uv.y);transformed.z+=.0031*bate*(.3+uv.y);
   `)
   // Las dos caras de una hoja reciben la luz de la copa: sin invertirla. Las
   // láminas que se ven de canto se quitan, que parecen flecos.
   shader.fragmentShader='uniform vec3 haciaSol;\n'+shader.fragmentShader
     .replace('#include <map_fragment>',`#include <map_fragment>
       vec3 planoHoja=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
       diffuseColor.a*=smoothstep(.1,.34,abs(dot(planoHoja,normalize(vViewPosition))));`)
     .replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
     .replace('#include <opaque_fragment>',`
       #if NUM_DIR_LIGHTS > 0
         // A contraluz, la hoja deja pasar un verde más cálido.
         float contra=pow(max(0.,dot(normalize(-vViewPosition),haciaSol)),3.);
         outgoingLight+=diffuseColor.rgb*vec3(1.1,1.15,.6)*directionalLights[0].color*(.04+.3*contra)*RECIPROCAL_PI;
       #endif
       #include <opaque_fragment>
     `)
 }
 const tmp=new T.Object3D(),n=huerto.puestos.length
 const puestos=huerto.puestos.map(({p,ancho,alto=1,claro=1,kind,copa})=>{
   // Alrededor de la altura y anchura del árbol al que sustituye.
   const r=random(Math.round(p[0]*31)*193+Math.round(p[2]*17)>>>0),h=(4.5+1.05*r())*alto,w=h*(.66+.2*ancho)*(.88+.2*r())
   tmp.position.set(...p);tmp.rotation.set((r()-.5)*.07,r()*2*PI,(r()-.5)*.07);tmp.scale.set(w,h,w*(.93+.14*r()));tmp.updateMatrix()
   const t=.82+.26*r()
   // La tipuana lleva el radio medido en la ortofoto y su altura de verdad.
   const cae=kind==='tomas'||kind==='castello',radio=Math.max(2.2,Math.min(4.6,copa||2.7))
   if(cae){const a=(6.3+1.3*r())*(.62+.15*radio),b=radio/.56;tmp.scale.set(b*(.95+.1*r()),a,b*(.95+.1*r()));tmp.updateMatrix()}
   if(cae)return {p,k:casillaDe(p[0],p[2]).join(),porte:portes.length-1,m:tmp.matrix.clone(),tronco:new T.Color().setScalar((.7+.2*r())*claro),copa:new T.Color(t*(.8+.12*r()),t*.86,t*.86)}
   return {p,k:casillaDe(p[0],p[2]).join(),porte:r()*(portes.length-1)|0,m:tmp.matrix.clone(),tronco:new T.Color().setScalar((.85+.28*r())*claro),copa:new T.Color(t*(.94+.2*r()),t,t*(.88+.14*r()))}
 })
 // Dos lotes, madera y hojas, con todos los portes y distancias dentro: dos
 // llamadas de dibujo sea cual sea el reparto.
 const juego=portes.map(s=>niveles.map(k=>formas(k,s)))
 const mallas=[['madera',matMadera,'tronco'],['hojas',matHojas,'copa']].map(([parte,mat,color])=>{
   const total=juego.flat().reduce((t,f)=>t+f[parte].attributes.position.count,0)
   const malla=new T.BatchedMesh(Math.max(1,n),total,0,mat)
   malla.userData.formas=juego.map(l=>l.map(f=>malla.addGeometry(f[parte])))
   puestos.forEach(q=>{const id=malla.addInstance(malla.userData.formas[q.porte].at(-1));malla.setMatrixAt(id,q.m);malla.setColorAt(id,q[color])})
   malla.castShadow=malla.receiveShadow=true;malla.name='Árbol piloto · '+parte;malla.computeBoundingSphere();scene.add(malla)
   return malla
 })
 const sitio=new T.Vector3(1e6,0,0),casillas=new Map(puestos.map(q=>[q.k,{viejos:[],cerca:null}]))
 for(const o of huerto.raiz.children){
   const e=o.instanceMatrix.array,k=casillaDe(e[12],e[14]).join()
   if(!casillas.has(k))casillas.set(k,{viejos:[],cerca:null})
   casillas.get(k).viejos.push(o)
 }
 let puesto=false
 function alternar(){for(const c of casillas.values())for(const o of c.viejos)o.visible=!(puesto&&c.cerca)}
 function repartir(camera){
   if(sitio.distanceTo(camera.position)<2.5)return
   sitio.copy(camera.position)
   for(const [k,c] of casillas){
     const [i,j]=k.split(','),x=i*CASILLA,z=j*CASILLA,d=Math.hypot(Math.max(0,x-sitio.x,sitio.x-x-CASILLA),Math.max(0,z-sitio.z,sitio.z-z-CASILLA)),cerca=d<ALCANCE+(c.cerca?30:0)
     if(cerca===c.cerca)continue
     c.cerca=cerca
     for(const o of c.viejos)o.visible=!(puesto&&cerca)
     puestos.forEach((q,i)=>{if(q.k===k)for(const malla of mallas)malla.setVisibleAt(i,cerca)})
   }
   puestos.forEach((q,i)=>{
     if(!casillas.get(q.k).cerca)return
     const d=Math.hypot(q.p[0]-sitio.x,q.p[2]-sitio.z)
     let k=alcances.findIndex(a=>d<a);if(k<0)k=niveles.length-1
     if(k===q.nivel)return
     q.nivel=k
     for(const malla of mallas)malla.setGeometryIdAt(i,malla.userData.formas[q.porte][k])
   })
 }
 return {cuantos:n,mallas,
   activar(si){
     for(const malla of mallas)malla.visible=si
     puesto=si;alternar()
   },
   actualizar(t,camera){
     viento.value=t;repartir(camera)
     haciaSol.value.subVectors(sol.position,sol.target.position).normalize().transformDirection(camera.matrixWorldInverse)
   }}
}
