import {cuneta} from './cuneta.js'
import {box} from '../../art.js'
import {marcasLote} from '../marcas.js'
import {roadStop,roadCycle} from '../markings.js'
import {dibujaSendas} from '../viaVerde.js'
import {juan,guarner,avenida} from './trazas.js'
import {alto} from './calle.js'
import {cierres} from './cierres.js'

const blanco='#f3efdf'
export function dibuja(view){
 const {viario:b,strip,paint,asphalt,height,batch}=view
 const g=b.runs.get(guarner),a=b.runs.get(avenida),j=b.runs.get(juan)
 if(!g)return
 marcasLote(view)
 cierres(view)
 dibujaSendas(view)
 cuneta(view)
 const line=(p,q,w=.112,c=blanco,h=.043)=>strip(paint,p,q,w,0,h,c)
 const stop=roadStop(line),bici=roadCycle(line)
 // V18. Barra y letras solo en el carril de salida de Guarner.
 const st=g.chain(alto)
 line(g.at(st),g.at(st,2.77),.32)
 stop(g.at(st-2.05,1.39),g.angle(st),.92)
 // En Barcelona se conserva la continua al salir de Baladres.
 const inicio=a.chain(-1452.36),inter=a.chain(-1477)
 line(a.at(0),a.at(inicio))
 for(let i=inicio+3;i<a.length;i+=6.29){
   if(Math.abs(inter-i-1.11)<5.4)continue
   line(a.at(i),a.at(Math.min(a.length,i+2.35)))
 }
 // V9–12. La separación del carril bici tiene dos rayas y resaltes
 // bajos, y acaba antes de que la vía se aparte hacia la ladera.
 for(let s=0;s<83;s+=2){
   const t=Math.min(83,s+2)
   strip(asphalt,j.at(s,3.21),j.at(t,3.21),.89,0,.005,'#e1e2dc',.022)
   for(const d of [2.91,3.51])line(j.at(s,d),j.at(t,d),.126)
   if(s%4===0){
     const [x,z]=j.at(s+1,3.21)
     batch.add(box,'#6e746f',x,height(x,z)+.041,z,.24,.082,.64,-j.angle(s))
     batch.add(box,'#e4dbac',x,height(x,z)+.092,z,.09,.017,.24,-j.angle(s))
   }
 }
 for(const s of [13,65])bici(j.at(s,4.87),j.angle(s),.054)
 const f=j.chain(-452.68),t=j.chain(-461.02)
 line(j.at(f,-2.87),j.at(t,-4.75))
 line(j.at(f,-2.87),j.at(t,-2.87))
 for(let s=f+2.38;s<t;s+=1.38){
   const d=(s-f)*1.84/(t-f)
   line(j.at(s,-2.9),j.at(s-d*.74,-2.9-d*.84),.153)
 }
}
