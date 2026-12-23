import {fila} from '../../parcelasC/casco/cierres.js'
import {vallas} from './vallas.js'
import {lindes,cortesLindes} from './lindes.js'

// D sur · dieciocho casillas: X de -7 a 0 en Z 5 y toda la fila Z 6.
// vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa y dónde abre.
// Tapia lisa entre las villas de la playa. No se ve desde la calle: estimada.
const lado={source:'E',st:{muro:[1.587,.187,'#ebe5d8']}}
// Frares, CP 4991: lados de Lluís Vives y Castell Sufera, por detrás de la acera.
// Muro crema y portón verde de Lluís Vives por la foto del Catastro. El alto, el
// seto y el sitio exacto del portón son estimados con la ortofoto.
const crema={muro:[1.413,.213,'#ece0c8'],jamba:[.387,1.713,'#ece0c8'],seto:[1.913,.513,'#7f9b69'],hoja:['#3f6b4f','lamas',1.613]}
const esquinas=[
 [[-308.95,1058.2],[-308.2,1047.6]],[[-308.2,1047.6],[-307.95,1046.2]],
 [[-307.95,1046.2],[-306.76,1044.4]],[[-306.76,1044.4],[-306.22,1037.1]],
 [[-356.4,1037.3],[-357.95,1057.6]]
].map((l,j)=>fila(4991,{source:j<4?'F':'E',st:crema},l,'l'+j,j?[]:[['l0',8,3.413]],undefined,'sur'))
export const limitesDSur=[...lindes].flatMap(([cp,[lines,gates,yards,,sides=[]]])=>[
 ...lines.map((line,j)=>fila(cp,vallas.get(cp),line,j,gates,yards[j],'sur')),
 ...sides.map((line,j)=>fila(cp,lado,line,'m'+j,[],undefined,'sur'))]).concat(esquinas)
export const cortesDSur=cortesLindes
