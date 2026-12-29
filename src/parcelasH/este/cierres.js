import {vallas} from './vallas.js'
import {lindes,cortesLindes} from './lindes.js'
import {tramos} from '../../parcelasG/cierres.js'

// vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa y dónde abre.
// Traseras que en la ortofoto acaban en el pinar o en el barranco, sin muro.
// La calle particular de los Olivos pisa la esquina de 2664, y el final de la de
// les Cerves, la de 2910.
const abiertos=new Set(['2910/1','2664/4','2664/5','101/1','101/2','101/3','2357/0','2357/1','2357/2','2357/3','2357/4','2357/5','2357/6'])
// Calles que cruzan el linde: [finca, x, z, medio ancho].
const pasos=[]
// La señal de la esquina del Mirador quedaba delante del portón, que es estimado.
const corridas=[...lindes].map(([cp,[lineas,puertas,patios]])=>[cp,[lineas,cp===2895?puertas.map(([j,,w])=>[j,3.4,w]):puertas,patios]])
export const limitesHEste=tramos('h-este',vallas,corridas,abiertos,pasos)
export const cortesHEste=cortesLindes
