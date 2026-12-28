import {Cuerpo,M} from './materia.js'
import {plaza as sitio} from '../../../town.js'

// Lo que rodea al templo: el atrio de la puerta y, detrás, las dos pérgolas de
// troncos retorcidos y las farolas de pantalla. En coordenadas del templo, menos la
// altura, que sigue al suelo. La de Pérez Bayer está medida en la foto de la calle;
// la de Les Creus, en la vista aérea, con unos dos metros de margen.
const {PI,sin,cos,hypot,round}=Math
const giro=-PI/2-.25,centro=[-941,-247]
export const alMundo=(x,z)=>[centro[0]+x*cos(giro)+z*sin(giro),centro[1]-x*sin(giro)+z*cos(giro)]
const deMundo=(x,z)=>[(x-centro[0])*cos(giro)-(z-centro[1])*sin(giro),(x-centro[0])*sin(giro)+(z-centro[1])*cos(giro)],sitioToldo=sitio.toldo
// [x, z, giro, sentido de la segunda fila, corrimiento de esa fila]
export const pergolas=[[-8.82,-24.4,-1.41,-1,1.3],[11,-22,-PI/2,1,0]]
const enPergola=([x,z,a],u,d)=>[x+cos(a)*u+sin(a)*d,z-sin(a)*u+cos(a)*d]
export const columnas=pergolas.flatMap(p=>[0,4.45,8.9].flatMap(u=>[enPergola(p,p[3]>0?u*.88:u,0),enPergola(p,p[3]>0?u*.88:u+p[4],p[3]*(p[3]>0?3.4:4.3))]))
// [x,z,rumbo de la pantalla]
export const velas=[[-2.2,-17.2,0],[9.3,-25.2,PI/2],[4,-23.2,PI],[-13.7,-26.2,-PI/2],
 // Dos más, estimadas, pegadas al costado: ese paso quedaba a oscuras.
 [8.95,6.5,PI/2],[8.95,-6,PI/2]]
export function plaza(height,small){
 const o=new Cuerpo(),h=(x,z)=>height(...alMundo(x,z)),L=small?10:20
 const disco=(x,z,r,y,t,c,n=L)=>o.torno([[r,y],[.01,y+.004]],x,z,n,t,c)
 // Atrio: espiga de ladrillo con orla de piedra, a ras del paso.
 const x0=-8.2,x1=8.2,z0=12.5,z1=18.6,n=8,m=4,P=(x,z,d)=>[x,h(x,z)+d,z]
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const a=x0+.4+(x1-x0-.8)*i/n,b=x0+.4+(x1-x0-.8)*(i+1)/n,c=z0+(z1-z0-.4)*j/m,d=z0+(z1-z0-.4)*(j+1)/m
   o.cara([P(a,d,.07),P(b,d,.07),P(b,c,.07),P(a,c,.07)],M.espiga,'#ac8d80',[[a,d],[b,d],[b,c],[a,c]])
 }
 const orla=(ax,az,bx,bz,w,nx,nz)=>{for(let i=0;i<8;i++){const q=(t,s)=>[ax+(bx-ax)*t+nx*w*s,az+(bz-az)*t+nz*w*s],a=q(i/8,0),b=q((i+1)/8,0),c=q((i+1)/8,1),d=q(i/8,1)
   o.cara([P(...a,.085),P(...b,.085),P(...c,.085),P(...d,.085)],M.sillar,'#bdb8ad');o.cara([P(...a,-.15),P(...b,-.15),P(...b,.085),P(...a,.085)],M.ladrillo,'#a88d72')}}
 orla(x0,z1,x1,z1,.42,0,-1);orla(x1,z1,x1,z0,.42,-1,0);orla(x0,z0,x0,z1,.42,1,0)
 // Aros de piedra al pie de las dos palmeras del atrio.
 for(const s of [-1,1]){const x=s*4.27,z=14,y=h(x,z);o.torno([[.98,y-.05],[.98,y+.2],[.8,y+.21],[.78,y+.12]],x,z,L,M.sillar,'#bdb8ad');disco(x,z,.8,y+.13,M.liso,'#6b5442')}
 // Cintas de piedra clara sobre el adoquín gris: van sesgadas, cada tres metros, a
 // morir en la de granito que lo separa de la explanada del teatro. Medidas en la
 // vista de la calle de noviembre de 2024.
 const cinta=(ax,az,bx,bz,w,c)=>{const l=hypot(bx-ax,bz-az),m=Math.max(1,round(l/1.5)),u=(bx-ax)/l,v=(bz-az)/l
   for(let i=0;i<m;i++){const q=(t,d)=>[ax+u*l*t-v*d,az+v*l*t+u*d],V=[q(i/m,-w/2),q((i+1)/m,-w/2),q((i+1)/m,w/2),q(i/m,w/2)];o.cara(V.map(([x,z])=>P(x,z,.052)),M.sillar,c,V)}}
 for(let k=0;k<4;k++){const z=-22.1+k*3.3;cinta(-7.4,Math.max(-25.9,z-5.3),-14.95,z,.3,'#d5cfc3')}
 cinta(-15.1,-24,-15.1,-9,.42,'#cfc8ba')
 // Tarima de hormigón al pie del muro curvo, y el toldo de paños claros que la cubre.
 const frente=8,borde=t=>[8.3-14.5*t,-14.7+1.2*sin(PI*t)],canto=t=>[8.3-14.5*t,-14.7-2.1*sin(PI*t)]
 for(let i=0;i<frente;i++){
   const a=borde(i/frente),b=borde((i+1)/frente),c=canto((i+1)/frente),d=canto(i/frente)
   o.cara([P(...d,.12),P(...c,.12),P(...b,.12),P(...a,.12)],M.liso,'#b7b0a5',[d,c,b,a]);o.cara([P(...d,-.05),P(...c,-.05),P(...c,.12),P(...d,.12)],M.ladrillo,'#a88d72')
 }
 const pies=sitioToldo.map(([x,z])=>deMundo(x,z)),alto=5.3,nu=small?8:14,nv=small?5:8
 for(const [x,z] of pies)o.torno([[.09,h(x,z)-.05],[.07,h(x,z)+alto+.1],[0,h(x,z)+alto+.12]],x,z,small?6:10,M.liso,'#8d9395')
 const base=Math.max(...pies.map(([x,z])=>h(x,z))),lona=(u,v)=>{const [A,B,C,D]=pies,f=k=>(A[k]*(1-u)+B[k]*u)*(1-v)+(D[k]*(1-u)+C[k]*u)*v;return [f(0),base+alto-.55*sin(PI*u)*sin(PI*v),f(1)]}
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=(i+.04)/nu,b=(i+.96)/nu,c=(j+.04)/nv,d=(j+((i+j)%2?.62:.96))/nv;o.cara([lona(a,c),lona(a,d),lona(b,d),lona(b,c)],M.liso,(i+j)%2?'#ece6d8':'#e2dac8',undefined,undefined,.12)}
 // Pérgolas: columna de acero, lianas retorcidas alrededor y techo de lamas oscuras.
 const techos=[]
 columnas.forEach(([x,z],i)=>{
   const y=h(x,z),ramas=small?3:6,pasos=small?5:9,alto=4.05
   o.torno([[.62,y-.1],[.62,y+.16],[.5,y+.17],[.48,y+.1]],x,z,L,M.sillar,'#cbbd9f');disco(x,z,.5,y+.11,M.liso,'#5d4836')
   o.torno([[.07,y],[.07,y+alto]],x,z,small?6:8,M.liso,'#4d5052')
   for(let k=0;k<ramas;k++){
     const giro=k*2*PI/ramas+i,f=t=>{const a=giro+(k%2?1:-1)*t*2.6,r=.16+.1*sin(t*7+k*2)+.16*t*t;return [x+r*cos(a),y+.08+(alto-.1)*t,z+r*sin(a)]}
     for(let j=0;j<pasos;j++){
       const [a,b,c]=f(j/pasos),[d,e,g]=f((j+1)/pasos),q=.045-.015*j/pasos
       o.cara([[a-q,b,c],[a+q,b,c],[d+q,e,g],[d-q,e,g]],M.liso,k%2?'#a99b89':'#8f8272')
       o.cara([[a,b,c-q],[a,b,c+q],[d,e,g+q],[d,e,g-q]],M.liso,'#9a8c7a')
     }
   }
 })
 for(const [i,p] of pergolas.entries()){
   const cols=columnas.slice(i*6,i*6+6),techo=Math.max(...cols.map(([x,z])=>h(x,z)))+4.05,F=o.pano(p[0],p[1],p[2]),fondo=p[3]*(p[3]>0?3.4:4.3),largo=p[3]>0?7.83:8.9+p[4]
   const [d0,d1]=[Math.min(0,fondo),Math.max(0,fondo)]
   techos.push(techo)
   for(const d of [d0,d1])o.bulto(F,-.9,largo+.9,techo,techo+.2,d-.06,d+.06,M.liso,'#4b4f51')
   for(let j=0;j<=6;j++){const u=-.7+(largo+1.4)*j/6;o.bulto(F,u-.05,u+.05,techo+.02,techo+.18,d0-.8,d1+.8,M.liso,'#55585a')}
   const lamas=small?10:22
   for(let j=0;j<lamas;j++){const d=d0-.75+(d1-d0+1.5)*(j+.5)/lamas;o.bulto(F,-1,largo+1,techo+.2,techo+.25,d-.07,d+.07,M.liso,j%2?'#5f5a54':'#514d49')}
 }
 // Farola de poste gris con pantalla blanca curva y proyector.
 const luces=[]
 for(const [x,z,a] of velas){
   const y=h(x,z),Q=o.pano(x,z,a)
   o.torno([[.13,y],[.13,y+.03],[.085,y+.05],[.07,y+3.9],[.02,y+3.92]],x,z,small?7:12,M.liso,'#aeb3b2')
   for(const s of [-.09,.09])o.bulto(Q,s-.02,s+.02,y+3.7,y+4.75,-.02,.02,M.liso,'#8f9698')
   for(let i=0;i<6;i++){const f=t=>[-.75+1.5*t,.24*sin(PI*t)-.1*t],[d0,e0]=f(i/6),[d1,e1]=f((i+1)/6);for(const w of [0,.03])o.cara([Q(-.36,y+4.62+e0+w,d0),Q(.36,y+4.62+e0+w,d0),Q(.36,y+4.62+e1+w,d1),Q(-.36,y+4.62+e1+w,d1)],M.liso,'#ece9df',undefined,undefined,.75)}
   o.bulto(Q,-.17,.17,y+3.98,y+4.24,.02,.26,M.liso,'#5f686c');o.cara([Q(-.14,y+4.245,.05),Q(.14,y+4.245,.05),Q(.14,y+4.245,.23),Q(-.14,y+4.245,.23)],M.bombilla,'#f3ead4')
   const [X,Z]=alMundo(x,z);luces.push([X,y+4.3,Z,'plaza'])
 }
 // Trepadoras: la hoja sale arriba, alrededor de cada columna, y cuelga un poco.
 const matas=[]
 columnas.forEach(([x,z],i)=>{for(let k=0;k<(small?3:6);k++){const a=k*2.4+i,r=k?.75:0,[X,Z]=alMundo(x+r*cos(a),z+r*sin(a));matas.push({x:X,z:Z,y:techos[i<6?0:1]-.45+.3*(k%3),ancho:small?1.25:.95,alto:.75,tono:'#7f9160'})}})
 // Seto bajo recortado a lo largo del bordillo de Sant Tomàs, a los dos lados del
 // paso. Largo y alto, estimados sobre la foto. Se puede atravesar.
 for(const [[ax,az],[bx,bz]] of [[[-965.35,-279],[-965.45,-271.2]],[[-966.2,-259.6],[-967.2,-250.2]]]){
   const l=hypot(bx-ax,bz-az),n=round(l/(small?.8:.5))
   for(let i=0;i<=n;i++){const x=ax+(bx-ax)*i/n,z=az+(bz-az)*i/n;matas.push({x,z,y:height(x,z)+.03,ancho:small?.95:.74,alto:.66})}
 }
 return {o,matas}
}
// Las luces, sin levantar nada: el mapa de noche las pide al arrancar.
export const lucesPlaza=()=>velas.map(([x,z])=>{const [X,Z]=alMundo(x,z);return [X,23.4,Z,'plaza']})
