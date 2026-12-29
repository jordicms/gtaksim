import {trazado,perfil} from '../carretera/trazado.js'
import {explanacion} from '../carretera/explanacion.js'
import {pasoMarco,enPaso} from '../carretera/marco.js'
import {tramo} from '../d1/rasante.js'
import {ejeNorte,cotaNorte,ejeNorte2,cotaNorte2} from '../n340/trazas.js'
import {carrerassa,enVano as enCarrerassa} from '../h1/nivel.js'
import {eje,cota,semi,talud,desmonte,inferiores,autopista,desert,ratlla} from './trazas.js'
import {accesos} from './accesos.js'

const suave=(a,b)=>t=>{const f=Math.max(0,Math.min(1,(t-a)/(b-a)));return f*f*(3-2*f)}
const largo=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])

// El Camí de Juvellús es más ancho que los demás, y donde acababa su rampa la tierra del
// terraplén caía sobre los carriles. Sigue unos metros más, hasta el suelo que ya hay.
const alarga={juvellus:{1:{p:[[-1357.9,-1421.7]],cota:[[16,48.1]]},'-1':{p:[[-1294.8,-1382.4]],cota:[[19,45.8],[26.9,45.42]]}}}
// La Parreta del sur sale a una calle más ancha que sus rampas, que llega a 2,5 m de su eje, y el
// borde quedaba en el talud. Pasada la boca, la plataforma coge la calle entera.
const anchas={'parreta-sud':{pasada:17,semi:2.9}}
// Camino de cada paso inferior: la rampa del monte, el cajón y la rampa del mar.
function camino(p){
 const {bocas,fondo,ramas}=accesos[p.id],[A,B]=bocas
 const lado=k=>{
   // La primera rampa y la que la continúa.
   const r=ramas.filter(q=>q.boca===k),t=[...r[0].p],c=[...r[0].cota]
   const sigue=!r[0].muere&&r.find((q,i)=>i&&largo(q.p[0],t.at(-1))<.3)
   if(sigue){const l=c.at(-1)[0];t.push(...sigue.p.slice(1));c.push(...sigue.cota.slice(1).map(([s,y])=>[s+l,y]))}
   const mas=alarga[p.id]?.[k];if(mas){t.push(...mas.p);c.push(...mas.cota)}
   return {p:t.slice(1),cota:c,otras:r.filter((q,i)=>i&&q!==sigue)}
 }
 const monte=lado(1),mar=lado(-1),bajo=trazado([...[...monte.p].reverse(),A,B,...mar.p])
 const sa=trazado([A,...monte.p]).length,sb=sa+largo(A,B),fin=bajo.length
 const filas=[...monte.cota.map(([s,y])=>[sa-s,y]).reverse(),...mar.cota.map(([s,y])=>[sb+s,y])].filter(([s],i,l)=>!i||s>l[i-1][0]+.05)
 const y=perfil(filas),paso=pasoMarco({eje,s0:p.s,cota,semi,talud,a:A,b:B,ancho:p.ancho,fondo})
 // La anchura crece en dos metros para que la tierra no haga un corte.
 const a=anchas[p.id],crece=t=>Math.max(0,Math.min(1,(t-a.pasada)/2)),ancha=(t,h)=>h+(a.semi-h)*crece(t)
 return {...p,paso,bajo,piso:y,fondo,sa,sb,fin,semi:a?s=>ancha(sa-s,p.ancho/2):p.ancho/2,
   otras:[...monte.otras,...mar.otras].map(r=>({...r,...a&&r.boca===1?{semi:s=>ancha(s,r.semi)}:{},eje:trazado(r.p),y:perfil(r.cota)}))}
}
const n340=inferiores.find(p=>p.id==='n340')
export const pasos=inferiores.map(p=>{
 if(p!==n340)return camino(p)
 // Bajo el puente del norte pasa la N-340, con el eje y la rasante de su lote.
 const [a,b]=[ejeNorte2.p[3],ejeNorte2.p[4]],s0=ejeNorte2.project(...a).s,{fondo}=accesos.n340
 return {...p,paso:pasoMarco({eje,s0:p.s,cota,semi,talud,a,b,ancho:p.ancho,fondo}),bajo:trazado([a,b]),piso:s=>cotaNorte2(s+s0),fondo,semi:p.ancho/2,otras:[]}
})
// Lo que retienen las aletas al salir de una boca: el alto del talud de la autopista.
for(const p of pasos){
 const h=p.ancho/2
 // Bajo la plataforma, además, un muro sin límite: noventa metros de más.
 const retiene=(s,k)=>{
   const q=p.bajo.at(s,k*h),d=Math.abs(p.paso.d(...q))
   return Math.max(0,p.paso.tapa(...q)-p.piso(s)+(d<p.fondo+.3?.35:0))+(d<semi+.4?90:0)
 }
 // Cada cuarto de metro, una vez: la altura del terreno lo pregunta sin parar.
 const n=Math.ceil(p.bajo.length*4),tabla=[-1,1].map(k=>Float32Array.from({length:n+1},(_,i)=>retiene(Math.min(i/4,p.bajo.length),k)))
 p.pie=(s,k)=>tabla[k<0?0:1][Math.max(0,Math.min(n,Math.round(s*4)))]
 p.centro=p.paso.at(0,0);p.radio=(p.fondo+p.paso.l)**2
 p.aleta=(s,k)=>{const y=p.pie(s,k);return y>=90?y-90:y}
}
const enBajo=(x,z)=>{for(let i=0;i<pasos.length;i++){const p=pasos[i];if((x-p.centro[0])**2+(z-p.centro[1])**2<p.radio&&Math.abs(p.paso.portal(x,z))<p.ancho/2&&Math.abs(p.paso.d(x,z))<p.fondo+3&&Math.abs(p.paso.s(x,z))<p.paso.l)return true}return false}

// Puentes de carretera por encima de la autopista, con el mismo vano que el de la
// Carrerassa. El tablero y las pilas son estimados; las rampas llegan al relieve
// del juego sin pasar del 8 %.
export const vano=18.5
function superior({id,p,tablero:[i,j],filas,semi:ancho,plataforma,s0,nombre,rampas}){
 const e=trazado(p),y=perfil(filas),[a,b]=[e.at(i),e.at(j)],c=eje.at(s0),r=eje.angle(s0),u=Math.sin(r),v=-Math.cos(r)
 const signo=(b[0]-a[0])*-v+(b[1]-a[1])*u<0?-1:1,portal=(x,z)=>signo*((x-c[0])*-v+(z-c[1])*u)
 const paso={...tramo(...a,...b,ancho,-vano,vano,portal),ancho:ancho+.2}
 const enVano=(x,z)=>Math.abs(portal(x,z))<vano&&Math.abs(paso.d(x,z))<ancho+3
 return {id,eje:e,y,paso,cota:t=>y(i+paso.l/2+t),portal,enVano,semi:ancho,s0,nombre,rampas,
   corredor:{nombre,eje:e,semi:[plataforma,plataforma],talud,alcance:44,cota:y,fuerza:s=>Math.min(suave(0,8)(s),suave(e.length,e.length-10)(s)),
     vale:(x,z)=>!enVano(x,z),muro:(x,z)=>Math.max(0,Math.min(7,(vano+11-Math.abs(portal(x,z)))*.65))}}
}
export const superiores=[
 superior({id:desert,nombre:'Pont de la Carretera del Desert',s0:4214,semi:4.4,plataforma:5.2,tablero:[0,78.12],rampas:[443039779,23986136],
   p:[[-2448.1,630.1],[-2372.2,648.6],[-2332.4,658.2],[-2309.6,664.3],[-2299.4,668],[-2289.8,672.3],[-2281.1,678.8],[-2273.1,686.4]],
   filas:[[0,89.68],[18,89.6],[40,89.3],[64,88.8],[78,87.9],[100,86.2],[120,84.6],[140,83.4],[154,83.1],[168,83.5],[180,84.3],[187,84.8]]}),
 superior({id:ratlla,nombre:'Pont del Camí de la Ratlla',s0:8284,semi:4,plataforma:4.6,tablero:[99.61,169.71],rampas:[24249858,24249862],
   p:[[-2400.5,4528.2],[-2350.1,4576.1],[-2321.5,4585.5],[-2253.2,4601.3],[-2168.5,4622.3],[-2134.6,4634.5],[-2071.9,4661.8]],
   filas:[[0,29.8],[40,30.6],[108,31.1],[133,31],[160,30.6],[180,29.4],[200,27.8],[225,25.8],[250,23.8],[275,21.9],[300,20.3],[318,18.9],[336,17.95],[357,17.45]]})
]
export const obraAP=explanacion([
 {nombre:'AP-7',eje,cota,semi:[semi,semi],talud,desmonte,alcance:64,manda:true,vale:(x,z)=>!enBajo(x,z)},
 {nombre:'N-340 norte',eje:ejeNorte,semi:[6.8,6.8],talud:.8,cota:cotaNorte,fuerza:s=>Math.min(suave(30,75)(s),suave(530,490)(s))},
 {nombre:'N-340 bajo la autopista',eje:ejeNorte2,semi:[6.8,6.8],talud:.8,cota:cotaNorte2,fuerza:s=>Math.min(suave(84,104)(s),suave(286,262)(s))},
 carrerassa,...superiores.map(p=>p.corredor),
 ...pasos.flatMap(p=>[
   {nombre:p.nombre,eje:p.bajo,semi:[p.semi,p.semi],talud:.6,desmonte:.8,cota:p.piso,pie:p.pie},
   ...p.otras.map(r=>({nombre:p.nombre+', acceso',eje:r.eje,semi:[r.semi,r.semi],talud:.5,desmonte:.8,cota:r.y}))
 ])
])
// Sección de la autopista sin los vanos: la cota de lo que va por arriba.
const plataforma=explanacion([{eje,cota,semi:[semi+3,semi+3],manda:true}])
export const cotaAP=(x,z)=>plataforma.nivel(x,z,0)

// Casillas de doce metros a las que llegan las tierras. La altura se pregunta
// miles de veces por cuadro en toda la ciudad: fuera de aquí no cuesta nada.
const L=12,X0=-2640,Z0=-2976,NX=200,NZ=680,trama=new Uint8Array(NX*NZ)
for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++)if(obraAP.cerca(X0+(i+.5)*L,Z0+(j+.5)*L)||obraAP.toca(X0+(i+.5)*L,Z0+(j+.5)*L))trama[i+j*NX]=1
const en=(x,z)=>{const i=Math.floor((x-X0)/L),j=Math.floor((z-Z0)/L);return i>=0&&j>=0&&i<NX&&j<NZ&&trama[i+j*NX]===1}
export const cercaAP=(x,z,r=0)=>en(x,z)||r>0&&(en(x-r,z)||en(x+r,z)||en(x,z-r)||en(x,z+r))

// Pilares redondos de los dos puentes de vigas: una fila a cada lado del camino, bajo cada
// tablero. Vistos en la calle; el número y el sitio exacto son estimados.
export const RP=.38,SEPARA={n340:1.3,juvellus:1.02}
export const filasPilares=p=>[-1,1].flatMap(k=>[-1,1].map(j=>[-4.2,-1.4,1.4,4.2].map(u=>enPaso(p.paso,j*(p.ancho/2-SEPARA[p.id]),k*8.95+u).slice(0,2))))
const estribosAP=p=>p.luz?{estribos:[...(p.paso.estribos||[]),...filasPilares(p).flat().map(([x,z])=>[[x-RP,z-RP],[x+RP,z-RP],[x+RP,z+RP],[x-RP,z+RP]])],aparta:SEPARA[p.id]+RP}:{}
// Tabla para d1/niveles.js: quién va por arriba y quién por debajo en cada cruce.
const caja=(p,m=4)=>{const q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>p.at(i*(p.l/2+m),j*(p.semi+m)));return [Math.min(...q.map(v=>v[0])),Math.max(...q.map(v=>v[0])),Math.min(...q.map(v=>v[1])),Math.max(...q.map(v=>v[1]))]}
const vias=new Set(autopista),nada=new Set()
export const niveles=[
 ...pasos.map(({paso,via,nombre,luz,fondo,id,ancho})=>({...paso,...estribosAP({paso,luz,id,ancho}),ids:vias,pretil:.3,rampas:nada,inferiores:new Set(via?[via]:[]),nombre,caja:caja(paso),
   // Entre defensa y defensa. En un puente de vigas tampoco se pisa el hueco de la mediana.
   bandas:luz?[[-14.6,-3.4],[3.4,14.6]]:[[-fondo,-14.33],[-14.07,-2.83],[-2.57,2.57],[2.83,14.07],[14.33,fondo]]})),
 ...superiores.map(({paso,id,cota,nombre,rampas})=>({...paso,ids:new Set([id]),id,cota,pretil:.36,rampas:new Set(rampas),inferiores:vias,nombre,caja:caja(paso)}))
]
// Fondo de la sierra lejana: no asoma dentro de una trinchera ni de un paso inferior. Sus
// triángulos son de cincuenta metros: se bajan los vértices que rodean cada cajón.
const suelos=pasos.map(p=>({centro:p.centro,r:(p.fondo+72)**2,y:Math.min(p.piso(p.sa??0),p.piso(p.sb??p.bajo.length))}))
export const bajoSierra=(x,z,h)=>{
 if(!cercaAP(x,z,24))return h
 const q=eje.project(x,z)
 if(q.d<76)h=Math.min(h,cota(q.s))
 for(const {centro:c,r,y} of suelos)if((x-c[0])**2+(z-c[1])**2<r)h=Math.min(h,y+4)
 return h
}
// Malla del terreno. Fina junto a los pasos y en las rampas de los puentes; a doble
// paso, el borde de la autopista. Más allá basta la rejilla general de seis metros.
const recta=(x,z)=>{for(const {centro:c,radio:r} of redondeles)if((x-c[0])**2+(z-c[1])**2<r)return false;return true}
const redondeles=pasos.map(p=>({centro:p.centro,radio:(p.fondo+16)**2}))
export const enMedia=(x,z)=>{
 if(!en(x,z)||!recta(x,z))return false
 const r=obraAP.cerca(x,z)
 return !!r&&r.every(h=>h.c.nombre==='AP-7'||h.e>7.5)
}
export const enFina=(x,z,natural)=>{
 if(obraAP.cerca(x,z)?.some(h=>h.c.nombre==='AP-7'?h.e<4.6||!recta(x,z)&&h.e<9:h.e<7.5))return true
 // El pie del terraplén: celdas en las que solo parte de las esquinas se ha movido.
 let n=0
 for(const i of [-3,3])for(const j of [-3,3]){const h=natural(x+i,z+j);n+=Math.abs(obraAP.nivel(x+i,z+j,h)-h)>.05}
 return n>0&&n<4
}
// Ni pinos ni matas en la plataforma y su primer metro de tierra.
export const enPlataforma=(x,z,m=1)=>en(x,z)&&!!plataforma.cerca(x,z)?.some(h=>h.e<m-3)
// Bajo la autopista y entre sus aletas no hay farolas.
export const enPasoAP=(x,z)=>en(x,z)&&pasos.some(p=>Math.abs(p.paso.d(x,z))<p.fondo+12&&Math.abs(p.paso.portal(x,z))<p.ancho/2+1.5)
