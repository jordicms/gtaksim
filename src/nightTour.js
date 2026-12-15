import stores from '../data/locales.json' with {type:'json'}
import {clamp,diff,yaw} from './geo.js'

// Walk the plaza, Barberà, Sant Tomàs and Quatre Camins in order.
// The last six bends thread between the tables, stone balls and trees.
export const terracePath=[
 [-851.2,-177],[-850.65,-165],[-850.1,-154],[-849.22,-136],[-853.2,-123.4],
 [-850.8,-75.5],[-851.3,-73.25],[-853.25,-71.85],[-862.2,-70.7],[-903.4,-74.4],
 [-928,-76.6],[-946.2,-78.2],[-969.7,-80.3],[-982,-81.4],[-984.17,-80.82],
 [-985.55,-78.82],[-987.12,-61.1],[-989.7,-24.2],[-991.6,1.6],[-992.07,5.17],
 [-993.4,6.45],[-995.7,6.91],[-1002.1,4.6],[-1067.9,-33.26],[-1069.71,-35.28],
 [-1070.46,-38.92],[-1057.29,-111.5],[-1056.16,-117.13],[-1056.72,-121.15],[-1058.68,-122.39],
 [-1062.18,-123.32],[-1064.18,-125.07],[-1064.2,-128.6],[-1061.25,-133],[-1054.3,-142.76],
 [-1050.5,-147.6],[-1049.5,-152.65],[-1047.86,-157.75],[-1042.34,-163.05],[-1037.46,-166],
 [-1032.2,-169.25]
]

// Progress along the walk, sign, text, storefront and end of the glance.
// The waypoints and the actual façade centres are deliberately distinct.
export const terraceStops=[
 [0,'Plaça de l’Estació','Las mesas de El Corb quedan bajo la marquesina.','el-corb',17],
 [17,'Casa Vicente','Fíjate en las cortinas de la terraza.','casa-vicente',30],
 [30,'L’Andén','Las puertas blancas miran a la plaza.','l-anden',49],
 [49,'Hacia Barberà','Seguimos por la plaza y giramos hacia el pueblo.'],
 [106,'La Taverna','Busca los arcos a mano derecha.','la-taverna',135,113],
 [135,'Josep Barberà i Ceprià','A la izquierda está La Gaira.','la-gaira',167,151.75],
 [167,'Entre terrazas','Pasamos junto a Mirko, Apouquet y St. Pauli.','apouquet',197,176],
 [197,'El Tinglao · Jardín','Las lamas de madera señalan la entrada al jardín.','el-tinglao',211],
 [211,'Hacia Sant Tomàs','En la esquina giramos a la izquierda.'],
 [242,'Tropical Surf','La Cullereta y Tropical Surf comparten acera.','tropical-surf',258],
 [258,'El Tinglao · Pub','En el 16 está la otra puerta de El Tinglao.','el-tinglao-pub',274],
 [274,'El Lipizano','Sant Tomàs se abre hacia Quatre Camins.','el-lipizano',293],
 [293,'Taste of India','Busca la esquina junto al cruce.','taste-of-india',320],
 [320,'Quatre Camins','Dejamos la avenida y seguimos hacia Els Dolors.'],
 [346,'Hacia Els Dolors','La calle cruza el casco antiguo.'],
 [412,'Lerele','Entramos en Els Dolors junto a la tasca.','lerele-tasca',437],
 [437,'Homo Panis','La panadería queda a la izquierda.','homo-panis',484,457],
 [484,'La placeta','Select da a la terraza de la plaza.','select',512,499.3],
 [512,'Entre las mesas','Dejamos atrás las sombrillas.'],
 [517,'Piropo','Mira las letras sobre la piedra del primer piso.','piropo',536],
 [536,'La Maranya','El nombre ocupa las dos plantas.','la-maranya',548],
 [548,'La Lluna','Al fondo de la plaza brillan tres líneas azules.','la-lluna',Infinity]
]
export function shopFocus(stops,short=false){
 const facades=stops.map(([,,,id])=>Array.isArray(id)?id:id&&stores.find(t=>t.id===id)?.p)
 function attention(i,metres){
   if(!facades[i])return 0
   const [start,,,,end,from=start]=stops[i]
   const width=end-from
   return smooth((metres-from)/Math.min(7,width*.42))*smooth((end-metres)/(short?Math.min(6,width*.46):6))
 }
 function glance(tour,p,angle){
   const face=facades[tour.index]
   if(!face)return 0
   const limit=stops[tour.index][3]==='la-gaira'?2.32:1.82
   return attention(tour.index,tour.metres)*clamp(diff(yaw(p,face),angle),-limit,limit)
 }
 return {facades,attention,glance}
}
function smooth(t){
 const x=clamp(t,0,1)
 return x*x*(3-2*x)
}
export const {attention,glance:streetGlance}=shopFocus(terraceStops)
