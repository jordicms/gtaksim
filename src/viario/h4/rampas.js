import {ejes} from './ejes.js'
import * as v from './vias.js'

// Orden en que los caminos toman su cota: el que llega se ajusta al que pasa.
const via=(ids,tope,tramos=ids.map(id=>ejes.get(id)),fija=false)=>({ids,ejes:tramos,w:Math.max(...ids.map(id=>v.anchos.get(id))),tope,fija})
// Senderos que rodean la casa de La Bartola a media ladera: [vía, ancho, tramo].
const sendero=(id,w,tramo,fija=false)=>({ids:[id],ejes:[tramo],w,tope:.3,fija})
// La bajada al restaurante acaba en su bancal, que ya tiene cota (src/bancales.js).
const hastaElBancal=[[-4554.5,608.3],[-4523.6,594.9],[-4504.8,583.1],[-4496.9,579.1],[-4487.6,570.6],[-4480.1,560.4]]
export const rampas=[
 via([v.monasterio,v.bajada],.2,[ejes.get(v.monasterio),hastaElBancal],true),via([v.plaza],.08),via([v.jardin,v.entrada],.2),via([v.explanada],.08),via([v.atajo],.12),
 via([v.empedrado],.24),via([v.huerta],.2),via([v.levante],.12),via([v.cuadra],.14),
 {...via([v.alta],.2),cede:1},via([v.altaFondo],.2),
 via([v.centro],.17),via([v.centroNorte],.15),via([v.deposito],.12),via([v.centroCoches],.12),
 via([v.bartola],.2),via([v.albercas],.16),via([v.masia],.2),
 sendero(525967534,1.6,[[-4664.1,1234],[-4658.9,1232],[-4653.8,1223.7],[-4653,1212.1],[-4662,1201],[-4673.1,1195.4],[-4677.2,1190.8]],true),
 sendero(153776750,2.8,[[-4664.1,1234],[-4680.4,1248.5],[-4677,1261.4],[-4673.5,1266.2],[-4666.6,1266.8]])
]
// Explanadas de los edificios grandes. La malla de 50 m da una cuesta seguida donde en
// las fotos hay un llano: el convento bajaría diez metros de punta a punta. Cada una es
// un plano: centro, rumbo del eje u [x,z], medio largo [atrás, delante] en u y en v (v
// queda a la derecha), metros de talud, cota del centro y pendiente en u y en v.
export const explanadas=[
 {via:v.explanada,c:[-4607,712],u:[.417,-.909],lu:[40,30],lv:[38,30],talud:18,y:412.2,g:[-.03,-.02]},
 {via:v.centro,c:[-4546,1206],u:[.88,.475],lu:[38,32],lv:[30,26],talud:15,y:380.6,g:[-.12,-.07]},
 {via:v.deposito,c:[-4494.5,1188],u:[.19,.98],lu:[11,12],lv:[6,8],talud:9,y:374.4,g:[-.08,0]},
 {via:v.bartola,c:[-4667,1222],u:[1,.17],lu:[16,13],lv:[11,11],talud:8,y:405.8,g:[-.02,0]},
 {via:v.alta,c:[-4608,850],u:[.755,.656],lu:[24,24],lv:[13,13],talud:9,y:438.3,g:[-.02,0]}
]
