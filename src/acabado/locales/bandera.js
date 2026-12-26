import * as T from 'three'
import {flags} from '../../shopPanes.js'
import {trazar} from './trazo.js'

// Rótulos en bandera: la caja que sale de la pared, con el nombre por las dos
// caras. El sitio, las medidas y qué trozo del dibujo llevan ya los daba el
// juego (`flags`, en shopPanes.js); aquí se levantan con canto y soportes.
const GRUESO=.082,REDONDOS=['asador-placa','siomara-carrer-de-sant-a','acm-nails','santa-pola']
const caja=o=>{
 if(o.t==='oval')return [o.x-o.rx,o.y-o.ry,o.x+o.rx,o.y+o.ry]
 if(o.p)return [0,1].map(k=>Math.min(...o.p.map(q=>q[k]))).concat([0,1].map(k=>Math.max(...o.p.map(q=>q[k]))))
 return [o.x,o.y,o.x+(o.w??0),o.y+(o.h??0)]
}
const memoria=new Map()
// Lo que hay pintado en ese trozo, por orden y sin la textura de la pared.
function dibujo(id){
 let r=memoria.get(id)
 if(r)return r
 const [,,,,x,y,w,h]=flags[id],redondo=REDONDOS.includes(id),ops=trazar(id).map((o,i)=>({...o,i,q:caja(o)}))
 const cubre=o=>o.t==='rect'&&o.a>.9&&o.q[0]<=x+3&&o.q[1]<=y+3&&o.q[2]>=x+w-3&&o.q[3]>=y+h-3
 const cabe=o=>o.q[0]>=x-3&&o.q[1]>=y-3&&o.q[2]<=x+w+3&&o.q[3]<=y+h+3
 // El fondo es lo último que llena el trozo; si es redondo, su disco.
 const fondo=redondo?ops.find(o=>o.t==='oval'&&cabe(o)&&o.rx>w*.44):ops.filter(cubre).at(-1)
 const piezas=ops.filter(o=>o.i>(fondo?.i??-1)&&o.t!=='vidrio'&&o.a>=.55&&cabe(o))
 memoria.set(id,r={redondo,fondo:fondo?.c??'#f4f0e6',piezas})
 return r
}
// Dónde va la de este local, en su marco, o nada si no tiene o no asoma.
export function banderaDe(store,W){
 const id=store.panel||(store.corner?'':store.id)
 if(!Object.hasOwn(flags,id))return
 const [u,y,ancho,alto,x,arriba,w,h]=flags[id],sale=Math.min(store.reach,ancho+.16)
 if(sale<.42)return
 return {id,u:(u/512-.5)*W,y,ancho,alto,v0:Math.max(.092,sale-ancho),v1:sale,px:u,trozo:[x,arriba,w,h]}
}
// La pared llevaba pintado el mismo rótulo, visto de frente. Sobra si la
// bandera ocupa su sitio y el local tiene el nombre en otra parte.
export function repetido(b,m){
 if(!b)return ()=>false
 const [x,y,w,h]=b.trozo,en=o=>{const q=caja(o);return q[0]>=x-3&&q[1]>=y-3&&q[2]<=x+w+3&&q[3]<=y+h+3}
 const otros=m.textos.some(o=>!en(o))||m.huecos.some(o=>o.vinilos?.some(o=>!en(o)))
 return Math.abs(x+w/2-b.px)<=45&&otros?en:()=>false
}
export function bandera(t,b,letra,fino){
 const {u,y,ancho,alto,v0,v1,trozo:[x0,y0,w,h]}=b,{redondo,fondo,piezas}=dibujo(b.id),kx=(v1-v0)/w,ky=alto/h,yb=y-alto/2,vc=(v0+v1)/2,G=GRUESO/2
 const hierro={c:'#34383a',de:'hierro',a:.8},canto={c:'#c9cbc8',de:'inox',a:.8}
 // De un punto del dibujo a su sitio en la cara `k`: desde los dos lados se lee.
 const P=(k,x,y,d=0)=>[u+k*(G+d),yb+(h-(y-y0))*ky,k>0?v1-(x-x0)*kx:v0+(x-x0)*kx]
 const llano=(k,q,d,c)=>t.cara('obra',q.map(([x,y])=>P(k,x,y,d)),{c,de:'liso',a:.9})
 const disco=(k,x,y,rx,ry,d,c,n)=>{
   // En abanico de cuatro puntos: la mitad de caras que por triángulos.
   const e=i=>[x+rx*Math.cos(i/n*2*Math.PI),y-ry*Math.sin(i/n*2*Math.PI)]
   for(let i=0;i<n;i+=2)llano(k,[[x,y],e(i),e(i+1),e(i+2)],d,c)
 }
 const n=fino?28:12
 if(redondo){
   const R=(v1-v0)/2,aro=i=>[y+Math.sin(i/n*2*Math.PI)*alto/2,vc+Math.cos(i/n*2*Math.PI)*R]
   for(let i=0;i<n;i++){const [a,p]=aro(i),[c,q]=aro(i+1);t.cara('obra',[[u-G,a,p],[u+G,a,p],[u+G,c,q],[u-G,c,q]],canto)}
   for(const k of [-1,1])disco(k,x0+w/2,y0+h/2,w/2,h/2,0,fondo,n)
 }else{
   for(const k of [-1,1])llano(k,[[x0,y0+h],[x0+w,y0+h],[x0+w,y0],[x0,y0]],0,fondo)
   for(const [a,c,p,q] of [[yb,yb,v0,v1],[yb,yb+alto,v1,v1],[yb+alto,yb+alto,v1,v0],[yb+alto,yb,v0,v0]])t.cara('obra',[[u-G,a,p],[u+G,a,p],[u+G,c,q],[u-G,c,q]],canto)
 }
 // Dos brazos a la pared; en los altos, uno arriba y otro abajo.
 for(const s of alto>1.5?[-.4,0,.4]:[-.24,.24])t.tubo('obra',[[u,y+s*alto,.02],[u,y+s*alto,v0+.03]],.014,hierro,6)
 // De lejos solo lo que se distingue: el fondo, lo grande y el nombre.
 const grandes=fino?piezas:piezas.filter(o=>o.t==='texto'||(o.q[2]-o.q[0])*(o.q[3]-o.q[1])>w*h*.12).slice(-8)
 grandes.forEach((o,i)=>{
   const d=.0015+Math.min(.02,.0011*i)
   for(const k of [-1,1]){
     if(o.t==='rect'){const [a,s,e,b]=o.q;llano(k,[[a,b],[e,b],[e,s],[a,s]],d,o.c)}
     else if(o.t==='oval')disco(k,o.x,o.y,o.rx,o.ry,d,o.c,fino?14:8)
     else if(o.t==='linea'){
       if(!fino)continue
       for(let j=1;j<o.p.length;j++){
         const [A,B]=[o.p[j-1],o.p[j]],dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)
         if(l<.4)continue
         const g=Math.max(.7,o.g)/2,p=-dy/l*g,q=dx/l*g
         llano(k,[[A[0]+p,A[1]+q],[B[0]+p,B[1]+q],[B[0]-p,B[1]-q],[A[0]-p,A[1]-q]],d,o.c)
       }
     }else if(o.t==='poli'){
       // Puede ser cóncavo (una muela, una hoja): se parte en triángulos de verdad.
       const c=o.p.filter((a,j)=>{const b=o.p[(j+1)%o.p.length];return Math.hypot(a[0]-b[0],a[1]-b[1])>.05}).map(q=>new T.Vector2(q[0],-q[1]))
       if(T.ShapeUtils.isClockWise(c))c.reverse()
       for(const l of T.ShapeUtils.triangulateShape(c,[])){const [A,B,D]=l.map(i=>[c[i].x,-c[i].y]);llano(k,[A,B,D,[(A[0]+D[0])/2,(A[1]+D[1])/2]],d,o.c)}
     }else if(o.t==='texto'){
       const de_pie=Math.abs(Math.sin(o.giro||0))>.7,s=Math.sin(o.giro||0)>0?1:-1
       const f=letra.pide(o.s,o.fuente,o.z*ky>.3?1.25:1),z=o.z*ky,libre=(de_pie?2*Math.min(o.y-y0,y0+h-o.y)*ky:2*Math.min(o.x-x0,x0+w-o.x)*kx)-.03
       const e=Math.min(1,libre/((f.ancho+.02)*z)),[a0,b0,a1,b1]=letra.uv(f),q=n=>Math.round(n*65535)
       const mx=(f.ancho+2*f.margen)*z*e/2,my=(f.alto+2*f.margen)*z/2,cy=f.centro*z
       // En metros desde su centro; de pie, la línea va de abajo arriba o al revés.
       const en=(a,b)=>de_pie?[o.x-s*b/kx,o.y+s*a/ky]:[o.x+a/kx,o.y+b/ky]
       t.cara('letras',[[-1,1],[1,1],[1,-1],[-1,-1]].map(([a,b])=>P(k,...en(a*mx,b*my-cy),d+.003)),{c:o.c,a:1,uv:[[a0,b1],[a1,b1],[a1,b0],[a0,b0]].map(e=>[q(e[0]),q(e[1])]),letra:[178,0,o.luce?255:70,0]})
     }
   }
 })
}
