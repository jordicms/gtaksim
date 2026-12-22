// Casas y bloques exentos con el lenguaje del casco (parcelasC/casco/fachada.js).
// Cada zona trae su plano medido y recibe sus propias piezas y filas.
import {taller,lienzos,rectangulos,color,tinta} from '../parcelasC/casco/fachada.js'
import {blank} from '../parcelasB3/casas.js'
import {frame,post} from '../parcelasB4/marquesinas.js'
export {tinta}
const rumbo=m=>m<45||m>=315?'n':m<135?'e':m<225?'s':'o'

// Vanos seguidos que llenan un paño con pilares estrechos entre ellos.
export const vanos=(k,r,ancho,pilar=.35)=>{
 const n=Math.max(1,Math.round(r.length/ancho))
 return Array(n).fill(k+((r.length-pilar*(n+1))/n).toFixed(2)).join(' ')
}

// Huecos corrientes de una casa: `w` en cada lado y la puerta en `puerta`.
export const casa=(w,puerta='',{d='P1',alta=w,porche}={})=>Object.fromEntries('neso'.split('').map(k=>[k,r=>{
 const n=r.length,varias=w=>w&&n>=1.9?Array(Math.max(1,Math.min(9,Math.round(n/4.4)))).fill(w).join(' '):''
 const entra=puerta.includes(k)&&n>2.6
 return {b:entra?porche&&n>4?porche+' '+w:n<4?d:d+' '+varias(w):varias(w),a:varias(alta)}
}]))

export function exentos(plano){
 const obra=taller(plano),{lotes,filas}=obra

 // En un bloque exento cada lado es distinto. `lados` dice qué se ve mirando
 // al norte, este, sur y oeste: letras para todas las plantas altas, un objeto
 // {a,b,…} o una función del paño. `vol` puede traer los suyos por volumen.
 function finca(cp,fuente,s){
  const caras={...s.caras}
  for(const v of lotes.get(cp)??[]){
    const lados=s.vol?.[v.bu]?.lados??s.lados
    if(!lados||v.hecho)continue
    for(const r of lienzos(v)){
      let l=lados[rumbo(r.mira)]
      if(typeof l==='function')l=l(r,v)
      if(typeof l==='string'||Array.isArray(l))l={a:l}
      const k=v.bu+'/'+r.edges[0]
      if(l)caras[k]={...l,...caras[k]}
    }
  }
  return obra.finca(cp,fuente,{cubierta:true,...s,caras})
 }

 // Marquesina de aparcamiento: losa sobre pies y paso libre por debajo. Los
 // pies chocan; `muro` cierra el fondo {n,e,s,o} con una pared baja.
 function marquesina(cp,fuente,bus,{losa='#eeece6',poste='#d9d7d0',alto=2.55,canto=.16,paso=5,muro={},pie=.13}={}){
  for(const bu of bus){
    const v=lotes.get(cp).find(v=>v.bu===bu),{ring}=v,n=ring.length
    const {out,edges}=rectangulos(ring),base=edges.reduce((m,e)=>e.l>m.l?e:m)
    // La referencia es el extremo izquierdo de la cara más larga, vista de fuera.
    const [x0,z0]=base.q,plates=[],feet=[],panes=[],r3=q=>+q.toFixed(3)
    for(const {u,v}of out){
      const l=x0-u[1],r=x0-u[0],a=v[0]-z0,b=v[1]-z0,w=r-l,d=b-a
      plates.push([l,r,a,b,alto-canto,alto,losa].map(q=>typeof q==='number'?r3(q):q))
      const m=Math.max(1,Math.round(w/paso)),k=Math.max(1,Math.round(d/paso))
      for(let i=0;i<=m;i++)for(const j of d>7?Array.from({length:k+1},(_,j)=>j/k):[0,1]){
        if(d>7&&i&&i<m&&j&&j<1)continue
        feet.push(post(r3(l+.18+(w-.36)*i/m),r3(a+.18+(d-.36)*j),pie,alto-canto,poste))
      }
    }
    for(const e of edges){
      const pared=muro[rumbo((Math.round(Math.atan2(e.b[1]-e.a[1],e.b[0]-e.a[0])*180/Math.PI)+360)%360)]
      if(!pared||e.l<2.5)continue
      const x=[x0-e.p[0],x0-e.q[0]].sort((a,b)=>a-b),z=[e.p[1]-z0,e.q[1]-z0].sort((a,b)=>a-b)
      // Hacia dentro del volumen.
      const alongX=x[1]-x[0]>z[1]-z[0],mid=alongX?(z[0]+z[1])/2:(x[0]+x[1])/2
      const lo=alongX?plates.some(p=>mid<(p[2]+p[3])/2):plates.some(p=>mid<(p[0]+p[1])/2)
      const g=.14,rect=alongX?[x[0],x[1],lo?mid:mid-g,lo?mid+g:mid]:[lo?mid:mid-g,lo?mid+g:mid,z[0],z[1]]
      feet.push([...rect.map(r3),pared[0]??alto-canto,color(pared[1]??losa)])
    }
    const i=base.i,j=Math.floor(n/2)
    filas().push([bu,i,[ring[i],ring[(i+1)%n],v.levels].join('/'),fuente,{...blank(losa),whole:[n,0,...ring[0],j,...ring[j]],domestic:true,
      align:[(ring[i][0]+ring[(i+1)%n][0])/2,(ring[i][1]+ring[(i+1)%n][1])/2],...frame({feet,plates,panes})}])
  }
 }

 // Pilares sueltos de los porches: [cp, x, z, lado, alto, color].
 const pilares=[]
 // Casa baja a dos aguas con el porche recogido en una esquina. El plano deja
 // la esquina hueca; el tejado la cubre y un pilar la sostiene.
 function casita(cp,fuente,bu,s,{caida=.17,alero=.35,barro='#c69a76',pilar='#f4f2ea',grueso=.3}={}){
  finca(cp,fuente,{...s,vol:{...s.vol,[bu]:{...s.vol?.[bu],teja:undefined}}})
  const v=lotes.get(cp).find(v=>v.bu===bu),{ring}=v,{edges}=rectangulos(ring)
  // Ejes de la casa: la cumbrera va de norte a sur.
  const sur=e=>Math.abs(Math.cos(Math.atan2(e.b[1]-e.a[1],e.b[0]-e.a[0])))<.7
  const lado=edges.filter(sur).reduce((m,e)=>e.l>m.l?e:m),ux=(lado.b[0]-lado.a[0])/lado.l,uz=(lado.b[1]-lado.a[1])/lado.l
  const local=([x,z])=>[(x-lado.a[0])*ux+(z-lado.a[1])*uz,(z-lado.a[1])*ux-(x-lado.a[0])*uz],q=ring.map(local)
  const u0=Math.min(...q.map(p=>p[0])),u1=Math.max(...q.map(p=>p[0])),d=Math.max(...q.map(p=>p[1])),r3=x=>+x.toFixed(3)
  const row=filas().find(f=>f[0]===bu&&f[1]===lado.i)
  row[4].ridge=[r3(d),r3(d*caida),r3(d/2),alero,barro,undefined,r3(u1-lado.l),r3(-u0)]
  for(const [u,w]of [[u0,0],[u1,0],[u0,d],[u1,d]]){
    if(q.some(p=>Math.hypot(p[0]-u,p[1]-w)<1.2))continue
    const a=u+(u===u0?1:-1)*(.12+grueso/2),b=w+(w?-1:1)*(.12+grueso/2)
    pilares.push([cp,lado.a[0]+a*ux-b*uz,lado.a[1]+a*uz+b*ux,grueso,3.3,pilar])
  }
 }
 return {lotes,filas,finca,marquesina,casita,pilares}
}
