import {dist} from '../../geo.js'
import {boniche,mar,cruce,romerets,norte,nou,tren,servicio,bateria,enlace,martos,anna,
 ensanche,sur,farja,plaza,puente,barranco,rampa,deD1,enD3} from './secciones.js'

export function configura(plan,map){
 const {runs,repainted,marks}=plan,r=id=>runs.get(id)
 for(const t of runs.values()){
   t.lit=true
   t.tiles={color:'#cbc6ba'}
   if(!t.left||!t.right)t.walkSide=t.left?-1:t.right?1:0
 }
 // Franja de tierra compacta junto a la pista ciclista.
 r(tren).tiles={color:'#cdbb96'}
 r(anna).tiles={color:'#bdb7aa'}
 for(const id of [farja,plaza,puente,barranco,...deD1])r(id).tiles={color:'#d6b9a0'}
 // Al otro lado de cada límite la acera general está a ras de tierra.
 for(const [id,z] of [[romerets,540],[nou,540],[bateria,540],[sur,540]]){
   const t=r(id)
   t.cuts.push({s:Math.abs(t.p[0][1]-z)<.01?0:t.length,width:.44,joined:true})
 }
 // D1 baja la acera de la rampa del barranco en este mismo límite.
 {const t=r(rampa);t.cuts.push({s:Math.abs(t.p[0][0]+900)<.01?0:t.length,width:.44,joined:true})}
 // Las cebras desplazadas al borde de calzada sustituyen a las del mapa.
 for(const [x,z] of map.crossings)if(enD3(x,z)&&marks.some(m=>dist(m.p,[x,z])<3.1))repainted.add(x+','+z)
 const carril=(id,ida,vuelta=ida)=>{
   r(id).lane=al=>al?ida:vuelta
   r(id).guide=al=>al?ida:vuelta
 }
 for(const id of [boniche,mar,enlace,martos,anna,romerets])carril(id,0)
 // Un carril junto a la acera, con la fila aparcada al otro lado.
 carril(norte,-.1)
 carril(servicio,-.3)
 carril(bateria,-.5)
 carril(cruce,0)
 // Dos sentidos sobre calzadas que no están centradas en el eje.
 carril(nou,1.55,1.2)
 carril(tren,1.55)
 carril(sur,1.75,1.6)
 carril(ensanche,1.75)
 for(const id of [plaza,barranco])carril(id,1.6)
 // La baranda del barranco (D1) termina a 2,2 m del eje, por poniente. Quien
 // baja se ciñe al eje y quien sube se aparta lo mismo hacia su acera.
 carril(puente,.75,1.55)
 // El giro a Boniche empieza en el carril propio, sin pasar antes por el
 // centro del cruce.
 for(const [via,entra] of [[mar,sur],[boniche,nou]]){
   const u=r(entra),recto=r(via).guide
   r(via).guide=(al,camino,i,s)=>{
     const h=u.project(...camino[i])
     if(h.d>.01||u.project(...camino[i-1]).d>.03)return recto(al,camino,i,s)
     const ida=h.s>u.length/2
     return u.at(h.s,(ida?1:-1)*u.lane(ida))
   }
 }
 // La vía de servicio y la avenida se juntan en ángulo muy cerrado. Los dos
 // esperan 11 m antes, donde aún caben uno junto a otro, y pasa primero la
 // avenida. Con la espera general se cerraban el paso.
 for(const id of [servicio,tren]){
   const u=r(id),fin=u.p.at(-1)
   u.queue=(v,node)=>dist(node.p,fin)<.1?{distance:Math.max(0,u.length-u.project(...v.p).s-11)}:undefined
 }
 r(servicio).yieldTo=tren
}
