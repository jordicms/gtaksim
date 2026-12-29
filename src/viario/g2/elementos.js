import * as v from './secciones.js'

// Los dos contenedores de debajo del viaducto, vistos en la calle. El del cruce de la Senda
// cae en la zona de la N-340: ../basuras.js.
export function elementos({run,place}){
 for(const [id,s,d]of [[v.norte,46.8,2.7],[v.norte,48.6,2.7]])place(run(id),s,d,'container','gray')
}
