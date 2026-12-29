import {vallas} from './vallas.js'
import {lindes,cortesLindes} from './lindes.js'
import {tramos} from '../../parcelasG/cierres.js'

// vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa y dónde abre.
// Frentes que dan al monte y no tienen cierre.
const abiertos=new Set([])
// Calles que cruzan el linde: [finca, x, z, medio ancho].
const pasos=[]
// Portones estimados que caían sobre un muro medianero: se corren hasta dejarlo a un lado.
// En Melodia tapaban la puerta los contenedores y en Les Palmes, un espejo de tráfico.
const portones=new Map([['2148/0',5.2],['2149/0',4.3],['1769/0',6.6],['2376/0',6.8]])
const corridas=[...lindes].map(([cp,[lineas,puertas,patios]])=>[cp,[lineas,puertas.map(p=>portones.has(cp+'/'+p[0])&&p[2]>3?[p[0],portones.get(cp+'/'+p[0]),p[2]]:p),patios]])
export const limitesHCentro=tramos('h-centro',vallas,corridas,abiertos,pasos)
// Vallas del mapa que entraban en la calzada: la punta de una finca en mitad del Coscoll,
// dos trozos delante de una entrada en la Avinguda de la Parreta y una esquina sobre un camino.
export const cortesHCentro=[...cortesLindes.map(c=>c[1]===747&&c[2]===0?[...c.slice(0,5),1,c[6]]:c[1]===747&&c[2]===3?[...c.slice(0,4),0,1,c[6]]:c),
 ['w',699,3,'-2689.7,2600.9/-2727.5,2600.8',0,.08,'F2672'],
 ['w',747,1,'-2731,3131.3/-2727.6,3132.3',0,1,'F2136'],
 ['w',687,0,'-2588.3,3307.7/-2634,3240.6',0,.045,'Camino'],['w',687,3,'-2654.8,3386.2/-2588.3,3307.7',.735,1,'Camino']]
