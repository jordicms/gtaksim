import './casas.js'
import {filas} from './taller.js'
import {teja} from '../../parcelasG/taller.js'
import {apoya} from '../../parcelasH/apoyo.js'
import {cotas} from './cotas.js'
export const alzadosCampo=filas().map(teja).map(apoya(cotas))
