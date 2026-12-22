import {abreBocas} from '../lote.js'
import {perfiles as b1} from '../b1/secciones.js'
import {peral,galileo,desert,puente,descenso,via,bodolz,jutge,gual,
 castello,camp,carles,puerto,querol,estadi,lateral} from './trazas.js'

export const limites=[[-1620,-900,360,720]]
export const enD1=(x,z)=>x>=-1620&&x< -900&&z>=360&&z<720
// Firme entre bordes, trasdós izquierdo y derecho desde el eje. En el
// enlace cuentan los arcenes. Las distancias de circulación son menores.
const rural=w=>[w,0,0,'b1']
export const perfiles=new Map([
 // Ramal de la Comba, carretera del Desert y el camino de festivales.
 [1150499669,[5.76,0,3.98,'b1']],[33181252,[5.76,4.21,3.98,'b1']],[24277288,[6.04,0,0,'b1-arcen']],
 [24277651,rural(9.38)],[via,rural(10.16)],[descenso,rural(9.17)],[desert,rural(6.51)],
 [586081318,rural(6.63)],[1553629398,b1.get(1553629398)],
 [133524490,rural(5.56)],[133524481,rural(5.34)],[23972585,rural(4.41)],
 [23972584,rural(3.24)],[133524476,[2.85,0,0,'b1-hormigon']],
 // Naves. La banda de furgonetas de Isaac Peral cambia a cordón.
 [peral,[4.4,7.61,8.48,'b1']],[586081322,[3.69,5.83,6.21,'b1']],
 [586081323,[5.87,4.23,4.17,'b1']],[galileo,[3.23,2.91,1.86,'b1']],
 [170245643,[6.48,5.09,9.23,'b1']],[170245642,rural(7.23)],
 [23918629,rural(7.34)],[24811688,rural(5.12)],
 // Carretera de Barcelona, carril de salida sur y cuña de aceleración norte.
 [469217223,rural(10.26)],[1536899607,rural(10.19)],[170245645,rural(10.34)],
 [170245646,rural(10.32)],[214434078,rural(14.98)],[puente,rural(15.06)],
 [170245647,rural(11.04)],[170245651,rural(4.38)],[1536899606,rural(5.86)],
 [23912687,rural(5.06)],[23912688,rural(5.33)],[23912713,rural(5.52)],
 [23912721,rural(5.4)],[170245649,rural(4.57)],[1536899609,rural(4.41)],
 [1536899608,rural(4.14)],[23970731,rural(3.58)],[263078643,rural(6.56)],
 [263078645,rural(4.04)],
 // Cruce de la Cierva y paso inferior. Tres carriles en el vano.
 [23918627,rural(4.38)],[23918628,rural(3.94)],[23970732,rural(3.32)],
 [373006095,rural(3.75)],[373006096,rural(3.37)],[373006097,rural(3.53)],
 [373006098,rural(3.72)],[373006099,rural(3.27)],[373015195,rural(3.79)],
 [24020194,rural(6.92)],[24020195,rural(4.12)],[202962503,rural(3.78)],
 [24020227,rural(4.49)],
 // Glorieta ovoide y acceso meridional de Castelló.
 [23905673,rural(6.62)],[1499723838,rural(6.62)],[664892715,rural(6.62)],
 [664892736,rural(6.62)],[664892716,rural(6.62)],[1499723752,rural(6.62)],
 [24020226,rural(4.25)],[470381889,[3.83,0,5.44,'b1']],
 [202962520,[4.42,0,5.11,'b1']],[586081127,[3.91,3.91,4.23,'b1']],
 [586083763,[6.94,6.27,7.53,'b1-ras']],[1551509163,rural(3.54)],[1551509164,rural(3.38)],
 [1003749712,rural(5.6)],[202962513,[4.62,0,4.83,'b1-ras']],
 [24020177,[4.38,0,5.37,'b1']],[586081107,[4.35,0,4.81,'b1']],
 // Acceso al puente de Farja, la plaza y los dos lados de Jutge Manuel Gual.
 [173660884,[7.02,6.21,5.43,'b1']],[173660883,[7.02,7.49,5.43,'b1']],
 [castello,[6.68,7.49,6.88,'b1']],[705754432,[6.6,8.48,8.63,'b1']],
 [camp,[3.62,6.16,7.26,'b1']],[jutge,[3.54,7.42,2.61,'b1']],[gual,[3.41,2.56,7.42,'b1']],
 [bodolz,[4.2,6.66,3.51,'b1']],[34379223,[4.46,3.53,6.21,'b1']],
 [24020083,[3.58,7.05,6.45,'b1']],[carles,[3.38,6.78,3.53,'b1']],
 [puerto,[4.11,9.3,9.52,'b1']],[24020081,[3.54,3.56,6.06,'b1']],
 [563917378,[3.92,4.67,4.51,'b1']],[40850412,[3.43,7.52,6.57,'b1']],
 // Acceso del polideportivo y lateral del barranco.
 [estadi,[3.49,4.72,7.85,'b1']],[querol,[3.57,6.9,5.84,'b1']],
 [lateral,[3.41,3.74,7.61,'b1']],[173660887,[5.84,4.07,0,'b1']],
 [173660888,rural(3.98)]
])
// Querol se desvía unos metros al este del límite y vuelve a entrar
// en D1 sin perder continuidad. La curva pertenece a una única ficha.
export const completas=new Set([querol])
export const acceso=new Set([23972584,23972585,133524476,133524481,133524490,
 24811688,galileo,173660888,1003749712,1551509163,1551509164])
export const guiadas=new Set(perfiles.keys())
export const sustituidas=new Set([40511663,1549104319,1549104320,23920895,24806487,192284281,577528251,577528252,577528253,
 577528254,577528255,577528256,577528257,577528258,677430461,1008964541,
 586081320,586081321,1030950892,1224562142])
export const pasos=[
 [33181252,604.83],[23918629,538.4],
 // V39 y V85–87. La cebra está sobre Carles, después de la curva.
 [24020081,-1170.8],[carles,-1164],
 [bodolz,368.3],[34379223,441.5],[24020083,-1084.7],[24020083,-1042],
 [jutge,-1077],[jutge,-1035.2],[gual,-1075.4],[gual,-1034.9],
 [705754432,395.4],[castello,423.9],[castello,448.7],
 [camp,-1005],[camp,-962.7],[camp,-910.5],[40850412,-1012.7],[40850412,-912.2],
 [estadi,-1009],[estadi,-953.4],[querol,493.2]
]
const fila=(id,k,a,b,w=1.94)=>[id,k,a,b,w,'unpainted']
export const aparcamiento=[
 // navesPlan y gualPlan ya materializan estas plazas y sus ocupantes.
 // El cordón junto a la baranda se abre en batería en la mitad oeste.
 [peral,-1,-1227.88,-1318.24,2.91,'existing'],[peral,-1,-1318.24,-1374.71,5.14,'existing'],
 // Reservar la llegada ya existente frente al centro deportivo.
 fila(peral,1,-1233.79,-1249.47,2.52),[peral,1,-1249.47,-1252.4,2.52,'existing'],
 fila(peral,1,-1252.4,-1278.99,2.52),[peral,1,-1278.99,-1285.29,2.52,'existing'],
 fila(peral,1,-1285.29,-1301.98,2.52),fila(peral,1,-1309.98,-1315.5,2.59),
 fila(peral,1,-1334.43,-1349.14,2.58),fila(peral,1,-1357.23,-1376.11,2.49),
 fila(586081322,1,443.65,423.87,2.07),
 fila(586081322,1,420.02,398.3,2.07),[170245643,1,426.33,360.05,3.06,'existing'],
 // Frente de la bodega, Antonio Puerto y Bodolz.
 [puerto,-1,428.1,367.38,5.17,'angle'],[puerto,1,421.43,379.46,4.75,'across'],
 [puerto,1,378.7,366.1,2.34,'bus'],
 // El eje original cae dentro de la sección, junto a la línea
 // de aparcamiento. Tres plazas utilizables a la derecha. Un coche
 // inicial aquí cortaría la reserva de 1,35 m del eje de llegadas.
 [bodolz,1,371.06,393.18,1.93,'libre',-1.78],
 fila(24020083,1,-1044.75,-1081.97),
 [jutge,-1,-1073,-1038.35,2.66,'existing'],[gual,1,-1072.47,-1038.63,2.66,'existing'],
 // La plaza ya aporta coches y el refugio de bus.
 [705754432,-1,360.5,374.02,2.6,'bus'],[705754432,-1,374.89,389.91,2.69,'existing'],
 [705754432,1,360.5,391.64,2.75,'existing'],fila(castello,-1,427.62,445.23),
 fila(castello,1,429.39,445.32),
 // V55–56 y V68–70. Antes de la reserva quedan unos cuatro metros
 // libres entre vehículos. La acera vuelve a salir junto al banco.
 [camp,-1,-1001.57,-978.95,2.11,'unpainted',.17],[camp,-1,-959.29,-916.34,1.98],
 [camp,1,-999.37,-974.98,2.11,'unpainted',.17],[camp,1,-974.98,-968.4,1.97,'pmr'],
 [camp,1,-958.18,-948.98,2.12],[camp,1,-948.98,-943.38,2.12,'existing'],
 [camp,1,-943.38,-914.15,2.12],
 fila(40850412,1,-915.88,-951.19,1.98),fila(40850412,1,-955.4,-986.7,2.06),
 fila(40850412,1,-989,-1008.16,2.06),
 fila(estadi,1,-1005.47,-959.71,2.04),fila(estadi,1,-950.6,-914.74,2.09),
 [querol,-1,498,589.7,4.88,'angle'],
 // V104–108. Reserva del instituto hasta el corte del eje en X = −900.
 [querol,1,508.05,538.38,1.98,'bus'],[lateral,1,557.5,514.39,2.03],
 fila(lateral,1,592,562.8,2.07),
 [202962513,1,515.2,535.96,2.14,'existing'],
 // V94–99. El arcén queda a nivel de los dos portones. La entrada
 // del recinto separa las dos islas pintadas del margen contrario.
 fila(586083763,-1,710.21,674.92,2.07),
 [586083763,1,720,679.36,3.01,'existing'],
 [586083763,1,677.1,658.05,2.56,'existing']
]
// Distancia al trasdós en los cambios de alineación. Las estaciones se
// miden sobre cada tramo de D1. Interpolar evita un escalón de loseta
// donde avanzan los portales, sin desviar el bordillo ni la hilera de coches.
const fondo=(...p)=>(r,s)=>{
 for(let i=1;i<p.length;i++){
   const [b,v]=p[i]
   if(s>b)continue
   const [a,u]=p[i-1]
   return u+(v-u)*(s-a)/(b-a)
 }
 return p.at(-1)[1]
}
const andenInstituto=fondo([0,4.41],[8.4,4.41],[19.6,7.61],[58.8,7.61],
 [64.4,6.16],[65.8,5.54],[66.6,4.57])
export const aceras=[
 [33181252,-1,(r,s)=>s<3.19-1e-8||s>10.23+1e-8?0:Math.min(4.21,3.72+(s-3.19)*.36)],
 [33181252,1,(r,s)=>s<=8.4?3.98:0],
 // Bodolz. Los tres salientes están en la acera junto a la bici.
 [bodolz,-1,fondo([0,6.66],[5.6,6.09],[14,6.09],[16.8,6.62],[19.6,6.04],
   [25.2,6.04],[28,6.62],[30.8,6.02],[36.4,6.02],[41.43,6.66])],
 [bodolz,1,fondo([0,3.51],[8.4,3.35],[30.8,3.46],[39.2,3.51])],
 // Gual. Dos alineaciones distintas. La más cercana al carril (6,05 m)
 // es el testero que sobresale en la última cabecera de la acera norte.
 [jutge,-1,fondo([0,7.42],[16.8,7.42],[19.6,6.3],[28,6.3],[56,6.75],
   [58.8,5.98],[67.2,5.98],[70,7.42])],
 [gual,1,fondo([0,7.42],[16.8,7.42],[22.4,6.9],[58.8,6.62],[64.4,7.42])],
 [camp,1,fondo([0,7.26],[84,7.26],[119,6.99])],
 // El retranqueo de la bodega permite ensanchar el paso de 85 cm.
 [34379223,-1,fondo([0,3.2],[11.2,3.34],[21.4,3.51])],
 [carles,-1,fondo([0,6.85],[8.4,5.86],[16.8,5.86],[19.6,6.81],[42,6.81],[44.8,5.54],
   [68.8,5.54],[75.6,6.2],[77,6.88])],
 [carles,1,fondo([0,3.34],[2.8,3.34],[5.6,8.52],[7.5,8.13],[8.4,6.91],
   [11.2,4.54],[12.5,3.32],[13,3.14],[19.6,3.16],[28,2.93],[33.6,2.93],[47.6,3.58],[65.4,3.58],[72,4.12])],
 [puerto,-1,fondo([0,6.88],[3.6,8.52],[7.2,9.3])],
 [puerto,1,fondo([0,4.12],[3.5,4.52],[8.6,7.23],[13.2,9.52])],
 // V65–66. La explanada lateral se estrecha entre las cancelas y el
 // talud. Acaba antes del cierre y se conserva la entrada sin peldaño.
 [202962513,1,fondo([0,4.83],[5.6,4.83],[8.4,9.21],[30.8,6.68],[42,5.48],[47.6,5.48],[56,4.83])],
 [peral,1,fondo([0,8.29],[14,8.29],[70,8.39],[140,8.48])],
 [586081322,-1,fondo([0,6.25],[8.4,6.25],[11.2,3.21],[25.2,3.21],[28,3.26])],
 [586081323,1,fondo([0,4.17],[9,4.81],[39,5.11],[44.09,4.17])],
 // V16–17. Resguardo de hormigón en el testero, sin itinerario al sur.
 [galileo,1,fondo([0,1.86],[10,1.86],[19,1.74],[22,1.74],[25,1.86])],
 [galileo,-1,fondo([0,5.1],[28,5.1],[30.8,3.07],[42,2.83])],
 [querol,-1,(r,s)=>s<127.3?7.04:2.86],
 [querol,1,(r,s)=>s<66.6?andenInstituto(r,s):s<120?4.57:6.12],
 [586083763,-1,fondo([0,6.27],[47.6,6.27],[56,4.94],[84,4.94])],
 [586083763,1,fondo([0,7.53],[50.4,7.53],[67.2,6.91],[72.8,5.62])]
]
// PNOA y las dos vistas del cruce con la plaza. La embocadura de
// Camp se abre a ambos lados hasta las tres líneas de paso. El
// vértice de las tangentes se estima con los dos bordes de calzada.
export const chaflanes=[
 [[705754432,398.47,-1],[camp,-1008.46,-1],[-1017.19,407.39],[-1020.7,409.5]],
 [[castello,419.68,-1],[camp,-1008.46,1],[-1017.49,411.05],[-1020.7,409.5]]
]
const abre=abreBocas(perfiles,enD1)
export function bocas(runs,map,borde,fondo){
 // Pasan una detrás de otra la rama de batería y la del cordón.
 const q=runs.get(querol)
 q.bays.push({k:1,lo:157.43,hi:193.12,width:2.01,type:'parallel'})
 abre(runs,map,borde,fondo)
 // V88–91. Los dos cambios de identificador al atravesar el
 // barranco son juntas del puente, no cruces a ras de calzada.
 for(const id of [castello,173660883]){
   const r=runs.get(id)
   r.openings=r.openings.filter(o=>o.k||id===castello&&o.lo<.01)
 }
 // Los lados de la avenida que dan a Gual conservan las aberturas
 // medidas. Al este las tangencias delimitan dos vueltas distintas.
 for(const [[id,z,k],[via,x,lado]] of chaflanes){
   const a=runs.get(id),b=runs.get(via),s=a.chain(z)
   a.openings.push({k,lo:id===castello?0:s,hi:id===castello?s:a.length})
   b.openings.push({k:lado,lo:0,hi:b.chain(x)})
 }
 // Carles Salvador es una T. La única bocacalle está al norte. Al
 // otro lado el andén del barranco no se interrumpe bajo la cebra.
 for(const id of [carles,24020083]){
   const r=runs.get(id),inicio=id===carles
   r.openings=r.openings.filter(o=>inicio?o.lo>.01:o.hi<r.length-.01)
   const d=borde(runs.get(34379223),0,inicio?-1:1)+(inicio?.58:0)
   r.openings.push({k:1,lo:inicio?0:r.length-d,hi:inicio?d:r.length})
 }
 // La vuelta del final de Carles no es una intersección.
 const fin=runs.get(carles),vuelta=runs.get(puerto)
 fin.joinsEnd=vuelta.joinsStart=true
 fin.openings=fin.openings.filter(o=>o.lo<.01)
 vuelta.openings=vuelta.openings.filter(o=>o.lo>.01)
 // El corte en X = −900 deja el final de estas dos aceras sobre la calzada
 // de Querol y del puente de Farja, que son de D3. Allí se abren a su cota.
 runs.get(40850412).openings.push({k:-1,lo:0,hi:5.6})
 {const r=runs.get(camp);r.openings.push({k:0,lo:r.length-1.5,hi:r.length})}
 // Prolongación del chaflán hasta la prolongación de la tangente.
 for(const [id,k,lo,hi] of [[586081322,0,48.77,57.52],[170245643,-1,50.89,60.89],
   [24020177,0,0,7.51],[586081107,0,5.11,14.47]]){
   const r=runs.get(id)
   r.openings.push({k,lo,hi:Math.min(r.length,hi)})
 }
}
