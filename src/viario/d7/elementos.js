import {nacional} from './secciones.js'

// Mástiles leídos por la base de su sombra y bionda del vértice del kart.
export function elementos({run,place}){
 const n=run(nacional)
 for(const [z,d] of [[824.6,10.9],[855,11.4]])place(n,z,d,'mast')
 for(let z=804;z<=852;z+=1.6)place(n,z,9.7,'rail','bionda')
}
