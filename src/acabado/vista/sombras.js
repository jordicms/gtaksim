import * as T from 'three'
import {anchorShadow} from '../../sky.js'
import {ritmo} from '../piloto/obra.js'

// La sombra de lo que no se mueve se guarda y se copia en cada cuadro; encima se
// dibuja solo la de coches, gente y bici. Se rehace al avanzar PASO metros, al
// girar el sol GIRO, si cambia una pieza y, por si acaso, cada TOPE cuadros.
// La búsqueda de piezas nuevas da una vuelta cada CADA cuadros, a trozos.
const PASO=2,GIRO=Math.cos(.1*Math.PI/180),TOPE=90,CADA=20
// Hasta dónde se apuntan piezas más allá de lo que alcanza la sombra.
const CERCA=24
// Lotes que se reparten por dentro, pero no se mueven.
const lotes=/^(Fachadas|Mobiliario|Árbol|Locales|Muebles)/
const vivos=/^(Coches|Gente)$/
const NADA=[]
export function marca(o){
 const e=o.matrixWorld.elements
 return (o.visible?0:.37)+(o.instanceMatrix?.version??0)+o.geometry.id*65536+(o.isBatchedMesh?0:o.count??0)*.5+e[12]*3.7+e[13]*5.3+e[14]*7.1+e[0]*11.9+e[8]*13.1+e[5]*17.3+e[9]*19.7
}
export function sombrasFijas(scene,renderer,sun){
 const mapa=renderer.shadowMap,original=mapa.render,fijas=new Map(),mueven=new Set(),vistas=new WeakMap()
 const rumbo=new T.Vector3(),nuevo=new T.Vector3(),ancla=new T.Vector3(),esfera=new T.Sphere(),campo=new T.Frustum(),matriz=new T.Matrix4()
 // Lo que se le da a Three en vez de la escena: solo las piezas que tocan.
 const corta={visible:true,layers:new T.Layers(),children:NADA}
 let activo=false,copia=null,vale=false,edad=0,turno=0,sello='',hechas=0
 function lejos(o){
   if(!o.frustumCulled||o.isBatchedMesh)return false
   const g=o.geometry
   if(o.isInstancedMesh){if(!o.boundingSphere)o.computeBoundingSphere();esfera.copy(o.boundingSphere)}
   else{if(!g.boundingSphere)g.computeBoundingSphere();esfera.copy(g.boundingSphere)}
   esfera.applyMatrix4(o.matrixWorld);esfera.radius+=CERCA
   return !campo.intersectsSphere(esfera)
 }
 const suelto=o=>{for(let q=o;q;q=q.parent)if(vivos.test(q.name))return true;return o.isSkinnedMesh||o.isBatchedMesh&&!lotes.test(o.name)}
 let cola=null,antes,trozo,reparte=new URLSearchParams(globalThis.location?.search).get('reparto')!=='no'
 // Lo nuevo da su sombra aparte hasta acabar la vuelta, y entonces pasa todo junto
 // a la copia: así se rehace una sola vez aunque lleguen muchas piezas.
 let entran=[],salen=[]
 function empieza(){
   const c=sun.shadow.camera
   campo.setFromProjectionMatrix(matriz.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),c.coordinateSystem,c.reversedDepth)
   antes=new Set(fijas.keys());for(const o of mueven)antes.add(o)
   cola=[];entran=[];salen=[]
   scene.traverse(o=>{if(o.castShadow&&(o.isMesh||o.isLine||o.isPoints))cola.push(o)})
   trozo=reparte&&turno>1&&!ritmo.prisa?Math.ceil(cola.length/(CADA-4)):cola.length
 }
 function busca(){
   for(let n=trozo;n&&cola.length;n--){
     const o=cola.pop()
     antes.delete(o)
     // Solo es fija si no ha cambiado desde la vuelta anterior.
     const m=marca(o),igual=vistas.get(o)===m
     vistas.set(o,m)
     if(!igual||suelto(o)){if(!mueven.has(o)){mueven.add(o);if(fijas.has(o))salen.push(o)}}
     else if(lejos(o)){fijas.delete(o);mueven.delete(o)}
     else if(!fijas.has(o)){mueven.add(o);entran.push([o,m])}
   }
   if(cola.length)return
   cola=null
   for(const o of salen)if(fijas.delete(o))vale=false
   for(const [o,m] of entran){mueven.delete(o);fijas.set(o,m);vale=false}
   for(const o of antes){mueven.delete(o);if(fijas.delete(o))vale=false}
 }
 const seVe=o=>{for(let q=o;q;q=q.parent){if(!q.visible)return false;if(q===scene)return true}return false}
 function dibuja(lista,camera){
   const con=[]
   corta.children=[]
   for(const o of lista)if(o.castShadow&&seVe(o)){corta.children.push(o);if(o.children.length){con.push([o,o.children]);o.children=NADA}}
   mapa.needsUpdate=true
   try{original.call(mapa,[sun],corta,camera)}finally{for(const [o,h] of con)o.children=h;corta.children=NADA}
 }
 const marco=t=>renderer.properties.get(t).__webglFramebuffer
 function pasa(de,a){
   const gl=renderer.getContext(),w=a.width,h=a.height
   gl.bindFramebuffer(gl.READ_FRAMEBUFFER,marco(de));gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,marco(a))
   gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.DEPTH_BUFFER_BIT,gl.NEAREST)
 }
 // Después de tocar los marcos a mano, Three vuelve a enlazar el suyo.
 function enlaza(t){const gl=renderer.getContext();gl.bindFramebuffer(gl.FRAMEBUFFER,marco(t));renderer.state.bindFramebuffer(gl.FRAMEBUFFER,marco(t))}
 function hueco(t){
   if(copia&&copia.width===t.width&&copia.de===t)return
   copia?.depthTexture.dispose();copia?.dispose()
   copia=new T.WebGLRenderTarget(t.width,t.height);copia.de=t
   copia.depthTexture=new T.DepthTexture(t.width,t.height,t.depthTexture.type);copia.depthTexture.format=t.depthTexture.format
   renderer.initRenderTarget(copia);vale=false
 }
 mapa.render=function(luces,escena,camera){
   const t=sun.shadow.map
   if(!activo||!mapa.enabled||!mapa.autoUpdate&&!mapa.needsUpdate||!t||escena!==scene||!luces.includes(sun))return original.call(mapa,luces,escena,camera)
   const pedido=mapa.needsUpdate
   if(luces.length>1){original.call(mapa,luces.filter(l=>l!==sun),escena,camera);mapa.needsUpdate=pedido}
   if(turno++%CADA===0||ritmo.prisa&&!cola)empieza()
   if(cola)busca()
   for(const [o,m] of fijas)if(marca(o)!==m){fijas.delete(o);vistas.delete(o);mueven.add(o);vale=false}
   hueco(t)
   const p=sun.position,q=sun.target.position,s=[p.x,p.y,p.z,q.x,q.y,q.z].join()
   if(s!==sello||edad++>=TOPE)vale=false
   sello=s
   if(!vale){
     dibuja(fijas.keys(),camera)
     const antes=renderer.getRenderTarget()
     renderer.setRenderTarget(t);pasa(t,copia);enlaza(t);renderer.setRenderTarget(antes)
     vale=true;edad=0;hechas++
   }
   // Lo que se mueve, sobre la copia: en vez de borrar el mapa se recupera.
   const borrar=renderer.clear
   renderer.clear=()=>{pasa(copia,t);enlaza(t)}
   try{dibuja(mueven,camera)}finally{renderer.clear=borrar}
 }
 return {
   repartir(v){reparte=v},
   get estado(){return {fijas:fijas.size,mueven:mueven.size,hechas}},
   // El sol se mueve a saltos que no se notan, para que la copia dure.
   sujeta(){
     if(!activo||!sun.castShadow)return
     nuevo.subVectors(sun.position,sun.target.position).normalize()
     if(rumbo.dot(nuevo)<GIRO)rumbo.copy(nuevo)
     const {x,y,z}=sun.target.position
     if(Math.hypot(x-ancla.x,z-ancla.z)>PASO||Math.abs(y-ancla.y)>1)ancla.set(x,y,z)
     anchorShadow(sun,rumbo,ancla.x,ancla.y,ancla.z)
   },
   activar(si){
     if(si===activo)return
     activo=si;vale=false;turno=0;cola=null;fijas.clear();mueven.clear()
     if(!si){copia?.depthTexture.dispose();copia?.dispose();copia=null}
   }
 }
}
