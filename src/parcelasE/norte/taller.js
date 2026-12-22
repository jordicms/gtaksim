// E norte usa el compositor del casco con su propio plano medido y su lista.
import plano from './plano.js'
import {leer,finca as componer} from '../../parcelasC/casco/fachada.js'

export const taller={lotes:leer(plano),salida:[]}
export const finca=(cp,source,s)=>componer(cp,source,s,taller)
export const filas=()=>taller.salida
