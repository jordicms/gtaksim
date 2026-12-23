import * as T from 'three'
import {elevation} from '../../geo.js'
import {peso,vivero} from './zona.js'
import {prepararSombras,sombrasLejanas} from './luz.js'
import {prepararFarolas,horas,farolas} from './horas.js'
import {materiales} from './materiales.js'
import {arboles} from './arbol.js'
import {tramo} from '../fachada/tramo.js'
import {pantallaLimpia} from './pantalla.js'
import {montar as locales} from '../locales/indice.js'
import {montar as suelo} from '../suelo/indice.js'
import {montar as gente} from '../gente/indice.js'
import {montar as vida} from '../vida/indice.js'
import {montar as coches} from '../coches/indice.js'

// Prueba de acabado en la salida. Solo existe con ?acabado en la dirección:
// sin él, el juego no carga nada de esto ni cambia un solo material.
export const pedido=()=>new URLSearchParams(location.search).has('acabado')
export function piloto(map,maps){
 prepararSombras();prepararFarolas()
 const huerto=vivero.huerto={puestos:[],raiz:new T.Group(),grupo(scene){scene.add(this.raiz);return this.raiz}}
 huerto.raiz.name='Árboles de calle · antes'
 const survey=map.street||map.inland,altura=survey?.height||elevation(map)
 const mat=materiales(altura),previo=maps.extendRelief
 maps.extendRelief=shader=>{previo?.(shader);mat.pared(shader)}
 const grupos=[],bloques=[]
 vivero.levantar=g=>{bloques.push(g);casas?casas.levantar(g):grupos.push(g)}
 let casas,partes=[],reloj,on=new URLSearchParams(location.search).get('acabado')!=='antes',sombras,copas,ctx,pantalla
 const fuera={},bombillas=[]
 // Miles de bombillas de 80 caras repartidas por toda la ciudad. De día y a más
 // de unos metros, 20 bastan: pagan de sobra los árboles y la sombra nueva.
 function buscarBombillas(scene){
   const simple=new T.IcosahedronGeometry(1,0)
   scene.traverse(o=>{
     const g=o.geometry
     if(o.isInstancedMesh&&g.type==='IcosahedronGeometry'&&g.parameters.radius===1&&g.attributes.position.count===240&&o.material.isMeshBasicMaterial&&o.instanceMatrix.count>200)bombillas.push([o,g,simple])
   })
 }
 function aplicar(){
   const {renderer,sun}=ctx
   mat.uniforms.acabado.value=on?1:0
   copas.activar(on)
   for(const [o,antes,simple] of bombillas)o.geometry=on?simple:antes
   renderer.toneMapping=on?T.CustomToneMapping:T.NeutralToneMapping
   sun.shadow.radius=on?2.1:1.4
   sun.shadow.needsUpdate=true
   for(const p of partes)p.activar(on)
   pantalla.activar(on)
 }
 return {
   conectar(context,s,small){
     ctx=context
     sombras=sombrasLejanas(ctx.scene,ctx.renderer,ctx.sun,small)
     mat.suelo(small)
     mat.repasar(ctx.scene)
     buscarBombillas(ctx.scene)
     copas=arboles(ctx.scene,ctx.sun,huerto,small)
     casas=tramo(ctx,maps,small)
     for(const g of grupos.splice(0))casas.levantar(g)
     partes=[locales,suelo,gente,vida,coches].map(f=>f({...ctx,map,maps,mat,s,small,bloques}))
     reloj=horas(ctx,partes[0].locales)
     pantalla=pantallaLimpia(()=>{on=!on;aplicar();return on},()=>on)
     aplicar()
     window.acabadoPiloto={get activo(){return on},poner(v){if(v!==on){on=v;aplicar()}},arboles:copas.cuantos,sombras:sombras.luz,casas,farolas,partes:Object.fromEntries(['locales','suelo','gente','vida','coches'].map((n,i)=>[n,partes[i]]))}
   },
   // Después de que el juego fije la luz de la hora y antes de dibujar.
   luz(rhythm,s){
     const {sun,fill,renderer,camera}=ctx
     const p=s.player(),q=on&&!s.flight?1:0
     copas.actualizar(s.t,camera)
     sombras.actualizar(camera,!!q,s.speed>1)
     casas.actualizar(camera,!!q,rhythm)
     for(const p of partes)p.actualizar(rhythm,!!q)
     if(!q){reloj.apagar();renderer.toneMappingExposure=1.065;return}
     const dia=rhythm.light
     // El borde más suave lee más lejos en el mapa: con sol rasante, sin este
     // margen los muros se rayan con su propia sombra.
     sun.shadow.normalBias=Math.max(sun.shadow.normalBias,.075)
     // Más diferencia entre sol y sombra, con la sombra algo azul.
     sun.intensity*=1+.6*dia
     sun.color.lerp(fuera.sol??=new T.Color('#ffe2b8'),.35*dia)
     fill.intensity*=1-.16*dia
     fill.color.lerp(fuera.cielo??=new T.Color('#a9c4e4'),.3*dia)
     fill.groundColor.lerp(fuera.suelo??=new T.Color('#8d8375'),.4*dia)
     renderer.toneMappingExposure=(1.065+.78*dia)*reloj.actualizar(rhythm)
     mat.uniforms.acabado.value=1
     pantalla.dentro=peso(...p)>.5
   },
   cuadro(s){pantalla.cuadro(s)}
 }
}
