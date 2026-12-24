import './campo.js'
import './sierra.js'
import {filas} from './taller.js'
import {teja} from '../../parcelasG/taller.js'
import {apoya} from '../apoyo.js'
import {cotas} from './cotas.js'
export const alzadosHSueltas=filas().map(teja).map(apoya(cotas))
