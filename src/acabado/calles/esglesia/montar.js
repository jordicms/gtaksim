import * as T from 'three'
import {materiaTemplo,nocturno} from './materia.js'
import {matas} from '../ferrandis/matas.js'

// Levanta un edificio hecho a mano y aparta lo que el juego tenía en su sitio.
// `obra(ctx)` es un generador que devuelve {mallas:[[Cuerpo,nombre]],verde}.
// `nombres`, las mallas antiguas que se esconden; `quita(o,x,y,z,e,k)`, las
// piezas repetidas que sobran dentro de `marco`.
export const levantar=({obra,nombres=[],marco,quita})=>function* montar(ctx){
 const {scene,small,mat,almacen}=ctx,material=materiaTemplo(mat.uniforms,small),hechas=[]
 yield
 const {cuerpos,verde}=yield* obra(ctx)
 for(const [o,nombre] of cuerpos){yield;const q=o.malla(material,nombre);hechas.push(q)}
 yield
 const plantas=verde?.length?matas(ctx,verde,hechas[0].name):null
 const guardado=almacen()
 if(quita)yield* guardado.apartar(scene,(x,z)=>x>marco.x0&&x<marco.x1&&z>marco.z0&&z<marco.z1,quita)
 for(const q of hechas)scene.add(q)
 const viejas=new Set()
 let on=false,turno=0
 // Los trozos de ciudad van y vienen: se repasa cada poco.
 const esconder=()=>{for(const n of nombres)scene.traverse(o=>{if(o.name===n&&o.isMesh)viejas.add(o)});for(const o of viejas)if(!o.parent)viejas.delete(o);else o.visible=!on}
 return {hechas,
   activar(si){on=si;for(const q of hechas)q.visible=si;if(plantas)plantas.visible=si;guardado.poner(!si);if(nombres.length)esconder()},
   actualizar(rhythm){nocturno.value=1-rhythm.light;if(nombres.length&&turno++%90===0)esconder()},
   soltar(){this.activar(false);for(const q of hechas){scene.remove(q);q.geometry.dispose()}if(plantas){scene.remove(plantas);plantas.dispose()}}}
}
