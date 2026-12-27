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
 {p:[-1116.4,-1120.1],a:PI,brazo:-5,placas:[{d:-3.2,ancho:3.5,alto:1.35,lineas:nord,flecha:bajaDer}]}
]
export const murales=[
 {p:[-1535,4083.4],a:.35,ancho:5.2,alto:2.4,postes:3,libre:1.5,pestana:'750 m',lineas:sur,simbolo:'playa',flecha:subeDer},
 {p:[-1246.6,2251],a:.12,ancho:2.6,alto:2.4,libre:1.5,pestana:'700 m',lineas:['Benicàssim','Benicasim'],simbolo:'paisaje',flecha:subeDer,tipo:'marron'},
 {p:[-1098.7,-832],a:-.02,ancho:3.4,alto:1.3,libre:1.5,lineas:nord,flecha:subeDer},
 {p:[-1087.7,-646],a:-.067,ancho:3,alto:1.2,libre:1.5,pestana:'200 m',lineas:nord,flecha:subeDer},
 {p:[-1217.4,170.6],a:PI+.1,ancho:3.9,alto:1.9,libre:1.5,pestana:'300 m',lineas:['BENICÀSSIM (centre)','BENICASIM (centro)'],simbolo:'playa',flecha:subeDer},
 // Croquis de la rotonda del centro, en el césped de la salida.
 {p:[-1108.6,712],a:.05,ancho:4.2,alto:3,postes:3,libre:1.2,salidas:[
   [-PI*.42,['[N-340] CASTELLÓ','CASTELLÓN'],.04,.3],[0,['[CV-147] Desert de','les Palmes'],.3,.1],
   [PI*.36,['BENICÀSSIM','BENICASIM','~platja / playa'],.66,.34],[PI*.72,['[N-340]','TARRAGONA'],.66,.76]]}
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
// Lo que se puede golpear: los fustes de las banderolas y los postes de los murales.
export const fustes=()=>[...banderas.map(o=>cuadro(o.p,.45)),
 ...murales.flatMap(({p,a,ancho,postes:n=2})=>Array.from({length:n},(_,i)=>cuadro(move(p,a,.1,((i+.5)/n-.5)*ancho*(n>2?1.15:1.3)),.16)))]
