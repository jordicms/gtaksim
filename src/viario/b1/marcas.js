import {dist,move,yaw} from '../../geo.js'
import {edge,opening} from '../curbs.js'
import {marcasLote} from '../marcas.js'
import {enB1} from './secciones.js'

// Marcas propias de B1, encima de las comunes.
export function marcasB1(view){
 const {viario,map,strip,paint}=view
 marcasLote(view)
 // El carril bici de Muntaner va sobre la acera norte. Se repinta encima
 // porque la franja general queda bajo el nuevo pavimento elevado.
 const bici=map.roads.find(r=>r.id===32602189),muntaner=viario.runs.get(25924252)
 if(bici&&muntaner)for(let i=1;i<bici.p.length;i++){
   const a=bici.p[i-1],b=bici.p[i],n=Math.ceil(dist(a,b)/3),giro=yaw(a,b)
   for(let j=0;j<n;j++){
     const u=move(a,giro,j*dist(a,b)/n),v=move(a,giro,(j+1)*dist(a,b)/n)
     const m=[(u[0]+v[0])/2,(u[1]+v[1])/2],hit=muntaner.project(...m)
     if(!enB1(...m)||hit.offset<edge(muntaner,hit.s,1)||hit.offset>muntaner.right||opening(muntaner,hit.s,1))continue
     strip(paint,u,v,2.2,0,.128,'#b46c56')
   }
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
