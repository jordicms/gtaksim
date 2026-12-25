// Coloca los cierres de las casas sueltas (src/parcelasH/sueltas/vallas.js): orienta cada
// línea, la separa de los caminos, abre las puertas donde se pide y quita la valla genérica
// que haya debajo. Traza también el camino de entrada de cada casa. Escribe lindes.js.
//   node scripts/parcelas-h-este/sueltas-lindes.mjs
// Con una carpeta de src/ que tenga vallas.js y entradas.js mide otra zona:
//   node scripts/parcelas-h-este/sueltas-lindes.mjs singulares
import {writeFileSync as write} from 'node:fs'
import data from '../../data/benicassim.json' with {type:'json'}
import plots from '../../data/plots.json' with {type:'json'}
import {openCourt} from '../../src/civic.js'

const carpeta=process.argv[2]??'parcelasH/sueltas'
const {vallas}=await import(`../../src/${carpeta}/vallas.js`),{entradas}=await import(`../../src/${carpeta}/entradas.js`)

const dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),r2=q=>q.map(v=>+v.toFixed(2)),ANCHO={p:1.113,c:2.613,C:3.413,G:4.413}
const pie=([x,z],[a,b],[c,d])=>{const l=(c-a)**2+(d-b)**2||1,t=Math.max(0,Math.min(1,((x-a)*(c-a)+(z-b)*(d-b))/l));return [a+(c-a)*t,b+(d-b)*t]}
const segment=(q,a,b)=>dist(q,pie(q,a,b))
const dentro=(p,[x,z])=>{let h=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)h=!h}return h}
const area=p=>p.reduce((s,[a,b],i)=>{const [c,d]=p[(i+1)%p.length];return s+a*d-c*b},0)
const todas=data.roads.filter(r=>r.p?.length>1&&!/motorway/.test(r.kind))
// Solo lo que cae cerca: las listas del término son largas.
const caja=(p,m)=>[0,1].flatMap(k=>[Math.min(...p.map(q=>q[k]))-m,Math.max(...p.map(q=>q[k]))+m])
const toca=(p,[a,b,c,d])=>{const [e,f,g,h]=caja(p,0);return f>a&&e<b&&h>c&&g<d}
const filas=[],cortes=[]
for(const [cp,{linea,lineas=[linea],puertas}] of vallas){
 const zona=caja(lineas.flat(),8),vias=todas.filter(r=>toca(r.p,zona)),muros=[['w',data.walls],['b',data.borders]].map(([k,l])=>[k,l.flatMap(([,q],id)=>toca(q,zona)?[[id,q]]:[])])
 const p=plots[cp],casa=data.buildings.filter(b=>!openCourt(b)&&dentro(p,b.p.reduce((s,q)=>[s[0]+q[0]/b.p.length,s[1]+q[1]/b.p.length],[0,0])))
 // Vista desde fuera, de izquierda a derecha: la finca queda a la derecha de a→b girada.
 const m=[0,1].map(k=>(Math.min(...p.map(q=>q[k]))+Math.max(...p.map(q=>q[k])))/2),centro=dentro(p,m)?m:casa[0]?.p[0]??m
 const tramos=[]
 for(const linea of lineas){
 const foco=dist(linea[0],linea.at(-1))<.1?[0,1].map(k=>linea.reduce((s,q)=>s+q[k],0)/linea.length):centro,giro=linea.slice(1).reduce((s,b,i)=>{const a=linea[i];return s+(b[0]-a[0])*(foco[1]-a[1])-(b[1]-a[1])*(foco[0]-a[0])},0)
 const l=giro<0?linea:[...linea].reverse()
 for(let i=1;i<l.length;i++){
   const [a,b]=[l[i-1],l[i]],L=dist(a,b),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L,at=(u,d)=>[a[0]+u*dx+d*dz,a[1]+u*dz-d*dx]
   // Se retira lo justo para dejar libre el camino: medio ancho y treinta centímetros.
   let mete=.1
   for(let u=0;u<=L;u+=.5)for(const r of vias){
     const cruza=puertas.some(q=>dist(at(u,0),q)<3.5)
     if(!cruza)for(let d=mete;d<2.6;d+=.05){if(Math.min(...r.p.slice(1).map((q,j)=>segment(at(u,d),r.p[j],q)))>=r.w/2+.3){mete=Math.max(mete,d);break}}
   }
   if(mete>.6)console.log('retirada',cp,mete.toFixed(2),a.join(),b.join())
   let desde
   const pon=(u,v)=>{if(v-u>.9)tramos.push([at(u,mete),at(v,mete)])}
   for(let u=0;u<=L+.001;u+=.1){
     const ocupa=casa.some(b=>[-.15,.1,.4].some(d=>dentro(b.p,at(u,mete+d))))
     if(!ocupa)desde??=u
     else if(desde!==undefined){pon(desde,u-.1);desde=undefined}
   }
   if(desde!==undefined)pon(desde,L)
 }
 }
 const rejas=puertas.map(([x,z,k,abierta])=>{
   const [d,j,u]=tramos.map(([a,b],j)=>{const q=pie([x,z],a,b);return [dist(q,[x,z]),j,dist(a,q)]}).sort((a,b)=>a[0]-b[0])[0],L=dist(...tramos[j]),w=ANCHO[k]
   if(d>3||L<w+.9)console.log('puerta fuera de sitio',cp,k,d.toFixed(1),L.toFixed(1))
   return [j,+Math.max(w/2+.45,Math.min(L-w/2-.45,u)).toFixed(2),w,...(abierta?[1]:[])]
 })
 filas.push([cp,[tramos.map(t=>t.map(r2)),rejas,{}]])
 for(const [a,b] of tramos){
   const L=dist(a,b),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L
   for(const [k,list] of muros)list.forEach(([id,q])=>{
     for(let j=0;j<q.length-1;j++){
       const [u,v]=[q[j],q[j+1]].map(([x,z])=>[(x-a[0])*dx+(z-a[1])*dz,(x-a[0])*dz-(z-a[1])*dx]),n=dist(q[j],q[j+1])
       if(n<.05||Math.abs(u[1]-v[1])/n>.3||Math.abs(u[1]+v[1])/2>1.95)continue
       const e=[0,1].map(t=>(t*L-u[0])/(v[0]-u[0])).sort((x,y)=>x-y),lo=Math.max(0,e[0]),hi=Math.min(1,e[1])
       if((hi-lo)*n<.4)continue
       const key=[k,id,j].join(),c=cortes.find(c=>c.slice(0,3).join()===key),s=lo*n<.5?0:+lo.toFixed(4),t=(1-hi)*n<.5?1:+hi.toFixed(4)
       if(c){c[4]=Math.min(c[4],s);c[5]=Math.max(c[5],t)}else cortes.push([k,id,j,[q[j],q[j+1]].join('/'),s,t,'F'+cp])
     }
   })
 }
}
// Caminos de entrada: de la vía más cercana al primer punto y de ahí a la casa.
const sendas=[]
for(const [cp,puntos,w=2.6] of entradas){
 const q=puntos[0],vias=todas.filter(r=>toca(r.p,caja(puntos,60))),casas=data.buildings.filter(b=>!openCourt(b)&&toca(b.p,caja(puntos,60))),[d,eje,ancho]=vias.flatMap(r=>r.p.slice(1).map((b,i)=>{const c=pie(q,r.p[i],b);return [dist(q,c),c,r.w]})).sort((a,b)=>a[0]-b[0])[0]
 if(d>45)console.log('lejos del camino',cp,d.toFixed(0))
 // Arranca en el borde de la vía, no en su eje.
 const p=[0,1].map(k=>eje[k]+(q[k]-eje[k])*Math.min(1,(ancho/2-.25)/(d||1)))
 const l=[...(d>ancho/2+.4&&d<=45?[p]:[]),...puntos],choca=[]
 for(let i=1;i<l.length;i++)for(let t=0;t<=1;t+=.05){const c=[0,1].map(k=>l[i-1][k]+(l[i][k]-l[i-1][k])*t);if(casas.some(b=>dentro(b.p,c)))choca.push(r2(c).join())}
 if(choca.length)console.log('camino sobre una casa',cp,choca[0],choca.at(-1),choca.length)
 // Una casa pegada a la vía no necesita camino.
 if(l.length>1)sendas.push([cp,w,l.map(r2)])
}
write(new URL(`../../src/${carpeta}/lindes.js`,import.meta.url),`// Generado por scripts/parcelas-h-este/sueltas-lindes.mjs. No editar.
// Por finca: tramos de cierre, de izquierda a derecha vistos desde fuera, y
// puertas [tramo, centro, ancho].
export const lindes=new Map([
${filas.map(r=>' '+JSON.stringify(r)).join(',\n')}
])
// Tramos de valla genérica que esos cierres sustituyen.
export const cortesLindes=[
${cortes.map(c=>' '+JSON.stringify(c)).join(',\n')}
]
// Caminos de entrada: [finca, ancho, puntos].
export const sendas=[
${sendas.map(c=>' '+JSON.stringify(c)).join(',\n')}
]
`)
console.log(filas.length,'fincas',filas.reduce((n,f)=>n+f[1][0].length,0),'tramos',cortes.length,'cortes',sendas.length,'caminos')
