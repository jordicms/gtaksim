import './convento.js'
import './casas.js'
import {filas} from './taller.js'
import {cotas} from './cotas.js'
import {apoya} from '../apoyo.js'
// El convento tiene un solo alero: sus tres cuerpos comparten suelo.
const suelo=cotas.get(3465)
export const alzadosHBartola=filas().map(apoya(new Map([...cotas,[3466,suelo],[3467,suelo]])))
