// Vida de la calle: vencejos, palomas que se apartan y sonido. Se quita con ?acabado=no.
import {Vector3} from 'three'
import {segment} from '../../geo.js'
import {pesoPropio,enAlguna,lejania} from '../piloto/zona.js'
import {calles} from '../calles/indice.js'
import {aves} from './aves.js'
import {sonidoCalle} from './sonido.js'
import {catalog} from '../../shops.js'

const conMesas=new Set(['restaurante','bar','cafe','helados','pizza','pub'])
export function montar({scene,camera,map,s,small}){
 const survey=map.street||map.inland,altura=survey?.height,firme=survey?.pavement
 if(!altura)return {activar(){},actualizar(){}}
 const suelo=(x,z)=>altura(x,z)+(firme?.([x,z])||0)
 const suyas=calles.filter(c=>c.vida),corros=suyas.flatMap(c=>c.vida.palomas??[]),cielos=suyas.filter(c=>c.vida.vencejos!==undefined)
 const calzadas=map.roads.filter(r=>!r.walk&&r.p.some(([x,z])=>suyas.some(({vida:{calzadas:q}})=>q&&x>q.x0&&x<q.x1&&z>q.z0&&z<q.z1)))
 const acera=([x,z])=>!calzadas.some(r=>r.p.some((b,i)=>i&&segment(x,z,r.p[i-1],b).d<(r.w||6)/2+.5))
 const pajaros=aves(scene,{corros,suelo,small,libre:(p,r)=>acera(p)&&(s.walkable?.(p,r)??true)}),mira=new Vector3()
 const mesas=catalog.filter(l=>conMesas.has(l.trade)&&l.p&&enAlguna(...l.p,.5)).map(l=>l.walk||l.p)
 let on=true,sonido
 return {aves:pajaros,mesas,
   activar(si){on=si;pajaros.activar(si)},
   sonar(ctx){sonido=sonidoCalle(ctx,mesas);return sonido},
   actualizar(rhythm){
     const p=s.player(),dentro=pesoPropio(...p,90)
     // Los vencejos van sobre el eje de la calle más próxima que los tenga.
     let eje,cerca=120
     for(const c of cielos){const d=lejania(...p,c.marco);if(d<cerca){cerca=d;eje=c.vida.vencejos}}
     const salen=on&&dentro>0?pajaros.actualizar(s.t,camera.position,p,Math.abs(s.speed),rhythm.light,s.traffic,eje):0
     if(!sonido)return
     if(salen)sonido.aleteo(salen)
     camera.getWorldDirection(mira)
     const l=Math.hypot(mira.x,mira.z)||1
     sonido.actualizar(s,camera.position,[-mira.z/l,mira.x/l],on,dentro)
   }}
}
