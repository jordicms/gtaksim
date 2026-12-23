import {dibujaPasarela} from './pasarela.js'
import {marcasLote} from '../marcas.js'
import {trazos,firmeSinAcera,margenes,plataforma} from '../trazos.js'
import {nacional,nacionalSalida,nacionalTres,nacionalCierre,nacionalSur,salida,gimeno,aquarama,caserio,perimetro,recinto} from './secciones.js'

// Explanadas de asfalto claro del recinto de conciertos: [Z, borde oeste, borde este].
const explanadas=[
 [[1260,-1466,-1404],[1290,-1478,-1407]],
 [[1290,-1518,-1407],[1330,-1518,-1415],[1360,-1518,-1420],[1395,-1518,-1434],[1430,-1517,-1440],[1452,-1515,-1446],[1462,-1514,-1492]],
 [[1260,-1403,-1158],[1290,-1395,-1160],[1298,-1335,-1161],[1306,-1272,-1163],[1318,-1192,-1178]],
 [[1306,-1310,-1272],[1318,-1303,-1192],[1340,-1290,-1186],[1370,-1296,-1183],[1395,-1298,-1184],[1420,-1300,-1187],[1440,-1303,-1191],[1455,-1300,-1212]]
]
export function dibuja(view){
 if(!view.viario.runs.get(nacionalSalida))return
 const {gravel,height}=view
 marcasLote(view)
 firmeSinAcera(view)
 for(const filas of explanadas)plataforma(filas,gravel,height,'#b6b3aa',.01)
 dibujaPasarela(view)
 const {marca,barra,rumbo,cebreado}=trazos(view)
 // N-340: eje, arcenes y el tercer carril que recoge a los que salen.
 marca(nacional,0,{trazo:3.4,paso:8.6});marca(nacionalSur,0,{trazo:3.4,paso:8.6});marca(nacionalSalida,0,{trazo:3.4,paso:8.6})
 for(const id of [nacionalTres,nacionalCierre])marca(id,0,{w:.15})
 for(const id of [nacional,nacionalSalida,nacionalTres,nacionalCierre,nacionalSur])marca(id,3.6,{w:.15})
 marca(nacional,-3.6,{w:.15});marca(nacionalSur,-3.7,{w:.15});marca(nacionalSalida,-3.7,{w:.15,a:1328,b:1440})
 marca(nacionalSalida,-3.9,{w:.3,a:1440,b:1452,trazo:1,paso:2})
 for(const id of [nacionalTres,nacionalCierre])marca(id,-3.9,{w:.3,trazo:1,paso:2})
 marca(nacionalSalida,-7.7,{w:.15,a:1392,b:1452});marca(nacionalTres,-7.7,{w:.15});marca(nacionalCierre,-7.5,{w:.15,a:1491,b:1530})
 // Cebreado entre la calzada y la salida.
 cebreado(nacionalSalida,1345,1374,()=>-6.2,()=>-3.9,{paso:4,sesgo:1.2})
 for(const [d,giro] of [[1.8,0],[-1.8,0],[-5.8,1]])rumbo(nacionalSalida,1402,d,giro,d<0)
 // Salida a Gimeno Tomás y Aquarama.
 // Hasta Z 1392 la salida es el tercer carril de la Nacional y ya tiene sus bordes.
 marca(salida,-1.6,{a:1392,b:1376});marca(salida,3.2,{a:1392,b:1366});barra(salida,1362.5,-1.9,2.4,.36)
 for(const k of [-1,1])marca(aquarama,k*2.46)
 marca(gimeno,0,{a:-1108,b:-900,trazo:2,paso:5.5})
 margenes(view,[[caserio,-1,1261,1619,1],[caserio,1,1261,1619,1.2],[recinto,-1,1465,1619,1],[recinto,1,1465,1619,1],
   [nacionalSur,-1,1549,1619,1.8],[nacionalSur,1,1549,1619,1.8]])
}
