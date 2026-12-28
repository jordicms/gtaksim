// Lo que rodea a los edificios grandes: explanadas, aparcamiento, jardín, rótulos,
// tumbas y cipreses. Los muros y las cubiertas van con cada edificio y su cierre.
import {box} from '../art.js'
import {streetFrame} from '../coastProps.js'
import {inside} from './dentro.js'
import {tablas} from './escuela.js'
import {recinto,patioDeTierra,cipreses,tumbas,conLapidas} from './cementerio.js'

// Rellena un contorno con franjas de dos metros que siguen el terreno.
export function relleno(capa,height,p,tono,y=.02,paso=2.2){
 const zs=p.map(q=>q[1]),lo=Math.min(...zs),hi=Math.max(...zs),n=Math.max(1,Math.ceil((hi-lo)/paso)),en=([x,z])=>[x,height(x,z)+y,z]
 const cortes=z=>p.flatMap((a,i)=>{const b=p[(i+1)%p.length];return a[1]<z!==b[1]<z?[a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1])]:[]}).sort((a,b)=>a-b)
 for(let j=0;j<n;j++){
   const a=lo+(hi-lo)*(j+.02)/n,b=lo+(hi-lo)*(j+.98)/n,u=cortes(a),v=cortes(b),c=lo+(hi-lo)*j/n,d=lo+(hi-lo)*(j+1)/n
   if(u.length!==v.length)continue
   for(let k=0;k+1<u.length;k+=2){
     const m=Math.max(1,Math.ceil(Math.max(u[k+1]-u[k],v[k+1]-v[k])/3.2)),at=(l,r,i)=>l+(r-l)*i/m
     for(let i=0;i<m;i++)capa.quad(en([at(u[k],u[k+1],i),c]),en([at(v[k],v[k+1],i),d]),en([at(v[k],v[k+1],i+1),d]),en([at(u[k],u[k+1],i+1),c]),tono)
   }
 }
}
const hormigon='#cbc4b6',claro='#d9d5ca',tierra='#c39a72',hierba='#8f9b62',asfalto='#b4b3ae'
// Patio de carga del norte y de poniente, aparcamiento y jardín en zigzag de la fábrica.
const patios=[
 [[-1448,2099],[-1399.6,2083.5],[-1262,2095],[-1263.5,2119],[-1259.5,2141],[-1262.3,2134.8],[-1262.6,2141],[-1317,2140],[-1435,2125.6],[-1442,2185.6],[-1423.4,2187.6],[-1433.4,2277.8],[-1402.5,2282],[-1406.2,2312.6],[-1388,2314.8],[-1306,2323.6],[-1303.5,2331],[-1354.6,2327.7],[-1406.7,2324.9],[-1446.6,2323.4],[-1461.5,2315],[-1470.6,2302.6],[-1474.2,2268.6],[-1473.1,2241],[-1467.4,2196.2],[-1455.2,2138.4],[-1447.4,2099.6]]
]
const aparcamiento=[[-1263.6,2141],[-1315,2141.6],[-1325.2,2230],[-1297,2233.6],[-1297.8,2262],[-1301,2289.6],[-1304,2322],[-1303,2330.8],[-1284,2331],[-1275.4,2323.6],[-1271.2,2281.8],[-1266.2,2234.4]]
const jardin=[[-1300.6,2261],[-1331.4,2258],[-1334.6,2285.4],[-1303,2289]]
const zigzag=[[-1331,2272.4],[-1327.4,2270.6],[-1323.8,2274],[-1319.6,2270.4],[-1315.4,2274.2],[-1311.2,2271],[-1307,2275],[-1300.4,2271.6]]
// Filas de plazas a los lados de cada calle del aparcamiento, con sus árboles.
const filas=[[-1273.6,2166.2,-1307,2162.8],[-1276.2,2184.8,-1311,2181],[-1279,2202.4,-1314,2198.2],[-1281.6,2219.6,-1313.6,2214.6]]
const rotulador=v=>(texto,[x,z,a],y,w,h,bg,fg)=>v.letter(texto,[x,z,a],y,w,h,0,bg,fg)
// Punto a `t` del paño y `d` metros por delante, con su giro.
const cara=([a,b],t,d)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l;return [a[0]+dx*l*t+dz*d,a[1]+dz*l*t-dx*d,Math.atan2(dz,-dx)]}
// El cartel del hotel de la Parreta (finca 261), como en la foto del Catastro: tres
// franjas en la esquina del cuerpo que da a la calle.
function hotel(v){
 if(typeof document==='undefined')return
 const rotulo=rotulador(v),pano=[[-2365.6,3208.8],[-2374.1,3207]],sitio=cara(pano,.74,.1)
 rotulo('HOTEL',sitio,5.72,3.4,.98,'#c8683c','#2b2a29')
 rotulo('Residencia',sitio,4.79,3.4,.88,'#f3f1ec','#b03a40')
 rotulo('Oasis',sitio,3.86,3.4,.98,'#3d9a56','#23302a')
}
// Rótulo de la nave de Fobesa en Ricardo de la Cierva (finca 4943), sobre la chapa.
function fobesa(v){
 if(typeof document==='undefined')return
 const rotulo=rotulador(v),sitio=cara([[-1235.1,342.6],[-1232.9,373.1]],.43,.1)
 rotulo('FOBesa',sitio,5.42,5.4,1.05,'#e4e4df','#24507a')
 rotulo('gestión medioambiental',sitio,4.62,4.2,.4,'#e4e4df','#24507a')
}
function fabrica(v){
 const {gravel,asphalt,height,strip,paint,batch,props,plants}=v
 for(const p of patios)relleno(gravel,height,p,hormigon,.012)
 relleno(asphalt,height,aparcamiento,'#ffffff',.016)
 relleno(gravel,height,jardin,hierba,.034)
 for(let i=1;i<zigzag.length;i++)strip(gravel,zigzag[i-1],zigzag[i],2.1,0,.05,claro,.6)
 for(const [a,b,c,d]of filas){
   const l=Math.hypot(c-a,d-b),n=Math.floor(l/2.6),u=[(c-a)/l,(d-b)/l]
   for(let k=0;k<=n;k++){
     const x=a+u[0]*k*2.6,z=b+u[1]*k*2.6,q=t=>[x-u[1]*t,z+u[0]*t]
     strip(paint,q(-4.6),q(4.6),.1,0,.045,'#eceae0')
     if(k%4===2){const [x,z]=q(0);batch.add(props.Olivo,0xffffff,x+u[0]*1.3,height(x,z)-.1,z+u[1]*1.3,.95,1.05,.95,k*1.7)}
   }
 }
 // Los cipreses y matas de la acera de la nacional.
 for(const [x,z,s]of [[-1277.3,2313,1.5],[-1276.6,2309.8,1.2],[-1276.2,2305,1.35]])batch.add(props.Cipres,0xffffff,x,height(x,z)-.1,z,s,s,s,x)
 for(const [x,z,s]of [[-1271.6,2262,2.2],[-1270.4,2256,2],[-1268.4,2243,2.4],[-1267,2226,1.8],[-1266.4,2207,2]])batch.add(plants.Seto,'#6f8a5a',x,height(x,z)+.7,z,s,1.5,s,z)
 if(typeof document==='undefined')return
 // Rótulos de la foto. La chapa va en la fachada; aquí, solo las letras.
 const rotulo=rotulador(v)
 const este=[[-1302.4,2290.3],[-1306.3,2322]],norte=[[-1298.7,2249.6],[-1299.9,2260.2]]
 rotulo('L A C U S',cara(este,.72,.09),6.55,13.6,1.5,'#a8d3d6','#33506e')
 rotulo('hidromasaje',cara(este,.24,.09),6.45,10.4,1.3,'#f6f6f2','#33506e')
 rotulo('L A C U S',cara(este,.34,.09),2.95,4.4,.62,'#f1f0ea','#4a7fae')
 rotulo('jobelsa',cara(norte,.5,.09),6.55,4,1.25,'#fbfaf5','#3c4a63')
}
// Lápidas: cuatro filas de losas en cada pared larga que da al recinto, con su ramo en
// una de cada tres. Una sola malla, junto con las aceras.
const marmoles=['#f2efe8','#dedad1','#f7f5f0','#8b8a88','#e9e2d6','#55565a','#f2efe8'],ramos=['#b8434a','#d8b04a','#c77a97']
export function lapidas({paving,height}){
 let n=0
 for(const {p,h}of conLapidas){
   const pared=(o,[x,z],u,m,[a,b,c,d],tono,vuelo)=>{
     const q=(t,y)=>[x+u[0]*t+m[0]*vuelo,o+y,z+u[1]*t+m[1]*vuelo]
     // Vista desde fuera, `u` va de derecha a izquierda.
     paving.quad(q(b,c),q(a,c),q(a,d),q(b,d),tono)
   }
   const giro=Math.sign(p.reduce((s,q,i)=>{const w=p[(i+1)%p.length];return s+q[0]*w[1]-w[0]*q[1]},0))
   p.forEach((a,i)=>{
     const b=p[(i+1)%p.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],m=[u[1]*giro,-u[0]*giro]
     if(l<4.5||!inside(recinto,(a[0]+b[0])/2+m[0]*1.6,(a[1]+b[1])/2+m[1]*1.6))return
     const c=Math.floor((l-.5)/.82),margen=(l-c*.82)/2,suelo=t=>height(a[0]+u[0]*t+m[0]*.3,a[1]+u[1]*t+m[1]*.3)
     const derecha=giro>0
     for(let k=0;k<c;k++)for(let f=0;f<4;f++){
       const s=margen+k*.82+.05,y=.3+f*.66
       if(y+.6>h-.25)break
       const tono=marmoles[(n*n+k*3+f*5)%7],o=suelo(s),en=(x0,x1,y0,y1,c,d)=>pared(o,a,u,m,derecha?[x0,x1,y0,y1]:[x1,x0,y0,y1],c,d)
       en(s,s+.72,y,y+.58,tono,.03)
       if((n+k*5+f*3)%3===0)en(s+.27,s+.46,y+.04,y+.26,ramos[(k+f+n)%3],.05)
       n++
     }
   })
 }
 return n
}
function cementerio(v){
 const {gravel,height,batch,props}=v
 lapidas(v)
 relleno(gravel,height,recinto,claro,.02)
 relleno(gravel,height,patioDeTierra,tierra,.045)
 const giro=Math.atan2(.2415,.9704),losas=['#e9e6df','#8d8d8b','#d9d4c8','#6c6b6a','#f3f1ec']
 for(const [x,z,k]of tumbas){
   const y=height(x,z)
   batch.add(box,losas[k],x,y+.23,z,1,.44,2.1,giro)
   batch.add(box,losas[(k+2)%5],x+.2415*-.95,y+.62,z-.9704*.95,.9,1.1,.16,giro)
 }
 cipreses.forEach(([x,z],i)=>{const s=1.05+(i*7%5)*.12;batch.add(props.Cipres,0xffffff,x,height(x,z)-.1,z,s,s*1.1,s,i)})
}
export function singulares(view){
 const v=streetFrame(view)
 fabrica(v)
 hotel(v)
 fobesa(v)
 cementerio(v)
 tablas(v)
 // La torrecilla del transformador de la Ratlla (finca 2799).
 for(const [w,y,h]of [[2.3,4.6,3.2],[2.7,6.3,.2]])v.batch.add(box,'#b3b0a8',50.9,v.height(50.9,4620.2)+y,4620.2,w,h,w,.41)
 // La de la caseta de cemento junto a la nacional (finca 650), con sus huecos arriba.
 const y=v.height(-1086.6,-1176.1),giro=-.194
 v.batch.add(box,'#aaa598',-1086.6,y+5.3,-1176.1,2.26,3.8,2.26,giro)
 v.batch.add(box,'#4b4844',-1086.6,y+6.6,-1176.1,2.3,.6,1.5,giro)
 v.batch.add(box,'#4b4844',-1086.6,y+6.6,-1176.1,1.5,.6,2.3,giro)
 // La del transformador de la finca 637, con su losa.
 for(const [c,w,y,h]of [['#d3cab8',2,4.95,4.1],['#a8957f',2.6,7.1,.22]])v.batch.add(box,c,-745.2,v.height(-745.2,-2000.1)+y,-2000.1,w,h,w,.21)
}
