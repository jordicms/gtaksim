import {box} from '../../art.js'
import {dist,collides} from '../../geo.js'

// Pasarela a pie sobre la N-340, en Z 1479. La planta en Z sale de la ortofoto
// y coincide con el mapa. La altura es estimada: 5,5 m libres sobre la calzada.
export const planta=[[-1172.3,1489.5],[-1170.6,1477.5],[-1146.2,1481],[-1144.9,1472.3]]
export const ancho=1.1,cotaPasarela=38.45
const ramos=planta.slice(1).map((b,i)=>{
 const a=planta[i],l=dist(a,b),u=(b[0]-a[0])/l,v=(b[1]-a[1])/l
 return {a,l,u,v,semi:i===1?ancho:.85,at:(s,d=0)=>[a[0]+u*s-v*d,a[1]+v*s+u*d]}
})
const [oeste,tablero,este]=ramos
// Descanso llano donde cada escalera llega al tablero.
const largo=[oeste.l-ancho,este.l-ancho]
export const pilas=[[oeste,oeste.l],[tablero,tablero.l]].map(([r,s])=>{
 const [x,z]=r.at(s),w=.35
 return [[x-w,z-w],[x+w,z-w],[x+w,z+w],[x-w,z+w]]
})
export const cercaPasarela=p=>!!p&&p[0]> -1178&&p[0]< -1139&&p[1]>1466&&p[1]<1496

export function pasarela(s,base,terreno){
 // Altura del piso en p si está sobre la obra, y distancia a su borde.
 function piso(p){
   let mejor
   ramos.forEach((r,i)=>{
     const x=p[0]-r.a[0],z=p[1]-r.a[1],t=x*r.u+z*r.v,d=Math.abs(z*r.u-x*r.v)
     const libre=i===1?Math.min(r.semi-d,t+ancho,r.l+ancho-t):Math.min(r.semi-d,i?t+ancho:r.l+ancho-t)
     if(libre<0||(i?i===2&&t>r.l:t<0))return
     const f=i===1?1:i?Math.min(1,(r.l-t)/largo[1]):Math.min(1,t/largo[0])
     const pie=terreno(...planta[i?3:0]),y=pie+(cotaPasarela-pie)*Math.max(0,f)
     if(!mejor||libre>mejor.libre)mejor={y,libre,f}
   })
   return mejor
 }
 let arriba=false
 const yo=v=>arriba&&!!s.foot&&v===s.foot
 function update(){
   base.update()
   const q=s.foot&&cercaPasarela(s.foot)&&piso(s.foot)
   arriba=!!q&&(arriba||q.f<.12)
 }
 const sube=(x,z)=>piso([x,z])?.y??terreno(x,z)
 return {...base,update,
   high:v=>yo(v)||base.high(v),
   different:(u,v)=>yo(u)!==yo(v)&&cercaPasarela(s.foot)||base.different(u,v),
   heightFor:v=>yo(v)?sube:base.heightFor(v),
   under:v=>!yo(v)&&base.under(v),
   allows(p,r,v=s){
     if(!cercaPasarela(p))return base.allows(p,r,v)
     const q=piso(p)
     if(yo(v)){
       // Se sale solo por el pie de cada escalera.
       if(q)return q.libre>=r-.02||q.f<.05
       return [planta[0],planta[3]].some(a=>dist(a,p)<1.2)
     }
     if(pilas.some(m=>collides(m,...p,r)))return false
     if(q&&q.f>.12&&q.f<.42)return false
     return true
   },
   aPie(v){const era=[base.aPie(v===undefined?v:v?.[0]??null),arriba];if(v!==undefined)arriba=!!v?.[1];return era},
   exit(){base.exit();arriba=false},travel(r){base.travel(r);arriba=false},board(v){base.board(v);arriba=false}}
}

export function dibujaPasarela({batch,paving,height}){
 // Roja, con dos vigas de chapa que hacen de pretil (vista pública de julio de 2025).
 const gris='#c5432a',claro='#8a7d74',baranda='#b83c25',canto='#9c3421'
 const pieza=(r,s,d,y,largo,b,alto,c,g=0)=>{
   const [x,z]=r.at(s,d)
   batch.add(box,c,x,y,z,b,alto,largo,-Math.atan2(r.u,-r.v),g)
 }
 pieza(tablero,tablero.l/2,0,cotaPasarela-.13,tablero.l+2*ancho,2*ancho,.26,claro)
 // Vigas y barandas: abiertas donde llega cada escalera.
 const reja=(r,a,b,d,y0,y1)=>{
   const l=b-a,g=Math.atan2(y1-y0,l),n=Math.max(1,Math.round(l/1.5)),m=(a+b)/2,y=(y0+y1)/2,c=Math.cos(g)
   for(const h of [.18,.62,1.06])pieza(r,m,d,y+h,l/c,.05,.05,baranda,g)
   for(let i=0;i<=n;i++)pieza(r,a+l*i/n,d,y0+(y1-y0)*i/n+.53,.05,.05,1.06,baranda)
 }
 // Lado norte (d<0) y sur (d>0). La escalera oeste baja al sur y la este al norte.
 for(const [a,b,d] of [[ancho,tablero.l+ancho,ancho-.06],[-ancho,tablero.l-ancho,.06-ancho]]){
   const m=(a+b)/2,l=b-a,n=Math.round(l/2.4)
   pieza(tablero,m,d,cotaPasarela+.2,l,.1,1.3,gris)
   for(const y of [-.45,.85])pieza(tablero,m,d,cotaPasarela+y,l,.26,.07,canto)
   pieza(tablero,m,d,cotaPasarela+1.12,l,.05,.05,baranda)
   for(let i=0;i<=n;i++){
     const s=a+.05+(l-.1)*i/n
     pieza(tablero,s,d,cotaPasarela+.2,.07,.2,1.3,canto);pieza(tablero,s,d,cotaPasarela+1,.04,.04,.28,baranda)
   }
 }
 for(const [r,i,k] of [[oeste,0,1],[este,1,-1]]){
   const pie=height(...planta[i?3:0]),alto=cotaPasarela-pie,n=Math.round(alto/.18),L=largo[i]
   const desde=i?ancho:0,y=s=>pie+alto*(i?(r.l-s)/L:s/L)
   for(let j=0;j<n;j++){
     const s=desde+L*(j+.5)/n
     pieza(r,s,0,pie+alto*(i?n-j-.5:j+.5)/n,L/n+.02,2*r.semi,.1,claro)
   }
   const g=Math.atan2(alto,L)*k
   for(const d of [-1,1]){
     pieza(r,desde+L/2,d*(r.semi-.06),pie+alto/2-.18,Math.hypot(L,alto),.1,.32,gris,g)
     reja(r,desde,desde+L,d*(r.semi-.05),y(desde),y(desde+L))
   }
   const m=desde+L*(i?.33:.67),[x,z]=r.at(m),suelo=height(x,z)
   batch.add(box,gris,x,(suelo+y(m))/2-.3,z,.3,y(m)-suelo-.3,.3,0)
 }
 for(const m of pilas){
   const x=(m[0][0]+m[2][0])/2,z=(m[0][1]+m[2][1])/2,suelo=height(x,z)-.3,h=cotaPasarela-.3-suelo
   batch.add(box,gris,x,suelo+h/2,z,.6,h,.6,0)
 }
}
