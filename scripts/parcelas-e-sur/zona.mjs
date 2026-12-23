// Ámbito de E sur (X −5…−1, Z 10) para scripts/parcelas-c/plano.mjs y lindes.mjs.
//   node scripts/parcelas-c/plano.mjs scripts/parcelas-e-sur/zona.mjs
import plots from '../../data/plots.json' with {type:'json'}
import {repartoE} from '../parcelas-e/zonas.mjs'
export const celdas=repartoE(plots,'sur')
const fincas=[...celdas.keys()]
// Casi todo son bloques y casas exentos: se ven por los cuatro lados.
export default {nombre:'E sur',carpeta:'parcelasE/sur',sufijo:'ESur',caja:[-1000,160,1660,2160],vistas:fincas,fincas}
