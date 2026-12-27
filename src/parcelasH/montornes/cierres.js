import {vallas} from './vallas.js'
import {lindes,cortesLindes} from './lindes.js'
import {tramos} from '../../parcelasG/cierres.js'

// vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa y dónde abre.
// Frentes que dan al monte y no tienen cierre.
const abiertos=new Set([])
// Calles que cruzan el linde: [finca, x, z, medio ancho].
const pasos=[[1823,-3012.4,3547.1,3.3],[1890,-3300.86,3282.1,2.1]]
// Portones estimados que caían sobre un muro medianero: se corren hasta dejarlo a un lado.
// La puertecita de la 2238, también estimada, quedaba detrás del banco del Carrer Ample.
const portones=new Map([['1827/2',4.2],['1888/0',4.65],['1895/5',4.5],['1898/0',4.75],['1800/0',3.95]])
const corridas=[...lindes].map(([cp,[lineas,puertas,patios]])=>[cp,[lineas,puertas.map(p=>portones.has(cp+'/'+p[0])&&p[2]>3?[p[0],portones.get(cp+'/'+p[0]),p[2]]:cp===2238&&p[0]===0&&p[2]<3?[0,p[1]+1.6,p[2]]:p),patios]])
export const limitesHMontornes=tramos('h-montornes',vallas,corridas,abiertos,pasos)
// Timonet: el muro del mapa asomaba metro y medio por delante de la esquina de la casa.
// Molta Pau: un trozo suelto de muro que entraba en la calzada.
// Ample: los bordes supuestos del patio repetían el muro de contención que ya está hecho.
const ample=[[3738,'-3257.9,3166.6/-3258.9,3168.6'],[3739,'-3258.9,3168.6/-3260.7,3172.2'],[3740,'-3260.7,3172.2/-3262.4,3175.7'],
 [3741,'-3262.4,3175.7/-3264.2,3179.3'],[3742,'-3264.2,3179.3/-3265.6,3182.1'],[3743,'-3266,3183/-3267.9,3186.9'],
 [3744,'-3267.9,3186.9/-3269.7,3190.8'],[3746,'-3274,3195.4/-3277.4,3194.8'],[3747,'-3278,3194.7/-3282,3193.8']]
// El resto del muro 659 quedaba delante de un portón: su corte llega ahora hasta el final.
export const cortesHMontornes=[...cortesLindes.map(c=>c[1]===659&&c[2]===0?[...c.slice(0,5),1,c[6]]:c),['w',652,0,'-3225.3,3532.6/-3232.3,3537.1',0,.19,'F1826'],
 // Puntas de medianera que asomaban por delante del cierre.
 ['w',679,0,'-3255,3481.5/-3218.5,3468.1',0,.026,'F1888'], ['w',645,0,'-3204,3587/-3181.1,3582.4',.9,1,'F1827'],['w',645,1,'-3181.1,3582.4/-3183.4,3573.3',0,1,'F1827'],
 ['w',662,3,'-3322.4,3441.4/-3336.9,3470.8',0,.039,'F1800'],['w',667,5,'-3333.5,3400.5/-3339.3,3429',.96,1,'F1898'],
 ['w',657,5,'-3085.1,3018.5/-3089.2,3017.4',0,1,'F2303'],...ample.map(([id,tramo])=>['b',id,0,tramo,0,1,'Ample'])]
