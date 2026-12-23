import * as T from 'three'
import {ejesDe,toca,orientar,rellenos,lamina,edificios} from './plano.js'
import {mobiliario} from './mobiliario.js'

// Suelo, bordillos, mobiliario y solares. Solo con ?acabado.
// montar recibe {scene,renderer,camera,sun,fill,world,map,maps,mat,s,small} una
// vez; activar(on) alterna con lo de antes; actualizar(rhythm) va en cada cuadro
// y `dentro` dice si el acabado se está viendo.
export function montar(ctx){
 const {scene,map,mat,small}=ctx,survey=map.street||map.inland,{uniforms}=mat
 if(!survey?.town)return {activar(){},actualizar(){}}
 const ejes=ejesDe(survey),height=survey.height
 let losas
 const claves=new Map(),claveDe=m=>claves.get(m)??claves.set(m,m.customProgramCacheKey()).get(m)
 scene.traverse(o=>{
   if(!o.isMesh||o.isInstancedMesh||!o.material.isMeshStandardMaterial)return
   const clave=claveDe(o.material)
   if(/suelo-calzada/.test(clave)){if(toca(o.geometry))orientar(o.geometry,ejes,true)}
   else if(/suelo-acera/.test(clave)){if(toca(o.geometry))orientar(o.geometry,ejes);losas??=o.material}
 })
 const arboles=survey.town.fixtures.filter(f=>f.type==='tree').map(f=>f.p)
 const {textura,marco}=lamina(map,ejes,arboles,small)
 uniforms.sueloPlano.value=textura;uniforms.sueloMarco.value.copy(marco)
 const tapado=edificios(map),cota=(x,z)=>height(x,z)+(survey.pavement?.([x,z])||0)
 const firme=rellenos(ejes,tapado,cota)
 orientar(firme,ejes)
 const acera=new T.Mesh(firme,losas)
 acera.name=firme.name;acera.receiveShadow=true;scene.add(acera)
 const muebles=mobiliario(ctx,survey,ejes,tapado)
 return {ejes,muebles,
   activar(on){uniforms.acabadoSuelo.value=on?1:0;acera.visible=on;muebles.activar(on)},
   actualizar(rhythm,dentro){if(dentro)muebles.actualizar(rhythm,ctx.camera)}
 }
}
