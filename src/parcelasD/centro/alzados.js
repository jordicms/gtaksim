// D centro y Frares · doce casillas: X de -5 a 0 en Z 3, X de -9 a -6 en Z 4, y X -9 y -8 en Z 5.
// Mismas filas que alzadosB4: [BU, cara, posición, fuente, tratamiento].
import {filas} from './obra.js'
import './ferrandis.js'
import './miravet.js'
import './argentina.js'
import './jaume.js'
import './romerets.js'
import './ferrocarril.js'
import './frares.js'

// Ocho bloques de CP 5279 miden en la foto las terrazas de la cara donde
// data/balconadas.json deducía otras. La marca retira las deducidas.
const medidas=new Set(['18605/0','18606/3','18609/3','18610/3','18613/3','18614/3','18617/0','18618/3'])
export const alzadosDCentro=filas().map(r=>medidas.has(r[0]+'/'+r[1])?[...r.slice(0,4),{...r[4],ownTerraces:true}]:r)
