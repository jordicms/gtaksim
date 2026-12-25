import {firmeSinAcera,trazos} from '../trazos.js'
import * as v from './secciones.js'

export function dibuja(view){
 const {runs}=view.viario
 if(!runs.size)return
 firmeSinAcera(view,[v.vilaroig,v.camino])
 // Línea entre los dos sentidos hasta el paso de cebra, y la del borde del mar.
 const {linea}=trazos(view),r=runs.get(v.avenida)
 if(!r)return
 for(let s=1;s<r.length-.5;s+=1.5)for(const d of [.1,3.25])linea(r.at(s,d),r.at(Math.min(r.length,s+1.5),d),.12)
}
