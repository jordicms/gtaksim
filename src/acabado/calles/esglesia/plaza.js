import {Cuerpo,M} from './materia.js'

// Lo que rodea al templo: el atrio de la puerta y, detrás, la pérgola con
// buganvilla y las farolas de pantalla. En coordenadas del templo, menos la
// altura, que sigue al suelo. La pérgola está donde la tenía el juego; la forma
// (columnas de hormigón, vigas de acero y macizos redondos) es la de las fotos.
const {PI,sin,cos,hypot,round}=Math
const giro=-PI/2-.25,centro=[-941,-247]
export const alMundo=(x,z)=>[centro[0]+x*cos(giro)+z*sin(giro),centro[1]-x*sin(giro)+z*cos(giro)]
export const columnas=[-.65,2.38,5.41,8.44].flatMap(x=>[[x,-18.3],[x,-21.57]])
// [x,z,rumbo de la pantalla]
export const velas=[[-2.2,-17.2,0],[10.1,-18.4,PI/2],[4,-23.2,PI],[-7.2,-15.6,-PI/2],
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
 // Pérgola.
 for(const [x,z] of columnas){
   const y=h(x,z)
   o.torno([[.62,y-.1],[.62,y+.16],[.5,y+.17],[.48,y+.1]],x,z,L,M.sillar,'#cbbd9f');disco(x,z,.5,y+.11,M.liso,'#5d4836')
   o.torno([[.15,y],[.14,y+3.15],[.2,y+3.2],[.2,y+3.27]],x,z,small?8:14,M.liso,'#c4bfb2')
 }
 const techo=Math.max(...columnas.map(([x,z])=>h(x,z)))+3.27,acero='#59626a',F=o.pano(0,0,0)
 for(const z of [-18.3,-21.57])o.bulto(F,-1.6,9.4,techo,techo+.2,z-.06,z+.06,M.liso,acero)
 for(const x of [-.65,2.38,5.41,8.44])o.bulto(F,x-.05,x+.05,techo+.02,techo+.18,-22.5,-17.4,M.liso,acero)
 for(let i=0;i<(small?9:17);i++){const z=-22.3+i*(small?.6:.3);o.bulto(F,-1.6,9.4,techo+.2,techo+.27,z-.03,z+.03,M.liso,'#6b747b')}
 // Bajos los machones que cierran el lado del templo, con albardilla.
 for(const [a,b] of [[-1.3,2],[5.8,9]]){const y=h((a+b)/2,-15.4);o.bulto(F,a,b,y-.2,y+.42,-15.62,-15.2,M.ladrillo,'#ae9379');o.bulto(F,a-.05,b+.05,y+.42,y+.5,-15.67,-15.15,M.sillar,'#cfc4ac')}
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
 // Trepadoras: tronco hojoso por la columna y manto con flor encima.
 const matas=[]
 columnas.forEach(([x,z],i)=>{const [X,Z]=alMundo(x,z),y=h(x,z);for(let k=0;k<(small?3:5);k++)matas.push({x:X+sin(k*2.4)*.07,z:Z+cos(k*2.4)*.07,y:y+.1+k*(small?1:.62),ancho:.3+.05*((i+k)%3),alto:small?1.15:.8})})
 for(let i=0;i<(small?16:34);i++){const u=(i*.618)%1,v=(i*.382+.2)%1,[X,Z]=alMundo(-1.4+10.6*u,-22.3+4.7*v),flor=i%4===0;matas.push({x:X,z:Z,y:techo+.12,ancho:.75,alto:.42+.2*((i*7)%3)/2,tono:flor?'#ff5fb0':undefined})}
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
