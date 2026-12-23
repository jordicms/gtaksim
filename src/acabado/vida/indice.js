// Vida de la calle: vencejos, palomas que se apartan y sonido. Solo con ?acabado.
import {Vector3} from 'three'
import {segment} from '../../geo.js'
import {peso,zona} from '../piloto/zona.js'
import {aves} from './aves.js'
import {sonidoCalle} from './sonido.js'
import {catalog} from '../../shops.js'

const conMesas=new Set(['restaurante','bar','cafe','helados','pizza','pub'])
export function montar({scene,camera,map,s,small}){
 const survey=map.street||map.inland,altura=survey?.height,firme=survey?.pavement
 if(!altura)return {activar(){},actualizar(){}}
 const suelo=(x,z)=>altura(x,z)+(firme?.([x,z])||0)
 const calzadas=map.roads.filter(r=>!r.walk&&r.p.some(([x,z])=>x>-1050&&x<-900&&z>-440&&z<-20))
 const acera=([x,z])=>!calzadas.some(r=>r.p.some((b,i)=>i&&segment(x,z,r.p[i-1],b).d<(r.w||6)/2+.5))
 const pajaros=aves(scene,{suelo,small,libre:(p,r)=>acera(p)&&(s.walkable?.(p,r)??true)}),mira=new Vector3()
 const mesas=catalog.filter(l=>conMesas.has(l.trade)&&l.p&&peso(...l.p,{...zona,margen:1})>.5).map(l=>l.walk||l.p)
 let on=true,sonido
 return {aves:pajaros,mesas,
   activar(si){on=si;pajaros.activar(si)},
   sonar(ctx){sonido=sonidoCalle(ctx,mesas);return sonido},
   actualizar(rhythm){
     const p=s.player(),dentro=peso(...p,{...zona,margen:90})
     const salen=on&&dentro>0?pajaros.actualizar(s.t,camera.position,p,Math.abs(s.speed),rhythm.light,s.traffic):0
     if(!sonido)return
     if(salen)sonido.aleteo(salen)
     camera.getWorldDirection(mira)
     const l=Math.hypot(mira.x,mira.z)||1
     sonido.actualizar(s,camera.position,[-mira.z/l,mira.x/l],on,dentro)
   }}
}
