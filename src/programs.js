import {Sphere,Frustum,Matrix4} from 'three'
import {ritmo,turnos} from './acabado/piloto/obra.js'

// Three tira cada sombreador al soltar su último material y lo prepara otra vez
// al volver, con un tirón. Son pocos y se repiten: se guardan ya preparados.
export function keepPrograms(renderer,most=400){
 const kept=new WeakSet()
 let list,seen=0,total=0
 return ()=>{
   const programs=renderer.info.programs
   // Al recuperar el contexto gráfico la lista es otra.
   if(programs!==list){list=programs;seen=total=0}
   if(!programs||programs.length===seen)return
   for(const p of programs)if(total<most&&!kept.has(p)){kept.add(p);p.usedTimes++;total++}
   seen=programs.length
 }
}

// La primera vez que sale en pantalla un material hay que preparar su
// sombreador, y el juego se para a esperarlo. Aquí se piden antes, de poco en
// poco, y la tarjeta los prepara sin parar a nadie:
//  · Lo que ya está en la escena, aunque no se vea todavía, se va pidiendo.
//  · Lo que entra a la vista a más de LEJOS metros con un material sin
//    estrenar espera unos cuadros a tenerlo; también lo que ocupa media calle,
//    que entra al acercarse a ella. Lo suelto de cerca se dibuja siempre.
//  · Lo que sale en el primer cuadro se pide todo junto antes de dibujarlo: la
//    tarjeta lo prepara a la par, y no de uno en uno.
// `antelar=no` en la dirección lo quita, para comparar.
const quitado=()=>new URLSearchParams(globalThis.location?.search).get('antelar')==='no'
const CADA=20,TROZO=600,TIEMPO=1,LEJOS=40,GRANDE=30,ARRANQUE=90,TOPE=40
const clase=o=>{const a=o.geometry.attributes
 return (o.isInstancedMesh?1:0)|(o.isBatchedMesh?2:0)|(o.isSkinnedMesh?4:0)|(o.instanceColor?8:0)|(o._colorsTexture?16:0)|(o.receiveShadow?32:0)|(a.color?a.color.itemSize===4?64:128:0)|(a.tangent?256:0)|(a.uv1?512:0)|(a.normal?1024:0)|(o.morphTargetInfluences?2048:0)}
// Para dibujar la escena en otro sitio que la pantalla, como un reflejo, hacen
// falta otros sombreadores. Se piden de poco en poco, y la función que devuelve
// dice que sí cuando ya están todos.
// Con `vistos` propio, la vez siguiente solo se piden los nuevos.
export function preparar(renderer,scene,camera,destino,vistos=new Map()){
 if(quitado())return ()=>true
 const cola=[],uno={traverse(f){f(this.o)},traverseVisible(){}}
 scene.traverseVisible(o=>{
   if(!(o.isMesh||o.isPoints||o.isLine)||!o.layers.test(camera.layers))return
   const c=clase(o),k=Array.isArray(o.material)?o.material[0]:o.material
   if(!vistos.has(k))vistos.set(k,new Set())
   if(!vistos.get(k).has(c)){vistos.get(k).add(c);cola.push(o)}
 })
 let faltan=[]
 return ()=>{
   if(cola.length){
     const antes=renderer.getRenderTarget(),fin=performance.now()+(ritmo.prisa||2*TIEMPO)
     renderer.setRenderTarget(destino)
     do{
       const o=uno.o=cola.pop()
       if(!o.parent)continue
       renderer.compile(uno,camera,scene)
       for(const m of [o.material].flat())faltan.push(renderer.properties.get(m).currentProgram)
     }while(cola.length&&performance.now()<fin)
     uno.o=null
     renderer.setRenderTarget(antes)
     return false
   }
   faltan=faltan.filter(p=>p&&!p.isReady())
   return !faltan.length
 }
}
export function warmPrograms(renderer,scene,camera){
 let fichas=new WeakMap(),estrenadas=new WeakMap(),lista=[],piden=[],cuadros=0,espera=0,programas
 let activo=!quitado()
 const cuenta={pedidos:0,esperas:0},bola=new Sphere(),directo=renderer.renderBufferDirect
 function ficha(o,m){
   const c=clase(o)
   let de=fichas.get(m)
   if(!de)fichas.set(m,de=new Map())
   if(!de.has(c))de.set(c,{o:null,m,pedida:false,programa:null})
   return de.get(c)
 }
 function lejos(o,desde){
   const q=o.boundingSphere??o.geometry.boundingSphere
   if(!q||!o.frustumCulled)return true
   bola.copy(q).applyMatrix4(o.matrixWorld)
   const e=desde.matrixWorld.elements
   return Math.hypot(bola.center.x-e[12],bola.center.y-e[13],bola.center.z-e[14])-bola.radius>LEJOS||bola.radius>GRANDE
 }
 // Devuelve `false` si la pieza se queda esperando: no se ha dibujado ni se ha subido.
 renderer.renderBufferDirect=function(desde,de,g,m,o,grupo){
   if(activo&&de===scene&&estrenadas.get(o)!==m){
     if(o.geometry){
       const f=ficha(o,m)
       if(cuadros>ARRANQUE&&!f.lista&&lejos(o,desde)){
         if(!f.pedida||!f.desde&&!f.programa){f.pedida=true;f.o=o;f.desde=cuadros;piden.unshift(f)}
         f.desde??=cuadros
         // Pase lo que pase, a los TOPE cuadros se dibuja.
         if(!f.programa?.isReady()&&cuadros-f.desde<TOPE){cuenta.esperas++;return false}
       }
       f.lista=f.pedida=true;f.o=null
     }
     estrenadas.set(o,m)
   }
   return directo.call(renderer,desde,de,g,m,o,grupo)
 }
 const uno={traverse(f){f(this.o)},traverseVisible(){}}
 function pide(f){
   const {o,m}=f
   if(!o)return
   // El material se reutiliza por toda la ciudad. Una vez encargado el
   // programa, la ficha ya no debe conservar la malla de aquel sector.
   f.o=null
   if(!o.parent||(Array.isArray(o.material)?!o.material.includes(m):o.material!==m)){f.pedida=false;return}
   uno.o=o;renderer.compile(uno,camera,scene);uno.o=null;cuenta.pedidos++
   f.programa=renderer.properties.get(m).currentProgram
   m.map?.userData.adelanta?.()
 }
 const marco=new Frustum(),vista=new Matrix4()
 function primero(){
   camera.updateMatrixWorld()
   marco.setFromProjectionMatrix(vista.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
   scene.updateMatrixWorld()
   scene.traverseVisible(o=>{
     if(!(o.isMesh||o.isPoints||o.isLine)||!o.layers.test(camera.layers)||o.frustumCulled&&!marco.intersectsObject(o))return
     for(const m of Array.isArray(o.material)?o.material:[o.material]){const f=m&&ficha(o,m);if(f&&!f.pedida){f.pedida=true;f.o=o;pide(f)}}
   })
 }
 // Se llama con el destino del dibujo ya puesto: el sombreador depende de él.
 function paso(){
   if(!activo)return
   if(renderer.info.programs!==programas){programas=renderer.info.programs;fichas=new WeakMap();estrenadas=new WeakMap();lista=[];piden=[];cuadros=0}
   if(!cuadros)primero()
   if(cuadros++<ARRANQUE)return
   if(!piden.length&&!lista.length&&espera++<=CADA)return
   // Un material que ya ha entrado en pantalla no espera un turno de fondo.
   turnos.trabaja('programas',TIEMPO,prepararPendientes,!!piden[0]?.desde)
 }
 function prepararPendientes(ms){
   const fin=performance.now()+ms
   if(piden.length){
     do{const f=piden.shift();pide(f)}while(piden.length&&performance.now()<fin)
     return
   }
   // Guardar solo la ruta hasta el siguiente hijo. Recorrer y guardar la
   // escena entera de golpe dejaba fuera del plazo la recogida de mallas.
   if(!lista.length){espera=0;lista.push({grupo:scene,i:0})}
   for(let n=0;n<TROZO&&lista.length;n++){
     if(n&&n%64===0&&performance.now()>=fin)break
     const q=lista.at(-1),o=q.grupo.children[q.i++]
     if(!o||q.grupo!==scene&&!q.grupo.parent){lista.pop();continue}
     if(o.children.length)lista.push({grupo:o,i:0})
     if(!(o.isMesh||o.isPoints||o.isLine))continue
     for(const m of Array.isArray(o.material)?o.material:[o.material]){
       const f=m&&ficha(o,m)
       if(f&&!f.pedida){f.pedida=true;f.o=o;piden.push(f)}
     }
   }
 }
 return {paso,poner(v){activo=v},get estado(){return {...cuenta,piden:piden.length}}}
}
