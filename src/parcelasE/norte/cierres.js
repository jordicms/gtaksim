// E norte · nueve casillas: X de -9 a -1 en Z 7. Mismas filas que limitesB4 y
// cortesB4. vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa, a
// qué calle da y dónde abre.
import {fila} from '../../parcelasC/casco/cierres.js'
import {vallas} from './vallas.js'
import {lindes,calles,cortesLindes} from './lindes.js'

// Tapia lisa entre las villas de la playa. No se ve desde la calle: estimada.
const tapia={source:'E',st:{muro:[1.587,.187,'#ebe5d8']}}
const lado=(v,calle='',j)=>v.frentes?.[j]??Object.entries(v.lados??{}).find(([k])=>calle.includes(k))?.[1]??v.st
// La Òpera, CP 4811: de la valla que dibuja `lodgings.js` a la esquina, y Jaume I.
// Muro gris y chapa perforada por la foto de Matilde Salvador. El seto y la
// entrada de coches de Jaume I salen de la ortofoto; la hoja es estimada.
const chapa={muro:[.973,.218,'#655f60'],reja:[.987,'perforada','#959b97',2.35],jamba:[.313,1.987,'#c9c8c2'],seto:[2.187,.913,'#6f8f5a'],hoja:['#959b97','lamas',1.887]}
const opera=[[[-452.2,1321.33],[-420.47,1326.09]],[[-420.47,1326.09],[-419.32,1280.4]]]
 .map((l,j)=>fila(4811,{source:'F',st:chapa},l,'o'+j,j?[['o1',43.4,3.913]]:[],undefined,'enorte'))
const cortesOpera=[
 ['b',11622,0,'-419.3,1285.1/-419.5,1289.8',0,1,'F4811'],
 ['b',11623,0,'-419.5,1289.8/-419.6,1294.6',0,1,'F4811'],
 ['b',11624,0,'-419.6,1294.6/-419.7,1299.4',0,1,'F4811'],
 ['b',11625,0,'-419.7,1299.4/-419.8,1304.2',0,1,'F4811'],
 ['b',11626,0,'-419.8,1304.2/-420,1308.9',0,1,'F4811'],
 ['b',11627,0,'-420,1308.9/-420.1,1313.7',0,1,'F4811'],
 ['b',11628,0,'-420.1,1313.7/-420.2,1318.5',0,1,'F4811'],
 ['b',11629,0,'-420.2,1318.5/-420.4,1323.2',0,1,'F4811'],
 ['b',11630,0,'-420.4,1323.2/-420.5,1328',0,1,'F4811']
]
export const limitesENorte=[...lindes].flatMap(([cp,[lines,gates,yards,,sides=[]]])=>{
 const v=vallas.get(cp)
 return [...lines.map((line,j)=>fila(cp,{...v,st:lado(v,calles.get(cp)?.[j],j)},line,j,gates,yards[j],'enorte')),
  ...sides.map((line,j)=>fila(cp,tapia,line,'m'+j,[],undefined,'enorte'))]
}).concat(opera)
export const cortesENorte=[...cortesLindes,...cortesOpera]
