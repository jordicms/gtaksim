// Ámbito de F norte (X −7…−1, Z 11…14) para scripts/parcelas-c/plano.mjs y lindes.mjs.
//   node scripts/parcelas-c/plano.mjs scripts/parcelas-f-norte/zona.mjs
import {celdas} from './reparto.mjs'
export {celdas}
const fincas=[...celdas.keys()]
export default {nombre:'F norte',carpeta:'parcelasF/norte',sufijo:'FNorte',caja:[-1360,140,1880,2800],vistas:fincas,fincas}
