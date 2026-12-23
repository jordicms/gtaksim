// E norte · nueve casillas: X de -9 a -1 en Z 7. Las parcelas se describen por
// calles; taller.js las reparte en sus caras medidas.
import './playa.js'
import './felip.js'
import './jaume.js'
import './matilde.js'
import './campo.js'
import {filas} from './taller.js'

// La caseta eléctrica 16314 cae en el patio de la 4817, pero está en Z 8: la
// describe E centro con su foto.
export const alzadosENorte=filas().filter(([bu])=>bu!==16314)
