import {muro} from './cierres.js'
import {abreBocas} from '../lote.js'
import {perfiles as c6} from '../c6/secciones.js'
import {viaVerde} from '../viaVerde.js'

// Desde la Vía Verde hasta la entrada de Baladres al paseo.
// Las referencias V1–V42 se leen en docs/fidelidad/viario/c7/calle.md.
export const limites=[[-720,180,-1440,-1260]]
export const enC7=(x,z)=>x>=-720&&x<180&&z>=-1440&&z< -1260
const compartidas=[24030582,24031178,24883526,24883584,443035435,
 71810126,866472330,1231576550,1553629396]
export const perfiles=new Map([
 ...compartidas.map(id=>[id,c6.get(id)]),
 [1231576551,[6.18,0,8.35,'b1']],
 // Entorno de la urbanización. El ancho rodado deja fuera el cordón.
 [24031272,[3.02,4.07,2.52,'b1']],
 [71810130,[2.91,4.05,2.43,'b1']],
 [24031273,[2.85,4.08,2.43,'b1']],
 [24031274,[2.96,4.23,2.46,'b1']],
 [24031303,[3.01,2.46,4.18,'b1']],
 [24031305,[3.16,2.67,4.12,'b1']],
 [24031413,[3.12,4.49,2.54,'b1']],
 [519116966,[3.1,4.18,2.58,'b1']],
 [24031212,[3.63,4.92,3.04,'b1']],
 [519116965,[5.45,3.95,4.03,'b1']],
 // Pasos de acceso entre tapias. No se añaden aceras inexistentes.
 [24883527,[2.98,0,0,'b1-ras']],
 [24883597,[2.91,0,0,'b1-ras']],
 [356914243,[3.06,0,0,'b1-ras']],
 // Tramos de Baladres, en orden desde el paseo hasta Barcelona.
 [24030906,[3.67,5.92,3.71,'b1']],
 [24030904,[3.87,5.41,3.76,'b1']],
 [498387451,[6.14,4.43,4.64,'b1']]
])
export const acceso=new Set([24031178,1231576551,1553629396,24031272,24883526,
 24883527,24883584,24883597,356914243,24030906])
export const guiadas=new Set(perfiles.keys())
export const sustituidas=new Set([...viaVerde,24883678,71810110,71810137,586081066,1282019304])
export const pasos=[
 [443035435,-718.1],[866472330,-1343.7],[866472330,-1419.2],[498387451,-239.1]
]
// Tangencias, control de la curva y punto interior de cada bocacalle.
// En PNOA se distinguen los tres retornos del lado de los chalés.
export const chaflanes=[
 [[519116966,-523.64,1],[24031273,-527.18,1],[-527.62,-1389.34],[-531.18,-1389.41]],
 [[519116966,-570.36,1],[71810130,-571.88,1],[-574.36,-1400.45],[-575.41,-1401.61]],
 [[24031212,-483.66,1],[24031274,-485.29,1],[-487.13,-1375.81],[-489.41,-1375.51]],
 [[498387451,-236.3,1],[866472330,-1415.19,1],[-239.38,-1409.89],[-241,-1409.31]]
]
const abre=abreBocas(perfiles,enC7)
export function bocas(runs,map,borde,fondo){
 abre(runs,map,borde,fondo)
 // Paso de la Rambla en el quiebro de Vistabella. Los otros dos
 // pasajes son exclusivamente peatonales y tienen rebaje, sin cebra.
 for(const [id,n,k,ancho] of [[24031305,-1411.4,-1,3.27],[24031273,-495.7,-1,2.1],
   [24031273,-490.2,1,2.1],[24031274,-462.8,-1,2.1],[866472330,-1403.4,-1,3.23]]){
   const r=runs.get(id)
   r.cuts.push({s:r.chain(n),k,width:ancho})
 }
 // Abrir el trasdós en los encuentros oblicuos. A cada lado se mide
 // la intersección con el borde de la calzada que llega.
 const alto=runs.get(519116966)
 alto.openings.push({k:-1,lo:4.15,hi:12.01})
 runs.get(24031273).openings.push({k:0,lo:0,hi:4.29})
 const av=runs.get(866472330)
 av.openings.push({k:1,lo:108.74,hi:113.17},{k:-1,lo:39.94,hi:44.73})
 // Las dos aceras terminan contra el muro. Rebaje de desagüe en su base.
 const e=runs.get(24031178),fin=e.chain(muro[1])
 // En proyección sobre el eje, el cierre llega primero a la
 // izquierda y al cabo de algo más de un metro a la derecha.
 e.openings.push({k:-1,lo:fin-.67,hi:fin+.53},{k:1,lo:fin+.23,hi:fin+1.64})
 // La acera recta termina al empezar la curva del bordillo.
 for(const [[a,x,k],[b,y,j]] of chaflanes){
   const u=runs.get(a),v=runs.get(b)
   u.openings.push({k,lo:u.chain(x),hi:b===24031273?48.64:u.length})
   v.openings.push({k:j,lo:b===866472330?178.72:0,hi:v.chain(y)})
 }
 e.openings.push({k:1,lo:e.length-10.83,hi:e.length})
 av.openings.push({k:-1,lo:108.12,hi:114.56})
 const mar=runs.get(24030906)
 mar.openings.push({k:0,lo:0,hi:4.39})
}
const fila=(id,k,a,b,w=1.94)=>[id,k,a,b,w,'unpainted']
export const aparcamiento=[
 fila(24031178,1,-1260,-1278.7,2.01),fila(24031178,1,-1289,-1330.3,2.01),
 // Dos plazas transversales al fondo de Ràdio Castelló (solo desde el norte).
 [24031178,-1,-1372,-1365.2,4.67,'across'],
 fila(24031272,-1,-594.9,-585.3,1.87),
 // Las primeras bocas quedan despejadas hasta los vados (PNOA).
 [71810130,-1,-573.7,-568.72,1.91,'existing'],fila(71810130,-1,-568.72,-543.8,1.91),
 fila(24031273,-1,-530.2,-502.7,1.93),
 [24031274,-1,-486.9,-481.06,1.93,'existing'],fila(24031274,-1,-481.06,-470.4,1.93),fila(24031274,-1,-457.9,-443.7,1.9),
 fila(24031413,-1,-423.1,-392.1),fila(24031413,-1,-375.9,-354.1),
 fila(24031303,1,-1371.3,-1411.9,1.93),
 fila(24031305,1,-1370,-1403,1.93),
 fila(24031212,-1,-358.2,-380.7,1.97),fila(24031212,-1,-397.5,-477,1.97),
 fila(519116966,-1,-504.4,-528.8,1.92),fila(519116966,-1,-541.53,-561.1,1.92),
 // Reserva junto a la farmacia, antes del semáforo.
 [866472330,-1,-1370,-1380,2.19,'existing'],
 ...[-1,1].flatMap(k=>[[24030582,k,-1260,k<0?-1282:-1275,1.93,'existing'],fila(24030582,k,k<0?-1282:-1275,-1302,1.93),
   [24030582,k,-1302,-1322,1.93,'existing'],fila(24030582,k,-1322,-1351,1.93),
   fila(24030582,k,-1357,-1381.89,1.93),[24030582,k,-1381.89,-1396,1.93,'existing']]),
 fila(24030904,-1,-142.22,-162.43,2),[24030904,-1,-162.43,-169.37,2,'existing'],
 fila(24030904,-1,-169.37,-195.4,2),fila(24030904,-1,-202.7,-211.46,2),
 [24030906,-1,-54.4,-88.32,2.16,'pmr']
]
export const ensanches=[
 [443035435,-1,-680,-720,.69],[443035435,1,-680,-720,.69],
 // Proyección de los dos rebajes sobre el ensanche de Baladres.
 [498387451,-1,-238.11,-242.23,.6],
 [498387451,1,-236.31,-241.17,2.17],
 [519116966,-1,-492,-501.6,1.82],
 [24031178,1,-1378.41,-1370.15,3.54],
 [24031212,1,-492,-486.2,1.37],
 [24031274,1,-492,-486.62,1.32],
 [24031273,1,-535,-530.38,.83],
 [71810130,1,-578.4,-573.43,1.12],
 [519116966,1,-578.4,-572.91,.88]
]
export const aceras=[
 // Los dos estrechamientos de Conde Bau quedan detrás del cordón.
 [24030582,-1,(r,s)=>s>14.85&&s<39?4.53:r.left],
 [24030582,1,(r,s)=>s>93.5&&s<135.1?4.73:r.right],
 [866472330,-1,(r,s)=>r.at(s)[1]<-1368&&r.at(s)[1]>-1381?6.86:6.18],
 [24031178,-1,(r,s)=>2.88+Math.max(0,Math.min(3.92,-1353-r.at(s)[1]))],
 [24031178,1,(r,s)=>r.at(s)[1]< -1354?2.45:5.08],
 [24030906,-1,(r,s)=>s<51?5.92:4.33],
 [24030906,1,(r,s)=>s<51?3.71:4.48]
]
