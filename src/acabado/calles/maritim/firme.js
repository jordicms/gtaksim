import * as T from 'three'
import {lawn,shoreWall,exit} from '../../../villas.js'
import {frontsA as limites} from '../../../parcelasA/cierres.js'
import {cotaAcceso,nivel} from '../../../viario/c8/paseo.js'

// Pavimento del paseo, según panorámicas de 2018 a 2024: paño central de losa
// gris verdosa, cintas de adoquín azulado, franjas de losa crema y, junto al
// murete, otra vez gris. Las fajas que cruzan coinciden con los pasos entre
// céspedes. Va un dedo por encima del anterior y con sus mismos anchos.
const ALTO=.049,ELISA=-1601.3
export const ADOQUIN=.46,CREMA=.84
// Fajas transversales de un tramo: [z, 1 adoquín | 2 crema]. `cada` añade las
// intermedias de Pilar Coloma; en Bernat Artola solo están en los pasos.
export function fajas(points,z0,z1,cada){
 const centros=[]
 let antes
 for(let z=z0-6;z<=z1+6;z+=.25){
   const c=lawn(z)
   if(antes!==undefined&&c!==antes)centros.push(z+(c?-1.05:.8))
   antes=c
 }
 if(cada)for(let z=Math.ceil(z0/cada)*cada;z<z1;z+=cada)if(centros.every(c=>Math.abs(c-z)>cada*.42))centros.push(z)
 return centros.sort((a,b)=>a-b).filter((z,i,l)=>z>z0+1&&z<z1-1&&(!i||z-l[i-1]>2.4))
}
const junta=(z,l)=>l.some(q=>Math.abs(q-z)<.004)
// Hasta dónde llega la losa por detrás del césped: el pie de la tapia de cada
// finca. En una puerta sigue la línea de los lados; en una calle, no se estira.
export function* fondos({plan},z0,z1){
 const cerca=limites.filter(({a,b})=>a&&b&&[a,b].some(([x,z])=>z>z0-60&&z<z1+60&&x>plan.road(z)-14&&x<plan.road(z)+1))
 const paso=.5,n=Math.ceil((z1-z0+12)/paso),crudo=[]
 // Donde sale un paso a pie la losa llega a los pilares de los dos lados.
 const salidas=(plan.paths??[]).filter(r=>PASOS.includes(r.id)).map(r=>r.p.at(-1)[1])
 const hueco=(a,b)=>salidas.some(z=>z>z0-6+a*paso&&z<z0-6+b*paso)?14:5.5
 for(let i=0;i<=n;i++){
   if(i%80===0)yield
   const z=z0-6+i*paso,x0=plan.road(z);let r
   for(const {a,b} of cerca){
     const t=(z-a[1])/(b[1]-a[1])
     if(!(t>=0&&t<=1))continue
     const d=x0-a[0]-t*(b[0]-a[0])
     if(d>5&&d<10.5&&(r===undefined||d<r))r=d
   }
   crudo.push(r===undefined?r:Math.max(5.27,r))
 }
 const lleno=crudo.map((v,i)=>{
   if(v!==undefined)return v
   let a=i,b=i
   while(a>=0&&crudo[a]===undefined)a--
   while(b<crudo.length&&crudo[b]===undefined)b++
   return a>=0&&b<crudo.length&&(b-a)*paso<hueco(a,b)?crudo[a]+(crudo[b]-crudo[a])*(i-a)/(b-a):5.27
 })
 return z=>{const u=Math.max(0,Math.min(n-.001,(z-z0+6)/paso)),i=Math.floor(u);return lleno[i]+(lleno[i+1]-lleno[i])*(u-i)}
}
// Jardines de delante de las casas, de la tapia a la fachada, con el camino de
// laja que sale de cada puerta. Solo donde la ortofoto enseña césped.
export const VERDES=[[-290,-190],[-470,-437],[-504,-487],[-1158,-1056],[-1425,-1331],[-1560,-1440]]
export function fachadaEn(casas,z,x0){
 let r
 for(const p of casas)for(let i=0;i<p.length;i++){
   const [a,b]=[p[i],p[(i+1)%p.length]]
   if((a[1]>z)===(b[1]>z))continue
   const x=a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1])
   if(x<x0&&(r===undefined||x>r))r=x
 }
 return r
}
function* jardines({plan,height,edificios},z0,z1,pon){
 for(const [v0,v1] of VERDES){
   const lo=Math.max(z0,v0),hi=Math.min(z1,v1)
   if(lo>=hi)continue
   const muros=limites.filter(({a,b})=>a&&b&&Math.max(a[1],b[1])>lo-2&&Math.min(a[1],b[1])<hi+2&&[a,b].every(([x,z])=>x>plan.road(z)-11&&x<plan.road(z)-4.6)&&Math.abs(b[1]-a[1])>1)
   const casas=edificios.map(b=>b.p).filter(p=>p.some(([x,z])=>z>lo-30&&z<hi+30&&x>-110&&x<0))
   for(const {a,b,entries=[]} of muros){
     const L=Math.hypot(b[0]-a[0],b[1]-a[1]),en=u=>a[1]+(b[1]-a[1])*u/L,linea=z=>a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1])
     const pasos=entries.filter(e=>e.w<2.3).map(e=>[en(e.u)-.72,en(e.u)+.72]),ini=Math.max(lo,Math.min(a[1],b[1])),fin=Math.min(hi,Math.max(a[1],b[1]))
     if(ini>=fin)continue
     const cortes=[ini,fin,...pasos.flat()];for(let z=Math.ceil(ini);z<fin;z++)cortes.push(z)
     const filas=[...new Set(cortes)].filter(z=>z>=ini&&z<=fin).sort((p,q)=>p-q)
     // Junto al lindero no hay casa enfrente: sigue la línea de la más cercana.
     const frente=filas.slice(1).map((q,i)=>{const m=(filas[i]+q)/2,x=fachadaEn(casas,m,linea(m)-1.5);return linea(m)-x<26?x:undefined})
     const junto=i=>{for(let k=0;k<8;k++)for(const j of [i-k,i+k])if(frente[j]!==undefined)return frente[j]}
     for(let i=1;i<filas.length;i++){
       const p=filas[i-1],q=filas[i],m=(p+q)/2
       if(q-p<.02)continue
       const casa=junto(i-1)
       if(casa===undefined||linea(m)-casa<2.2)continue
       // Cada extremo busca su fachada; si salta de casa a casa, manda el centro.
       const borde=z=>{const x=fachadaEn(casas,z,linea(z)-1.5);return x!==undefined&&Math.abs(x-casa)<.6?x:casa}
       const fila=z=>{
         const dentro=linea(z)-.3,terraza=borde(z)+1.7,n=Math.max(1,Math.round((linea(m)-casa-2)/1.3))
         return [...Array.from({length:n+1},(_,j)=>dentro+(terraza-dentro)*j/n),borde(z)-.1]
       }
       const A=fila(p+.01),B=fila(q-.01),camino=pasos.some(([s,t])=>m>s&&m<t)
       for(let j=1;j<A.length;j++)pon([[A[j-1],p],[B[j-1],q],[B[j],q],[A[j],p]],camino||j===A.length-1?8:3)
     }
     yield
   }
 }
}
// Pasos a pie entre fincas que salen al paseo: la misma losa, 48 m hacia dentro.
export const PASOS=[24034297,414546042,414546041,222650545,24034433,24034434,28422886]
export function* pasos({plan,height},z0,z1,fondo,pon){
 for(const {id,p,w} of plan.paths){
   if(!PASOS.includes(id))continue
   const boca=p.at(-1)
   if(boca[1]<z0||boca[1]>=z1)continue
   const r=[...p].reverse(),lado=Math.min(w,2.77)/2,filas=[]
   let s=0
   for(let i=1;i<r.length;i++){
     const [a,b]=[r[i-1],r[i]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/1.5)),u=[(b[0]-a[0])/L,(b[1]-a[1])/L]
     for(let j=i>1?1:0;j<=n;j++){
       const t=s+L*j/n,x=a[0]+(b[0]-a[0])*j/n,z=a[1]+(b[1]-a[1])*j/n
       if(t<=48&&plan.road(z)-x>Math.max(5.2,fondo(z)-.1)-1.5)filas.push([x,z,-u[1],u[0],t])
     }
     s+=L
   }
   for(let i=1;i<filas.length;i++){
     const [a,b]=[filas[i-1],filas[i]],q=(f,d)=>[f[0]+f[2]*d,f[1]+f[3]*d,f[4],d]
     pon([q(a,-lado),q(b,-lado),q(b,lado),q(a,lado)])
   }
   yield
 }
}
export function* firme({plan,height,small,edificios=[]},[z0,z1],cada){
 const fondo=yield* fondos({plan},z0,z1),{at,points}=plan,medio=CREMA/2,cortes=[z0,z1],C=fajas(points,z0,z1,cada)
 for(const z of C)cortes.push(z-medio-ADOQUIN,z-medio,z+medio,z+medio+ADOQUIN)
 for(const z of points)if(z>z0&&z<z1&&!junta(z,cortes))cortes.push(z)
 for(let z=z0;z<z1;z+=.25)if(lawn(z)!==lawn(z+.25)){let a=z,b=z+.25;for(let i=0;i<9;i++){const m=(a+b)/2;lawn(m)===lawn(a)?a=m:b=m}cortes.push(b)}
 for(const z of [ELISA-1.44,ELISA+1.44])if(z>z0&&z<z1)cortes.push(z)
 const filas=[...new Set(cortes)].sort((a,b)=>a-b).filter((z,i,l)=>!i||z-l[i-1]>.003)
 const p=[],uv=[],dato=[],ind=[]
 let s=0
 for(let i=1;i<filas.length;i++){
   if(i%30===0)yield
   const a=filas[i-1],b=filas[i],m=(a+b)/2,A=at(a),B=at(b),l=Math.hypot(A[0]-B[0],b-a),S=s;s+=l
   const c=C.find(z=>Math.abs(z-m)<medio+ADOQUIN),tipo=c===undefined?0:Math.abs(c-m)<medio?2:1
   const suelta=z=>exit(cotaAcceso(z),1.2)?1:0,elisa=Math.abs(m-ELISA)<1.44
   const banda=(l0,l1,clase=tipo)=>{
     const j=p.length/3
     for(const [z,d0,t] of [[a,l0,S],[b,l0,S+l],[b,l1,S+l],[a,l1,S]]){
       const muro=shoreWall(z),d=d0==='muro'?muro-.2:d0==='tapia'?-fondo(z):d0,[x]=at(z,d)
       p.push(x,height(x,z)+(d0==='tapia'&&d<-5.4?.024:clase===3?.056:ALTO),z);uv.push(t,d);dato.push(clase+(suelta(m)?4:0),muro)
     }
     ind.push(j,j+1,j+2,j,j+2,j+3)
   }
   const verde=lawn(m)
  if(fondo(a)>5.32||fondo(b)>5.32)banda('tapia',-5.27)
   banda(-5.27,-4.88)
   banda(-4.88,verde?-3.3:-3.2,verde?3:tipo)
   if(verde)banda(-3.3,-3.2)
   banda(-3.2,-1.9);banda(-1.9,0);banda(0,1.9)
   if(elisa&&nivel(4,m)!==undefined)banda(1.9,3.04)
   else{banda(1.9,3.2);banda(3.2,'muro')}
 }
 yield* jardines({plan,height,edificios},z0,z1,(q,clase)=>{
   const j=p.length/3
   for(const [x,z] of q){p.push(x,height(x,z)+.045,z);uv.push(z,x-at(z)[0]);dato.push(clase,99)}
   ind.push(j,j+2,j+1,j,j+3,j+2)
 })
 yield* pasos({plan,height},z0,z1,fondo,q=>{
   const j=p.length/3
   for(const [x,z,t,d] of q){p.push(x,height(x,z)+.062,z);uv.push(t,d);dato.push(0,99)}
   const giro=(q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])
   ind.push(...giro<0?[j,j+1,j+2,j,j+2,j+3]:[j,j+2,j+1,j,j+3,j+2])
 })
 const g=new T.BufferGeometry(),n=p.length/3
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('normal',new T.BufferAttribute(Int8Array.from({length:n*3},(_,i)=>i%3===1?127:0),3,true))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setAttribute('dato',new T.Float32BufferAttribute(dato,2))
 g.setIndex(n>65535?new T.Uint32BufferAttribute(ind,1):new T.Uint16BufferAttribute(ind,1))
 g.computeBoundingSphere()
 return g
}
let material
export function materialFirme({acabadoRuido},small){
 if(material)return material
 material=new T.MeshStandardMaterial({roughness:.86,metalness:0,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-3})
 material.name='Suelo del paseo'
 material.customProgramCacheKey=()=>'suelo-del-paseo'+(small?'-m':'')
 material.onBeforeCompile=s=>{
   s.uniforms.acabadoRuido=acabadoRuido
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 dato;varying vec4 vPaseo;varying vec2 vSitioP;')
     .replace('#include <begin_vertex>','#include <begin_vertex>\nvPaseo=vec4(uv,dato);vSitioP=position.xz;')
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
     varying vec4 vPaseo;varying vec2 vSitioP;uniform sampler2D acabadoRuido;
     float azarP(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
     vec3 tintaP(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}
     // Junta de g celdas; de lejos queda su tono medio.
     float juntaP(vec2 g,vec2 a,vec2 px){vec2 f=.5-abs(fract(g)-.5),j=1.-smoothstep(a,a+px,f);float v=max(j.x,j.y);return mix(v,min(1.,2.*(a.x+a.y)),clamp(max(px.x,px.y)*2.2-.35,0.,1.));}
     float brilloP=0.,alzaP=0.;`)
     .replace('#include <color_fragment>',`
       vec2 q=vPaseo.xy,px=max(fwidth(q),vec2(1e-4));
       float laja=step(7.5,vPaseo.z),suelta=step(3.5,vPaseo.z)*(1.-laja),t=(1.-laja)*floor(vPaseo.z-4.*suelta+.5),muro=vPaseo.w,e=abs(q.y);
       vec4 gP=texture2D(acabadoRuido,vSitioP*.043),mP=texture2D(acabadoRuido,vSitioP*.29),fP=texture2D(acabadoRuido,vSitioP*2.1);
       // Qué pieza toca: cintas a lo largo, fajas que cruzan y losa gris.
       float hierba=step(2.5,t);t*=1.-hierba;
       float cinta=step(1.74,e)*step(e,2.18)+step(-3.62,q.y)*step(q.y,-3.2),crema=step(2.18,e)*step(e,3.2);
       cinta=t>1.5?cinta:max(cinta,step(.5,t));crema=(t>1.5?1.:crema)*(1.-cinta);
       vec3 c;float lejosP=clamp(1.3-max(px.x,px.y)*3.2,0.,1.);
       if(cinta>.5){
         vec2 g=t>.5&&t<1.5?q/vec2(.115,.22):q/vec2(.22,.11);g.x+=.5*mod(floor(g.y),2.);
         float n=azarP(floor(g));
         c=mix(tintaP(108.,114.,126.),tintaP(143.,146.,153.),n*.75*lejosP+.37*(1.-lejosP));
         float j=juntaP(g,vec2(.045,.075),px/vec2(.22,.11));c*=1.-.3*j;alzaP=-.004*j+.0012*n;
       }else{
         vec2 l=crema>.5?vec2(.6,.51):vec2(.6,.4),g=(q-vec2(0.,crema>.5?2.18:.2))/l;g.x+=.5*mod(floor(g.y),2.)*(1.-crema);
         vec2 id=floor(g);float n=azarP(id+crema*31.),n2=azarP(id.yx+7.7);
         vec3 gris=mix(tintaP(146.,153.,149.),tintaP(168.,171.,163.),n);gris=mix(gris,tintaP(176.,169.,150.),step(.82,n2)*.5);
         c=crema>.5?mix(tintaP(194.,175.,152.),tintaP(207.,191.,169.),n):gris;
         c=mix(crema>.5?tintaP(200.,183.,160.):tintaP(158.,162.,156.),c,lejosP);
         float j=juntaP(g,vec2(.005,.0075),px/l*.8);c*=1.-.3*j;alzaP=-.0035*j+(n-.5)*.0011;
         ${small?'':'// Cara abujardada: grano de cerca.\n c*=1.+(fP.b-.5)*.24*lejosP;alzaP+=(fP.b-.5)*.0011;'}
       }
       c*=1.+(gP.r-.5)*.16+(mP.g-.5)*.12;
       // Pisado por el centro, mate en los lados, y alguna mancha vieja.
       c*=1.-.07*smoothstep(1.6,.3,e);
       c*=1.-.26*smoothstep(.72,.8,mP.b*.55+gP.g*.45);
       // Arena que trae el viento: contra el murete y en las bajadas.
       float al=muro-.2-q.y,nA=gP.g*.55+mP.g*.45;
       float arena=smoothstep(.52,.76,nA*.62+.5*(1.-smoothstep(.0,.6+.7*gP.b,al)))+suelta*smoothstep(1.1,.1,al/4.4+(1.-nA)*.95);
       arena+=.35*smoothstep(.62,.72,mP.g*.6+gP.r*.4)*smoothstep(4.5,0.,al);
       arena=clamp(arena,0.,1.)*(.55+.45*fP.b);
       c=mix(c,tintaP(216.,190.,146.)*(.9+.2*fP.b),arena*.88);
       brilloP=(1.-arena)*(.12*(1.-crema));
       // El pie del murete recibe menos cielo.
       c*=1.-.22*(1.-smoothstep(0.,.32,al));
       if(hierba>.5){
         // Césped pisado: briznas, calvas de tierra y el borde más seco.
         vec4 h1=texture2D(acabadoRuido,vSitioP*vec2(3.1,2.3)),h2=texture2D(acabadoRuido,vSitioP.yx*vec2(.83,.71));
         float hoja=h1.b*.6+h1.a*.4,calva=smoothstep(.55,.74,h2.g*.5+gP.g*.5+.09*smoothstep(-3.75,-3.35,q.y));
         c=mix(tintaP(62.,80.,42.),tintaP(104.,116.,66.),hoja*.75+gP.r*.25)*(.62+.72*hoja);
         c=mix(c,tintaP(160.,136.,98.)*(.75+.5*h1.b),calva*.7);alzaP=hoja*.02;brilloP=0.;
       }
       if(laja>.5){
         // Laja irregular rojiza con junta clara, como los caminos de las villas.
         vec2 l=vSitioP/vec2(.62,.5),b=floor(l),f=l-b,mr=vec2(0.),mg=vec2(0.);float md=9.,md2=9.,bd=9.;
         for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 g=vec2(i,j),r=g+.14+.72*vec2(azarP(b+g),azarP(b+g+31.7))-f;float d=dot(r,r);if(d<md){md2=md;md=d;mr=r;mg=g;}else md2=min(md2,d);}
         ${small?'bd=.5*(sqrt(md2)-sqrt(md));':'for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){if(i==0&&j==0)continue;vec2 g=mg+vec2(i,j),r=g+.14+.72*vec2(azarP(b+g),azarP(b+g+31.7))-f;bd=min(bd,dot(.5*(mr+r),normalize(r-mr)));}'}
         float w=max(fwidth(l.x),fwidth(l.y)),j=(1.-smoothstep(.03,.05+w,bd))*clamp(1.4-w*2.5,0.,1.),n=azarP(b+mg);
         c=mix(tintaP(142.,116.,108.),tintaP(168.,146.,136.),n)*(.9+.2*fP.b)*(1.+(gP.r-.5)*.16);
         c=mix(c,tintaP(178.,170.,156.),j*.8);alzaP=-.004*j;brilloP=.05;
       }
       diffuseColor.rgb=c;`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(.9-brilloP+(mP.g-.5)*.12,.4,1.);')
     .replace('#include <normal_fragment_maps>',small?'':`
       float dP=length(vViewPosition);
       if(dP<22.){vec3 a=dFdx(-vViewPosition),b=dFdy(-vViewPosition),r1=cross(b,normal),r2=cross(normal,a);float det=dot(a,r1);
         vec3 gr=sign(det)*(dFdx(alzaP)*r1+dFdy(alzaP)*r2)*smoothstep(22.,7.,dP);normal=normalize(abs(det)*normal-gr);}`)
 }
 return material
}
