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

export const chocanCasco=()=>[
 ...jardineras.map(q=>girado(...q,1.5,1.2)),
 ...setosEstacio.map(([x,z,a,l,w])=>girado(x,z,a,l,w)),
 ...sombrillas.map(([x,z])=>rect(x,z,.4,.4)),
 ...mesas.map(([x,z])=>rect(x,z,.8,.8))
]
export function piezasCasco({add,plants}){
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
