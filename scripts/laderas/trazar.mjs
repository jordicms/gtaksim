// Traza los bancales y las sendas de cada finca en cuesta y escribe src/laderas/<zona>.js.
//   node scripts/laderas/trazar.mjs [zona…]
// La ortofoto enseña dónde hay bancales, no su altura: el muro va a lo largo de la
// curva de nivel, paralelo a la casa, y levanta lo que cae el terreno en su fondo.
import {writeFileSync} from 'node:fs'
import {zonas,casilla} from './zonas.mjs'
import {plots,height,dentro,alBorde,edificios,aguas,aCasa,aAgua,aPuerta,puertas,aCoche,aLlegada,aCalle,enAcera,ajeno,reservado} from './ciudad.mjs'
import {segment} from '../../src/geo.js'
const centro=p=>[0,1].map(k=>p.reduce((t,q)=>t+q[k],0)/p.length)
const area=p=>Math.abs(p.reduce((t,a,i)=>{const b=p[(i+1)%p.length];return t+a[0]*b[1]-a[1]*b[0]},0)/2)
const FONDOS=[0,1,1.9,2.9,4],pedidas=process.argv.slice(2),r1=v=>Math.round(v*10)/10
for(const [nombre,z] of Object.entries(zonas)){
 if(!z.muros||pedidas.length&&!pedidas.includes(nombre))continue
 const suyas=new Set(z.casillas),muros=[],sendas=[]
 for(const [cp,p] of plots.entries()){
   if(!p||p.length<3||!suyas.has(casilla(...centro(p))))continue
   const A=area(p);if(A<220||A>9000)continue
   const casas=edificios.filter(b=>dentro(p,...centro(b.p))),grandes=casas.filter(b=>area(b.p)>38)
   if(!grandes.length)continue
   const xs=p.map(a=>a[0]),zs=p.map(a=>a[1]),caja=[Math.min(...xs),Math.max(...xs),Math.min(...zs),Math.max(...zs)]
   // Senda: de la puerta de la calle a la pared más cercana de la casa.
   const mias=puertas.filter(q=>q.plot===cp),pasillos=[]
   for(const q of mias){
     let mejor=null
     for(const b of q.w>2?casas:grandes)for(let i=0;i<b.p.length;i++){
       const s=segment(...q.p,b.p[i],b.p[(i+1)%b.p.length]);if(!mejor||s.d<mejor.d)mejor=s
     }
     if(mejor)pasillos.push({q,a:q.p,b:[mejor.x,mejor.z],d:mejor.d,w:q.w>2?q.w+.6:1.9})
   }
   const peatonal=pasillos.filter(t=>t.d>2.4&&t.d<24).sort((a,b)=>(a.q.w>2)-(b.q.w>2)||a.d-b.d)
   for(const t of peatonal){
     const u=[0,1].map(k=>(t.b[k]-t.a[k])/t.d),en=d=>[t.a[0]+u[0]*d,t.a[1]+u[1]*d],fin=t.d-.3
     let libre=true
     for(let d=.5;d<fin&&libre;d+=.4)libre=aCasa(...en(d))>(d>fin-1.4?.02:.75)&&aAgua(...en(d))>1&&dentro(p,...en(d))&&aCalle(...en(d))>.3&&!enAcera(...en(d),.2)&&!ajeno(...en(d))
     if(!libre)continue
     const [a,b]=[en(.5),en(fin)];sendas.push([r1(a[0]),r1(a[1]),r1(b[0]),r1(b[1])]);break
   }
   // Plano medio de la finca.
   let n=0,sx=0,sz=0,sh=0;const q=[]
   for(let x=caja[0];x<=caja[1];x+=2.5)for(let w=caja[2];w<=caja[3];w+=2.5)if(dentro(p,x,w)){const h=height(x,w);q.push([x,w,h]);n++;sx+=x;sz+=w;sh+=h}
   if(n<20)continue
   sx/=n;sz/=n;sh/=n
   let xx=0,xz=0,zz=0,xh=0,zh=0;for(const [x,w,h]of q){const a=x-sx,b=w-sz,c=h-sh;xx+=a*a;xz+=a*b;zz+=b*b;xh+=a*c;zh+=b*c}
   const det=xx*zz-xz*xz;if(det<1)continue
   const ga=(xh*zz-zh*xz)/det,gb=(zh*xx-xh*xz)/det,s=Math.hypot(ga,gb)
   if(s<.1)continue
   let baja=[-ga/s,-gb/s]
   const casa=grandes.toSorted((a,b)=>area(b.p)-area(a.p))[0].p;let mejor=.76
   for(let i=0;i<casa.length;i++){
     const a=casa[i],b=casa[(i+1)%casa.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<2.5)continue
     for(const k of [-1,1]){const m=[(b[1]-a[1])/l*k,(a[0]-b[0])/l*k],c=m[0]*-ga/s+m[1]*-gb/s;if(c>mejor){mejor=c;baja=m}}
   }
   const lado=[-baja[1],baja[0]],T=v=>v[0]*baja[0]+v[1]*baja[1],V=v=>v[0]*lado[0]+v[1]*lado[1],pto=(t,v)=>[t*baja[0]+v*lado[0],t*baja[1]+v*lado[1]]
   const ocupa=[...grandes.map(b=>b.p),...aguas.filter(a=>dentro(p,...centro(a)))].flat().map(T),fin=[Math.min(...p.map(T)),Math.max(...p.map(T))],ve=[Math.min(...p.map(V)),Math.max(...p.map(V))]
   const paso=Math.max(6.5,Math.min(12,2.3/s)),lineas=[]
   for(let t=Math.max(...ocupa)+3.4;t<fin[1]-1&&lineas.length<3;t+=paso)lineas.push(t)
   for(let t=Math.min(...ocupa)-1.3,k=0;t>fin[0]+2.7&&k<3;t-=paso,k++)lineas.push(t)
   const visto=new Map(),cabe=(t,v)=>{
     const k=Math.round(t*100)+'/'+Math.round(v*100)
     if(!visto.has(k))visto.set(k,puede(t,v))
     return visto.get(k)
   }
   const puede=(t,v)=>{
       const [x,w]=pto(t,v)
       if(!dentro(p,x,w)||alBorde(p,x,w)<.75||aCasa(x,w)<1||aAgua(x,w)<1||aPuerta(x,w)<1.1||aCoche(x,w)<3.2||aLlegada(x,w)<2.6||aCalle(x,w)<1.4||reservado(x,w)<.5||enAcera(x,w,.6)||ajeno(x,w))return false
       if(pasillos.some(o=>segment(x,w,o.a,o.b).d<o.w/2+.25)||sendas.some(o=>segment(x,w,o.slice(0,2),o.slice(2)).d<1.15))return false
     return true
   }
   // Primero los bancales hondos y, en lo que quede, los estrechos.
   const libre=(t,v,F)=>{
     for(const d of FONDOS)if(d<=F&&!cabe(t-d,v))return false
     const cae=height(...pto(t-F,v))-height(...pto(t,v));return cae>.24&&cae<1.5
   }
   for(const t of lineas){
    const hechos=[]
    for(const F of [4,2.9,1.9]){
     let ini=null
     for(let v=ve[0];v<=ve[1]+.5;v+=.5){
       const ok=v<=ve[1]&&!hechos.some(([a,b])=>v>a-.4&&v<b+.4)&&libre(t,v,F)
       if(ok&&ini===null)ini=v
       if(!ok&&ini!==null){if(v-.5-ini>=(F>2?4.5:2.6)){hechos.push([ini,v-.5]);const [a,b]=[pto(t,ini),pto(t,v-.5)];muros.push([r1(a[0]),r1(a[1]),r1(b[0]),r1(b[1]),F])}ini=null}
     }
    }
   }
 }
 const fila=l=>l.map(v=>v.map(x=>Math.round(x*10)).join(' ')).join('\n')
 writeFileSync(new URL('../../src/laderas/'+nombre+'.js',import.meta.url),`// Generado por scripts/laderas/trazar.mjs. No editar. Decímetros: x z x z y, en los muros, el fondo del bancal.
// Muro: pie de principio a fin, con la tierra a su izquierda, cuesta arriba. Senda: de la puerta a la casa.
export const muros=\`${fila(muros)}\`
export const sendas=\`${fila(sendas)}\`
`)
 console.log(nombre,'muros',muros.length,Math.round(muros.reduce((t,[a,b,c,d])=>t+Math.hypot(c-a,d-b),0))+' m','sendas',sendas.length)
}
