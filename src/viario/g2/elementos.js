import * as v from './secciones.js'

// Contenedores sueltos, vistos en la calle: el del cruce de la Senda y los dos de debajo
// del viaducto.
export function elementos({run,place}){
 for(const [id,s,d]of [[v.senda,748,2.75],[v.norte,46.8,2.7],[v.norte,48.6,2.7]])place(run(id),s,d,'container','gray')
}
