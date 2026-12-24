import './avenidas.js'
import './palmes.js'
import './cerves.js'
import './campo.js'
import {filas} from './taller.js'
import {teja} from '../../parcelasG/taller.js'
import {apoya} from '../apoyo.js'
import {cotas} from './cotas.js'
// El depósito de agua del campo mide 2,8 m; el Catastro le da tres plantas.
const DEPOSITO=5735
export const alzadosHEste=filas().map(teja).map(apoya(cotas)).map(r=>r[0]===DEPOSITO?[...r.slice(0,4),{...r[4],storeys:[1,2.8],losa:'#8fa294'}]:r)
