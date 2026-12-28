import {ejesDe,toca,orientando,rellenando,lamina,edificios} from './plano.js'
import {mobiliario} from './mobiliario.js'
import {ritmo} from '../piloto/obra.js'
import {aLeer,leida} from '../../guardado.js'
import * as T from 'three'

// Suelo, bordillos, mobiliario y solares. Se quita con ?acabado=no.
// montar recibe {scene,renderer,camera,sun,fill,world,map,maps,mat,s,small,obra}
// una vez; entrar(calle) y salir(calle) levantan y sueltan lo propio de cada
// calle; activar(on) alterna con lo de antes; actualizar(rhythm) va en cada
// cuadro y `dentro` dice si el acabado se está viendo.
// Medir los firmes de un sector pesa 12 bytes por vértice: solo los de cerca.
const MIDE=260,SUELTA=560
export function montar(ctx){
 const {scene,map,mat,small,obra,camera}=ctx,survey=map.street||map.inland,{uniforms}=mat
 if(!survey?.town)return {activar(){},actualizar(){},entrar(){},salir(){}}
 const ejes=ejesDe(survey),height=survey.height,sectores=[],puestas=new Map()
 let losas,on=true,cuadro=0
 const claves=new Map(),claveDe=m=>claves.get(m)??claves.set(m,m.customProgramCacheKey()).get(m)
 scene.traverse(o=>{
   if(!o.isMesh||o.isInstancedMesh||!o.material.isMeshStandardMaterial)return
   const clave=claveDe(o.material),calzada=/suelo-calzada/.test(clave)
   if(!calzada&&!/suelo-acera/.test(clave))return
   if(!calzada)losas??=o.material
   if(toca(o.geometry))sectores.push({g:o.geometry,calzada,caja:o.geometry.boundingBox,medido:false})
 })
 const usos=lamina(map,ejes,small)
 uniforms.sueloPlano.value=usos.textura;uniforms.sueloSitio.value=usos.sitio
 const cota=(x,z)=>height(x,z)+(survey.pavement?.([x,z])||0)
 function* medir(q){yield* orientando(q.g,ejes,q.calzada);leida(q.g);if(!q.medido)soltar(q)}
 function soltar({g}){
   // Al tirarla, Three libera también lo añadido; lo demás vuelve a subir solo.
   leida(g);g.dispose();g.deleteAttribute('calle');g.deleteAttribute('borde')
 }
 function sectoresCerca({x,z}){
   for(const q of sectores){
     const {min,max}=q.caja,d=Math.hypot(Math.max(0,min.x-x,x-max.x),Math.max(0,min.z-z,z-max.z))
     // Vacía: en el móvil está guardada y aún no ha vuelto. Se mide a la próxima.
     if(!q.medido&&d<MIDE){if(!aLeer(q.g))continue;q.medido=true;obra.poner(medir(q),d)}
     else if(q.medido&&d>SUELTA){q.medido=false;if(q.g.attributes.calle)soltar(q)}
   }
 }
 return {ejes,puestas,usos,
   *entrar(calle){
     if(!calle.suelo||puestas.has(calle))return
     const cosas={};puestas.set(calle,cosas)
     const tapado=edificios(map,calle)
     yield
     const firme=yield* rellenando(ejes,calle,tapado,cota)
     yield
     yield* orientando(firme,ejes)
     const acera=cosas.acera=new T.Mesh(firme,losas)
     acera.name=firme.name;acera.receiveShadow=true;acera.visible=on;scene.add(acera)
     yield
     cosas.muebles=yield* mobiliario(ctx,survey,ejes,tapado,calle)
     cosas.muebles?.activar(on)
     // Se fue antes de acabar.
     if(puestas.get(calle)!==cosas)quitar(cosas)
   },
   salir(calle){const cosas=puestas.get(calle);puestas.delete(calle);if(cosas?.muebles!==undefined)quitar(cosas)},
   activar(si){on=si;uniforms.acabadoSuelo.value=si?1:0;for(const c of puestas.values()){if(c.acera)c.acera.visible=si;c.muebles?.activar(si)}},
   actualizar(rhythm,dentro,centro=camera.position){
     if(!dentro)return
     if(!(cuadro++%30)||ritmo.prisa)sectoresCerca(centro)
     // Al abrir, 60 m de detalle en el móvil y 80 m en ordenador. El
     // pavimento de base cubre el resto mientras se completan las losas.
     usos.seguir(centro.x,centro.z,ritmo.prisa||1,'suelo',cuadro===1?small?3:2:-1)
     for(const c of puestas.values())c.muebles?.actualizar(rhythm,camera)
   }
 }
 function quitar({acera,muebles}){scene.remove(acera);acera.geometry.dispose();muebles?.soltar()}
}
