// Vallado y quitamiedos de la AP-7 según el relieve del juego. Hay que repetirlo si
// cambian el relieve, la rasante o los pasos: node scripts/viario-ap7/orillas.mjs
import {readFileSync,writeFileSync} from 'node:fs'
import {elevation} from '../../src/geo.js'
import {eje,semi,cota,talud,desmonte,autopista} from '../../src/viario/ap7/trazas.js'
import {pasos,superiores,vano,obraAP} from '../../src/viario/ap7/nivel.js'

const map=JSON.parse(readFileSync('data/benicassim.json')),height=elevation(map),r1=n=>Math.round(n*10)/10
const PASO=12,MAX=52
const pie=(s,k)=>{
 const natural=height.natural,y=cota(s)
 for(let d=semi+2;d<MAX;d+=2){
   const h=natural(...eje.at(s,k*d)),g=d-semi
   if(h<y?y-h<=talud*g:h-y<=desmonte*g)return d
 }
 return MAX
}
function vallas(){
 const vias=map.roads.filter(r=>!autopista.includes(r.id)),L=24,celdas=new Map(),clave=(x,z)=>Math.floor(x/L)*10000+Math.floor(z/L)
 for(const r of vias)for(let i=1;i<r.p.length;i++){
   const [a,b]=[r.p[i-1],r.p[i]],m=r.w/2+4
   if(Math.max(a[0],b[0])<-2620||Math.min(a[0],b[0])>-280)continue
   for(let x=Math.floor((Math.min(a[0],b[0])-m)/L);x<=(Math.max(a[0],b[0])+m)/L;x++)for(let z=Math.floor((Math.min(a[1],b[1])-m)/L);z<=(Math.max(a[1],b[1])+m)/L;z++){
     const k=x*10000+z;if(!celdas.has(k))celdas.set(k,[]);celdas.get(k).push([a,b,r.w/2])
   }
 }
 const casas=map.buildings.filter(b=>b.p.some(([x,z])=>x<-280&&x>-2620)),bloques=new Map()
 for(const {p} of casas){
   const x=p.map(q=>q[0]),z=p.map(q=>q[1])
   for(let i=Math.floor((Math.min(...x)-3)/L);i<=(Math.max(...x)+3)/L;i++)for(let j=Math.floor((Math.min(...z)-3)/L);j<=(Math.max(...z)+3)/L;j++){const k=i*10000+j;if(!bloques.has(k))bloques.set(k,[]);bloques.get(k).push(p)}
 }
 const junto=(p,x,z,m)=>{let dentro=false
   for(let i=0,j=p.length-1;i<p.length;j=i++){
     const [a,b]=[p[j],p[i]],u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)))
     if(Math.hypot(x-a[0]-u*t,z-a[1]-v*t)<m)return true
     if((b[1]>z)!==(a[1]>z)&&x<(a[0]-b[0])*(z-b[1])/(a[1]-b[1])+b[0])dentro=!dentro
   }
   return dentro}
 const libre=(x,z)=>!(celdas.get(clave(x,z))??[]).some(([a,b,w])=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return Math.hypot(x-a[0]-u*t,z-a[1]-v*t)<w+1.6})
   &&!(bloques.get(clave(x,z))??[]).some(p=>junto(p,x,z,2.2))
   &&!obraAP.cerca(x,z)?.some(h=>h.c.nombre!=='AP-7'&&h.e<2.4)
 const lista=[]
 for(const k of [-1,1]){
   const n=Math.floor(eje.length/PASO),d=Array.from({length:n+1},(_,i)=>pie(i*PASO,k)+3)
   // Sin quiebros: cada poste mira a sus vecinos y la línea no se abre de golpe.
   const liso=d.map((_,i)=>Math.max(...[-2,-1,0,1,2].map(j=>(d[i+j]??d[i])-Math.abs(j)*4)))
   for(let i=1;i<=n;i++){
     const [a,b]=[eje.at((i-1)*PASO,k*liso[i-1]),eje.at(i*PASO,k*liso[i])]
     if(![0,.25,.5,.75,1].every(t=>libre(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)))continue
     lista.push([[a,b].map(q=>q.map(r1)),i%42===(k>0?9:30)])
   }
 }
 return lista
}
const L=eje.length
const une=(f,paso,junta,minimo)=>{
 const r=[];let a=null
 for(let s=6;s<=L-6;s+=paso){
   const si=f(s),fin=s+paso>L-6
   if(si&&a===null)a=s
   if((!si||fin)&&a!==null){if(r.length&&a-r[r.length-1][1]<junta)r[r.length-1][1]=s;else r.push([a,s]);a=null}
 }
 return r.filter(([a,b])=>b-a>=minimo)
}
const cruces=[...pasos.map(p=>[p.s,p.fondo+24]),...superiores.map(p=>[p.s0,vano+22]),[6926,vano+22]]
function tramos(){
 const alto=(s,k)=>cota(s)-Math.min(height(...eje.at(s,k*20)),height(...eje.at(s,k*26)))
 const lados=[-1,1].map(k=>une(s=>cruces.some(([c,m])=>Math.abs(s-c)<m)||alto(s,k)>1.6,10,50,50))
 // Biondas de las rampas de los dos puentes, donde la caída pasa de metro y medio.
 const rampas=superiores.flatMap(p=>[-1,1].flatMap(k=>{
   const r=[];let a=null
   for(let s=8;s<=p.eje.length-8;s+=2){
     const q=p.eje.at(s,k*(p.semi+.1)),fuera=p.eje.at(s,k*(p.semi+6)),enP=Math.abs(p.paso.s(...q))<p.paso.l/2+.5&&Math.abs(p.paso.d(...q))<p.semi+1
     const si=!enP&&p.y(s)-height(...fuera)>1.2
     if(si&&a===null)a=s
     if((!si||s+2>p.eje.length-8)&&a!==null){if(s-a>8)r.push([p.id,k,a,s]);a=null}
   }
   return r}))
 return {lados,rampas}
}
const {lados,rampas}=tramos(),lista=vallas(),lineas=[]
// Tramos seguidos en una sola línea; una cancela abierta la parte.
for(const [[a,b],puerta] of lista){
 if(puerta){lineas.push(['puerta',a,b]);continue}
 const u=lineas[lineas.length-1],w=u?.[0]==='valla'&&u[u.length-1]
 if(w&&w[0]===a[0]&&w[1]===a[1])u.push(b);else lineas.push(['valla',a,b])
}
const de=t=>lineas.filter(l=>l[0]===t).map(l=>' '+JSON.stringify(l.slice(1))).join(',\n')
writeFileSync('src/viario/ap7/orillas.js',`// Hecho por scripts/viario-ap7/orillas.mjs. No se edita a mano.
// Biondas de las orillas, [mar, monte], en metros del eje.
export const lados=${JSON.stringify(lados)}
// Biondas de las rampas de los puentes: [vía, lado, desde, hasta].
export const rampas=${JSON.stringify(rampas)}
// Vallado de los dos lados y cancelas de servicio abiertas.
export const vallas=[
${de('valla')}
]
export const puertas=[
${de('puerta')}
]
`)
const km=l=>(l.reduce((s,p)=>s+p.slice(1).reduce((t,q,i)=>t+Math.hypot(q[0]-p[i][0],q[1]-p[i][1]),0),0)/1000).toFixed(1)
console.log('vallado',km(lineas.filter(l=>l[0]==='valla').map(l=>l.slice(1))),'km en',lineas.length,'líneas; biondas de orilla',lados.map(l=>l.reduce((s,[a,b])=>s+b-a,0)),'m; rampas',rampas.length)
