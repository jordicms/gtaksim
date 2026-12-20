import {margenes} from './margenes.js'
import {move,yaw} from '../../geo.js'
import {box} from '../../art.js'
import {marcasLote} from '../marcas.js'
import {roadStop,roadCycle} from '../markings.js'
import {dibujaSendas} from '../viaVerde.js'
import {edge,opening} from '../curbs.js'
import {avenida,hotel,playa,pedrera,termal,puente,bifurca,enlace,costa} from './trazas.js'
import {alto} from './calle.js'
import {cierres} from './cierres.js'

const blanco='#f3efdf',amarillo='#efc143'
export function dibuja(view){
 const {viario:b,strip,paint,height,batch,plants}=view
 if(!b.runs.has(puente))return
 const r=id=>b.runs.get(id)
 dibujaSendas(view)
 marcasLote({...view,viario:{runs:b.runs,marks:b.marks.filter(m=>!m.bici)}})
 cierres(view)
 margenes(view)
 const linea=(p,q,w=.112,c=blanco,h=.043)=>strip(paint,p,q,w,0,h,c)
 const stop=roadStop(linea),bici=roadCycle(linea)
 // V21–22. Dos cruces ciclistas al ras, entre líneas de cuadrados.
 // Se conserva el centro del cruce para los rebajes y las prioridades.
 for(const m of b.marks.filter(m=>m.bici)){
   const a=m.a-Math.PI/2,p=m.p
   linea(move(p,a,-m.leave),move(p,a,-m.enter),2.34,'#ac6154',.049)
   for(const k of [-1,1])for(let s=-m.leave+.17;s<-m.enter-.22;s+=.71)
     linea(move(p,a,s,k*1.35),move(p,a,s+.357,k*1.35),.367,blanco,.061)
 }
 bici([31.01,-1800.47],yaw([25.9,-1798.8],[38.5,-1803]),.064)
 const salida=r(hotel),s=salida.chain(alto)
 linea(salida.at(s,-1.62),salida.at(s,1.67),.36)
 stop(salida.at(s-2.16),salida.angle(s),.88)
 const barras=[
   [avenida,-1736.46,0,3.2],[839714417,-1741.64,-3.19,0],
   [hotel,-1731.08,-1.69,1.69],[bifurca,-1774.94,0,2.85],
   [bifurca,-1769.27,-2.85,0],[enlace,10.85,-1.65,1.65]
 ]
 for(const [id,n,d,t] of barras){
   const u=r(id),s=u.chain(n)
   linea(u.at(s,d),u.at(s,t),.29)
 }
 for(const id of costa){
   const u=r(id)
   for(let s=0;s<u.length-(id===costa[0]?7:0);s+=3)linea(u.at(s),u.at(Math.min(s+3,u.length)))
 }
 for(const [id,k,desde,hasta] of [
   [hotel,1,-1706,-1718],[playa,-1,-1704,-1697],[puente,-1],[puente,1],
   [termal,-1,178,24.81],[pedrera,-1,-4,-112.5],[586081336,-1],[288598297,1],[288598296,-1]
 ]){
   const u=r(id),origen=desde?u.chain(desde):0,fin=hasta?u.chain(hasta):u.length
   for(let s=origen;s<fin;s++){
     if(opening(u,s,k)||u.cuts.some(c=>(!c.k||c.k===k)&&Math.abs(s+.5-c.s)<c.width/2+.24))continue
     const f=t=>u.at(t,k*(edge(u,t,k)-.093))
     linea(f(s),f(Math.min(s+1,fin)),.129,amarillo)
   }
 }
 // V23–24. Marquesina abierta sobre el banco, dos montantes fuera
 // del recorrido por la acera. La huella del banco protege los pies.
 const sitio=b.sites.find(o=>o.kind==='bench')
 if(sitio){
   const {p,a}=sitio,h=height(...p)
   for(const s of [-.78,.78]){
     const [x,z]=move(p,a,s)
     batch.add(box,'#475653',x,h+1.23,z,.09,2.46,.092,-a)
   }
   batch.add(box,'#556763',p[0],h+2.42,p[1],1.61,.14,3.68,-a)
   batch.add(box,'#d7e3de',p[0],h+2.53,p[1],1.59,.094,3.64,-a)
 }
 for(const [x,z,k] of [[-104,-1874,1.83],[-102,-1870,1.65],[-106.2,-1873.21,1.42],
   [-101.66,-1874.2,1.61],[-90.1,-1872.32,1.48],[-87.75,-1872.08,1.23]]){
   batch.add(plants.Seto,'#648146',x,height(x,z)+.89,z,1.84,k,2.21,k)
 }
}
