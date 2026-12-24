import {marcasLote} from '../marcas.js'
import {firmeSinAcera} from '../trazos.js'

// Ninguna calle de Montornés lleva pintado el eje: solo asfalto entre bordillos.
export function dibuja(view){
 if(!view.viario.runs.size)return
 marcasLote(view)
 firmeSinAcera(view)
}
