// Cierres que ninguna zona recogía y pasos que una valla cortaba.
import {fila} from '../parcelasC/casco/cierres.js'

// CP 4810, el jardín de palmeras de Jaume I 224, al norte de la Òpera. Muros,
// setos y palmeras se han situado en la ortofoto PNOA de 2024-07, ±0,5 m. El
// muro va por dentro de la línea del Catastro, que pisa la acera. No hay foto
// de la calle: el color, la altura y la hoja del portón son estimados.
const tapia={muro:[1.987,.213,'#cdc6b8'],jamba:[.387,2.187,'#cdc6b8'],hoja:['#8d918c','lamas',1.887]}
const verde={...tapia,seto:[2.713,1.213,'#5f7f4a']}
const seto=(alto,ancho)=>({muro:[.213,.187,'#c9c3b5'],seto:[alto,ancho,'#587a45']})
// Copas de palmera contadas una a una. Cuelgan de la fila de Jaume I.
const palmeras=[[-440.7,1219.9],[-435.3,1220.3],[-428.1,1220.3],[-434.1,1214.7],[-447.7,1226],[-440.3,1226.7],[-428.7,1226.7],
 [-453.3,1235],[-448.5,1234.3],[-445.7,1237.3],[-454,1246],[-446,1244],[-446.3,1249.3],[-435.2,1238.3],[-428,1238.7],[-435,1244],
 [-434.7,1249.7],[-427.9,1250],[-443,1253.7],[-427.5,1255.7],[-432.3,1254],[-453.7,1258.7],[-446.7,1261],[-437.7,1258],[-428.3,1262],
 [-454.3,1267.7],[-446.8,1267],[-424.7,1265.3],[-429,1268.3],[-424.3,1270.7],[-440.7,1274.3],[-434.7,1274.7],[-428,1275.3],
 [-427,1190],[-441,1201.5],[-434.8,1201.3],[-441,1207]]
const lineas=[
 [verde,[-419.32,1280.4],[-420.9,1279.9]],
 [verde,[-420.9,1279.9],[-419.9,1211.6]],
 [tapia,[-419.9,1211.6],[-418.2,1166]],
 [tapia,[-418.2,1166],[-461.6,1165]],
 [tapia,[-461.6,1165],[-461.6,1153.6]],
 // Setos del jardín y de los otros dos bordes
 [seto(1.987,.887),[-421.4,1211.9],[-457.3,1211.1]],
 [seto(1.987,1.113),[-457.3,1211.1],[-457.4,1221.6]],
 [seto(1.987,1.113),[-457.4,1224.6],[-458.6,1272.4]],
 [seto(2.713,1.613),[-470,1151.6],[-534,1150.6]],
 [seto(2.713,1.613),[-534,1150.6],[-537.4,1199.6]]
]
const [,[ax,az],[bx,bz]]=lineas[1],largo=Math.hypot(bx-ax,bz-az),dx=(bx-ax)/largo,dz=(bz-az)/largo
const colgadas=palmeras.map(([x,z],i)=>[(x-ax)*dx+(z-az)*dz,(x-ax)*dz-(z-az)*dx,6.4+1.3*Math.sin(i*2.1),.96])
export const limitesCosturas=lineas.map(([st,a,b],j)=>{
 const row=fila(4810,{source:'E',st},[a,b],j,[[3,35.8,3.913]],undefined,'costura')
 return j===1?{...row,palms:colgadas}:row
})

// Pinar del oeste de la misma finca, por copas.
export const pinarOpera=[[-535,1205],[-528,1213],[-520,1206.5],[-541,1220],[-533,1224],[-541,1236],[-543,1248],[-535,1256],
 [-530,1247],[-512,1242],[-515,1235],[-501,1248],[-497,1256],[-494,1199],[-488,1205],[-492,1172],[-483,1171],[-481,1203],[-467,1158.5]]

export const cortesCosturas=[
 // Camino de tierra al este del camping: cruza la valla en el nudo que las dos
 // líneas comparten. La ortofoto enseña ahí el paso, sin puerta reconocible.
 ['w',635,6,'-1393.5,1432.5/-1399.8,1430.6',.69,1,'PNOA'],
 ['w',635,7,'-1399.8,1430.6/-1405.9,1428.6',0,.31,'PNOA']
]
