import {abiertos} from './singulares/suelos.js'
import {vuelosCCasco} from './parcelasC/casco/vuelos.js'
import {vuelosDNorte} from './parcelasD/norte/vuelos.js'
import {vuelosHEste} from './parcelasH/este/vuelos.js'
import {vuelosAnexos} from './singulares/anexos/vuelos.js'
import {pasaje} from './parcelasE/norte/pasajes.js'
// The existing cadastral volumes still supply the roofs, side walls,
// distant silhouettes and collision shapes for these public buildings.
// Keys are first vertices in the municipal dataset, as for the villas.
// The narrow parts along these lanes project from the upper storeys.
// Their supporting ground floors belong to the adjoining volumes.
const projections=new Set([
 // La Masia. The oriels stand above the hairdresser's and the
 // entrance to number 7. Both faces of Évian have overhangs.
 '-880.2,389.5/-879.6,390.3','-887.4,374.3/-888.4,374.2','-867.8,379.6/-865.5,377.7',
 '-885.5,355/-886.5,354.9','-885,349.8/-885.8,349.7','-880.3,342.3/-883,345',
 '-879,341/-877.9,339.9','-868.1,340.1/-871.8,340.4',
 '-829.2,322.5/-828.3,322.4','-840.6,323.5/-840.5,324.5',
 // The garage doors at García Sangüesa 14 stand behind this overhang.
 '-1073.6,70.3/-1073.5,69.2',
 // Desert and Cubells. The curved bay, Interlagos and the long
 // residential wings of the mesón leave public pavement beneath.
 '-1080.3,224.6/-1083.4,224.7',
 '-1158.5,176.1/-1159.5,175.9',
 '-1146.1,178.6/-1145,172.2',
 '-1156.3,157.4/-1155.1,150.1',
 '-1142.5,158.6/-1141.1,150.8',
 '-1158.3,169/-1156.3,157.4',
 '-1145,172.2/-1144.1,167.2',
 '-1183.5,209.1/-1183.5,210',
 '-1189.1,205.6/-1190,205.5',
 '-1176.8,209.2/-1176.8,210.1',
 '-1054.8,209.2/-1054.8,210.2',
 '-1048.9,209.2/-1048.9,210.2',
 '-1044.3,209.2/-1044.3,210.2',
 '-1026.2,209.1/-1026.2,210.1',
 // Sidewalk opposite the hotel, including the return onto Querol.
 '-867.6,155.9/-867.6,154.9',
 '-858.7,156.4/-858.7,155.4',
 '-843.4,157.1/-843.4,156.1',
 '-836.8,157.4/-836.7,156.4',
 '-824.4,158/-824.3,157',
 '-817.6,152.8/-818,147.9',
 // The shop thresholds follow the ground wall behind each balcony.
 // Five volumes on Sequiota begin above the shop canopies.
 '-965.6,17.1/-966.1,17.9','-961.7,19.8/-962.3,20.6','-978.3,9.1/-977.7,8.3',
 '-909.8,56.2/-910.6,55.7','-892.5,65.4/-892,64.5',
 '-959.9,-17.4/-959.8,-18.4','-963.7,-17.7/-971.4,-18.4','-890.8,-11.7/-890.7,-12.9',
 '-960.6,-27.7/-960.6,-27',
 // Balconies projecting over Mestre Segarra and both ends of Albéniz.
 '-914.9,90.7/-914.5,86.5','-898.2,87.3/-902.4,87.1','-888.2,87.7/-888.2,86.7',
 '-872.8,91.6/-872.5,88.4','-876.5,88.3/-876.4,87.3','-910.3,86.7/-913.5,86.6',
 '-876.9,290.8/-879,292.7','-874,288.4/-876.2,290.2','-864.8,288.6/-867.2,288.5',
 '-858.9,288.9/-863.8,288.7','-843.4,289.8/-846.5,289.6','-838.2,290.1/-841.2,289.9',
 '-831.1,290.5/-830.5,290','-974.1,288.8/-974.2,287.8','-970.5,288.4/-970.6,287.4',
 '-955.6,286.8/-955.8,285.8','-943.4,294.8/-943.1,292.1','-942.9,290.3/-942.6,287.5',
 '-825.2,298.3/-824.7,298.3', // Side elevation of the corner agency.
 '-808.3,270.8/-807.2,270.7', // The rounded return above La Corretgera.
 // These five shallow bays stand above the opposite pavement on
 // Pere el Ceremoniós. The first is over the gate beside Acoserbe.
 '-1037.1,355.2/-1041.7,355.7','-1031.3,361.1/-1030.4,361.2',
 '-1063.3,357.6/-1065.8,357.8','-1072.7,358.4/-1073.7,358.5','-1092.6,360.2/-1092.9,360.6',
 // Two long rows of oriels on Il·lustració and Pere el Ceremoniós
 // and the chamfer above Piluka. Underneath, the shop floor is flush.
 '-1066.8,304.3/-1066.9,303.7','-1062.9,303.5/-1063,302.9','-1057.8,302.4/-1057.9,301.9',
 '-1048.3,300.5/-1048.4,299.9','-1043.6,299.5/-1043.7,298.9','-1090.8,346/-1090.7,347',
 '-1086.2,345.6/-1086.1,346.6','-1081,345.1/-1080.9,346.1','-1077,344.7/-1076.9,345.7',
 '-1071.8,344.3/-1071.8,345.3','-1063.7,343.5/-1063.6,344.5','-1058.7,343.1/-1058.6,344.1',
 '-1102.6,320.6/-1103.6,320.7','-1052.7,342.6/-1052.6,343.6','-1044.7,341.9/-1044.7,342.8',
 '-1088.7,308.8/-1088.9,308.2','-1084.8,308/-1084.9,307.4','-1079.7,306.9/-1079.9,306',
 '-1071.9,305.3/-1072.1,304.4','-1120.5,296.5/-1119.8,297.1','-1119.8,291/-1118.8,290.9',
 '-1141.2,305.3/-1141.1,306.2','-1137,304.4/-1136.9,305.3','-1131.9,303.4/-1131.8,304.3',
 '-1120.1,287.9/-1119.4,287.8','-1120.5,283.5/-1119.6,283.4',
 // Five bays above the shops on La Pau and two on the narrow side of Bayer.
 '-937.8,-134.3/-937.7,-135.1','-929.9,-133.7/-929.9,-134.4','-922.6,-133.1/-922.6,-133.8',
 '-914.2,-133.1/-914.2,-132.4','-908.9,-131.9/-908.8,-132.6',
 '-917.1,-324.3/-916.6,-324.3','-906.9,-284.9/-907.6,-284.8',
 // Oriel windows on Sant Tomàs, above the shops and the corner doors.
 '-966.3,-421/-964.9,-423.3','-964.6,-423.9/-963.1,-426.3','-962.7,-427.1/-960.5,-430.7','-960.1,-431.4/-959,-433.3',
 '-988.9,-405.2/-989.6,-408.8','-989.9,-410.5/-992.1,-412','-953.4,-283.3/-954.1,-283.3',
 '-974.6,-116.7/-975.3,-116.8','-974.9,-121.7/-974.3,-130.6','-975.1,-119.5/-974.9,-121.7',
 '-915.4,-401.1/-916,-401.1','-892.3,-408.5/-892.4,-409.4','-875.5,-415.1/-875.3,-413.4', // la Mar
 '-1143.8,209.3/-1143.8,210.3','-1154.5,209.3/-1154.5,210.3', // carrer del Desert
 '-901,-79.7/-901.6,-79.8','-900.4,-86.7/-901,-86.8', // Estatut
 '-888.6,-356.3/-888.5,-355.6','-869.7,-358.2/-869.6,-357.5', // Correus
 '-1025.8,306/-1024.9,306.1','-1027.1,319.4/-1026.9,316.4','-1027.5,323.3/-1027.2,320.4',
 '-1028.4,331.7/-1027.4,331.8','-1032.5,338.4/-1031.8,339.2', // Castelló 60-62
 '-996.8,317.5/-997.8,317.4','-995.9,308.4/-996.9,308.3' // Mercadona
])
// The roof of the low seafront premises forms the public viewpoint.
// The walkable platform and lower storey are modelled together.
export function underMirador(b){
 if(b.levels!==1)return false
 const [[x,z],[u]]=b.p
 return x===-171.7&&z===1557.1&&(u===-172.2||u===-179)||x===-170&&z===1540.6&&u===-167
}
// These adjoining dwellings have a dedicated exterior. Retain the
// survey polygons for contact queries except the free-standing bay.
const railParts=new Set(['-704.5,1349.4/10','-701.6,1349.8/4','-705,1345.7/4',
 '-707.9,1342.5/4','-698.4,1346.7/4','-697.4,1340.3/10','-697,1337.1/4',
 '-703.1,1333/4','-696.5,1334/4','-698.7,1330/4',
 // The same development across the small gap to the north. Both bays
 // stay part of the survey there. Only railGarage is open to traffic.
 '-701.4,1319.6/10','-698.5,1320.1/4','-701.9,1315.9/4','-704.8,1312.7/4',
 '-695.3,1316.9/4','-704.2,1309.1/4','-694.3,1310.5/10',
 '-693.9,1307.3/4','-700,1303.2/4','-693.4,1304.2/4','-695.6,1300.2/4',
 // Two pitched-roof houses and their low rear wings on the other side
 // of Matilde Salvador.
 '-697.1,1276.6/11','-688.7,1270.4/10','-691.9,1263.1/13','-685,1257/7'])
export function railBlock({p}){
 const [x,z]=p[0]
 return x> -714&&x< -684&&z>1256&&z<1351&&railParts.has(p[0]+'/'+p.length)
}

export function railGarage({p,levels}){
 return levels===1&&p.length===4&&p[0][0]===-707.3&&p[0][1]===1338.9&&p[1][0]===-713.4
}
const schoolCourts=new Set(['-1451.5,-221/4','-1429.6,-204.8/6'])
// The circular outline between 139 and 141 is an open palm court in the
// street view. Both this and the terraced mirador get custom geometry.
// Ferrandis Salvador 52: the house of 2017 is gone. PNOA 2024 shows bare
// earth inside the old fence, so its five volumes stay out of the city.
const solares=new Set(['-210.7,727.8/4','-184.2,725.3/11','-172,720.3/4','-197.4,717.9/4','-184.2,725.3/5'])
// Montornés: las piscinas de tres villas, que el Catastro da como volumen de una planta.
for(const k of ['-3230.5,3540/4','-3053.4,3149/4','-3135.5,2897.8/41'])solares.add(k)
// Montemolino: la era de la masía del Molinàs y el jardín de los depósitos de agua
// vienen en el mapa como edificios de cinco plantas. La ortofoto enseña el suelo.
const terrenos=new Set(['-1685,58.3/7','-1643.8,602.9/8'])
// La Parreta: piscinas que el mapa da como edificios de una planta.
const piscinas=new Set(['-2675.4,3015/4'])
// Casas sueltas: huertos, jardines y una piscina que el mapa da como edificios de una
// planta, y las dos masías en ruina del Salandó. Ver docs/fidelidad/parcelas/h-sueltas.
for(const k of ['-2381,4340.2/4','-3734.2,-504.1/16','-1870,-56.8/8','-1878.9,-62.7/4','-1869.3,-61.1/7','-1870,-56.8/5','-1346.3,4949.8/4','-2774.6,558.3/4','-2730.2,513.3/4'])piscinas.add(k)
// Por la X del primer vértice, que es más rápido que montar la clave en cada consulta.
const fuera=new Map()
for(const k of abiertos){const x=+k.split(',')[0];fuera.set(x,[...fuera.get(x)??[],k])}
export function openCourt(b){
 if(fuera.get(b.p[0][0])?.includes(b.p[0]+'/'+b.p.length)||railGarage(b)||pasaje(b)||b.levels===5&&terrenos.has(b.p[0]+'/'+b.p.length)||b.levels===4&&b.p[0][0]===-3743.6&&b.p[0][1]===3642.5||b.levels===1&&solares.has(b.p[0]+'/'+b.p.length)||b.levels===1&&piscinas.has(b.p[0]+'/'+b.p.length))return true
 // These three 90 cm projections now travel with the upper storeys of
 // the Gual shopfronts. Their measured footprints start above the doors.
 if(b.levels===3&&b.p[0][1]>400&&b.p[0][1]<403&&(
   b.p.length===6&&b.p[0][0]===-1077.3&&b.p[1][1]===403||
   b.p.length===4&&(b.p[0][0]===-1072.7&&b.p[1][1]===402.6||
   b.p[0][0]===-1064.7&&b.p[1][1]===401.8)))return true
 // The two shallow ledges of the coloured block are part of its
 // cladding, rather than metre-high rooms across the ground-floor gates.
 if(b.p.length===4&&b.levels===1&&(
   b.p[0][0]===-1065.9&&b.p[0][1]===426.5||b.p[0][0]===-1038&&b.p[0][1]===429.2))return true
 // The white roof seen from above covers Marabrasa's open terrace.
 if(b.p.length===7&&b.p[0][0]===-1003.6&&b.p[0][1]===423.3&&b.p[1][0]===-1004.6)return true
 // The trapezoid on Torre Sant Vicent is the visor over an open porch.
 if(b.p.length===4&&b.p[0][0]===-716.4&&b.p[0][1]===-70.3&&b.p[1][0]===-732.4)return true
 // The cadastral overhang and its recessed base at 152 share one
 // footprint with the shops and upper terraces of the two-level court.
 const [x,z]=b.p[0]
 if(x===-151.3&&z===2276.3&&b.p.length===37||x===-150.8&&z===2271.1&&b.p.length===34)return true
 // Two strips along the service lane behind Vicent Fuentes (24037148) are
 // its paving, as the PNOA orthophoto shows. Cars drive over both.
 if(b.levels===1&&(x===-743.4&&z===1956.9&&b.p.length===8||x===-775.6&&z===2056.3&&b.p.length===7))return true
 // The Santa Àgueda school plot and its two ball courts are open ground
 // in the PNOA orthophoto. Only the buildings inside them stand up.
 if(b.levels===1&&(x===-1395.4&&z===-245.1&&b.p.length===67||schoolCourts.has(b.p[0]+'/'+b.p.length)))return true
 return underMirador(b)||b.levels===1&&b.p.length===18&&b.p[0][0]===-169.3&&b.p[0][1]===1997.5
}
// The single roof in the land register covers two separate shop runs.
// The service lane through Bisbe Serra is at ground level. Preserve the
// numbered front edges for the shop survey on the original polygon.
export function serraWings({p}){
 if(p.length!==15||p[0][0]!==-236||p[0][1]!==-1047.8||p[9][0]!==-271.4)return
 return [[...p.slice(0,3),[-273.94,-1064.53],...p.slice(9)],p.slice(4,8)]
}
// The light gables in front of Bora Bora cover an open-air terrace.
// Keep the rear 4.6 m enclosed. Use identical piers on the ground,
// in the shop layout and in the detail mesh.
export function groundFoot({p,levels}){
 // Only the south ticket office reaches the ground underneath this
 // gallery. The other office and the turnstiles are in parquePlan.
 if(levels===2&&p.length===4&&p[0][0]===-1070.5&&p[0][1]===1133.2&&p[2][1]===1107.7)
   return [p[0],p[1],[-1078.051,1125.223],[-1069.626,1126.353]]
 if(levels!==1)return p
 // The old roof outline of Desert 5 includes two lightweight
 // shelters across an open yard. Retain the triangular rear unit.
 if(p.length===5&&p[0][0]===-1304.5&&p[0][1]===347&&p[1][0]===-1316.1&&p[1][1]===348.3)
   return [p[0],p[1],p[4]]
 // The door of the pool café opens along the glass wall under the
 // short canopy. Move its 30 cm recess one metre along the same line.
 if(p.length===25&&p[0][0]===-664.7&&p[0][1]===-61.4)
   return [...p.slice(0,11),[-649.62,-70.08],[-649.59,-69.78],...p.slice(13)]
 // The 47 m outline on the town side of Montecasim includes both
 // open pump bays and the entire service lane. Only the shop is solid.
 if(p.length===6&&p[0][0]===-1074.4&&p[0][1]===-482.5&&p[1][1]===-529.6)
   return [[-1069.58,-496.21],[-1070.42,-514.99],[-1066.64,-515.16],[-1065.8,-496.38]]
 // The hotel terrace and the eaves of four separate rooms form one
 // footprint. Leave each stepped room front exposed below its balcony.
 if(p.length===24&&p[0][0]===-1036.3&&p[0][1]===-9.2)
   return [...p.slice(0,14),...p.slice(22)]
 // At Belumar the side wings are lightweight roofs over a public
 // terrace. Retain the glazed back wall and the southern pavilion.
 if(p.length===12&&p[0][0]===-161.2&&p[0][1]===2034.8){
   return [[-156.93,2054.96],...p.slice(3,7),[-165.21,2056.66]]
 }
 if(p.length===7&&p[0][0]===-168.3&&p[0][1]===2016){
   return [p[0],p[1],[-172.72,2010.41],p[5],p[6]]
 }
 if(p.length===4&&p[0][0]===-174.7&&p[0][1]===2024.2){
   return [[-170.92,2023.39],p[1],p[2],[-169.91,2028.11]]
 }
 // Villalmar's northern dining area has a fabric roof and a stone
 // railing. Retain the glazed line behind the outdoor tables.
 if(p.length===32&&p[0][0]===-170.4&&p[0][1]===1983.4)return [...p.slice(0,14),...p.slice(17)]
 // The white sliding doors of the restaurant at 162 are behind an
 // elevated patio. Follow the side walls up to the glazed dining room.
 if(p.length===11&&p[0][0]===-74.3&&p[0][1]===2459.1){
   return [[-86.5,2456.3],...p.slice(1,6),[-90.3,2443.1]]
 }
 if(p.length!==4||p[0][0]!==138.7||p[0][1]!==2929.4)return p
 const cut=(a,b)=>a.map((v,i)=>v+(b[i]-v)*.674)
 return [cut(p[0],p[1]),p[1],p[2],cut(p[3],p[2])]
}
export function suspended(b){
 if(!b.levels)return !!b.overhang
 const [x,z]=b.p[0]
 if(vuelosCCasco.has(b.p[0]+'/'+b.p[1])||vuelosDNorte.has(b.p[0]+'/'+b.p[1])||vuelosHEste.has(b.p[0]+'/'+b.p[1])||vuelosAnexos.has(b.p[0]+'/'+b.p[1]))return true
 // Three volumes in Correus start at the same corner. Check the edge.
 return x> -1200&&x< -805&&z> -434&&z<390&&projections.has(b.p[0]+'/'+b.p[1])
}
const hall=new Set(['-1042.7,-287','-1021.7,-284.4','-1034.1,-304.5','-1017.4,-294.5'])
const theatre=new Set(['-945.3,-277.4','-946.3,-289.2','-941.9,-276.5','-931.3,-273.8',
 '-924.6,-272.1','-922,-271.5','-916.1,-271.5','-914.5,-289.6','-923.2,-266.3'])
// The white brick clinic, the park kiosk and the high bays between
// the workshops have no residential windows or garden balconies.
const healthCentre=new Set(['-954.9,422.9','-947.7,422.3','-926.3,420.4'])
export function civicBlock(b){
 const [x,z]=b.p[0]
 if(z> -62&&z< -19){
   if(x===-680.6&&z===-21.3)return '#e5dabe'
   if(x===-664.7&&z===-61.4||x===-659.1&&z===-21.4||x===-637.5&&z===-19.6||x===-668.8&&z===-20.5)return '#e4cb9e'
 }
 if(x===-826.8&&z===-490.8&&b.p.length===6)return '#c0a37c'
 if(z>360&&z<440){
   if(healthCentre.has(x+','+z)||x===-977.9&&z===365)return '#f1efea'
   if(x===-1304.3&&z===431.7||x===-1287.1&&z===429.8)return '#c6b8a4'
 }
 if(x< -1043||x> -800||z< -310||z> -104)return
 const id=x+','+z
 if(hall.has(id))return '#decaab'
 if(theatre.has(id))return '#f2eee8'
 if(id==='-807.5,-104.4')return '#e6ab83'
}
