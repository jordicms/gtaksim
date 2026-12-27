import {move} from '../../geo.js'

// Texto, reparto y sitio de los paneles de dirección, leídos en la vista pública de julio
// de 2025. El tamaño sale de comparar cada panel con el ancho de los carriles (±15 %).
// `a` es el rumbo del conductor: 0 hacia Orpesa, PI hacia Castelló.
const PI=Math.PI,bajaDer=PI*.75,subeDer=PI*.25,abajo=PI
const sur=['BENICÀSSIM (sud)','BENICASIM (sur)','#avda. Jaume I','~urbanitzacions','~urbanizaciones']
const cuadro=([x,z],r)=>[[x-r,z-r],[x+r,z-r],[x+r,z+r],[x-r,z+r]]
const nord=['BENICÀSSIM (nord)','BENICASIM (norte)']
export const banderas=[
 {p:[-1342.4,2929.4],a:PI-.04,brazo:-5.4,placas:[{d:-3.5,ancho:3.7,alto:2.15,lineas:sur,flecha:bajaDer}]},
 {p:[-1115.6,1209],a:.13,brazo:-4.9,placas:[{d:-3,ancho:3.7,alto:1.5,pestana:'500 m',lineas:['BENICÀSSIM','BENICASIM'],simbolo:'centro',donde:'antes',flecha:bajaDer}]},
 {p:[-1075.6,931.2],a:.13,brazo:-8.4,placas:[
   {d:-6.6,ancho:3,alto:1.95,lineas:['[N-340] ORPESA','OROPESA','TARRAGONA'],flecha:abajo},
   {d:-3.1,ancho:3,alto:1.95,lineas:['BENICÀSSIM','BENICASIM'],simbolo:'centro',donde:'antes',flecha:bajaDer}]},
 {p:[-1158.4,1546.4],a:.12,brazo:-4.9,placas:[{d:-3,ancho:3.7,alto:2.1,lineas:['BENICÀSSIM (centre)','BENICASIM (centro)','~\u2003\u2003\u2003via de servici','~\u2003\u2003\u2003vía de servicio'],simbolo:'playa',donde:'bajo',flecha:bajaDer}]},
 {p:[-1116.4,-1120.1],a:PI,brazo:-5,placas:[{d:-3.2,ancho:3.5,alto:1.35,lineas:nord,flecha:bajaDer}]}
]
export const murales=[
 {p:[-1535,4083.4],a:.35,ancho:5.2,alto:2.4,postes:3,libre:1.5,pestana:'750 m',lineas:sur,simbolo:'playa',flecha:subeDer},
 {p:[-1219.1,2036],a:.12,ancho:4.2,alto:2.35,libre:1.5,pestana:'500 m',lineas:['BENICÀSSIM','BENICASIM','~(centre/centro)','~\u2003\u2003\u2003via de servici','~\u2003\u2003\u2003vía de servicio'],simbolo:'playa',donde:'bajo',flecha:subeDer},
 {p:[-1242.7,2081.5],a:PI+.12,ancho:4.2,alto:2.9,libre:1.5,pestana:'750 m',lineas:['BENICÀSSIM','BENICASIM','~(sud/sur)','#avda. Jaume I','~\u2003\u2003\u2003urbanitzacions','~\u2003\u2003\u2003urbanizaciones'],simbolo:'playa',donde:'bajo',flecha:subeDer},
 {p:[-1246.6,2251],a:.12,ancho:2.6,alto:2.4,libre:1.5,pestana:'700 m',lineas:['Benicàssim','Benicasim'],simbolo:'paisaje',flecha:subeDer,tipo:'marron'},
 {p:[-1098.7,-832],a:-.02,ancho:3.4,alto:1.3,libre:1.5,lineas:nord,flecha:subeDer},
 {p:[-1087.7,-646],a:-.067,ancho:3,alto:1.2,libre:1.5,pestana:'200 m',lineas:nord,flecha:subeDer},
 {p:[-1217.4,170.6],a:PI+.1,ancho:3.9,alto:1.9,libre:1.5,pestana:'300 m',lineas:['BENICÀSSIM (centre)','BENICASIM (centro)'],simbolo:'playa',flecha:subeDer},
 // Croquis de la rotonda del centro, en el césped de la salida. Va por delante de la farola: el metro justo es estimado.
 {p:[-1101.6,728],a:.05,ancho:4.2,alto:3,postes:3,libre:1.2,salidas:[
   [-PI*.42,['[N-340] CASTELLÓ','CASTELLÓN'],.04,.3,.35],[0,['[CV-147] Desert de','les Palmes'],.3,.09],
   [PI*.36,['BENICÀSSIM','BENICASIM','~platja / playa'],.71,.33],[PI*.72,['[N-340]','TARRAGONA'],.7,.77]]}
]
export const puntas=[
 {p:[-1345.4,3152],a:-.06,ancho:2.7,placas:[{alto:1.05,lineas:sur.slice(0,3)},{alto:.72,lineas:sur.slice(3)}]},
 {p:[-1354.4,3012.4],a:PI-.2,ancho:2.7,placas:[{alto:1.05,lineas:sur.slice(0,3)},{alto:.72,lineas:sur.slice(3)}]},
 {p:[-1119.6,-932],a:PI,ancho:3,libre:1,placas:[{alto:.95,lineas:nord}]},
 {p:[-1385.6,3107.1],a:PI+.42,ancho:2.1,lado:'izq',placas:[{alto:.72,lineas:['[N-340] TORREBLANCA','TARRAGONA']}]},
 {p:[-1387.3,3105.6],a:PI+.42,ancho:2,libre:1.2,placas:[{alto:.62,lineas:['~Urbanitzacions','~Urbanizaciones']}]},
 {p:[-1304.2,3085.4],a:.12,ancho:1.5,libre:1.1,fondo:'#e9b23a',placas:[{alto:.34,lineas:['playas']}]},
 {p:[-1670.3,659],a:-.1,ancho:1.5,libre:.7,placas:[{alto:.5,lineas:['~urbanización','Montemolino']}]}
]
// Avisos de glorieta antes de la rotonda de la Paella, uno suelto y una pareja, y el de bicis en
// la acera de la rotonda de Heliòpolis, hacia Mohíno.
export const avisos=[[-1244.4,3369.2],[-1252.7,3402.2],[-1262.5,3399.8]].map(p=>({p,a:-2.893})).concat({p:[-911.6,3011.5],a:-2.675,tipo:'bici'})
// Lo que se puede golpear: los fustes de las banderolas y los postes de los murales.
export const fustes=()=>[...banderas.map(o=>cuadro(o.p,.45)),
 ...murales.flatMap(({p,a,ancho,postes:n=2})=>Array.from({length:n},(_,i)=>cuadro(move(p,a,.1,((i+.5)/n-.5)*ancho*(n>2?1.15:1.3)),.16)))]
