import './campo.js'
import './hileras.js'
import {filas} from './taller.js'
import {teja} from '../../parcelasG/taller.js'
import {apoya} from '../apoyo.js'
import {cotas} from './cotas.js'
// Últimas fincas de fuera del casco: casas de campo enteras y las caras que les faltaban
// a las hileras con diseño propio.
export const alzadosHResto=filas().map(teja).map(apoya(cotas))
