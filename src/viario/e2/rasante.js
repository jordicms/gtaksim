import {tramo,mezcla} from '../d1/rasante.js'

// Gimeno Tomás sube entre dos muros de mampostería y la senda sigue llana por
// debajo. La forma sale del MDT05 del IGN: 1 m sobre el campo en X −825, 3 m en
// X −791 y otros 3 m en Z 1503, hasta apoyarse en el terreno en Z 1560. El MDT05
// quita los puentes, así que la cota del vano es estimada con el muro de la
// vista de calle, de unos 5 m. Las cotas son las del relieve del juego.
const eje=[[-845.3,1424.7],[-825.3,1427.7],[-757.5,1441.2],[-746.2,1443.5],[-737.4,1445.5],[-729.3,1449.6],
 [-724,1455.4],[-720.2,1461.5],[-719.2,1473.3],[-725.5,1508.6],[-735.5,1561.6]]
const tramos=[]
export let largo=0
for(let i=1;i<eje.length;i++){
 const [a,b]=[eje[i-1],eje[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])
 tramos.push({a,l,u:(b[0]-a[0])/l,v:(b[1]-a[1])/l,s:largo})
 largo+=l
}
export function sigue(x,z){
 let mejor
 for(const {a,l,u,v,s} of tramos){
   const p=x-a[0],q=z-a[1],t=Math.max(0,Math.min(l,p*u+q*v)),d=Math.hypot(p-t*u,q-t*v)
   if(!mejor||d<mejor.w)mejor={w:d,s:s+t,d:p*-v+q*u<0?-d:d}
 }
 return mejor
}
// Punto a s metros del arranque y d a la derecha. En los quiebros la normal gira
// poco a poco para que los muros no se corten.
export function en(s,d=0){
 const i=Math.max(0,tramos.findLastIndex(t=>t.s<=s)),{a,l,u,v,s:o}=tramos[i]
 const t=s-o,m=Math.min(l/2,4)
 const junta=j=>{
   const p=tramos[i],q=tramos[j]
   if(!q)return [p.u,p.v]
   const n=Math.hypot(p.u+q.u,p.v+q.v)
   return [(p.u+q.u)/n,(p.v+q.v)/n]
 }
 const otro=t<m?junta(i-1):t>l-m?junta(i+1):[u,v]
 const f=t<m?t/m:t>l-m?(l-t)/m:1
 const n=[otro[0]+(u-otro[0])*f,otro[1]+(v-otro[1])*f],h=Math.hypot(...n)
 return [a[0]+u*t-n[1]/h*d,a[1]+v*t+n[0]/h*d]
}
const tabla=filas=>s=>{
 let i=1
 while(i<filas.length-1&&s>filas[i][0])i++
 const [a,u]=filas[i-1],[b,v]=filas[i]
 return u+(v-u)*Math.max(0,Math.min(1,(s-a)/(b-a)))
}
// Cara interior de cada muro, medida desde el eje.
export const izquierda=tabla([[0,3],[112,3],[126,3.2],[133,3.7],[225,3.7],[231,3]])
export const derecha=tabla([[0,4.55],[91,4.55],[101,4.25],[113,4.25],[126,4.65],[135,5.5],[145,5.65],[181,5.45],[236,4.85]])
export const grueso=.35
const cotas=[[0,21.12],[15,20.36],[40,19.95],[70,19.55],[95,19.2],[115,18.85],[135,18.1],[160,16.95],[185,15.7],[205,14.7],[222,13.88],[237,13.34]]
// Rasante sin quiebros entre las cotas.
const giro=cotas.map((c,i)=>{
 if(!i||i===cotas.length-1){const [a,b]=i?[cotas[i-1],c]:[c,cotas[1]];return (b[1]-a[1])/(b[0]-a[0])}
 const [p,n]=[cotas[i-1],cotas[i+1]]
 return (n[1]-p[1])/(n[0]-p[0])
})
export function cota(s){
 let i=1
 while(i<cotas.length-1&&s>cotas[i][0])i++
 const [a,u]=cotas[i-1],[b,v]=cotas[i],l=b-a,t=Math.max(0,Math.min(1,(s-a)/l))
 const k=t*t*(3-2*t)
 return u+(v-u)*k+l*t*(1-t)*((1-t)*giro[i-1]-t*giro[i])
}
export const calzada=(x,z)=>cota(sigue(x,z).s)

// El vano. Se apoya en los extremos del tramo que el mapa marca como puente.
const base=tramo(-757.63,1441.86,-746.33,1444.16,4.13,-2.35,5.5)
export const paso={...base,ancho:base.semi}
const enVano=(x,z)=>{const t=paso.s(x,z);return t>paso.desde&&t<paso.hasta&&Math.abs(paso.d(x,z))<6}
export const cercaGimeno=(x,z,r)=>x> -850-r&&x< -712+r&&z>1418-r&&z<1566+r

// Entre los muros el suelo es la calzada; fuera y bajo el vano, el terreno.
export function subida(x,z,h){
 const {w,s,d}=sigue(x,z)
 if(w>6.1||s<=0||s>=largo||w>(d<0?izquierda:derecha)(s)+grueso||enVano(x,z))return h
 return mezcla(h,Math.max(h,cota(s)),Math.min(s,largo-s)/8)
}
