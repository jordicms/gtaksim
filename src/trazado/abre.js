import {lee} from './cinta.js'
// Las dos cintas, la de las calles y la de los carriles, en un solo paquete.
export function junta(cintas){
 const out=new Uint8Array(cintas.reduce((n,c)=>n+4+c.length,0)),v=new DataView(out.buffer)
 let i=0
 for(const c of cintas){v.setUint32(i,c.length);out.set(c,i+4);i+=4+c.length}
 return out
}
export function separa(bytes){
 const out=[],v=new DataView(bytes.buffer,bytes.byteOffset,bytes.length)
 for(let i=0;i+4<=bytes.length;){const n=v.getUint32(i);out.push(bytes.subarray(i+4,i+4+n));i+=4+n}
 return out
}
// Con `?trazado=calcula` se hace todo como antes, para comparar. Si el paquete no llega o
// no es de este trazado, también. `tope` es lo que se le espera: al cumplirse, se calcula.
export async function abre(baja,tope,busca=globalThis.location?.search??''){
 let cintas=[]
 const estado={modo:'calculado'}
 if(new URLSearchParams(busca).get('trazado')!=='calcula')try{
   const pide=baja().then(r=>r.arrayBuffer())
   pide.catch(()=>{})
   const bytes=await Promise.race([pide,tope?.then(()=>{throw Error('no ha llegado')})??pide])
   cintas=separa(new Uint8Array(bytes))
   if(cintas.length===2)estado.modo='leído'
 }catch(error){console.warn('Trazado sin leer: '+error.message)}
 const avisa=error=>{estado.modo='calculado';console.warn('Trazado calculado de nuevo: '+error.message)}
 // Lo que tarda cada parte queda en `performance`, con su modo, para el guion de arranque.
 const mide=(nombre,cinta)=>f=>{
   const start=performance.now(),valor=lee(cinta,f,avisa)
   performance.measure('trazado-'+nombre,{start,detail:estado.modo})
   return valor
 }
 return {estado,calles:mide('calles',cintas[0]),juego:mide('juego',cintas[1])}
}
