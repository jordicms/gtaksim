import * as T from 'three'

// Farola del paseo en una sola pieza y con el color en los vértices, para que cada
// tramo de cien metros la dibuje en una llamada. Es la que se ve de lejos: de cerca
// la sustituye la de src/acabado/calles/maritim/piezas.js. Mide lo mismo que ella.
const negro=new T.Color('#253c40'),vidrio=new T.Color('#fff5ce')
let hecha
export function farolaLejana(){
 if(hecha)return hecha
 const p=[],c=[],n=[],a=new T.Vector3(),b=new T.Vector3()
 const tri=(color,...q)=>{
   a.fromArray(q[1]).sub(b.fromArray(q[0]));const u=a.clone();a.fromArray(q[2]).sub(b);u.cross(a).normalize()
   for(const v of q){p.push(...v);n.push(u.x,u.y,u.z);c.push(color.r,color.g,color.b)}
 }
 const anillo=(r,y,k,giro=0)=>Array.from({length:k},(_,i)=>{const t=(i/k)*Math.PI*2+giro;return [Math.sin(t)*r,y,Math.cos(t)*r]})
 const tronco=(color,k,giro,...pasos)=>{
   for(let j=1;j<pasos.length;j++){
     const [r,y]=pasos[j-1],[s,z]=pasos[j],A=anillo(r,y,k,giro),B=anillo(s,z,k,giro)
     for(let i=0;i<k;i++){const m=(i+1)%k;tri(color,A[i],A[m],B[m]);if(s>.001)tri(color,A[i],B[m],B[i])}
   }
 }
 tronco(negro,5,0,[.17,0],[.115,.8],[.058,.86],[.052,3.1],[.11,3.34])
 const cuadro=Math.PI/4
 tronco(vidrio,4,cuadro,[.15,3.34],[.27,3.78])
 tronco(negro,4,cuadro,[.36,3.78],[.33,3.84],[0,3.92])
 hecha=new T.BufferGeometry()
 for(const [k,v] of [['position',p],['normal',n],['color',c]])hecha.setAttribute(k,new T.Float32BufferAttribute(v,3))
 hecha.name='Playa.farola'
 return hecha
}
