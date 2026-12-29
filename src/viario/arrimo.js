import {edge,outer} from './curbs.js'

// Las farolas sin medir se ponen según el ancho nominal de la vía. Donde el
// viario medido es más ancho (aparcamiento, tercer carril, cruces) caían en el
// asfalto: aquí se llevan a la acera de ese lado.
const lejos=14,marcos=new WeakMap()
function tramos(viario){
 let l=marcos.get(viario)
 if(!l)marcos.set(viario,l=[viario,...viario.lots??[]].flatMap(p=>[...p.runs?.values()??[]]).map(r=>{
   const [x,z]=[0,1].map(i=>r.p.map(p=>p[i]))
   return [r,Math.min(...x)-lejos,Math.max(...x)+lejos,Math.min(...z)-lejos,Math.max(...z)+lejos]
 }))
 return l
}
function calzada(viario,x,z){
 let peor
 for(const [r,x0,x1,z0,z1] of tramos(viario)){
   if(x<x0||x>x1||z<z0||z>z1)continue
   let s=0,m
   for(let i=1;i<r.p.length;i++){
     const [ax,az]=r.p[i-1],[bx,bz]=r.p[i],l=Math.hypot(bx-ax,bz-az)
     if(!l)continue
     const t=Math.max(0,Math.min(l,((x-ax)*(bx-ax)+(z-az)*(bz-az))/l)),d=Math.hypot(ax+(bx-ax)*t/l-x,az+(bz-az)*t/l-z)
     if(d<lejos&&!(m?.d<=d))m={d,s:s+t}
     s+=l
   }
   if(!m||m.s<.01||m.s>s-.01)continue
   const [u,v]=r.at(m.s,1),[c,e]=r.at(m.s,0),k=(x-c)*(u-c)+(z-e)*(v-e)<0?-1:1,b=edge(r,m.s,k)
   if(m.d<b+.1&&!(peor?.hondo>=b-m.d))peor={r,k,s:m.s,borde:b,hondo:b-m.d}
 }
 return peor
}
export const enCalzada=(viario,x,z)=>!!viario&&!!calzada(viario,x,z)
const borde=({r,s,k,borde:b},a=0)=>{
 const libre=outer(r,s,k)-b
 return r.at(s+a,k*(b+(libre>.3?Math.min(.45,libre*.6):.45)))
}
export function aLaAcera(viario,x,z){
 // En una esquina, al salir de una calle se puede entrar en la otra.
 let q=viario&&calzada(viario,x,z)
 for(let i=0;q&&i<4;i++){
   ;[x,z]=borde(q)
   const otra=calzada(viario,x,z)
   if(!otra)return [x,z]
   q=otra
 }
 // Encajada entre dos calles: se corre a lo largo hasta el primer sitio libre.
 if(q)for(const a of [4,-4,8,-8,12,-12]){
   const p=borde(q,a)
   if(q.s+a>0&&q.s+a<q.r.length&&!calzada(viario,...p))return p
 }
 return [x,z]
}

// El alcorque de un árbol pegado al bordillo se estrecha hasta el borde: entero asomaba
// como una tabla sobre la rigola. La acera que se pisa llega hasta 20 cm más allá de la dibujada, y el canto son otros 15. Devuelve lo que mide a cada lado y su giro; el centro
// sigue en el tronco.
export function hoyo(height,x,z,lado){
 // Con el tronco en el mismo canto, la acera es lo que tiene al lado.
 const y=Math.max(height(x,z),...[-.2,.2].flatMap(d=>[height(x+d,z),height(x,z+d)])),cae=(u,v)=>y-height(x+u,z+v)>.07,m=lado/2,canto=.35,n=m+canto
 if(![-n,n].some(u=>[-n,n].some(v=>cae(u,v))))return [lado,lado,0]
 const giros=[...Array(48).keys()].map(i=>[Math.cos(i*Math.PI/24),Math.sin(i*Math.PI/24)])
 // Lo primero que cae, y hacia dónde: el medio de todas las direcciones que llegan ahí.
 let ancho=.04;while(ancho<n*1.42&&!giros.some(([c,s])=>cae(c*ancho,s*ancho)))ancho+=.02
 const caen=giros.filter(([c,s])=>cae(c*(ancho+.01),s*(ancho+.01)))
 const giro=Math.atan2(caen.reduce((t,q)=>t+q[1],0),caen.reduce((t,q)=>t+q[0],0))
 const c=Math.cos(giro),s=Math.sin(giro);ancho=Math.min(m,ancho-canto)
 // Sin sitio para un alcorque, queda escondido bajo el tronco.
 if(ancho<.12)return [.1,.1,0]
 let largo=m;while(largo>.16&&[-1,1].some(k=>[-1,1].some(e=>cae(c*ancho*e-s*(largo+canto)*k,s*ancho*e+c*(largo+canto)*k))))largo-=.04
 return [2*ancho,2*largo,-giro]
}
