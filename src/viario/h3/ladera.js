import {rampas as refugi} from './rampas.js'
import {rampas as bartola,explanadas} from '../h4/rampas.js'
import {codo} from '../codo.js'

// Las calles de El Refugi y de La Bartola van a media ladera. El relieve sale de
// una malla de 50 m que no conoce el corte de cada calle: sin él, la calzada
// caería de lado hasta un 40 %. Aquí cada una recibe un lecho llano de lado a
// lado, con la pendiente del monte alisada a lo largo, y el terreno vuelve a su
// sitio en seis metros. La carretera del Desert y Creuetes ya llevan el suyo
// (src/desert.js): cerca de ellas este cede.
const arcen=.9,talud=6,celda=24,alcance=15
const suave=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const clave=(x,z)=>Math.floor(x/celda)*10000+Math.floor(z/celda)

// Estaciones cada dos metros sobre los ejes encadenados de una rampa.
function estaciones(ejes){
 const p=[]
 for(const eje of ejes)for(const q of eje)if(!p.length||Math.hypot(q[0]-p.at(-1)[0],q[1]-p.at(-1)[1])>.01)p.push(q)
 const out=[{x:p[0][0],z:p[0][1],s:0}]
 let s=0
 for(let i=1;i<p.length;i++){
   const [a,b]=[p[i-1],p[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/2))
   for(let j=1;j<=n;j++)out.push({x:a[0]+(b[0]-a[0])*j/n,z:a[1]+(b[1]-a[1])*j/n,s:s+l*j/n})
   s+=l
 }
 return out
}

// Alisa la cota sin mover los puntos fijos ni pasar de la pendiente tope.
function rasante(p,fijos,tope){
 const n=p.length,libre=p.map((_,i)=>!fijos.has(i))
 const f=[...fijos].sort((a,b)=>a-b)
 // Si dos puntos fijos piden más pendiente, se reparte entre ellos.
 let g=tope
 for(let i=1;i<f.length;i++){const l=p[f[i]].s-p[f[i-1]].s;if(l>4)g=Math.max(g,Math.abs(p[f[i]].y-p[f[i-1]].y)/l*1.08)}
 const alisa=radio=>{
   const h=p.map(q=>q.y)
   for(let i=0;i<n;i++)if(libre[i]){
     let t=0,w=0
     for(let j=Math.max(0,i-radio);j<=Math.min(n-1,i+radio);j++){const k=radio+1-Math.abs(i-j);t+=h[j]*k;w+=k}
     // En un extremo libre la media se inclina hacia dentro: se queda con su cota.
     p[i].y=i&&i<n-1?t/w:h[i]
   }
 }
 const limita=()=>{
   for(const dir of [1,-1])for(let i=dir>0?1:n-2;i>=0&&i<n;i+=dir)if(libre[i]){
     const q=p[i-dir],d=g*Math.abs(p[i].s-q.s)
     p[i].y=Math.max(q.y-d,Math.min(q.y+d,p[i].y))
   }
 }
 alisa(9);limita();alisa(4);limita();alisa(2);limita()
}

// Llanos de los edificios grandes, antes de asentar las calles. Ceden ante la carretera.
function explana(base,llanos,carretera){
 if(!llanos.length)return base
 return Object.assign((x,z)=>{
   let h=base(x,z)
   if(x> -4130)return h
   for(const {c,u,lu,lv,talud,y,g}of llanos){
     const n=Math.hypot(...u),dx=x-c[0],dz=z-c[1],a=(dx*u[0]+dz*u[1])/n,b=(dz*u[0]-dx*u[1])/n
     const fuera=Math.hypot(Math.max(0,a-lu[1],-a-lu[0]),Math.max(0,b-lv[1],-b-lv[0]))
     if(fuera>=talud)continue
     let w=1-suave(fuera/talud)
     for(const p of carretera)w*=suave((p.distance(x,z)-p.half-2)/9)
     h+=(y+a*g[0]+b*g[1]-h)*w
   }
   return h
 },base)
}

export function ladera(roads,base){
 const vias=new Map(roads.map(r=>[r.id,r])),filas=[...refugi,...bartola].filter(r=>r.ids.every(id=>vias.has(id)))
 if(!filas.length)return base
 const carretera=(base.corridor?.profiles??[]).filter(p=>['desert','refugi','bartolo'].includes(p.kind))
 const indice=new Map(),perfiles=[]
 base=explana(base,explanadas.filter(e=>vias.has(e.via)),carretera)
 const cerca=(x,z,hasta)=>{
   const vistos=[]
   for(const q of indice.get(clave(x,z))??[]){
     const u=x-q.a.x,v=z-q.a.z,t=Math.max(0,Math.min(1,(u*q.dx+v*q.dz)*q.inv)),d=Math.hypot(u-q.dx*t,v-q.dz*t)
     if(d>=(hasta??q.r.radio))continue
     // Pasado el cabo de una rampa fija, el terreno sigue como estaba.
     const c=q.r.cabo
     if(c&&Math.hypot(x-c.x,z-c.z)<20&&(x-c.x)*c.dx+(z-c.z)*c.dz>0)continue
     const o=vistos.find(o=>o.r===q.r)
     const y=q.a.y+(q.b.y-q.a.y)*t
     if(o)o.l.push(d,y)
     else vistos.push({r:q.r,l:[d,y]})
   }
   for(const o of vistos)[o.d,o.y]=codo(o.l)
   return vistos
 }
 const cota=(x,z)=>{
   const v=cerca(x,z)
   if(!v.length)return
   let t=0,w=0,peso=0
   for(const {r,d,y} of v){
     // En el ancho de la calle que pasa manda su cota, no la de la que llega.
     let manda=1
     for(const o of v)if(o.r.orden<r.orden)manda*=suave((o.d-o.r.llano+arcen)/1.6)
     const fuera=Math.max(0,d-r.llano),k=manda*((r.radio-d)/(fuera+.8))**2
     t+=y*k;w+=k;peso=Math.max(peso,1-suave(fuera/talud))
   }
   return {y:t/w,peso,d:Math.min(...v.map(o=>o.d-o.r.llano)),v}
 }
 for(const {ids,ejes,w,tope=.2,fija,cede=.2} of filas){
   const r={orden:perfiles.length,llano:w/2+arcen,radio:w/2+arcen+talud,cede}
   const p=r.puntos=estaciones(ids.map((id,i)=>ejes?.[i]??vias.get(id).p)),fijos=new Set()
   p.forEach((q,i)=>{
     q.y=base(q.x,q.z)
     if(carretera.some(c=>c.distance(q.x,q.z)<c.half+2)){fijos.add(i);return}
     // Una calle que sale de otra arranca a la cota de esa otra.
     const otra=cerca(q.x,q.z).filter(o=>o.d<o.r.llano+.2).sort((a,b)=>a.d-b.d)
     if(otra.length){q.y=otra[0].y;fijos.add(i)}
   })
   if(fija)fijos.add(p.length-1)
   rasante(p,fijos,tope)
   if(fija){const [a,b]=p.slice(-2);r.cabo={x:b.x,z:b.z,dx:b.x-a.x,dz:b.z-a.z}}
   for(let i=1;i<p.length;i++){
     const [a,b]=[p[i-1],p[i]],dx=b.x-a.x,dz=b.z-a.z,q={r,a,b,dx,dz,inv:1/(dx*dx+dz*dz||1)}
     for(let u=Math.floor((Math.min(a.x,b.x)-alcance)/celda);u<=Math.floor((Math.max(a.x,b.x)+alcance)/celda);u++)
     for(let v=Math.floor((Math.min(a.z,b.z)-alcance)/celda);v<=Math.floor((Math.max(a.z,b.z)+alcance)/celda);v++){
       const k=u*10000+v
       if(!indice.has(k))indice.set(k,[])
       indice.get(k).push(q)
     }
   }
   perfiles.push(r)
 }
 const altura=(x,z,c=x< -4130?cota(x,z):undefined)=>{
   const h=base(x,z)
   if(!c)return h
   const fuera=Math.max(0,c.d)
   let cede=1
   // `cede`: metros que un camino que llega en alto deja libres junto a la carretera. El
   // suelo va en triángulos de tres metros y asomaría por el borde del asfalto.
   const deja=c.y>h?Math.max(...c.v.map(o=>o.r.cede)):.2
   for(const p of carretera)cede=Math.min(cede,suave((p.distance(x,z)-p.half-deja)/(2.1+fuera)))
   return h+(c.y-h)*c.peso*cede
 }
 // El suelo pintado va en triángulos de tres metros. Al pie del talud de arriba baja
 // con él, o asomaría por el borde de la calzada.
 const lecho=(x,z)=>{
   const c=x< -4130?cota(x,z):undefined
   let h=altura(x,z,c)
   if(c&&!carretera.some(p=>p.distance(x,z)<p.half+.4))for(const {r,d,y} of c.v){
     const borde=d-r.llano+arcen
     if(borde<3.4)h=Math.min(h,y-.05+Math.max(0,borde-1.2)*.5)
   }
   return h
 }
 // La malla del suelo se parte más fina junto a estas calles, como junto a la carretera.
 const corredor=base.corridor
 return Object.assign((x,z)=>altura(x,z),base,{ladera:perfiles,lecho},corredor?{corridor:{...corredor,distance(x,z){
   let d=corredor.distance(x,z)
   if(x< -4130)for(const o of cerca(x,z,alcance))d=Math.min(d,o.d)
   return d
 }}}:{})
}
