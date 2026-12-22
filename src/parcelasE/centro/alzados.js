// E centro · trece casillas: X de -8 a -1 en Z 8, y X de -5 a -1 en Z 9.
// Mismas filas que alzadosB4: [BU, cara, posición, fuente, tratamiento].
import {filas} from './obra.js'
import './ferrandis.js'
import './jaume.js'
import {casetaElectrica} from './urbanizaciones.js'
import './punta.js'
import './gimeno.js'

// Las seis casas de Sant Roc con caballete común toman la cota de su pareja.
const parejas=new Set([15761,15763,15765,15767,15768,15771])
export const alzadosECentro=[...filas().map(r=>{
 if(!parejas.has(r[0]))return r
 const {align,...spec}=r[4]
 return [...r.slice(0,4),spec]
}),...casetaElectrica]
