// Ámbito de F sur (X −7…4, Z 18…24) para scripts/parcelas-c/plano.mjs y lindes.mjs.
//   node scripts/parcelas-c/plano.mjs scripts/parcelas-f-sur/zona.mjs
import {celdas} from './reparto.mjs'
export {celdas}
const fincas=[...celdas.keys()]
export default {nombre:'F sur',carpeta:'parcelasF/sur',sufijo:'FSur',caja:[-1360,1000,3130,4620],vistas:fincas,fincas}
