import {vallas,libres} from './vallas.js'
import {lindes,cortesLindes} from './lindes.js'
import {tramos} from '../../parcelasG/cierres.js'

// vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa y dónde abre. En las
// fincas `libres` el jardín se abre al monte: la valla genérica se va y no hay otra.
const abiertos=new Set([...lindes].filter(([cp])=>libres.has(cp)).flatMap(([cp,[l]])=>l.map((_,j)=>cp+'/'+j)))
export const limitesHRefugi=tramos('h-refugi',vallas,lindes,abiertos,[])
export const cortesHRefugi=cortesLindes
