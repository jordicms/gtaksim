import * as T from 'three'
import {random} from '../../geo.js'

const {sin,cos,PI,hypot,atan2,min,max}=Math

// Un pájaro en una sola malla. `ala` guarda lado y distancia al cuerpo: el
// sombreador bate con ella y la recoge al posarse.
function pajaro({largo,ancho,cuerpo,ala,punta,panza,envergadura,cuerda,flecha}){
 const p=[],c=[],a=[],i=[],color=new T.Color()
 const punto=(x,y,z,tono,lado=0)=>{color.set(tono);p.push(x,y,z);c.push(color.r,color.g,color.b);a.push(lado);return p.length/3-1}
 // Cuerpo: anillos de seis lados, de la cola al pico.
 const perfil=[[-.5,.1],[-.3,.5],[0,1],[.22,.86],[.33,.55],[.42,.52],[.49,.2],[.56,.03]],anillos=perfil.map(([z,r],n)=>
   Array.from({length:6},(_,k)=>{const u=k/6*2*PI;return punto(cos(u)*r*ancho,sin(u)*r*ancho*.95+(z>.3?ancho*.35:0),-z*largo,n>5?'#5b4a3c':sin(u)<-.3?panza:cuerpo)}))
 for(let n=1;n<anillos.length;n++)for(let k=0;k<6;k++){
   const q=(k+1)%6,[u,v,w,x]=[anillos[n-1][k],anillos[n-1][q],anillos[n][k],anillos[n][q]]
   i.push(u,w,v,v,w,x)
 }
 const cola=[punto(-ancho*.45,0,largo*.42,cuerpo),punto(ancho*.45,0,largo*.42,cuerpo),punto(ancho*.8,0,largo*.8,punta),punto(-ancho*.8,0,largo*.8,punta)]
 i.push(cola[0],cola[1],cola[2],cola[0],cola[2],cola[3])
 for(const l of [-1,1]){
   let antes
   for(const [t,ch] of [[0,1],[.4,.92],[.75,.55],[1,.08]]){
     const x=l*(ancho*.6+t*envergadura/2),z=-largo*.12+t*t*flecha,par=[punto(x,ancho*.4,z-cuerda*ch*.4,t>.7?punta:ala,l*t),punto(x,ancho*.4,z+cuerda*ch*.6,t>.7?punta:ala,l*t)]
     if(antes)i.push(antes[0],antes[1],par[0],par[0],antes[1],par[1])
     antes=par
   }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('ala',new T.Float32BufferAttribute(a,1))
 g.setIndex(i);g.computeVertexNormals()
 return g
}
function bandada(scene,geo,n,envergadura){
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),g=geo.clone(),estado=new T.InstancedBufferAttribute(new Float32Array(n*2),2)
 estado.setUsage(T.DynamicDrawUsage);g.setAttribute('estado',estado)
 mat.onBeforeCompile=s=>{
   s.vertexShader='attribute float ala;attribute vec2 estado;\n'+s.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     float lejos=abs(ala),bate=sin(estado.x)*estado.y;
     transformed.y+=lejos*${(envergadura*.42).toFixed(3)}*(bate-.12*lejos*estado.y);
     // Posado, el ala se pliega contra el lomo.
     transformed.x=mix(transformed.x*mix(1.,.3,lejos),transformed.x,estado.y);
     transformed.z+=lejos*(1.-estado.y)*${(envergadura*.2).toFixed(3)};`)
 }
 mat.customProgramCacheKey=()=>'aves-'+envergadura
 const m=new T.InstancedMesh(g,mat,n)
 m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;m.castShadow=false
 scene.add(m)
 return {m,estado}
}

// Sitios donde se posan las palomas: la plaza, junto a los bancos y ante la
// iglesia. No son obstáculos: levantan el vuelo antes de que llegues.
const corros=[[-987,-260.5,7],[-968.4,-241,4],[-984.8,-205,4],[-969.8,-176,4],[-990.4,-96,4],[-977.5,-318,5],[-962.8,-352,4]]
export function aves(scene,{suelo,small,libre=()=>true}){
 const r=random(8123),o=new T.Object3D()
 const nv=small?8:22
 const vencejos=bandada(scene,pajaro({largo:.23,ancho:.034,cuerpo:'#2a2422',ala:'#221d1c',punta:'#191514',panza:'#332c29',envergadura:.56,cuerda:.068,flecha:.17}),nv,.56)
 const ruta=Array.from({length:nv},()=>({a:r()*2*PI,rx:6+r()*13,rz:16+r()*24,y:9+r()*10,v:.3+r()*.2,g:r()*2*PI,s:r()<.8?1:-1}))
 const palomas=[]
 for(const [x,z,n] of corros)for(let k=0;k<(small?Math.ceil(n/2):n);k++){
   // Si el punto cae en la calzada o contra algo, busca otro alrededor.
   let q,n=0
   do{const lejos=1+n*.45,a=r()*2*PI;q=[x+cos(a)*lejos*r(),z+sin(a)*lejos*r()*1.3]}while(!libre(q,.2)&&++n<24)
   if(n<24)palomas.push({casa:q,x:q[0],z:q[1],y:suelo(...q),a:r()*2*PI,vuelo:0,fase:r()*9,t:-1,rumbo:0,s:r(),vuelve:0})
 }
 const colomar=bandada(scene,pajaro({largo:.33,ancho:.066,cuerpo:'#7d848c',ala:'#969ca2',punta:'#3d4147',panza:'#8b8f96',envergadura:.64,cuerda:.15,flecha:.06}),palomas.length,.64)
 let visible=true,ultimo
 function pon({m,estado},k,fase,vuelo){o.updateMatrix();m.setMatrixAt(k,o.matrix);estado.setXY(k,fase,vuelo)}
 return {palomas,vencejos:vencejos.m,colomar:colomar.m,
   activar(si){visible=si;vencejos.m.visible=colomar.m.visible=si},
   // Devuelve cuántas palomas acaban de levantar el vuelo, para que suene.
   actualizar(t,camara,jugador,rapidez,luz,coches=[]){
     if(!visible)return 0
     const dt=min(.1,max(0,t-(ultimo??t)));ultimo=t
     let salen=0
     vencejos.m.visible=luz>.25
     if(luz>.25){
       const base=suelo(-977,camara.z)
       ruta.forEach((v,k)=>{
         const u=v.a+t*v.v*v.s,x=-977+sin(u)*v.rx+sin(u*2.3+v.g)*5,z=camara.z-18+cos(u)*v.rz,h=.05*v.s
         const x2=-977+sin(u+h)*v.rx+sin((u+h)*2.3+v.g)*5,z2=camara.z-18+cos(u+h)*v.rz
         const giro=atan2(x2-x,-(z2-z)),planea=sin(t*.9+v.g*5)>.1
         o.position.set(x,base+v.y+sin(u*3+v.g)*2.2,z);o.rotation.set(0,-giro,v.s*-.42,'YXZ')
         pon(vencejos,k,planea?.35:t*46+v.g,1)
       })
       vencejos.m.instanceMatrix.needsUpdate=vencejos.estado.needsUpdate=true
     }
     colomar.m.visible=luz>.12
     palomas.forEach((p,k)=>{
       // Lejos no se distinguen: se quedan como estaban.
       if(p.t<0&&p.puesta&&hypot(camara.x-p.x,camara.z-p.z)>65)return
       p.puesta=true
       let d=hypot(jugador[0]-p.x,jugador[1]-p.z),susto=jugador,prisa=rapidez
       if(p.t<0)for(const c of coches){
         const e=hypot(c.p[0]-p.x,c.p[1]-p.z)
         if(e<1.8&&c.v>.4&&e<d){d=e;susto=c.p;prisa=c.v}
       }
       if(p.t<0){
         // Picotea, da pasitos y vigila a quien se acerca.
         const c=t*.6+p.s*40,anda=sin(c)>.55
         if(anda){
           p.a+=sin(c*1.7)*dt*1.4
           const x=p.x+sin(p.a)*dt*.22,z=p.z-cos(p.a)*dt*.22
           // Mira 20 cm por delante cuatro veces por segundo, no en cada cuadro.
           if(t>(p.mira||0)){p.mira=t+.25;const q=[p.x+sin(p.a)*.2,p.z-cos(p.a)*.2];p.pasa=hypot(q[0]-p.casa[0],q[1]-p.casa[1])<1.3&&libre(q,.2);p.y=suelo(p.x,p.z)}
           if(p.pasa){p.x=x;p.z=z}else p.a+=dt*3
         }
         if(d<2.6+p.s*1.3+min(4,prisa*.55)&&prisa>.4){
           p.t=0;salen++
           p.rumbo=atan2(p.x-susto[0],-(p.z-susto[1]))+(p.s-.5)*1.1;p.y0=p.y
         }
         o.position.set(p.x,p.y+.115,p.z);o.rotation.set(!anda&&sin(t*5+p.s*30)>.2?-.5:.06,-p.a,0,'YXZ')
         o.scale.setScalar(1);pon(colomar,k,0,0)
       }else{
         p.t+=dt
         const v=min(1,p.t/.35),avance=7.5*v
         if(p.t<9){
           p.x+=sin(p.rumbo)*avance*dt;p.z-=cos(p.rumbo)*avance*dt;p.y+=(p.t<3.2?4.6:.5)*v*dt;
           // Busca el eje de la calle, que va de norte a sur, para no cruzar fachadas.
           const eje=cos(p.rumbo)>0?0:PI,falta=atan2(sin(eje-p.rumbo),cos(eje-p.rumbo));p.rumbo+=max(-3.2*dt,min(3.2*dt,falta))
           o.position.set(p.x,p.y+.12,p.z);o.rotation.set(p.t<3?.35:.05,-p.rumbo,(p.s-.5)*.5,'YXZ')
           o.scale.setScalar(p.t>8?9-p.t:1);pon(colomar,k,t*34+p.fase,v)
         }else{
           o.scale.setScalar(0);pon(colomar,k,0,0)
           // Vuelve a su corro cuando no hay nadie mirando cerca.
           if(p.t>25+p.s*20&&hypot(jugador[0]-p.casa[0],jugador[1]-p.casa[1])>38){p.t=-1;[p.x,p.z]=p.casa;p.y=suelo(p.x,p.z)}
         }
         o.scale.x=o.scale.x||1e-4
       }
     })
     o.scale.setScalar(1)
     colomar.m.instanceMatrix.needsUpdate=colomar.estado.needsUpdate=true
     return salen
   }}
}
