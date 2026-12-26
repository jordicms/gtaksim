import './casas.js'
import {filas,altos} from './taller.js'
import {teja} from '../../parcelasG/taller.js'
import {apoya} from '../../parcelasH/apoyo.js'
import {cotas} from './cotas.js'
// La altura de planta es la de la fachada medida: así no queda escalón entre las dos.
const altura=r=>{const a=altos.get(r[0]);return a?[...r.slice(0,4),{...r[4],storeys:a}]:r}
// En el casco, llano, cada cuerpo sigue la acera de su finca; fuera, el terreno.
const casco=([x,z])=>x>-1180&&x<-790&&z>-420&&z<420,enLadera=apoya(cotas)
export const alzadosAnexos=filas().map(teja).map(altura).map(r=>casco(r[2].split('/')[0].split(',').map(Number))?r:enLadera(r))
