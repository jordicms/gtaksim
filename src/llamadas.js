import {desalojo} from './desalojo.js'
import {BufferGeometry,ShaderChunk,Vector3} from 'three'

// Three manda en cada cuadro mucho que no cambia nada en pantalla, y en un
// teléfono eso pesa más que dibujar. Aquí se quita, sin que cambie un punto:
//  · Luces apagadas (de día, las farolas): su sitio respecto a la cámara cambia
//    en cada cuadro y se mandaba a cada sombreador. Y al pintar no se calculan.
//  · Lotes que comparten la misma forma: en cada uno había que volver a enlazar
//    todos sus datos. Cada lote lleva su ficha, con los datos de siempre.
//  · Lo escondido no entra en el recorrido de la escena.
//  · Con el mismo orden de capas, lo que usa el mismo sombreador va seguido.
// `llamadas=no` en la dirección lo quita, para comparar.
let activo=true
const quitado=()=>new URLSearchParams(globalThis.location?.search).get('llamadas')==='no'

// Antes de preparar el primer sombreador.
export function lucesApagadas(){
 if(quitado()||ShaderChunk.lights_fragment_begin.includes('luzPuesta'))return
 const pinta='RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );'
 const guarda='if(directLight.color.r+directLight.color.g+directLight.color.b>0.)'
 let codigo=ShaderChunk.lights_fragment_begin
 for(const [info,luz] of [['getPointLightInfo( pointLight, geometryPosition, directLight );','pointLight'],['getSpotLightInfo( spotLight, geometryPosition, directLight );','spotLight'],['getDirectionalLightInfo( directionalLight, directLight );','']]){
   const i=codigo.indexOf(info),j=codigo.indexOf(pinta,i)
   if(i<0||j<0||codigo.indexOf(info,i+1)>=0)throw Error('Ha cambiado el bucle de luces de Three')
   codigo=luz
     ?codigo.slice(0,i)+`if(${luz}.color.r+${luz}.color.g+${luz}.color.b>0.){`+codigo.slice(i,j)+pinta+'}'+codigo.slice(j+pinta.length)
     :codigo.slice(0,j)+guarda+codigo.slice(j)
 }
 ShaderChunk.lights_fragment_begin='// luzPuesta\n'+codigo
}

const mueve=Vector3.prototype.applyMatrix4,gira=Vector3.prototype.transformDirection
const apagada=u=>activo&&u.color.r===0&&u.color.g===0&&u.color.b===0
function sujeta(u){
 if(u.sujeta)return
 Object.defineProperty(u,'sujeta',{value:true})
 if(u.position)u.position.applyMatrix4=function(m){return apagada(u)?this.set(0,0,1):mueve.call(this,m)}
 if(u.direction)u.direction.transformDirection=function(m){return apagada(u)?this.set(0,1,0):gira.call(this,m)}
}

// La misma forma con otra ficha. Al soltarla no se llevan los datos, que son de todos.
export function ficha(g){
 const c=new BufferGeometry(),quita=BufferGeometry.prototype.dispose
 c.madre=g;c.name=g.name;c.userData=g.userData;c.attributes=g.attributes;c.morphAttributes=g.morphAttributes;c.index=g.index
 c.groups=g.groups;c.drawRange=g.drawRange;c.boundingSphere=g.boundingSphere;c.boundingBox=g.boundingBox
 c.suelta=()=>{const {attributes,index}=c;c.attributes={};c.index=null;quita.call(c);c.attributes=attributes;c.index=index}
 // Quien tira la forma de un lote quiere tirarla de verdad.
 c.dispose=()=>g.dispose()
 return c
}
export function fichas(){
 const de=new WeakMap(),mias=new WeakMap()
 // Al soltar un lote se va su ficha y la forma queda libre para otro.
 function duena(o,g){
   de.set(g,o)
   o.addEventListener('dispose',function adios(){o.removeEventListener('dispose',adios);if(de.get(g)===o)de.delete(g)})
 }
 return (o,g)=>{
   const d=de.get(g)
   if(d===o)return g
   if(!d){duena(o,g);return g}
   let m=mias.get(o)
   if(m?.g!==g){
     m?.fuera()
     const c=ficha(g)
     const fuera=()=>{c.suelta();g.removeEventListener('dispose',c.suelta);o.removeEventListener('dispose',fuera);mias.delete(o);de.delete(c);if(o.geometry===c)o.geometry=g}
     g.addEventListener('dispose',c.suelta);o.addEventListener('dispose',fuera)
     mias.set(o,m={g,c,fuera});de.set(c,o)
   }
   return o.geometry=m.c
 }
}

export function llamadas(renderer,scene,{movil=false}={}){
 if(quitado())return
 const directo=renderer.renderBufferDirect,render=renderer.render,compile=renderer.compile,suya=fichas(),sale=movil&&desalojo()
 let mirar=true
 renderer.renderBufferDirect=function(camera,de,g,m,o,grupo){
   // Un lote sin nada a la vista no dibuja, pero se preparaba igual.
   if(activo&&(o.isInstancedMesh?o.count===0:o.isBatchedMesh&&o._multiDrawCount===0))return
   if(o.isInstancedMesh)g=activo?suya(o,g):g.madre??g
   if(sale)sale.visto(o,g)
   const r=directo.call(renderer,camera,de,g,m,o,grupo),p=renderer.properties.get(m)
   m.turno=p.currentProgram?.id
   if(mirar&&p.uniforms?.pointLights&&m.lights!==false){
     mirar=false
     for(const n of ['pointLights','spotLights','directionalLights'])p.uniforms[n]?.value.forEach?.(sujeta)
   }
   return r
 }
 renderer.setOpaqueSort((a,b)=>a.groupOrder-b.groupOrder||a.renderOrder-b.renderOrder||activo&&(a.material.turno??0)-(b.material.turno??0)||a.material.id-b.material.id||a.z-b.z||a.id-b.id)
 const vistas=[]
 renderer.render=function(sc,camera){
   mirar=true
   if(!activo||sc!==scene||scene.children===vistas)return render.call(renderer,sc,camera)
   conLoVisto(()=>render.call(renderer,sc,camera))
   if(sale)sale.cuadro()
 }
 // Preparar un sombreador recorre la escena en busca de las luces.
 renderer.compile=function(que,camera,de=null){
   if(!activo||de!==scene||scene.children===vistas)return compile.call(renderer,que,camera,de)
   return conLoVisto(()=>compile.call(renderer,que,camera,de))
 }
 function conLoVisto(haz){
   const todas=scene.children
   vistas.length=0
   for(let i=0;i<todas.length;i++)if(todas[i].visible)vistas.push(todas[i])
   const n=vistas.length
   scene.children=vistas
   try{return haz()}finally{
     scene.children=todas
     // Lo que se haya añadido a media faena.
     for(let i=n;i<vistas.length;i++)todas.push(vistas[i])
   }
 }
 return {poner(v){activo=v}}
}
