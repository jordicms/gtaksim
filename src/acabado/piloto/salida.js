import * as T from 'three'
import {lucesApagadas} from '../../llamadas.js'
import {elevation} from '../../geo.js'
import {formaDe} from '../forma.js'
import {peso,lejania,enAlguna,vivero} from './zona.js'
import {calles} from '../calles/indice.js'
import {terreno} from './terreno.js'
import {obras,ritmo,turnos} from './obra.js'
import {registroSectores} from './sectores.js'
import {tarjeta} from './recorte.js'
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
import {montar as propio} from '../propio.js'
import {recorte} from '../vista/oculto.js'
import {sombrasFijas} from '../vista/sombras.js'

// Acabado de las calles registradas en src/acabado/calles/. Viene puesto.
// Con ?acabado=no en la dirección el juego no carga nada de esto ni cambia un solo material.
// Lo propio de cada calle se levanta y se suelta a estos metros de su marco.
const ENTRA=230,SALE=300
const pide=()=>new URLSearchParams(globalThis.location?.search).get('acabado')
export const pedido=()=>pide()!=='no'
// Con `?acabado` salen el botón y las teclas para comparar.
const comparar=()=>pide()!==null
export function piloto(map,maps){
 prepararSombras();prepararFarolas();lucesApagadas()
 const huerto=vivero.huerto={puestos:[],raiz:new T.Group(),grupo(scene){scene.add(this.raiz);return this.raiz}}
 huerto.raiz.name='Árboles de calle · antes'
 const survey=map.street||map.inland,altura=survey?.height||elevation(map)
 const mat=materiales(altura),previo=maps.extendRelief
 maps.extendRelief=shader=>{previo?.(shader);mat.pared(shader)}
 const registro=registroSectores(),{bloques}=registro
 vivero.levantar=registro.levantar
 // La tecla O, o `recorte=no` en la dirección, vuelven a dibujarlo todo para comparar.
 let recorta=new URLSearchParams(location.search).get('recorte')!=='no',tapa=true,oculto,fijas
 let casas,partes=[],reloj,on=new URLSearchParams(location.search).get('acabado')!=='antes',sombras,copas,ctx,pantalla
 const fuera={},bombillas=[],obra=obras(),dentro=new Set(),destino=new T.Vector3()
 let turno=0,ligero=false
 function residencia({x,z}){
   for(const c of calles){
     const d=lejania(x,z,c.marco)
     if(d<ENTRA&&!dentro.has(c)){dentro.add(c);for(const p of partes)if(p.entrar)obra.poner(p.entrar(c),d,c)}
     else if(d>SALE&&dentro.delete(c)){
       obra.cancelar(c)
       for(const p of partes)p.salir?.(c)
     }
   }
 }
 // Miles de bombillas de 80 caras repartidas por toda la ciudad. De día y a más
 // de unos metros, 20 bastan: pagan de sobra los árboles y la sombra nueva.
 function buscarBombillas(scene){
   const simple=new T.IcosahedronGeometry(1,0)
   scene.traverse(o=>{
     if(!o.isInstancedMesh)return
     const g=formaDe(o)
     if(g.type==='IcosahedronGeometry'&&g.parameters.radius===1&&g.attributes.position.count===240&&o.material.isMeshBasicMaterial&&o.instanceMatrix.count>200)bombillas.push([o,g,simple])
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
     ctx=context;ligero=small;tarjeta.renderer=ctx.renderer
     sombras=sombrasLejanas(ctx.scene,ctx.renderer,ctx.sun,small)
     mat.suelo(small)
     mat.repasar(ctx.scene)
     buscarBombillas(ctx.scene)
     copas=arboles(ctx.scene,ctx.sun,huerto,small)
     casas=tramo(ctx,maps,small,registro)
     if(!small)fijas=sombrasFijas(ctx.scene,ctx.renderer,ctx.sun)
     oculto=recorte(ctx.scene,altura,ctx.renderer)
     if(comparar())addEventListener('keydown',e=>{
       if(e.code!=='KeyO'||e.repeat||e.metaKey||e.altKey||e.ctrlKey||e.target?.matches?.('input,textarea,select'))return
       recorta=!recorta;pantalla.aviso('Recorte · '+(recorta?'sí':'no'))
     })
     partes=[locales,suelo,gente,vida,coches,propio].map(f=>f({...ctx,map,maps,mat,s,small,bloques,obra}))
     reloj=horas(ctx,partes[0].locales)
     pantalla=s.ciudad?{activar(){},cuadro(){},aviso(){}}:pantallaLimpia(()=>{on=!on;aplicar();return on},()=>on,comparar())
     aplicar()
     window.acabadoPiloto={get activo(){return on},poner(v){if(v!==on){on=v;aplicar()}},recorte:{get activo(){return recorta},poner(v){recorta=v},tapar(v){tapa=v},repartir(v){oculto.repartir(v);fijas?.repartir(v)},get estado(){return {tapadas:oculto.tapadas,lista:oculto.lista,...fijas?.estado}}},arboles:copas.cuantos,sombras:sombras.luz,casas,farolas,calles,dentro,obra,get pendientes(){return obra.pendientes+casas.pendientes+partes[0].pendientes+oculto.pendiente},partes:Object.fromEntries(['locales','suelo','gente','vida','coches','propio'].map((n,i)=>[n,partes[i]]))}
   },
   // Después de que el juego fije la luz de la hora y antes de dibujar.
   luz(rhythm,s,llegando=false){
     const {sun,fill,renderer,camera}=ctx
     const p=s.player(),q=on&&!s.flight?1:0
     // La cámara espera a 204 m de Sant Tomàs. Durante la bajada las
     // prioridades siguen al jugador, pero la visibilidad sigue a la cámara.
     const centro=!turno||llegando?destino.set(p[0],camera.position.y,p[1]):camera.position
     copas.actualizar(s.t,camera)
     if(q){
       const {x,z}=centro
       // Cada losa de cota cubre 96 m. En el primer dibujo queda listo
       // todo el radio visible en Eco (260 m) o Alta (450 m).
       terreno.ventana.seguir(x,z,ritmo.prisa||.6,'cota',turno?-1:ligero?3:5)
       if(turno%20===0||ritmo.prisa)residencia(centro)
       turno++
       // De camino, a ratos; si se llega de golpe, deprisa.
       if(obra.pendientes)turnos.trabaja('calles',enAlguna(x,z,60)?ligero?6:8:ligero?.8:1.2,ms=>obra.trabajar(performance.now()+ms))
     }
     fijas?.activar(!!q&&recorta);fijas?.sujeta()
     sombras.actualizar(camera,!!q,s.speed>1)
     oculto.actualizar(camera,!!q&&recorta&&tapa&&!s.room)
     casas.actualizar(camera,!!q,rhythm,centro)
     for(const p of partes)p.actualizar(rhythm,!!q,centro)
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
     // La niebla que pide otro juego no se dora al atardecer (src/ciudad.js).
     if(s.ciudad?.niebla?.color)ctx.scene.fog.color.copy(s.ciudad.niebla.color)
     mat.uniforms.acabado.value=1
     pantalla.dentro=peso(...p)>.5
   },
   cuadro(s){pantalla.cuadro(s)},
   get pendientes(){return on?obra.cerca+casas.aLaVista+partes[0].aLaVista:0},
   get alLado(){return on?casas.alLado+partes[0].alLado:0}
 }
}
