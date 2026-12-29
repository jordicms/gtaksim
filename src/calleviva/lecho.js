import {nodos} from './lechoDatos.js'

// Lo que baja el terreno dibujado en cada esquina de su malla de seis metros para no salir por
// encima de una calzada metida en la ladera. La cota que se pisa no cambia.
const baja=new Map()
for(const [x,l] of Object.entries(nodos))for(let i=0;i<l.length;i+=2)baja.set(+x*100000+l[i],l[i+1]/100)
export const bajoCalzada=(x,z)=>baja.get(x*100000+z)??0
