import {urbanizacion} from './ficha.js'
import {lugares} from './lugares.js'
import * as datos from './datos/indice.js'

// Urbanizaciones con acabado ligero. Van detrás de las calles con ficha: donde
// las dos se tocan, manda la calle. Con ?ligero=no se quedan como estaban.
const quita=new URLSearchParams(globalThis.location?.search).get('ligero')==='no'
export const ligeras=quita?[]:lugares.flatMap(l=>urbanizacion({...l,datos:datos[l.id]}))
