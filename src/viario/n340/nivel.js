import {tramo} from '../d1/rasante.js'
import {explanacion} from '../carretera/explanacion.js'
import {obra as obraHospital,cercaHospital} from './hospital.js'
import {obraAP,cercaAP} from '../h1/nivel.js'
import {ejeTronco,ejeParreta,cotaTronco,cotaParreta,ramales,camino,cotaCamino,boca,servicio,ejeNorte,cotaNorte,ejeNorte2,cotaNorte2} from './trazas.js'

// La N-340 pasa por encima de la Carrerassa de la Parreta. El vano mide 13,5 m
// sobre la nacional y va en esviaje con la calle de abajo.
const [a,b]=[[-1348.07,3078.2],[-1351.95,3119.75]]
const l0=Math.hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/l0,v=(b[1]-a[1])/l0,centro=[(a[0]+b[0])/2,(a[1]+b[1])/2]
// Rumbo de la Parreta bajo el puente y su cruce con el eje de la nacional.
const dx=-74.6,dz=38.7,cruce=(()=>{
 // Distancia sobre la nacional desde el centro hasta la paralela a la Parreta.
 const s=(x,z)=>((x-centro[0])*dz-(z-centro[1])*dx)/(u*dz-v*dx)
 return (x,z)=>s(x,z)
})()
const eje0=cruce(-1299.4,3071.2),portal=(x,z)=>cruce(x,z)-eje0
export const semi=6.15,vano=6.75
export const paso=(()=>{
 const p=tramo(...a,...b,semi,-vano,vano,portal)
 return {...p,ancho:semi+.2}
})()
export const cotaPuente=s=>cotaTronco(paso.at(s,0)[1])
export {portal}
export const enVano=(x,z)=>Math.abs(portal(x,z))<vano&&Math.abs(paso.d(x,z))<semi+3

// Anchura de la plataforma a cada lado del eje, por Z. Donde se abre un carril de
// salida o de entrada también crece. Izquierda es el lado del mar.
const tabla=f=>z=>{let i=1;while(i<f.length-1&&z>f[i][0])i++;const [p,q]=[f[i-1],f[i]];return p[1]+(q[1]-p[1])*Math.max(0,Math.min(1,(z-p[0])/(q[0]-p[0])))}
export const mar=tabla([[2888,8.3],[2940,8.9],[2965,9.6],[2985,9.6],[3003,9.9],[3022,6.15],[3150,6.15],[3170,8.4],[3190,8.6],[3230,7.6],[3262,7.4],[3290,6.4],[3399,6.2]])
export const monte=tabla([[2888,6.3],[2925,6.6],[2945,8.6],[2975,8.8],[3005,9.6],[3026,6.15],[3150,6.15],[3172,8.2],[3190,9.2],[3230,9.4],[3275,9.2],[3300,8],[3330,6.2],[3399,6.2]])
const enZ=f=>s=>f(ejeTronco.at(s)[1])
const suave=(a,b)=>t=>{const f=Math.max(0,Math.min(1,(t-a)/(b-a)));return f*f*(3-2*f)}
const norte=suave(2890,2925),sur=suave(3395,3320)
const este=suave(-1192,-1212),oeste=suave(-1590,-1560)
// Pies de talud con muro de piedra, vistos en la calle: a los dos lados de la
// Parreta al oeste del puente y en su margen norte junto a la rotonda.
const piso=tabla([[-1500,0],[-1470,1.1],[-1412,1.4],[-1392,1.5],[-1366,1.5],[-1358,.5],[-1345,.4],[-1332,.9],[-1318,.9],[-1300,.7],[-1262,.7],[-1240,.9],[-1205,.8],[-1196,0]])

// Tramos de muro de cada margen, [lado, X inicial, X final]. Entre ellos se abren
// los ramales. El muro nace y muere a ras de tierra en sus tres últimos metros.
export const muretes=[[1,-1199,-1291],[1,-1326,-1343],[1,-1358,-1366],[1,-1405.5,-1492],[-1,-1199,-1289],[-1,-1329,-1343],[-1,-1359,-1371],[-1,-1418,-1492]]
// Junto al vano no mueren: siguen por debajo del puente hasta el estribo.
const tapia=(x,k)=>Math.max(0,...muretes.filter(m=>m[0]===k).map(([,a,b])=>Math.min(1,((a< -1350&&a> -1360?-1340:a)-x)/3,(x-(b===-1343?-1362:b))/3)))

// Isletas entre ramales, con algo de holgura: la tierra queda casi llana.
const dentroDe=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [[a,b],[u,v]]=[p[i],p[j]];if((b>z)!==(v>z)&&x<(u-a)*(z-b)/(v-b)+a)c=!c}return c}
const llanos=[[[-1387.4,3099],[-1378,3109],[-1391,3115.5],[-1394.5,3112.5]],[[-1386,3120.5],[-1387,3136],[-1402,3129],[-1395.3,3125]],
 [[-1319.2,3064.6],[-1307,3072],[-1321.6,3079]],[[-1299,3076],[-1306,3106],[-1312,3096],[-1326,3088.4]]]

// Junto a la nacional, el ramal lleva la cota de la nacional: así no queda
// escalón al cambiar de una plataforma a la otra.
const junto=suave(8,17)
const enlazada=r=>{
 const m=new Map()
 return s=>{
   const k=Math.round(s*4)
   if(!m.has(k)){
     const p=r.eje.at(k/4),h=ejeTronco.project(...p),f=junto(h.d),z=r.z(p[1])
     m.set(k,f<1?cotaTronco(ejeTronco.at(h.s)[1])*(1-f)+z*f:z)
   }
   const v=m.get(k)
   return v
 }
}
// 1 dentro de la isleta y 0 a cinco metros, para que el césped no haga escalón.
const holgura=(p,x,z)=>{
 if(dentroDe(p,x,z))return 1
 let d=Infinity
 for(let i=0;i<p.length;i++){
   const [a,b]=[p[i],p[(i+1)%p.length]],u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v)))
   d=Math.min(d,Math.hypot(x-a[0]-u*t,z-a[1]-v*t))
 }
 return 1-suave(0,5)(d)
}
export const obra=explanacion([
 {nombre:'N-340',eje:ejeTronco,semi:[enZ(mar),enZ(monte)],talud:.42,manda:true,
   cota:s=>cotaTronco(ejeTronco.at(s)[1]),fuerza:s=>{const z=ejeTronco.at(s)[1];return norte(z)*sur(z)},
   vale:(x,z)=>!enVano(x,z),
   // Aletas: el muro retiene la plataforma junto al vano y se acaba a los 12 m.
   muro:(x,z)=>Math.max(0,Math.min(7,(vano+13-Math.abs(portal(x,z)))*.62))},
 {nombre:'Parreta',eje:ejeParreta,semi:[4.9,4.9],talud:.55,
   cota:s=>cotaParreta(ejeParreta.at(s)[0]),fuerza:s=>{const x=ejeParreta.at(s)[0];return este(x)*oeste(x)},
   pie:(s,k)=>{const x=ejeParreta.at(s)[0];return piso(x)*tapia(x,k)}},
 {nombre:'camino',eje:camino,semi:[3,3],talud:.5,cota:cotaCamino,fuerza:s=>1-Math.max(0,(s-80)/11)},
 {nombre:'servicio',eje:servicio,semi:[2.2,2.2],talud:.45,cota:s=>25.51-.058*Math.min(s,24),fuerza:s=>1-Math.max(0,(s-14)/20)},
 {nombre:'boca este',eje:boca,semi:[1.9,1.9],talud:.45,cota:s=>20.75-s*.034},
 ...ramales.map(r=>({nombre:r.nombre,eje:r.eje,semi:[3.1,3.1],talud:.45,cota:enlazada(r),
   // Muro de contención por fuera del ramal que baja de la nacional al este.
   pie:r.nombre==='salida este'?(s,k)=>{const z=r.eje.at(s)[1];return k>0&&z<3127?Math.min(2,(3127-z)*.2,(z-3068)*.25):0}:undefined}))
],{llano:(x,z)=>x<-1290&&x>-1410&&z>3057&&z<3144?Math.max(...llanos.map(p=>holgura(p,x,z))):0})
export const cercaParreta=(x,z,r=0)=>x> -1605-r&&x< -1190+r&&z>2888-r&&z<3400+r
// Desmonte de la N-340 al norte (Z −2650…−2440). El relieve general tenía allí
// escalones de hasta 6 m en plena calzada. La rasante es estimada.
export const obraNorte=explanacion([{nombre:'N-340 norte',eje:ejeNorte,semi:[6.8,6.8],talud:.8,cota:cotaNorte,
 fuerza:s=>Math.min(suave(30,75)(s),suave(530,490)(s))},
 {nombre:'N-340 norte, segundo resalte',eje:ejeNorte2,semi:[6.8,6.8],talud:.8,cota:cotaNorte2,fuerza:s=>Math.min(suave(158,185)(s),suave(286,262)(s))}])
const cercaNorte=(x,z,r=0)=>x> -930-r&&x< -480+r&&z> -2740-r&&z< -2090+r
export const cercaObra=(x,z,r=0)=>cercaParreta(x,z,r)||cercaNorte(x,z,r)||cercaHospital(x,z,r)||cercaAP(x,z,r)
export const nivelParreta=(x,z,h)=>obraDe(z,x).nivel(x,z,h)
// Jardín del enlace: el césped entre los ramales y la nacional.
export const jardin=[[-1339,3012],[-1351,3022],[-1387,3098],[-1402,3124],[-1383,3146],[-1366,3178],[-1358,3180],[-1352,3180],[-1321,3133],[-1304,3105],[-1299,3073],[-1320,3055],[-1332,3006]]
// Celdas con malla fina: las que tocan el borde de una plataforma o el jardín.
export const enJardin=(x,z)=>dentroDe(jardin,x,z)
export const obraDe=(z,x)=>x< -1800&&z>2000?obraAP:z< -2000?obraNorte:z<0?obraHospital:obra
const marca=new Map()
export function mallaFina(x,z,natural){
 if(!cercaObra(x,z,-6))return false
 const obra=obraDe(z,x)
 const k=Math.round(x)*100000+Math.round(z)
 if(!marca.has(k)){
   let si=z>0&&enJardin(x,z)||!!obra.cerca(x,z)?.some(h=>h.e<7.5)
   for(let i=-1;i<2&&!si;i++)for(let j=-1;j<2&&!si;j++){const h=natural(x+3*i,z+3*j);si=Math.abs(obra.nivel(x+3*i,z+3*j,h)-h)>.02}
   marca.set(k,si)
 }
 return marca.get(k)
}
