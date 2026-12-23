// Ámbito de F centro (X −7…1, Z 15…17) para scripts/parcelas-c/plano.mjs y lindes.mjs.
//   node scripts/parcelas-c/plano.mjs scripts/parcelas-f-centro/zona.mjs
import {celdas} from './reparto.mjs'
export {celdas}
const fincas=[...celdas.keys()]
export default {nombre:'F centro',carpeta:'parcelasF/centro',sufijo:'FCentro',caja:[-1360,460,2590,3340],vistas:fincas,fincas}
