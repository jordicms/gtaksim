import {reloj} from '../../reloj.js'

// Trabajos largos repartidos entre cuadros. Cada uno es un generador que para
// a menudo. También la primera visita pasa por los turnos de montaje.
// Milisegundos por cuadro mientras se llega de un viaje, detrás del velo. Con
// cero, cada parte lleva su propio paso.
export const ritmo={prisa:0}
// Sectores, programas, calles, fachadas, tiendas y mapas del suelo comparten
// tiempo. Con un plazo por tarea, juntos pasaban del cuadro. En cada cuadro trabaja
// una: de las que lo pidieron en el anterior, la que lleva más sin hacerlo.
let cuadro=0,suyo=null,aprieta=0,ultimo=-1e9,preferencia=-1
const piden=new Map(),ultima=new Map()
const edad=k=>ultima.get(k)??-1
// Milisegundos de procesador por cuadro a los que se aspira, montaje incluido. Lo
// que gasta el juego sin montar nada (`base`) se mira en los cuadros anteriores.
// Con un mínimo, para que en un teléfono lento no se quede a medias para siempre; y
// más alto mientras falte algo de cerca, que se está viendo.
const META=14.5
// Por encima de esto el cuadro ya no llega a tiempo a la pantalla: hasta unos 20 ms
// lo compensa el anterior.
const PERDIDO=20
let base=0,gasto=0,deuda=0,minimo=2
const libre=()=>Math.max(minimo,META-base)
export const turnos={
 // Lo que se monta está haciendo perder uno de cada diez cuadros: probar entonces
 // con más puntos sale mal, y el fallo se paga un minuto entero sin volver a probar.
 // Si cabe en lo que sobra, no estorba.
 get montando(){return aprieta>.1},
 // Se ha montado algo en el último segundo.
 get pendiente(){return cuadro-ultimo<60},
 cuadro(){
   cuadro++;gasto=0
   // Un turno de cada dos para todas las prioridades juntas. Dentro de
   // cada grupo va primero el que más espera. Si sobra un turno se cede.
   let cerca=null,resto=null
   for(const [k,antes] of piden){
     if(antes){if(cerca===null||edad(k)<edad(cerca))cerca=k}
     else if(resto===null||edad(k)<edad(resto))resto=k
   }
   suyo=preferencia<cuadro-1?cerca??resto:resto??cerca
   minimo=cerca===null?2:4
   deuda=ritmo.prisa?0:Math.max(0,deuda-libre())
   piden.clear()
 },
 // Lo que ha tardado el juego en el cuadro entero; lo dice main.js.
 mide(ms){
   if(ritmo.prisa){gasto=0;return}
   aprieta+=((gasto>1&&ms>PERDIDO?1:0)-aprieta)*.02;base+=(Math.min(40,Math.max(0,ms-gasto))-base)*.08;gasto=0
 },
 // Hace `f(ms)` si le toca, con lo que sobra del cuadro y `limite` como mucho. Un
 // paso no se puede cortar: si se pasa, los cuadros siguientes lo compensan.
 trabaja(k,limite,f,urge=false,antes=false){
   if(!this.toca(k,urge,antes))return false
   const t=performance.now()
   // Una urgencia se puede adelantar al turno. Lo que emplee sale del
   // mismo presupuesto; si se agotó, otra urgencia solo da un paso.
   const plazo=ritmo.prisa||Math.min(limite,Math.max(0,libre()-gasto))
   f(plazo)
   const ms=performance.now()-t
   reloj.turno?.(k,ms,plazo,urge)
   gasto+=ms;deuda=Math.min(24,deuda+ms);if(ms>1)ultimo=cuadro
   return true
 },
 // `urge`: lo que ya hace falta no espera. `antes`: un turno de cada dos.
 toca(k,urge=false,antes=false){
   if(!urge&&!ritmo.prisa){
     piden.set(k,antes)
     if(gasto>=libre()||deuda>libre()||(suyo??=k)!==k)return false
     if(antes)preferencia=cuadro
   }else if(suyo===k)suyo=null
   ultima.set(k,cuadro);return true
 }
}
// Hasta dónde se espera a que esté hecho antes de levantar el velo.
const AQUI=70
export function obras(){
 const cola=[]
 function trabajar(hasta){
   while(cola.length){
     const tarea=cola[0]
     // Al recibir el turno conserva el puesto aunque ya no quede tiempo.
     // Hasta el primer paso se puede cancelar si el jugador se va.
     tarea.elegida=true
     if(performance.now()>=hasta)break
     tarea.empezada=true
     if(tarea.g.next().done)cola.shift()
   }
   return !cola.length
 }
 // `lejos`: a cuántos metros cae. Lo más próximo va antes, pero lo empezado se acaba.
 function poner(g,lejos=0,calle){
   if(!g?.next)return
   let i=cola.length
   while(i&&!cola[i-1].elegida&&cola[i-1].lejos>lejos)i--
   cola.splice(i,0,{g,lejos,calle,elegida:false,empezada:false})
 }
 // Una obra a medias sabe soltar sus mallas al terminar. Una sin empezar
 // no debe dar de alta una calle que ya se ha dejado atrás.
 function cancelar(calle){
   for(let i=cola.length-1;i>=0;i--)if(cola[i].calle===calle&&!cola[i].empezada)cola.splice(i,1)
 }
 return {trabajar,poner,cancelar,acabar(){trabajar(Infinity)},get pendientes(){return cola.length},
   get cerca(){let n=0;for(const o of cola)if(o.lejos<AQUI)n++;return n}}
}
