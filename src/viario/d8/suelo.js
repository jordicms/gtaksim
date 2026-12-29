import {puenteSeixa} from './puente.js'
import {marcasLote} from '../marcas.js'
import {trazos,firmeSinAcera,margenes,plataforma} from '../trazos.js'
import {nacional,aquarama,seixa,poniente,borde,bordeSur} from './secciones.js'

// Explanadas del recinto de conciertos: [Z, borde oeste, borde este].
const explanadas=[
 [[1080,-1445,-1371],[1100,-1444,-1375],[1140,-1441,-1380],[1160,-1443,-1384],[1200,-1447,-1392],
  [1222,-1450,-1396],[1230,-1464,-1399],[1260,-1466,-1404]],
 [[1097,-1372,-1323],[1120,-1375,-1326],[1145,-1378,-1334]],
 [[1105,-1264,-1240],[1140,-1263,-1246]],
 [[1221,-1396,-1385],[1232,-1398,-1290],[1234,-1399,-1151],[1260,-1403,-1150]]
]
export function dibuja(view){
 if(!view.viario.runs.get(seixa))return
 const {gravel,height}=view
 marcasLote(view)
 firmeSinAcera(view)
 // Por encima de las vías que la cruzan: a la par, asomaba una junta oscura.
 for(const filas of explanadas)plataforma(filas,gravel,height,'#b6b3aa',.03)
 puenteSeixa(view)
 const {marca}=trazos(view)
 // N-340 y acceso a Aquarama con la pintura de D2.
 marca(nacional,0,{trazo:3.4,paso:8.6})
 for(const k of [-1,1]){
   marca(nacional,k*3.6,{w:.15})
   marca(aquarama,k*2.46)
 }
 margenes(view,[[seixa,-1,1103,1214,1],[seixa,1,1103,1214,1.4],[poniente,-1,-1579,-1619,1.2],[poniente,1,-1579,-1619,1.2],
   [borde,-1,1082,1147,1],[borde,1,1082,1147,1],[bordeSur,-1,1151,1259,1],[bordeSur,1,1151,1259,1]])
}
