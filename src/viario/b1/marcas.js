import {dist,move,yaw} from '../../geo.js'
import {edge,opening} from '../curbs.js'
import {marcasLote,carrilSobreAcera} from '../marcas.js'
import {enB1} from './secciones.js'
import {carrilVerde,reticula} from '../muntaner.js'

// Marcas propias de B1, encima de las comunes.
export function marcasB1(view){
 const {viario,map,strip,paint}=view
 marcasLote(view)
 // El carril bici de Muntaner va sobre la acera norte.
 carrilSobreAcera(view,32602189,25924252,1,enB1,carrilVerde)
 reticula(view)
 // Cuarter central: banda roja a cota de calzada en el lado oeste, entre
 // la plataforma clara y Muntaner (PNOA 2024-07). Uso sin confirmar.
 const cuarter=viario.runs.get(75746296)
 if(cuarter){
   const desde=cuarter.chain(-196),hasta=cuarter.chain(-141)
   for(let s=Math.min(desde,hasta);s<Math.max(desde,hasta);s+=3){
     const t=Math.min(s+3,Math.max(desde,hasta))
     strip(paint,cuarter.at(s,1.45),cuarter.at(t,1.45),2.3,0,.04,'#b46c56')
   }
 }
}
