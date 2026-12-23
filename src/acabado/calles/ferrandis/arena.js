import * as T from 'three'
import {collides,segment,lineX} from '../../../geo.js'
import {seaEdge} from '../../../terrers.js'

// Encuentro del paseo con la playa. Un manto de arena suelta tapa el corte recto
// entre el terreno, las tablas y la arena del juego: se amontona contra los
// muros y se mete en lenguas sobre el paseo. No cambia por dónde se anda.
const {min,max,abs,hypot,sin,floor}=Math,suave=(a,b,x)=>{const t=min(1,max(0,(x-a)/(b-a)));return t*t*(3-2*t)}
// Borde de la arena del juego, medido desde el eje (boardwalks.js).
const orilla=[[40.44,1045],[51,1100],[56,1164],[62,1217],[54,1390],[49,1500],[43,1518],[44,1534],[42,1572],[41,1622],[36,1695],[43,1778],[55,1858],[36,1880],[33,1901],[29,1958],[23,2029],[20,2079],[12,2138],[12,2805.5]]
const ruido=(x,z)=>.5+.25*sin(x*.83+2.1*sin(z*.31))+.25*sin(z*.71+1.7*sin(x*.43+1.3))
export function* arena(height,plan,{z0,z1},{duros=[],edificios=[],fondo=10,small}){
 const {at,paths}=plan,paso=small?1.5:.9
 const cerca=paths.filter(([a,b])=>max(a[1],b[1])>z0-20&&min(a[1],b[1])<z1+20&&(a[0]>at(a[1],8)[0]||b[0]>at(b[1],8)[0]))
 const nz=Math.ceil((z1-z0)/paso),p=[],n=[],k=[],i=[],puesto=new Map()
 const dentro=(l,x,z)=>l.some(q=>x>q.caja[0]&&x<q.caja[1]&&z>q.caja[2]&&z<q.caja[3]&&collides(q.p,x,z,0))
 const cajas=(l,m)=>l.map(q=>({p:q,caja:[min(...q.map(a=>a[0]))-m,max(...q.map(a=>a[0]))+m,min(...q.map(a=>a[1]))-m,max(...q.map(a=>a[1]))+m]}))
 const casas=cajas(edificios,1.6),losas=cajas(duros,1.2)
 // Distancia con signo a un polígono: negativa por dentro.
 const borde=(q,x,z)=>{let d=1e9;q.forEach((a,j)=>{d=min(d,segment(x,z,a,q[(j+1)%q.length]).d)});return collides(q,x,z,0)?-d:d}
 const cota=(x,z,y,c)=>height(x,z)+y
 function punto(t,d){
   const [x,z]=at(t,d),o=lineX(orilla,t)
   let cubre=1,y=.012+.055*ruido(x*1.7,z*1.7)
   // Hacia el mar se funde con la arena que ya hay.
   cubre*=1-suave(o+1.5,o+6.5,d+1.6*(ruido(x,z)-.5))
   if(d<fondo+3)cubre=min(cubre,suave(seaEdge(t)-.35,seaEdge(t)+1.5,d)*.95)
   let b=9
   for(const [a,e,r,{id}] of cerca){const w=id===917849623?.97:id===128382765||id===34439077||id===620383778?1.98:r;b=min(b,segment(x,z,a,e).d-w)}
   if(b<.75){cubre=min(cubre,suave(-.62,.22,b)*1.02);y=max(y*suave(0,.75,b),.089*(1-suave(.05,.8,b)))+.004}
   for(const q of losas)if(x>q.caja[0]&&x<q.caja[1]&&z>q.caja[2]&&z<q.caja[3]){const e=borde(q.p,x,z);if(e<1.2){cubre=min(cubre,suave(-.55,.35,e));y=max(y,.158*(1-suave(.02,.9,e)))}}
   for(const q of casas)if(x>q.caja[0]&&x<q.caja[1]&&z>q.caja[2]&&z<q.caja[3]){const e=borde(q.p,x,z);if(e<-.3)cubre=0;else if(e<1.6)y+=.1*(1-suave(0,1.5,e))}
   return {x,z,y,cubre}
 }
 for(let j=0;j<=nz;j++){
   if(j%8===0)yield
   const t=z0+(z1-z0)*j/nz,o=lineX(orilla,t),fin=Math.ceil((max(o,30)+30)/paso)
   for(let a=floor(fondo/paso);a<fin;a++){
     const d=a*paso
     // Más allá del borde solo interesa junto a las tablas.
     const q=punto(t,d);if(q.cubre<=0&&d>o+7)continue
     puesto.set(j*1000+a,q)
   }
 }
 // Lejos del borde, junto a las tablas que van sobre la playa.
 yield
 const id=q=>q.id??=(p.push(q.x,height(q.x,q.z)+q.y,q.z),n.push(0,1,0),k.push(q.cubre),k.length-1)
 for(const [c,q] of puesto){const e=puesto.get(c+1),f=puesto.get(c+1000),g=puesto.get(c+1001);if(!e||!f||!g||max(q.cubre,e.cubre,f.cubre,g.cubre)<.02)continue;i.push(id(q),id(f),id(g),id(q),id(g),id(e))}
 // Lenguas a los lados de cada pasarela que cruza la arena.
 for(const [a,b,r,road] of cerca){
   if(road.surface!=='wood'&&!/concrete/.test(road.surface??''))continue
   yield
   const l=hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,w=road.id===917849623?.97:r,m=Math.ceil(l/.7)
   if(l<1)continue
   for(const s of [-1,1]){
     let antes
     for(let j=0;j<=m;j++){
       const f=j/m*l,fila=[-.62,-.3,0,.45,1.3].map(e=>{const d=s*(w+e),x=a[0]+u*f-v*d,z=a[1]+v*f+u*d,g=ruido(x*2.3,z*2.3);return {x,z,y:(e>.2?.05*(1-suave(.2,1.3,e))-.045:.084)+.012*g,cubre:e<-.5?0:e<-.2?.22+.35*g:e<.1?.72+.3*g:e<1?1:0}})
       if(antes)for(let c=1;c<fila.length;c++)i.push(id(antes[c-1]),id(fila[c-1]),id(fila[c]),id(antes[c-1]),id(fila[c]),id(antes[c]))
       antes=fila
     }
   }
 }
 if(!i.length)return null
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('cubre',new T.Float32BufferAttribute(k,1))
 g.setIndex(p.length/3>65535?new T.Uint32BufferAttribute(i,1):new T.Uint16BufferAttribute(i,1));g.computeVertexNormals();g.computeBoundingSphere()
 return g
}
export function materialArena({acabadoRuido},small){
 const m=new T.MeshStandardMaterial({color:0xffffff,roughness:.96,metalness:0,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
 m.name='Arena suelta';m.customProgramCacheKey=()=>'arena-ferrandis'+(small?'-m':'')
 m.onBeforeCompile=s=>{
   s.uniforms.acabadoRuido=acabadoRuido
   s.vertexShader='attribute float cubre;varying float vCubre;varying vec3 vArena;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvCubre=cubre;vArena=position;')
   s.fragmentShader='varying float vCubre;varying vec3 vArena;uniform sampler2D acabadoRuido;\n'+s.fragmentShader.replace('#include <color_fragment>',`
     vec2 qA=vArena.xz;vec4 a1=texture2D(acabadoRuido,qA*.043),a2=texture2D(acabadoRuido,qA*.37),a3=texture2D(acabadoRuido,qA*2.9);
     float borA=vCubre+(a2.g-.5)*.62+(a1.g-.5)*.4+(a3.b-.5)*.16,alA=smoothstep(.36,.62,borA);
     if(alA<.01)discard;
     vec3 cA=pow(vec3(226.,202.,160.)/255.,vec3(2.2));
     cA*=.86+.3*a1.r*.6+.16*a2.g+.2*(a3.b-.5);
     // Pisadas: hoyos cortos, más juntos donde se pasa más.
     vec2 hA=qA*1.9,iA=floor(hA);float hondoA=0.;
     for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=iA+vec2(x,y);vec3 r=fract(sin(vec3(dot(c,vec2(127.1,311.7)),dot(c,vec2(269.5,183.3)),dot(c,vec2(419.2,371.9))))*43758.5453);vec2 d=hA-c-r.xy;float w=r.z*6.28,k=cos(w),j=sin(w);d=vec2(d.x*k+d.y*j,(d.y*k-d.x*j)*.52);hondoA=max(hondoA,step(.3,r.z)*smoothstep(.33,.06,length(d)));}
     float finA=clamp(1.-length(vViewPosition)/38.,0.,1.);
     cA*=1.-.2*hondoA*finA;float alzaA=(-hondoA*.028+(a3.b-.5)*.01+(a2.b-.5)*.01)*finA;
     // En lo fino de la lengua se transparenta el suelo.
     diffuseColor=vec4(cA,alA);`)
   if(!small)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`
     if(finA>0.){vec3 a=dFdx(-vViewPosition),b=dFdy(-vViewPosition),r1=cross(b,normal),r2=cross(normal,a);float det=dot(a,r1);vec3 gr=sign(det)*(dFdx(alzaA)*r1+dFdy(alzaA)*r2);normal=normalize(abs(det)*normal-gr);}`)
 }
 return m
}
