import {almacen} from './suelo/mobiliario.js'

// Lo que una calle dibuja por su cuenta: palmeras, paseo, vallas, toldos… La
// ficha trae `montar`, un generador que recibe {scene,camera,map,mat,s,small…}
// y la calle, y devuelve {activar(on),actualizar(rhythm),soltar()}.
export function montar(ctx){
 const puestas=new Map()
 let on=true
 return {puestas,
   *entrar(calle){
     if(!calle.montar||puestas.has(calle))return
     const cosas={};puestas.set(calle,cosas)
     cosas.obra=yield* calle.montar({...ctx,almacen},calle)
     // Se fue antes de acabar.
     if(puestas.get(calle)!==cosas)return cosas.obra?.soltar()
     cosas.obra?.activar(on)
   },
   salir(calle){const c=puestas.get(calle);puestas.delete(calle);c?.obra?.soltar()},
   activar(si){on=si;for(const c of puestas.values())c.obra?.activar(si)},
   actualizar(rhythm,dentro){if(dentro)for(const c of puestas.values())c.obra?.actualizar?.(rhythm)}
 }
}
