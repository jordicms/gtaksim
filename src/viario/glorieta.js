import {box} from '../art.js'
import {dist,move,yaw} from '../geo.js'
import {plantador} from './carretera/plantas.js'

// Glorietas de los lotes posteriores al A. Los arcos del anillo siguen
// con la anchura cartográfica y su tráfico general. Aquí se dibuja lo que
// la cinta de cada arco deja sin cubrir: la calzada anular entera, el
// gorjal a su cota y la isleta central elevada.
//
// {c, isla, gorjal, fuera, verde}: centro, radio de la isleta elevada,
// radio exterior del gorjal y radio exterior de la calzada, en metros.
// `isla: 0` deja solo la calzada. `gorjal` igual a `isla`: sin gorjal.
//
// Lo demás es opcional y no cambia las glorietas que no lo piden:
//   bordillo   'bicolor' (blanco y negro), 'rojo' o un color. Gris si falta.
//   losa       color del gorjal; `peralte`, lo que sube su borde interior.
//   orla       ancho de una franja pavimentada dentro del bordillo.
//   relleno    color del interior; `loma`, lo que sube su centro.
//   parterres  [{hacia, corte, color, loma}]: segmentos de la isleta más allá
//              de `corte` metros del centro en el rumbo `hacia`.
//   plantas    [[tipo, x, z, alto, giro]], ver ./carretera/plantas.js.
//   lineas     radios de las líneas discontinuas entre carriles del anillo.
const N=40
export const contorno=({c,isla},n=isla>14?32:16)=>Array.from({length:n},(_,i)=>move(c,i*2*Math.PI/n,isla))

const bandas={bicolor:['#f2efe5','#2f3335'],rojo:['#f2efe5','#b3402f']}
// Color de cada pieza de bordillo. Las bicolores alternan metro a metro.
const pieza=(tipo,i)=>bandas[tipo]?.[i&1]??tipo??'#dfdcd6'

// Bordillo a lo largo de una línea: cara vertical, canto y, si es bicolor,
// una pieza por metro. `dentro` es +1 si la acera queda a la derecha.
export function bordillo({paving,height},p,{tipo,alto=.13,ancho=.3,dentro=1,cerrado=false,paso=1}={}){
 const q=cerrado?[...p,p[0]]:p,en=([x,z],y)=>[x,height(x,z)+y,z]
 let n=0
 for(let i=1;i<q.length;i++){
   const l=dist(q[i-1],q[i]),a=yaw(q[i-1],q[i]),k=Math.max(1,Math.round(l/paso))
   if(l<.01)continue
   // El trasdós gira en la bisectriz para que las esquinas queden cerradas.
   const lado=j=>{
     const u=q[j-1]??(cerrado?p.at(-1):null),v=q[j+1]??(cerrado?p[1]:null)
     const g=u&&v?yaw(u,q[j])+Math.atan2(Math.sin(yaw(q[j],v)-yaw(u,q[j])),Math.cos(yaw(q[j],v)-yaw(u,q[j])))/2:a
     return move(q[j],g,0,dentro*ancho/Math.max(.5,Math.cos(g-a)))
   }
   const [c,d]=[lado(i-1),lado(i)],mez=(u,v,t)=>[u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t]
   for(let j=0;j<k;j++){
     const [s,t]=[j/k,(j+1)/k],[u,v,w,x]=[mez(q[i-1],q[i],s),mez(q[i-1],q[i],t),mez(c,d,t),mez(c,d,s)]
     const color=pieza(tipo,n++)
     paving.quad(en(u,.004),en(v,.004),en(v,alto),en(u,alto),tipo?color:'#8f918c')
     paving.quad(en(u,alto),en(v,alto),en(w,alto),en(x,alto),color)
   }
 }
}

export function dibujaGlorietas(lista,view){
 const {asphalt,paving,gravel,paint,height}=view,planta=plantador(view)
 for(const g of lista){
   const {c,isla,gorjal,fuera,verde}=g
   // Un anillo grande lleva más lados para que no se le vean las cuerdas.
   const M=isla>14?96:N,giro=i=>i*2*Math.PI/M
   const en=(i,r,y)=>{const [x,z]=move(c,giro(i),r);return [x,height(x,z)+y,z]}
   const anillo=(layer,a,b,y,color,u=y)=>{
     // Tramos radiales cortos: el terreno no asoma entre dos bordes lejanos.
     const m=Math.max(1,Math.ceil(Math.abs(b-a)/4))
     for(let j=0;j<m;j++){
       const [r,s]=[a+(b-a)*j/m,a+(b-a)*(j+1)/m],[v,w]=[y+(u-y)*j/m,y+(u-y)*(j+1)/m]
       for(let i=0;i<M;i++)layer.quad(en(i,r,v),en(i+1,r,v),en(i+1,s,w),en(i,s,w),color)
     }
   }
   const disco=(layer,r,y,color,loma=0)=>{
     const m=Math.max(1,Math.ceil(r/5)),h=f=>y+loma*(1-f*f)
     for(let i=0;i<M;i++){
       layer.tri(en(0,0,h(0)),en(i,r/m,h(1/m)),en(i+1,r/m,h(1/m)),color)
       for(let j=1;j<m;j++){
         const [a,b]=[j/m,(j+1)/m]
         layer.quad(en(i,r*a,h(a)),en(i+1,r*a,h(a)),en(i+1,r*b,h(b)),en(i,r*b,h(b)),color)
       }
     }
   }
   if(!isla){
     disco(asphalt,fuera,.009,'#ffffff')
     continue
   }
   anillo(asphalt,isla,fuera,.009,'#ffffff')
   for(const r of g.lineas||[])for(let i=0;i<M;i+=3)
     paint.quad(en(i,r-.06,.041),en(i+1.2,r-.06,.041),en(i+1.2,r+.06,.041),en(i,r+.06,.041),'#fffdf2')
   // Gorjal a cota de calzada, con la línea discontinua de su borde.
   anillo(paving,isla,gorjal,.014+(g.peralte||0),g.losa??'#c9c8c2',.014)
   if(gorjal>isla)for(let i=0;i<M;i+=2)paint.quad(en(i,gorjal-.32,.02),en(i+1,gorjal-.32,.02),en(i+1,gorjal-.05,.02),en(i,gorjal-.05,.02),'#fffdf2')
   // Bordillo y tierra de la isleta.
   if(g.bordillo){
     const m=Math.max(16,2*Math.round(Math.PI*isla))
     bordillo(view,Array.from({length:m},(_,i)=>move(c,i*2*Math.PI/m,isla)),{tipo:g.bordillo,cerrado:true,dentro:-1,paso:2})
   }else{
     anillo(paving,isla,isla,.014,'#8f918c',.13)
     anillo(paving,isla-.3,isla,.13,'#dfdcd6')
   }
   const dentro=isla-.3-(g.orla||0)
   if(g.orla)anillo(paving,dentro,isla-.3,.13,g.orlaColor??g.losa??'#c9c8c2')
   disco(gravel,dentro,.13,g.relleno??(verde?'#7f8f5c':'#a8946c'),g.loma)
   for(const {hacia,corte,color='#6f9348',loma=.25} of g.parterres||[]){
     // Franjas paralelas a la cuerda, abombadas hacia el centro.
     const R=dentro-.35,m=Math.max(4,Math.ceil((R-corte)/1.6)),n=14,base=f=>(g.loma||0)*(1-Math.min(1,f)**2)
     const punto=(i,j)=>{
       const u=corte+(R-corte)*i/m,w=Math.sqrt(Math.max(0,R*R-u*u)),v=w*(2*j/n-1)
       const [x,z]=move(c,hacia,u,v),alza=Math.sin(Math.PI*Math.min(1,i/m))*(1-(v/(w||1))**2)
       return [x,height(x,z)+.17+base(Math.hypot(u,v)/dentro)+loma*alza,z]
     }
     for(let i=0;i<m;i++)for(let j=0;j<n;j++)gravel.quad(punto(i,j),punto(i,j+1),punto(i+1,j+1),punto(i+1,j),color)
     // Canto de la cuerda, que separa el césped del paso central.
     const [a,b]=[-1,1].map(k=>move(c,hacia,corte,k*Math.sqrt(R*R-corte*corte)))
     if(view.batch){
       const l=dist(a,b),t=yaw(a,b),k=Math.ceil(l/3)
       for(let i=0;i<k;i++){
         const [x,z]=move(a,t,l*(i+.5)/k),f=dist([x,z],c)/dentro
         view.batch.add(box,'#d8d3c6',x,height(x,z)+.14+base(f),z,.16,.2,l/k,-t)
       }
     }
   }
   for(const p of g.plantas||[])planta(...p)
 }
}

// Isletas de encauzamiento de cualquier forma: las de entrada a una glorieta,
// las lágrimas de un ramal o una mediana. Cada una es
// {p, alto, relleno, bordillo, capa, loma, plantas}: contorno convexo o casi,
// lo que levanta (0 = pintada, se puede pisar), color y tipo de bordillo.
export function dibujaIsletas(lista,view){
 const {paint,paving,gravel,height}=view,planta=plantador(view)
 const en=([x,z],y)=>[x,height(x,z)+y,z]
 for(const t of lista){
   const {p,alto=.13,relleno='#b9b6ab',loma=0}=t,capa=t.capa==='gravel'?gravel:alto?paving:paint
   const m=[0,1].map(k=>p.reduce((s,q)=>s+q[k],0)/p.length)
   // El giro del contorno dice a qué lado queda el interior.
   const area=p.reduce((s,q,i)=>{const r=p[(i+1)%p.length];return s+q[0]*r[1]-r[0]*q[1]},0)
   const base=alto||.03
   if(alto)bordillo(view,p,{tipo:t.bordillo??'#dfdcd6',alto,ancho:.26,cerrado:true,dentro:area>0?1:-1})
   const niveles=[1,.66,.33],pos=(q,f)=>en(m.map((v,k)=>v+(q[k]-v)*f),base+.004+loma*(1-f*f))
   for(let i=0;i<p.length;i++){
     const a=p[i],b=p[(i+1)%p.length],n=Math.max(1,Math.ceil(dist(a,b)/3))
     for(let j=0;j<n;j++){
       const u=a.map((v,k)=>v+(b[k]-v)*j/n),w=a.map((v,k)=>v+(b[k]-v)*(j+1)/n)
       for(let l=1;l<niveles.length;l++)capa.quad(pos(u,niveles[l-1]),pos(w,niveles[l-1]),pos(w,niveles[l]),pos(u,niveles[l]),relleno)
       capa.tri(pos(m,0),pos(u,niveles.at(-1)),pos(w,niveles.at(-1)),relleno)
     }
     if(!alto)view.strip(paint,a,b,.14,0,.041,'#f4f1e4',.05)
   }
   for(const q of t.plantas||[])planta(...q)
 }
}
// Las isletas con bordillo son sólidas. Para `islands` del lote.
export const cuerpos=lista=>lista.filter(t=>t.alto!==0).map(t=>t.p)
