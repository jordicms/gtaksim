// Respuestas del trazado ya calculadas al compilar.
//
// Casi todo lo que tarda el trazado son preguntas de sí o no: si cabe un coche, si
// pasa un peatón, si una farola estorba. Al compilar se hacen todas y se apunta cada
// respuesta en un bit, por orden. Al abrir el juego el trazado se rehace igual, con sus
// coordenadas y todos sus decimales, pero lee la respuesta en vez de buscarla.
//
// Donde el resultado es una lista corta de números se guarda la lista: JSON conserva los
// decimales exactos.
//
// De cada pregunta se suma también el sitio, a 1/64 de metro. Si al acabar no cuadran la
// cuenta y la suma, la cinta es de otro trazado y se calcula todo como siempre.
const PRIMERO=9
let modo=null
class CintaRota extends Error{}

const suma=(h,x,z)=>Math.imul(h^Math.round(x*64),16777619)+Math.round(z*64)|0

// `crea` devuelve la función que contesta de verdad. Se prepara en el momento, con las
// listas como están, salvo al leer la cinta: entonces no hace falta. Por eso solo vale
// para preguntas que se acaban con el trazado, no para las que se hacen jugando.
export function responde(crea){
 const real=modo?.lee?()=>{throw Error('Pregunta del trazado hecha después de cerrarlo')}:crea()
 return (x,z,r,s)=>{
   const m=modo
   if(!m||m.dentro)return !!real(x,z,r,s)
   m.h=suma(m.h,x,z)
   const n=m.n++
   if(m.lee){
     if(n>=m.total)throw new CintaRota('Se acaba la cinta')
     return (m.bits[n>>3]>>(n&7)&1)===1
   }
   // Lo que se pregunte por dentro ya va en esta respuesta.
   m.dentro=true
   let v
   try{v=!!real(x,z,r,s)}finally{m.dentro=false}
   if(n>>3>=m.bits.length){const mayor=new Uint8Array(m.bits.length*2);mayor.set(m.bits);m.bits=mayor}
   if(v)m.bits[n>>3]|=1<<(n&7)
   return v
 }
}
// Lo mismo para una pregunta suelta.
export function pregunta(x,z,contesta){
 return modo&&!modo.dentro?responde(()=>contesta)(x,z):!!contesta()
}
// El resultado entero de `calcula`: números, textos y listas, sin funciones ni objetos que
// después se comparen por identidad. `calcula` no puede cambiar nada por su cuenta.
export function resultado(calcula){
 const m=modo
 if(!m||m.dentro)return calcula()
 if(m.lee){
   if(m.d>=m.datos.length)throw new CintaRota('Se acaban los resultados')
   return m.datos[m.d++]
 }
 m.dentro=true
 let v
 try{v=calcula()}finally{m.dentro=false}
 // JSON convierte en nulo lo que no es un número y pierde el signo del cero.
 const copia=JSON.parse(JSON.stringify(v,(k,x)=>{
   if(typeof x==='function'||typeof x==='number'&&!Number.isFinite(x))throw Error('Resultado del trazado que no se puede guardar: '+k)
   return Object.is(x,-0)?0:x
 }))
 m.datos.push(copia)
 return copia
}
export function graba(f){
 const m=modo={bits:new Uint8Array(65536),n:0,h:PRIMERO,dentro:false,datos:[]}
 let valor
 try{valor=f()}finally{modo=null}
 const n=Math.ceil(m.n/8),datos=new TextEncoder().encode(JSON.stringify(m.datos))
 const cinta=new Uint8Array(8+n+datos.length),v=new DataView(cinta.buffer)
 v.setUint32(0,m.n);v.setInt32(4,m.h);cinta.set(m.bits.subarray(0,n),8);cinta.set(datos,8+n)
 return {valor,cinta,preguntas:m.n}
}
// `f` tiene que poder repetirse: si la cinta no vale, se vuelve a llamar sin ella.
export function lee(cinta,f,avisa=()=>{}){
 if(!(cinta?.length>=8))return f()
 const v=new DataView(cinta.buffer,cinta.byteOffset,cinta.length),total=v.getUint32(0)
 const m={lee:true,bits:cinta.subarray(8),n:0,total,h:PRIMERO,d:0}
 let valor,mal
 try{
   m.datos=JSON.parse(new TextDecoder().decode(cinta.subarray(8+Math.ceil(total/8))))
   modo=m;valor=f()
 }catch(error){mal=error}finally{modo=null}
 if(!mal&&(m.n!==total||m.d!==m.datos.length||m.h!==v.getInt32(4)))mal=new CintaRota('No cuadra la cinta')
 if(!mal)return valor
 avisa(mal)
 return f()
}
