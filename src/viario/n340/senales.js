import {banderas,murales,puntas} from './carteles.js'
import {bandera,mural,flechas} from '../carretera/paneles.js'

// Paneles de dirección de la N-340 y sus enlaces.
export function dibujaSenales(v){
 for(const o of banderas)bandera(v,o)
 for(const o of murales)mural(v,o)
 for(const o of puntas)flechas(v,o)
}
