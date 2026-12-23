import {fila} from '../../parcelasC/casco/cierres.js'
import {vallas} from './vallas.js'
import {lindes,cortesLindes,calles} from './lindes.js'

// E sur · cinco casillas: X de -5 a -1 en Z 10.
// vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa y dónde abre.
// Mismas filas que limitesB4 y cortesB4.
//
// El jardín 14736 (Ferrocarril, al sur de Z 1960) comparte valla con la finca
// vecina 4474, que queda fuera de las 167 casillas. Los dos siguen con la suya.
const compartidos=new Set([14736])
// Almenara se curva hacia la finca 4606 y su acera pasa de la línea recta del
// Catastro. El muro la sigue por detrás, y el chaflán de Columbretes se queda
// sin sitio: los dos frentes se unen con un tramo corto.
const esquinas={'4606/1':null,'4606/2':[[-472.73,1961.9],[-474.29,1963.62]],'4606/3':[[-458.63,1914.02],[-472.73,1961.9]]}
const tramo=(line,k)=>k in esquinas?esquinas[k]:line
const valla=(cp,j)=>{const v=vallas.get(cp),[calle,st]=v.otra??[];return st&&calles.get(cp)?.[j]?.includes(calle)?{...v,st}:v}
export const limitesESur=[...lindes].flatMap(([cp,[lines,gates,yards]])=>lines.flatMap((line,j)=>compartidos.has(yards[j])||!tramo(line,cp+'/'+j)?[]:[fila(cp,valla(cp,j),tramo(line,cp+'/'+j),j,gates,yards[j],'e-sur')]))
export const cortesESur=cortesLindes
