import {trazado,perfil} from '../../viario/carretera/trazado.js'
import {explanacion} from '../../viario/carretera/explanacion.js'
import {pasoMarco} from '../../viario/carretera/marco.js'

// La vía del tren donde no va a ras de suelo: el viaducto sobre la N-340 y Termalisme, el
// terraplén de Juvellús y los de Molinàs, el Cigaler y la Ratlla, con los caminos que los cruzan
// por debajo. En el juego los carriles seguían el relieve y cortaban los siete caminos.
// La planta es la del mapa, a media distancia de las dos vías. Las cotas son estimadas: el
// camino se queda donde estaba y la vía sube lo justo para el gálibo que se ve en la calle.
export const TALUD=.6
const SEMI=5.6
const tramosVia=[
 {id:'nord',semi:SEMI,p:[[-459.8,-2260],[-696.5,-1930],[-1061.2,-1420],[-1103.1,-1360],[-1123.1,-1330],[-1142.8,-1300],[-1161.8,-1270],[-1180.3,-1240],[-1198.4,-1210],[-1215.8,-1180],[-1232.9,-1150],[-1249.5,-1120],[-1265.5,-1090],[-1281.1,-1060],[-1296.1,-1030]],
   cotas:[[-2260,37.4],[-2170,36.5],[-2100,35.7],[-2000,34.6],[-1900,33.5],[-1800,33.1],[-1700,33.7],[-1600,35],[-1500,36.7],[-1372,38.7],[-1309,39.6],[-1191,41],[-1100,42.1],[-1030,42.9]],
   viaducto:[-2104,-1309],entra:[-2250,-2215],sale:[-1034,-1062]},
 {id:'molinas',semi:s=>s,p:[[-1581.8,20],[-1585.6,80],[-1586.8,100],[-1588.1,120],[-1588.6,140],[-1588.5,200],[-1588.5,300],[-1588.2,320],[-1586.8,360],[-1584.8,420]],
   cotas:[[20,34.6],[60,35.5],[120,36.9],[187,37.55],[300,37.6],[420,38]],entra:[24,60],sale:[414,380]},
 {id:'cigaler',semi:SEMI,p:[[-1529.1,1860],[-1498.9,2640],[-1498.1,2660]],
   cotas:[[1860,32.4],[1930,31.6],[2162,31.75],[2280,30.6],[2400,29.2],[2500,28.3],[2590,27.9],[2660,28.6]],entra:[1866,1900],sale:[2595,2550]},
 {id:'ratlla',semi:SEMI,p:[[-1531.9,4530],[-1543.7,4580],[-1755.9,5430],[-1761,5450]],
   cotas:[[4530,13.8],[4862,12.95],[5100,12],[5300,11.3],[5450,11.1]],entra:[4535,4570],sale:[5445,5410]}
]
const suave=(a,b)=>t=>{const f=Math.max(0,Math.min(1,(t-a)/(b-a)));return f*f*(3-2*f)}
const enZ=e=>z=>{let a=0,b=e.length;for(let i=0;i<30;i++){const m=(a+b)/2;e.at(m)[1]<z?a=m:b=m}return a}
// En Molinàs las vías se abren hacia la estación.
const abre=perfil([[20,9.2],[60,8.6],[100,7.6],[140,6.2],[180,5],[420,5]])
export const tramos=tramosVia.map(t=>{
 const eje=trazado(t.p),y=perfil(t.cotas),s=enZ(eje),[a,b]=t.entra,[c,d]=t.sale,sube=suave(a,b),baja=suave(c,d)
 const z=q=>eje.at(q)[1],semi=t.id==='molinas'?q=>abre(z(q)):()=>SEMI
 return {...t,eje,s,semi:t.id==='cigaler'?(q,k)=>k<0?4.3+(SEMI-4.3)*suave(15,19)(Math.abs(z(q)-2222)):SEMI:semi,cota:q=>y(z(q)),cotaZ:y,fuerza:q=>{const v=z(q);return Math.min(sube(v),baja(v))}}
})
const de=id=>tramos.find(t=>t.id===id)

// Caminos bajo la vía, del monte al mar: el eje, su cota (la que ya tenía el suelo), la luz y el
// gálibo. `fondo`, del eje de la vía a la boca; `arco`, bóveda en vez de losa.
const caminos=[
 {id:'juvellus',de:'nord',via:24033374,nombre:'Volta de Juvellús',ancho:8.6,alto:5.2,fondo:6.2,arco:true,
   p:[[-1238,-1219.5],[-1227.2,-1204.5],[-1222.1,-1200],[-1189.9,-1181.6],[-1161.6,-1164.1],[-1156.5,-1154.1]],y:[38.41,36.74,36.08,32.95,30.92,30.45],a:3,b:4},
 {id:'arroyo',de:'nord',via:0,nombre:'Volta del barranc',ancho:7.6,alto:4.6,fondo:6.2,arco:true,
   p:[[-1264.9,-1156.6],[-1188.8,-1164]],y:[38.4,32.44],a:1,b:2},
 {id:'molinas',de:'molinas',via:24276930,nombre:'Pas del Molinàs',ancho:5.8,alto:2.75,fondo:5.5,
   p:[[-1616.9,184.1],[-1601,186.3],[-1596.3,186.5],[-1580.6,187.2],[-1565,188]],y:[36.27,34.66,34.35,33.48,32.61],a:3,b:4},
 {id:'cigaler',de:'cigaler',via:121102240,nombre:'Pas del Cigaler',ancho:6.4,alto:4.5,fondo:6.2,
   p:[[-1541.9,2146.2],[-1525.1,2159],[-1512.1,2167.8],[-1491.5,2182.3]],y:[26.94,26.46,26.12,25.57],a:2,b:3},
 {id:'ratlla',de:'ratlla',via:24249859,nombre:'Pas de la Ratlla',ancho:7,alto:4.1,fondo:6.2,
   p:[[-1649.8,4845.9],[-1620.6,4858.5],[-1607.4,4864.2],[-1597.3,4868.6],[-1571.6,4879.7]],y:[8.75,8.07,7.75,7.49,6.77],a:2,b:3}
]
export const pasos=caminos.filter(c=>c.y).map(c=>{
 const t=de(c.de),bajo=trazado(c.p),A=c.p[c.a-1],B=c.p[c.b-1],h=t.eje.project((A[0]+B[0])/2,(A[1]+B[1])/2)
 // Cruce exacto del camino con el eje de la vía.
 let q=[(A[0]+B[0])/2,(A[1]+B[1])/2],s0=h.s
 for(let i=0;i<40;i++){const l=Math.hypot(B[0]-A[0],B[1]-A[1]),u=(B[0]-A[0])/l,v=(B[1]-A[1])/l,e=t.eje.at(s0),k=(e[0]-A[0])*u+(e[1]-A[1])*v;q=[A[0]+u*k,A[1]+v*k];s0=t.eje.project(...q).s}
 const filas=[];let s=0;c.p.forEach((v,i)=>{if(i)s+=Math.hypot(v[0]-c.p[i-1][0],v[1]-c.p[i-1][1]);filas.push([s,c.y[i]])})
 const semi=t.semi(s0),paso=pasoMarco({eje:t.eje,s0,cota:t.cota,semi,talud:TALUD,a:A,b:B,ancho:c.ancho,fondo:c.fondo})
 const r={...c,t,bajo,s0,semi,paso,piso:perfil(filas),centro:paso.at(0,0),radio:(c.fondo+paso.l)**2}
 const media=c.ancho/2,retiene=(s,k)=>{
   const q=bajo.at(s,k*media),d=Math.abs(paso.d(...q))
   return Math.max(0,paso.tapa(...q)-r.piso(s)+(d<c.fondo+.3?.35:0))+(d<c.fondo?90:0)
 }
 const n=Math.ceil(bajo.length*4),tabla=[-1,1].map(k=>Float32Array.from({length:n+1},(_,i)=>retiene(Math.min(i/4,bajo.length),k)))
 r.pie=(s,k)=>tabla[k<0?0:1][Math.max(0,Math.min(n,Math.round(s*4)))]
 r.aleta=(s,k)=>{const y=r.pie(s,k);return y>=90?y-90:y}
 return r
})
const enBajo=(x,z)=>pasos.some(p=>(x-p.centro[0])**2+(z-p.centro[1])**2<p.radio&&Math.abs(p.paso.portal(x,z))<p.ancho/2&&Math.abs(p.paso.d(x,z))<p.fondo+3&&Math.abs(p.paso.s(x,z))<p.paso.l)
// Muros por fuera de la vía donde la tierra pisaría un camino: los dos del Molinàs, vistos en la
// calle, y el de la entrada a la nave del Cigaler, supuesto. `lado`: 1 es el del monte.
export const muros=[['molinas',-1,62,236],['molinas',1,146,236],['cigaler',-1,2202,2242]].map(([id,lado,a,b])=>{const t=de(id);return {t,lado,desde:t.s(a),hasta:t.s(b)}})
const retiene=t=>{
 const l=muros.filter(m=>m.t===t)
 return l.length?(x,z)=>{const {s,lado}=t.eje.project(x,z),m=l.find(m=>m.lado===lado&&s>m.desde&&s<m.hasta);return m?Math.min(7,(s-m.desde)*.8,(m.hasta-s)*.8):0}:undefined
}
// Barrancos que cruzan el terraplén del Cigaler por un caño: media distancia entre bocas y ancho.
export const cauces=[['cigaler',2038.4,10,2.6],['cigaler',2333.8,11.5,2.6]].map(([id,z,d,a])=>{const t=de(id);return {t,s:t.s(z),d,a}})
// Tierras de cada tramo. Donde empieza el viaducto se acaban en un cono, como los de verdad:
// el eje se corta a media plataforma del estribo.
const enCorte=(t,a,b)=>trazado([t.eje.at(t.s(a)),...t.p.filter(q=>q[1]>a+1&&q[1]<b-1),t.eje.at(t.s(b))])
export const tierras=tramos.flatMap(t=>{
 const [a,b]=[t.p[0][1],t.p.at(-1)[1]],z=t.viaducto?[[a,t.viaducto[0]-SEMI],[t.viaducto[1]+SEMI,b]]:[[a,b]]
 return z.map(([a,b])=>{const eje=enCorte(t,a,b),q=t.s(a);return {nombre:'vía',t,q,eje,semi:[s=>t.semi(s+q,-1),s=>t.semi(s+q,1)],talud:TALUD,desmonte:1,alcance:24,manda:true,muro:retiene(t),cota:s=>t.cota(s+q),fuerza:s=>t.fuerza(s+q),vale:(x,z)=>!enBajo(x,z)}})
})
export const obraTren=explanacion([
 ...tierras,
 // El camino no se mueve: solo sujeta la tierra a sus lados.
 ...pasos.map(p=>{const entra=suave(0,6),sale=suave(p.bajo.length,p.bajo.length-6);return {nombre:p.nombre,eje:p.bajo,semi:[p.ancho/2,p.ancho/2],talud:.6,desmonte:.8,alcance:14,cota:p.piso,pie:p.pie,fuerza:s=>entra(s)*sale(s)}})
])
// Cajas de cada tramo, para que preguntar lejos no cueste nada.
const cajas=tramos.map(t=>{const x=t.p.map(q=>q[0]),z=t.p.map(q=>q[1]);return [Math.min(...x)-32,Math.max(...x)+32,Math.min(...z)+2,Math.max(...z)-2]})
export const cercaTren=(x,z,r=0)=>{
 for(let i=0;i<cajas.length;i++){const c=cajas[i];if(x>c[0]-r&&x<c[1]+r&&z>c[2]-r&&z<c[3]+r){
   const t=tramos[i];if(t.viaducto&&z>t.viaducto[0]+20+r&&z<t.viaducto[1]-20-r)return false
   return t.eje.project(x,z).d<30+r
 }}
 return false
}
// Cota de los carriles: por el viaducto y sobre las bóvedas no los sostiene el terreno.
export const cotaCarril=(x,z)=>{
 for(let i=0;i<cajas.length;i++){const c=cajas[i];if(x>c[0]&&x<c[1]&&z>c[2]&&z<c[3]){
   const t=tramos[i],h=t.eje.project(x,z);if(h.d>t.semi(h.s)+.5)return
   if(t.viaducto&&z>t.viaducto[0]-3&&z<t.viaducto[1]+3||pasos.some(p=>p.t===t&&Math.abs(h.s-p.s0)<14))return t.cota(h.s)
   return
 }}
}
export const enViaducto=z=>{const v=tramos[0].viaducto;return z>v[0]&&z<v[1]}
// Ni árboles ni matas en la plataforma. Bajo el viaducto, tampoco copas que lo atraviesen.
export const enTerraplen=(x,z,m=0)=>{
 for(let i=0;i<cajas.length;i++){const c=cajas[i];if(x>c[0]&&x<c[1]&&z>c[2]&&z<c[3]){const h=tramos[i].eje.project(x,z);return h.d<tramos[i].semi(h.s)+.6+m}}
 return false
}
// Lejos de las bocas la malla del terraplén va a doble paso.
export const enMediaTren=(x,z)=>!pasos.some(p=>(x-p.centro[0])**2+(z-p.centro[1])**2<(p.fondo+18)**2)&&!tramos[0].viaducto.some(v=>Math.abs(z-v)<14&&x<0)
// El barranco pasa por debajo: su cauce no se pinta sobre el terraplén.
export const cauceLibre=(x,z)=>!(cercaTren(x,z)&&!enViaducto(z)&&tramos.some(t=>{const h=t.eje.project(x,z);return h.d<13&&t.fuerza(h.s)>.3}))

// Media anchura libre de un camino bajo la vía. Fuera de los pasos, sin límite.
export const luzPaso=(x,z)=>{
 for(const p of pasos)if((x-p.centro[0])**2+(z-p.centro[1])**2<484){const h=p.bajo.project(x,z);if(h.d<2)return p.ancho/2-.2}
 return Infinity
}

const caja=(p,m=4)=>{const q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>p.at(i*(p.l/2+m),j*(p.semi+m)));return [Math.min(...q.map(v=>v[0])),Math.max(...q.map(v=>v[0])),Math.min(...q.map(v=>v[1])),Math.max(...q.map(v=>v[1]))]}
const nada=new Set()
export const nivelesTren=pasos.map(({paso,via,nombre,fondo})=>({...paso,ids:nada,pretil:.3,rampas:nada,inferiores:new Set(via?[via]:[]),nombre,caja:caja(paso),bandas:[[-fondo,fondo]]}))
