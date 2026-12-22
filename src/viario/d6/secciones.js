import {abreBocas} from '../lote.js'
import {perfiles as enD2} from '../d2/secciones.js'

// Els Terrers, Vallet Chornet, el Faro y las llegadas de Vives, Sufera,
// Albacete, Jaume I y Ferrocarril. Lecturas sobre la ortofoto del PNOA (vuelo
// 2024-07, ±0,5 m) y vistas de calle fechadas. El trasdós cede ante las vallas
// que ya dibuja el juego. Ver docs/fidelidad/viario/d6.
export const terrers=24035045,terrersOeste=24035427,vallet=24018929,faro=586081031,
 jaumeNorte=545878488,jaume=1017310421,jaumeSur=467797014,vives=24018718,sufera=24018719,
 albacete=1551509162,albaceteFin=586081269,enlace=586081267,ferro=145411797,senda=827671953

// El Faro cruza Z = 1260 en oblicuo. Se resuelve entero aquí.
export const limites=[[-720,180,1080,1260],[0,180,900,1080],[-407,-156.4,1259.9,1272]]
export const enteras=new Set([faro])
export const enD6=(x,z)=>limites.some(([a,b,c,d])=>x>=a&&x<b&&z>=c&&z<d)

export const deD2=[jaumeNorte,vives,sufera,albacete,ferro]
export const perfiles=new Map([
 ...deD2.map(id=>[id,enD2.get(id)]),
 [jaume,enD2.get(jaumeNorte)],[jaumeSur,enD2.get(jaumeNorte)],
 [terrers,[4.8,3.4,4.2,'b1']],[terrersOeste,[7,4.2,6.2,'b1']],
 // Calles residenciales: una banda de asfalto y losa rojiza a ras hasta las tapias.
 [vallet,[2.5,3.6,4.1,'b1-ras']],[faro,[2.4,3.5,3.3,'b1-ras']],
 [albaceteFin,[4.8,0,3.4,'b1']],[enlace,[4.8,0,3.4,'b1']]
])
export const ensanches=[
 [terrers,1,-150,-404,.8],[terrersOeste,1,-452,-410,.4],
 [vives,1,1082,1160,1.1],[vives,-1,1082,1160,.1],
 [sufera,1,1082,1112,.7],[sufera,1,1112.05,1158,.35],
 [albacete,1,1083,1113.4,.8],[albacete,-1,1083,1113.4,.65],
 // Ferrocarril: banda de aparcamiento a levante, más estrecha donde la tapia avanza.
 [ferro,1,1079,1121,3],[ferro,1,1121.05,1150,2.45],[ferro,1,1150.05,1218,3],
 [ferro,1,1218.05,1238,1.9],[ferro,1,1238.05,1260.5,1.4],
 [faro,-1,-158,-410,.6]
]
export const guiadas=new Set(perfiles.keys())
export const acceso=new Set()
export const sustituidas=new Set([senda])

export const pasos=[[jaumeSur,1222.6]]
const cordon=(id,k,a,b,w=2.1)=>[id,k,a,b,w,'parallel',0]
const fila=(id,k,a,b,borde,w=1.9)=>[id,k,a,b,w,'unpainted',+(borde-perfiles.get(id)[0]/2-w).toFixed(2)]
export const aparcamiento=[
 cordon(jaume,-1,1206.5,1176),cordon(jaume,-1,1139.5,1097),
 cordon(jaume,1,1207.5,1176),cordon(jaume,1,1145,1097),
 cordon(jaumeSur,-1,1258,1238),
 fila(terrers,1,-158.5,-300,3.2),fila(terrers,1,-323.5,-355.5,3.2),
 fila(terrersOeste,-1,-447.5,-441.5,3.4),
 fila(vives,1,1093,1098,2.55),fila(vives,1,1107,1117,2.55),fila(vives,1,1138,1151.5,2.55),
 // Fila de Ferrocarril, con hueco delante de los dos accesos.
 fila(ferro,1,1190,1160.5,4.15),fila(ferro,1,1153.5,1131,4.15)
]
const tabla=(p,n)=>{
 if(n<=p[0][0])return p[0][1]
 for(let i=1;i<p.length;i++)if(n<=p[i][0]){
   const [a,u]=p[i-1],[b,v]=p[i]
   return u+(v-u)*(n-a)/(b-a)
 }
 return p.at(-1)[1]
}
const fondo=(...p)=>(r,s)=>tabla(p,r.at(s)[r.axis])
const solo=(a,b,f)=>(r,s)=>{const n=r.at(s)[r.axis];return n<a||n>b?0:f(r,s)}
export const aceras=[
 [jaumeNorte,-1,fondo([1080,6.95],[1086,7.15],[1095,7.2])],[jaumeNorte,1,()=>7.02],
 [jaume,-1,fondo([1094,7.2],[1115,7.25],[1150,7.35],[1212,7.4])],
 [jaume,1,fondo([1094,7.02],[1130,6.95],[1150,6.8],[1170,6.95],[1212,6.9])],
 [jaumeSur,-1,fondo([1211,7.4],[1218,7.8],[1260,7.8])],[jaumeSur,1,fondo([1211,6.9],[1260,6.85])],
 // Las tapias del norte y del sur entran y salen unos decímetros.
 [terrers,-1,fondo([-408,3.8],[-343,3.8],[-340,3.65],[-312,3.6],[-300,3.2],[-240,3.2],[-146,3.2])],
 [terrers,1,fondo([-408,4.1],[-380,4.1],[-377,4.9],[-370,4.9],[-359,3.85],[-335,3.8],[-322,3.72],[-307,4.05],[-247,4.1],[-216,3.85],[-198,3.7],[-156,4.05])],
 [terrersOeste,-1,fondo([-453,4],[-420,4.2])],[terrersOeste,1,()=>6.2],
 [vallet,-1,fondo([-410,3.75],[-357,3.7],[-339,3.5],[-318,3.45],[-300,3.8],[-195,3.7],[-151,3.7])],
 [vallet,1,fondo([-410,3.95],[-372,4],[-333,4.12],[-276,4.28],[-165,4.45],[-151,4.4])],
 [faro,-1,fondo([-411,3.6],[-335,3.2],[-326,3.6],[-305,3.6],[-209,3.6],[-157,3.7])],
 [faro,1,fondo([-411,3.4],[-263,3.4],[-212,3.6],[-157,3.55])],
 [vives,-1,fondo([1080,2.7],[1087,2.7],[1092,2.6],[1118,2.15],[1124,2.1],[1163,2.4])],
 [vives,1,fondo([1080,2.95],[1086,3.05],[1118,3.35],[1163,3.6])],
 [sufera,-1,fondo([1080,2.75],[1086,3.4],[1161,3.5])],
 [sufera,1,(r,s)=>{const z=r.at(s)[1];return z<1083?2.75:z<1097?3.1:z<1113?3.7:0}],
 [albacete,-1,fondo([1080,3.85],[1088,3.6],[1113,3.6])],[albacete,1,fondo([1080,3.1],[1086,3.6],[1113,3.6])],
 [ferro,1,solo(1087,1119,fondo([1087,5.4],[1119,5.4]))]
]

const abre=abreBocas(perfiles,enD6)
export function bocas(runs,map,borde,trasdos){
 abre(runs,map,borde,trasdos)
 // terrersRoad.js ya pavimenta la acera de Ferrandis hasta sus cerramientos.
 for(const [id,x] of [[terrers,-154.2],[vallet,-159.4],[faro,-163.4]]){
   const r=runs.get(id)
   r.openings.push({k:0,lo:0,hi:r.chain(x)})
 }
 // Albacete y Jaume I cambian de identificador sin que haya cruce.
 const seguida=(u,v)=>{
   const [a,b]=[runs.get(u),runs.get(v)]
   a.openings=a.openings.filter(o=>o.k||o.hi<a.length-.01)
   b.openings=b.openings.filter(o=>o.k||o.lo>.01)
 }
 seguida(albacete,albaceteFin);seguida(albaceteFin,enlace);seguida(jaume,jaumeNorte)
}
