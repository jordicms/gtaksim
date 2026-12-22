import {abreBocas} from '../lote.js'
import {fondo,solo,cordon,filas} from '../tablas.js'
import {perfiles as enD6} from '../d6/secciones.js'

// Matilde Salvador, El Cid, Felip II, Eivissa y las calles que bajan hacia les
// Barraques. Lecturas sobre la ortofoto del PNOA (vuelo 2024-07, ±0,5 m) y
// vistas de calle. El trasdós cede ante las vallas que ya dibuja el juego.
// Ver docs/fidelidad/viario/e1.
export const ferro=145411797,senda=827671953,matilde=24035710,xarq=24035711,jordi=24035712,
 tarrega=24035713,tarregaSur=692021814,eivissa=24018934,eivissaMar=24035714,cid=586081032,felip=586081033,
 jaumeNorte=467797014,jaumeCuna=1017310420,jaumeGiro=467797011,jaumeSur=467797013

// Ferrocarril cruza X = −720 en oblicuo y Eivissa cruza Z = 1440. Los dos se
// resuelven aquí, con la senda hasta que se aparta bajo Gimeno Tomás. La franja
// del Faro, hasta Z 1272, es de D6.
export const limites=[[-735,-407,1260,1440],[-407,-156.4,1272,1440],[-156.4,0,1260,1440],[-760,-735,1415,1440],[-262,-170,1440,1452]]
export const enteras=new Set([eivissaMar])
export const enE1=(x,z)=>limites.some(([a,b,c,d])=>x>=a&&x<b&&z>=c&&z<d)

export const deD6=[jaumeNorte,ferro]
export const perfiles=new Map([
 [ferro,enD6.get(ferro)],[jaumeNorte,enD6.get(jaumeNorte)],
 // De dos carriles a tres: el central es para girar a la izquierda.
 [jaumeCuna,[8.4,7.7,6.9,'b1']],[jaumeGiro,[10.2,7.7,6.9,'b1']],[jaumeSur,[10.2,7.7,6.9,'b1']],
 [matilde,[5.2,3.85,3.83,'b1']],[xarq,[4.2,4,3.9,'b1']],[jordi,[4.8,4.95,2.95,'b1']],
 [tarrega,[4.4,3.6,4.9,'b1']],[tarregaSur,[5.6,3.85,4,'b1']],[eivissa,[5.4,4.35,3.6,'b1']],
 [eivissaMar,[5.2,5.4,4.3,'b1']],[felip,[4,2.9,0,'b1']],
 // Calle residencial: adoquín gris entre dos bandas rojizas a ras.
 [cid,[2.8,3.9,3.65,'b1-ras']]
])
export const ensanches=[
 [ferro,1,1259.5,1266,1.4],[ferro,1,1266.05,1400,1.2],[ferro,1,1400.05,1440.5,1.6],
 [jaumeNorte,-1,1355.5,1346,.5],[jaumeNorte,1,1355.5,1346,.5],
 [jaumeCuna,-1,1378.5,1367,.45],[jaumeCuna,1,1378.5,1367,.45],
 [matilde,-1,-713,-669,.5],[matilde,-1,-661,-626,.5],[matilde,-1,-619,-574.5,.5],
[matilde,-1,-555.95,-412,.35],
 [xarq,1,1440.5,1298,1.2],[jordi,-1,1440.5,1308,1.2],[tarrega,1,1412,1320,1.8],
 [eivissa,-1,-413,-516,.3],
 [eivissaMar,-1,-416,-295,1.9],[eivissaMar,-1,-294.95,-255,1.1],[eivissaMar,-1,-254.95,-175,1.6],
 [eivissaMar,1,-416,-262,.75],[eivissaMar,1,-261.95,-175,.9],
 [felip,1,-168,-414,.65]
]
export const guiadas=new Set(perfiles.keys())
export const acceso=new Set()
export const sustituidas=new Set([senda])

export const pasos=[[matilde,-424.5],[eivissa,-427.5],[jaumeSur,1431]]
const fila=filas(perfiles)
// En Matilde queda libre el frente de Xarq: el giro de salida lo barre.
export const aparcamiento=[
 cordon(jaumeNorte,-1,1302,1287),cordon(jaumeNorte,-1,1275,1261.5),
 cordon(jaumeNorte,1,1322,1307),
 fila(matilde,-1,-691,-679,3.1),fila(matilde,-1,-657,-644.5,3.1),fila(matilde,-1,-636,-624,3.1),
 fila(matilde,-1,-618.5,-582,3.1),fila(matilde,-1,-543,-502.5,2.95),fila(matilde,-1,-483,-436,2.95),
 fila(xarq,1,1427,1409,3.3),fila(xarq,1,1393,1386.5,3.3),fila(xarq,1,1381,1368,3.3),
 fila(xarq,1,1344,1331,3.3),fila(xarq,1,1324,1316,3.3),
 fila(jordi,-1,1363,1337,3.6),fila(jordi,-1,1329,1317,3.6),
 fila(eivissaMar,-1,-395,-382,4.5),fila(eivissaMar,-1,-370,-344,4.5),fila(eivissaMar,-1,-337.5,-329,4.5),
 fila(eivissaMar,-1,-304,-296,4.5),fila(eivissaMar,-1,-241,-232,4.2),fila(eivissaMar,-1,-222,-187,4.2),
 fila(eivissaMar,1,-402,-392,3.35),fila(eivissaMar,1,-377,-358,3.35),fila(eivissaMar,1,-344,-317,3.35),
 fila(eivissaMar,1,-309,-300,3.35),fila(eivissaMar,1,-261,-254,3.5),fila(eivissaMar,1,-249,-229,3.5),
 fila(eivissaMar,1,-214,-189,3.5),
 fila(felip,1,-180,-209,2.65),fila(felip,1,-230,-241,2.65),fila(felip,1,-254,-262,2.65),
 fila(felip,1,-281,-289,2.65),fila(felip,1,-300,-321,2.65),fila(felip,1,-333,-342,2.65),
 fila(felip,1,-378,-389,2.65)
]
export const aceras=[
 // Ferrocarril: acera estrecha ante las villas y más ancha junto al solar.
 [ferro,1,solo(1261.5,1450,fondo([1262,3.6],[1266,3.35],[1280,3.35],[1284,3.6],[1297,3.6],[1318,3.45],[1348,3.45],[1362,3.6],[1396,3.65],[1401,4.4]))],
 [jaumeNorte,-1,()=>7.8],[jaumeNorte,1,fondo([1260,6.85],[1355,6.9])],
 [matilde,-1,fondo([-712,3.4],[-684,3.4],[-681,3.85],[-556,3.85],[-552,5.4],[-413,5.4])],
 [matilde,1,fondo([-712,3.4],[-684,3.4],[-681,3.83],[-413,3.9])],
 [xarq,1,fondo([1299,3.7],[1381,3.7],[1386,3.9])],
 [jordi,1,fondo([1309,3.4],[1367,3.4],[1372,2.95],[1440,2.95])],
 [eivissaMar,-1,fondo([-415,5.65],[-368,5.55],[-333,5.4],[-296,5.15],[-291,4.3],[-262,4.45],[-250,4.9],[-176,5])],
 [eivissaMar,1,fondo([-415,4.1],[-390,4.15],[-352,4.4],[-333,4.5],[-296,4.4],[-262,4.7],[-176,4.9])],
 [felip,-1,fondo([-413,3.15],[-300,3.1],[-290,2.9],[-169,2.9])],
 [cid,-1,fondo([-411,3.9],[-383,3.95],[-352,4.1],[-162,4])],
 [cid,1,fondo([-411,3.75],[-345,3.7],[-338,3.6],[-330,3.75],[-162,3.75])]
]
const abre=abreBocas(perfiles,enE1)
export function bocas(runs,map,borde,trasdos){
 abre(runs,map,borde,trasdos)
 // terrersRoad.js ya pavimenta la acera de Ferrandis hasta sus cerramientos.
 for(const [id,x] of [[cid,-168.6],[eivissaMar,-183],[felip,-175.6]]){
   const r=runs.get(id),s=r.chain(x)
   r.openings.push(s<r.length/2?{k:0,lo:0,hi:s}:{k:0,lo:s,hi:r.length})
 }
 // Tres pasajes entre villas que el mapa trae como edificios. Asoman hasta
 // 2,4 m del eje y dejan ahí una salida, no una acera.
 for(const [lo,hi] of [[-669,-661],[-626,-619],[-574.5,-566]]){
   const r=runs.get(matilde)
   r.openings.push({k:-1,lo:r.chain(lo),hi:r.chain(hi)})
 }
 // La avenida cambia de identificador sin que haya cruce.
 const seguida=(u,v)=>{
   const [a,b]=[runs.get(u),runs.get(v)]
   a.openings=a.openings.filter(o=>o.k||o.lo>.01)
   b.openings=b.openings.filter(o=>o.k||o.hi<b.length-.01)
 }
 seguida(jaumeCuna,jaumeGiro)
}
