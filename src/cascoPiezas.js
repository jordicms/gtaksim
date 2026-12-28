import {box,tube,cone,seto} from './art.js'
import {rect} from './geo.js'

// Piezas sueltas del casco que se ven en las fotos de la calle y en la vista aérea.
// Todas chocan: los obstáculos salen de las mismas tablas que el dibujo.
const {PI,cos,sin}=Math
const girado=(x,z,a,w,d)=>rect(0,0,w,d).map(([u,v])=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v])
// La Sequiota ante l'Estatut: árboles y jardineras de tierra roja en fila, al borde de
// la calzada. En la calle la fila va dos metros más al norte; aquí ocuparía el carril.
const u=[.876,.482],fila=(t,d=3.1)=>[-914.6+t*u[0]-d*u[1],58.2+t*u[1]+d*u[0]]
export const arbolesSequiota=[4.4,9.1,12,16.4].map((t,i)=>[...fila(t),[1.5,1.6,1.4,1.7][i]])
export const jardineras=[6.75,10.55,14.2].map(t=>[...fila(t),-Math.atan2(u[1],u[0])])
// Seto del aparcamiento de la Plaça de l'Estació. Acaba antes que el real por el norte,
// donde pasa el carril. [x, z, giro, largo, ancho, alto]
export const setosEstacio=[[-843.8,-147.1,PI/2-.087,7.2,1.2,1.3]]
// Terraza de la plaza junto a Bayer: dos sombrillas blancas y cuatro mesas. Se ve en la
// foto de la calle; el sitio es bueno a dos metros. [x, z]
export const sombrillas=[[-913.4,-234.4],[-910.6,-238.6]]
export const mesas=[[-914.6,-233.2],[-912.1,-235.3],[-911.6,-239.9],[-910.4,-237.2]]

// Terraza del mesón de Cubells 35: tarima de madera oscura entre la calzada y la acera,
// con barandilla negra en el borde y una maceta en la punta. [x, z, giro, largo, fondo]
export const tarimas=[[-1147.1,147.62,-.0561,8.8,1.55]]
export const macetas=[[-1141.9,148.1]]

// Terraza del Fuit, en la fila de coches de Querol: valla blanca calada por los tres
// lados de la calzada, abierta a la acera. Foto de noviembre de 2024. [x, z, giro, largo]
export const vallas=[[-865.77,60.7,PI/2-.1,6.3],[-866.25,57.49,-.1,1.6],[-866.88,63.75,-.1,1.6]]
// Macetón redondo con palmera, en la acera de enfrente.
export const macetones=[[-862,68.6]]
// Balizas amarillas de la isleta de Desert con Bodolz.
export const balizas=[[-1115.5,221.8],[-1115.87,223],[-1116.23,224.2],[-1116.6,225.4],[-1116.95,226.6],[-1116.35,222.7],[-1117.4,226.1]]

export const chocanCasco=()=>[
 ...vallas.map(([x,z,a,l])=>girado(x,z,a,l,.1)),
 ...macetones.map(([x,z])=>rect(x,z,.8,.8)),
 ...balizas.map(([x,z])=>rect(x,z,.13,.13)),
 // Choca la barandilla, en piezas cortas que no tapan la vista del rótulo. A la tarima
 // se sube desde la acera.
 ...tarimas.flatMap(([x,z,a,l,w])=>{
   const n=Math.round(l/.55),v=-w/2+.27
   return Array.from({length:n},(_,i)=>{const u=(i+.5)*l/n-l/2;return girado(x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a),a,l/n,.54)})
 }),
 ...macetas.map(([x,z])=>rect(x,z,.55,.55)),
 ...jardineras.map(q=>girado(...q,1.5,1.2)),
 ...setosEstacio.map(([x,z,a,l,w])=>girado(x,z,a,l,w)),
 ...sombrillas.map(([x,z])=>rect(x,z,.4,.4)),
 ...mesas.map(([x,z])=>rect(x,z,.8,.8))
]
export function piezasCasco({add,plants,palm}){
 for(const [x,z,a,l] of vallas){
   const en=u=>[x+u*cos(a),z-u*sin(a)],n=Math.max(1,Math.round(l/1.9))
   for(let i=0;i<=n;i++)add(box,'#f1f1ee',...en((i/n-.5)*l),.56,.08,1.14,.08,a)
   for(const y of [.1,1.1])add(box,'#f1f1ee',x,z,y,l,.08,.06,a)
   // Celosía: listones cruzados en vez de un dibujo aparte.
   for(let y=.24;y<1.05;y+=.155)add(box,'#e9e9e5',x,z,y,l,.075,.03,a)
   for(let u=-l/2+.14;u<l/2-.06;u+=.155)add(box,'#e9e9e5',...en(u),.6,.075,.95,.03,a)
 }
 for(const [x,z] of macetones){
   add(tube,'#efece4',x,z,.33,.46,.66,.46);add(tube,'#6f5a45',x,z,.665,.4,.02,.4)
   palm(x,z,2.1,.5)
 }
 for(const [x,z] of balizas){
   add(tube,'#f6b92c',x,z,.46,.066,.94,.066);add(tube,'#deded6',x,z,.76,.07,.07,.07)
 }
 for(const [x,z,a,l,w] of tarimas){
   const en=(u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)],n=Math.round(l/1.6)
   add(box,'#4d443c',x,z,.04,l,.1,w,a)
   // Barandilla en el borde de la calzada.
   for(let i=0;i<=n;i++)add(box,'#24211f',...en(-l/2+.05+i*(l-.1)/n,-w/2+.05),.62,.07,.95,.07,a)
   for(const y of [.62,1.08])add(box,'#24211f',...en(0,-w/2+.05),y,l,.06,.06,a)
   // Sillas apiladas y tableros plegados contra la barandilla.
   for(const u of [2.6,3.3])for(let i=0;i<5;i++)add(box,i%2?'#8d8f92':'#6d2f2c',...en(u,-.5),.46+i*.13,.46,.05,.46,a)
   add(box,'#8a6a45',...en(1.6,-.55),.56,.9,.8,.12,a)
 }
 for(const [x,z] of macetas){
   add(box,'#c9c2b4',x,z,.24,.56,.48,.56);add(plants.Seto,'#7f9a5c',x,z,.45,.95,1.15,.95,.6)
 }
 for(const [x,z,a] of jardineras){
   add(box,'#b8ada0',x,z,.22,1.5,.5,1.2,a);add(box,'#6f5347',x,z,.46,1.3,.06,1,a)
 }
 for(const [x,z,a,l,w,h] of setosEstacio){
   add(seto,'#557a39',x,z,h/2,l,h,w,a)
   // Unas matas por encima rompen el canto recto.
   const n=Math.round(l/1.3)
   for(let i=0;i<n;i++){const t=(i+.5)*l/n-l/2;add(plants.Seto,i%2?'#a9bd8c':'#8fa873',x+t*cos(a),z-t*sin(a),h-.08,1.35,.5,w*.95,i*2.4)}
 }
 for(const [x,z] of sombrillas){
   add(box,'#6d6f70',x,z,.05,.5,.1,.5);add(tube,'#e9e6dd',x,z,1.25,.035,2.5,.035)
   add(cone,'#f6f3ea',x,z,2.62,2.2,.62,2.2,PI/4);add(cone,'#e6e2d6',x,z,2.36,2.24,.14,2.24,PI/4)
 }
 for(const [i,[x,z]] of mesas.entries()){
   const a=.3+i*.7
   add(box,'#b08a5e',x,z,.74,.8,.05,.8,a);add(tube,'#262829',x,z,.37,.04,.72,.04);add(box,'#262829',x,z,.03,.46,.04,.46,a)
   for(let k=0;k<4;k++){
     const g=a+k*PI/2,p=d=>[x+sin(g)*d,z+cos(g)*d]
     add(box,'#2d2f31',...p(.72),.44,.42,.05,.42,g);add(box,'#2d2f31',...p(.92),.66,.42,.42,.04,g)
     for(const s of [-1,1])add(box,'#2d2f31',...p(.72+s*.18),.21,.4,.42,.03,g)
   }
 }
}
