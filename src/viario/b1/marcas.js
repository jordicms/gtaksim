import {dist,move,yaw} from '../../geo.js'
import {edge,opening} from '../curbs.js'
import {marcasLote,carrilSobreAcera} from '../marcas.js'
import {enB1} from './secciones.js'
import {carrilVerde,reticula} from '../muntaner.js'
import {trazos} from '../trazos.js'

// Marcas propias de B1, encima de las comunes.
export function marcasB1(view){
 const {viario,map,strip,paint}=view
 marcasLote(view)
 // El carril bici de Muntaner va sobre la acera norte.
 carrilSobreAcera(view,32602189,25924252,1,enB1,carrilVerde)
 reticula(view)
 // La Comba, ante el colegio: rayas a trazos de las dos filas y, en la entrada, el
 // cebreado blanco con su raya continua. Foto de noviembre de 2024 y ortofoto.
 // Las vallas y las balizas de ese cebreado no se ponen: ahí se forma la cola del colegio.
 // Mediterrània no lleva eje entre la Comba y Z 152. Desde ahí empieza el de la carretera.
 if(viario.runs.has(24883037))trazos(view).marca(24883037,0,{a:152,b:188,trazo:2.3,paso:6.2,w:.112})
 if(viario.runs.has(25924252)){
   const {zigzag,banda}=trazos(view)
   zigzag(25924252,-1449,-1497,3.95,5.8,4.4)
   banda(25924252,1,-1405,-1497,{fondo:2.15})
 }
 const comba=viario.runs.get(23970425)
 if(comba){
   const {linea,marca,zigzag}=trazos(view)
   for(const [k,a,b] of [[-1,-1478,-1378],[1,-1470,-1420],[1,-1392.6,-1378]]){
     const [i,f]=[comba.chain(a),comba.chain(b)].sort((x,y)=>x-y)
     for(let s=i+.6;s<f-1;s+=4.2)linea(comba.at(s,k*2.13),comba.at(Math.min(f,s+2.35),k*2.13),.09)
   }
   marca(23970425,2.13,{a:-1402.6,b:-1393.4,w:.12})
   zigzag(23970425,-1402.4,-1393.6,2.25,4.1,4.4,'#f4f3ec')
   zigzag(23970425,-1402.4,-1393.6,4.1,2.25,4.4,'#f4f3ec')
 }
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
