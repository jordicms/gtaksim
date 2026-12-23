import {abreBocas} from '../lote.js'
import {fondo,filas} from '../tablas.js'
import {perfiles as enE1} from '../e1/secciones.js'

// Gimeno Tomás, les Barraques, Azahar, Astoria y el tramo de la Gran Avinguda
// que las une. Lecturas sobre la ortofoto del PNOA (vuelo 2024-07, ±0,5 m).
// Ver docs/fidelidad/viario/e2.
export const ferro=145411797,senda=827671953,pista=878923039,xarq=24035711,jordi=24035712,tarregaSur=692021814,
 jaume=467797010,jaumeSur=467797013,gimeno=586081262,gimenoPuente=23945574,gimenoCurva=101972181,
 gimenoRecta=101972176,gimenoPinos=586081264,barraques=37524038,barraquesMar=24018937,callejon=24884088,
 azahar=24035715,astoria=586081265,astoriaMar=24018935

// Severo Ochoa y Gimeno Tomás a levante de X −710 empiezan en Z 1608 y se
// resuelven con el lote siguiente, como la avenida desde Z 1608. Eivissa entera es
// de E1, con su franja hasta Z 1452.
export const limites=[[-900,-760,1260,1620],[-760,-735,1440,1620],[-735,-710,1440,1607.4],[-710,-600,1440,1606],[-600,-462,1440,1620],[-462,-424,1440,1608.4],[-424,-262,1440,1620],[-262,-180,1452,1620],[-760,-735,1260,1415]]
// El límite con E3 cae a 10 cm del cruce de Severo Ochoa. Partir ahí la vía
// dejaba un trozo sin sección que echaba el coche a un lado y cerraba el cruce.
export const enteras=new Set([gimenoPinos])
export const enE2=(x,z)=>limites.some(([a,b,c,d])=>x>=a&&x<b&&z>=c&&z<d)

export const deE1=[ferro,xarq,jordi,tarregaSur,jaumeSur]
export const perfiles=new Map([
 ...deE1.map(id=>[id,enE1.get(id)]),
 [jaume,[10.6,7.6,7.1,'b1']],
 // Doble sentido junto al campo de fútbol y un solo carril desde el puente.
 [gimeno,[8.8,5.4,5.4,'b1']],[gimenoPuente,[4.2,2.75,4.5,'b1']],[gimenoCurva,[4.2,2.75,4.1,'b1']],
 [gimenoRecta,[4,2.75,5.5,'b1']],[gimenoPinos,[5.2,2.9,4.4,'b1']],
 [barraques,[5.6,4.15,3.9,'b1']],[barraquesMar,[4.4,2.95,3.2,'b1']],
 // El callejón apura la tapia de poniente.
 [callejon,[3.7,1.85,3.35,'b1']],[azahar,[3.2,2.85,3.05,'b1-ras']],
 [astoria,[4.8,3,7.5,'b1']],[astoriaMar,[6.8,4.3,3.8,'b1']]
])
export const ensanches=[
 [ferro,1,1439.5,1464,1.6],[xarq,1,1439.5,1475,1.2],[jordi,-1,1439.5,1490,1.2],
 [gimenoPuente,1,-845.5,-833,.5],[gimenoPuente,-1,-845.5,-833,.7],
 // La calzada se estrecha poco a poco hasta el puente.
 ...[-833,-831.5,-830,-828.5,-827].flatMap((x,i)=>[[1,.5],[-1,.7]].map(([k,w])=>[gimenoPuente,k,x,x+1.5,+(w*(5-i)/6).toFixed(2)])),
 [gimenoRecta,-1,1451,1456,.35],[gimenoRecta,-1,1456.05,1461,.7],[gimenoRecta,-1,1461.05,1466,1.1],[gimenoRecta,-1,1466.05,1550,1.45],
 [azahar,-1,-500.5,-420,.8],[astoria,1,1438,1508,1.5],[barraquesMar,1,-423.5,-190,.5],[callejon,1,1549,1621,.95]
]
export const guiadas=new Set(perfiles.keys())
// Azahar es un fondo de saco: solo entra quien va a una de sus casas.
export const acceso=new Set([azahar,1209620058,1209620059,1209620060,1218080111,1218595108,562037967])
export const sustituidas=new Set([senda,pista])

export const pasos=[[jaume,1526.5],[barraques,-436.5],[barraquesMar,-196],[gimenoPinos,1564.5]]
const fila=filas(perfiles)
export const aparcamiento=[
 fila(xarq,1,1459,1443.5,3.3),fila(jordi,-1,1484,1453,3.6),
 fila(tarregaSur,1,1456,1463,2.8),
 fila(jaume,-1,1606,1596,5.3),fila(jaume,-1,1571,1559,5.3),fila(jaume,-1,1556,1549.5,5.3),fila(jaume,-1,1522,1510.5,5.3),
 fila(jaume,1,1583,1572,5.3),fila(jaume,1,1568,1561.5,5.3),fila(jaume,1,1522,1510.5,5.3),fila(jaume,1,1504,1498.5,5.3),
 fila(barraques,1,-440,-477.5,2.8),fila(barraques,1,-549,-570,2.75),fila(barraques,1,-581,-589,2.75),
 fila(barraques,1,-596,-603.5,2.75),fila(barraques,1,-653,-660.5,2.75),
 fila(barraquesMar,1,-207,-229,2.7),fila(barraquesMar,1,-238,-246,2.7),fila(barraquesMar,1,-261.5,-273,2.7),
 fila(barraquesMar,1,-280.5,-287,2.7),fila(barraquesMar,1,-337,-344,2.7),fila(barraquesMar,1,-377.5,-411.5,2.7),
 fila(callejon,1,1558,1564.5,2.8),fila(callejon,1,1580,1591,2.8),fila(callejon,1,1613,1619.5,2.8),
 fila(astoria,1,1446,1452,3.9),fila(astoria,1,1455.5,1462,3.9),fila(astoria,1,1475,1485,3.9),
 fila(astoriaMar,-1,-248,-241.5,3.4),fila(astoriaMar,-1,-224,-218,3.4),fila(astoriaMar,-1,-198,-192,3.4),
 fila(astoriaMar,1,-262,-256,3.4),fila(astoriaMar,1,-203,-197,3.4)
]
export const aceras=[
 [ferro,1,()=>4.4],
 [gimenoRecta,1,fondo([1444,3.95],[1449,3.8],[1451,4.2],[1455,4.6],[1463,5.4],[1470,5.6],[1500,5.4],[1527,5.2],[1562,4.7])],
 [jaumeSur,-1,fondo([1440,7.7],[1461,7.7],[1467,7.35])],[jaumeSur,1,()=>6.9],
 [jaume,-1,fondo([1468,7.3],[1493,7.25],[1500,7.5],[1546,7.5],[1555,7.2],[1573,7.55],[1583,7.35],[1607,7.6])],
 [jaume,1,fondo([1468,7.1],[1546,7],[1573,7.1],[1580,6.8],[1584,7.1],[1607,7.1])],
 [barraques,-1,fondo([-706,4.3],[-691,4.15],[-656,4.15],[-630,4.1],[-605,4],[-546,3.95],[-540,4.15],[-498,4.25],[-425,4.35])],
 // Delante de la plaza, la acera se abre hasta las villas.
 [barraques,1,fondo([-706,3.9],[-659,3.85],[-651,3.65],[-639,3.7],[-616,3.85],[-613,3.85],[-607.9,3.9],[-607.8,6.9],[-546,6.9],[-545.9,3.9],[-529,3.8],[-514,3.9],[-425,3.9])],
 [barraquesMar,-1,fondo([-421,2.95],[-261,2.95],[-256,2.7],[-248,2.7],[-242,2.7],[-239,2.95],[-192,2.95])],
 [barraquesMar,1,fondo([-421,3.2],[-254,3.2],[-251,2.7],[-245,2.7],[-242,3.2],[-192,3.2])],
 [callejon,1,()=>3.35],[azahar,-1,fondo([-499,2.85],[-458,2.85],[-455,2.45],[-450,2.45],[-447,2.85],[-422,2.85])],
 [tarregaSur,1,fondo([1440,4],[1465,4.3],[1488,4.5],[1509,4.5])],
 [astoria,1,fondo([1440,7.5],[1446,7.5],[1449,4.8],[1506,5.45])],
 [astoriaMar,1,fondo([-275,3.75],[-272,3.55],[-250,3.75],[-186,3.8])]
]
const abre=abreBocas(perfiles,enE2)
export function bocas(runs,map,borde,trasdos){
 abre(runs,map,borde,trasdos)
 for(const [id,x] of [[barraquesMar,-197.5],[astoriaMar,-190.2]]){
   const r=runs.get(id),s=r.chain(x)
   r.openings.push(s<r.length/2?{k:0,lo:0,hi:s}:{k:0,lo:s,hi:r.length})
 }
 // Gimeno Tomás y la avenida cambian de identificador sin que haya cruce.
 runs.get(jaume).openings=runs.get(jaume).openings.filter(o=>o.k||o.lo>.01)
 for(const cadena of [[gimeno,gimenoPuente,gimenoCurva,gimenoRecta,gimenoPinos],[jaume,jaumeSur]])
   for(let i=1;i<cadena.length;i++){
     const [a,b]=[runs.get(cadena[i-1]),runs.get(cadena[i])]
     a.openings=a.openings.filter(o=>o.k||o.hi<a.length-.01)
     b.openings=b.openings.filter(o=>o.k||o.lo>.01)
   }
}
