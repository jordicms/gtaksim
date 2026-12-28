import {escrita} from '../../copias.js'
// Safari falla a veces al leer una ficha que está bien. Sin esto, si tocaba en la última
// casa de un sector, el sector no se cerraba nunca y cada cuadro volvía a fallar: el juego
// se quedaba parado. Se avisa, pero pocas veces, y se sigue.
let avisados=0
export function avisaFallo(e){if(avisados++<5)globalThis.reportError?.(e)}
// El índice de sectores conserva la misma lista de parcelas durante toda la
// partida. La receta con las medidas, en cambio, es nueva en cada visita.
// Los locales y las fachadas se registran una sola vez por lista original.
export function registroSectores(){
 const locales=new WeakSet(),fachadas=new WeakSet(),enCurso=new WeakSet()
 const bloques=[],esperan=new Map(),altas=[]
 function levantar(grupo,origen=grupo){
   if(!grupo.length||enCurso.has(origen)||fachadas.has(origen)&&locales.has(origen))return
   if(!locales.has(origen)){bloques.push(grupo);locales.add(origen)}
   enCurso.add(origen)
   const q={x0:Infinity,x1:-Infinity,z0:Infinity,z1:-Infinity,grupo,origen,i:0}
   for(const {p} of grupo)for(const [x,z] of p){
     q.x0=Math.min(q.x0,x);q.x1=Math.max(q.x1,x)
     q.z0=Math.min(q.z0,z);q.z1=Math.max(q.z1,z)
   }
   if(!fachadas.has(origen))esperan.set(grupo,q)
   return ()=>{
     // Un viaje puede retirar un sector antes incluso de la primera lectura.
     const k=bloques.indexOf(grupo)
     if(k>=0){bloques.splice(k,1);locales.delete(origen)}
     if(!esperan.delete(grupo)){
       const n=altas.indexOf(q)
       if(n>=0)altas.splice(n,1)
     }
     enCurso.delete(origen)
   }
 }
 function llama(grupo){
   const q=esperan.get(grupo)
   if(!q)return
   esperan.delete(grupo);altas.push(q)
 }
 function avanzar(hasta,apuntar){
   let cambio=false
   while(altas.length&&performance.now()<hasta){
     const q=altas[0]
     try{apuntar([q.grupo[q.i]]);q.otra=false;q.i++}
     // Se repite una vez en el cuadro siguiente, y si no sale se pasa a otra casa.
     catch(e){avisaFallo(e);if(q.otra)q.i++;q.otra=!q.otra;if(q.i<q.grupo.length)return cambio}
     cambio=true
     if(q.i===q.grupo.length){
       fachadas.add(q.origen);altas.shift()
     }
   }
   return cambio
 }
 return {bloques,esperan,altas,levantar,llama,avanzar}
}

// Las caras ya registradas duran toda la visita. Los trozos de las mallas
// originales que esconden solo duran mientras la malla está en la escena.
const dueños=new WeakMap()
function soltar({target:o}){
 o.removeEventListener('removed',soltar)
 for(const tapados of dueños.get(o))tapados.delete(o)
 dueños.delete(o)
}
export function guardarTapado(tapados,o,datos){
 escrita(o)
 let usan=dueños.get(o)
 if(!usan){
   dueños.set(o,usan=new Set())
   o.addEventListener('removed',soltar)
 }
 usan.add(tapados)
 tapados.set(o,datos)
}
