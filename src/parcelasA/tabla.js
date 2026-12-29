// Una tabla de datos con muchos valores repetidos, en binario. Cada texto, número,
// lista u objeto distinto va una sola vez y al leerla sale compartido, como lo deja
// compartir.js. Leerla no fabrica nada que luego sobre.
// Una ficha es clase + 8·índice. Los compuestos van por grupos (misma hondura, mismos
// nombres y mismo largo) y cada grupo por columnas; las filas también. Cada columna
// lleva lo que cambia de una ficha a la siguiente, y los bytes van por planos: así
// se comprime a la mitad.
const TEXTO=0,NUMERO=1,COMPUESTO=2,SUELTO=3,ENTERO=4,sueltos=[undefined,null,true,false,-0]
// Un sitio vacío en una lista: `[,'galeria']` no es lo mismo que undefined.
const HUECO=SUELTO+8*5,CABEZA=5
export function escribe(filas){
 const textos=new Map(),numeros=new Map(),formas=new Map(),hechos=new Map(),iguales=new Map(),compuestos=[]
 const pon=(m,k)=>{if(!m.has(k))m.set(k,m.size);return m.get(k)}
 function ficha(v){
   if(typeof v==='string')return TEXTO+8*pon(textos,v)
   if(typeof v==='number'){
     if(Object.is(v,-0))return SUELTO+8*4
     if(Number.isInteger(v)&&v>=0&&v<2**28)return ENTERO+8*v
     if(!Number.isFinite(v))throw Error('Un número que no se puede escribir')
     return NUMERO+8*pon(numeros,v)
   }
   if(typeof v!=='object'||v===null){const i=sueltos.indexOf(v);if(i<0)throw Error('Un valor que no es un dato');return SUELTO+8*i}
   if(hechos.has(v))return COMPUESTO+8*hechos.get(v)
   const lista=Array.isArray(v)
   if(!lista&&Object.getPrototypeOf(v)!==Object.prototype)throw Error('Un valor que no es un dato')
   const dentro=lista?Array.from(v,(x,i)=>i in v?ficha(x):HUECO):Object.values(v).map(ficha),forma=lista?0:1+pon(formas,JSON.stringify(Object.keys(v)))
   const clave=forma+':'+dentro
   let n=iguales.get(clave)
   if(n===undefined){
     n=compuestos.length;iguales.set(clave,n)
     compuestos.push({forma,dentro,hondo:dentro.reduce((h,f)=>(f&7)===COMPUESTO?Math.max(h,compuestos[f>>>3].hondo+1):h,0)})
   }
   hechos.set(v,n);return COMPUESTO+8*n
 }
 const ancho=filas[0].length,fichas=filas.map(f=>{if(f.length!==ancho)throw Error('Filas de distinto largo');return f.map(ficha)})
 const grupos=new Map()
 for(const c of compuestos){const k=c.hondo+'/'+c.forma+'/'+c.dentro.length;(grupos.get(k)??grupos.set(k,[]).get(k)).push(c)}
 const orden=[...grupos.values()].sort((a,b)=>a[0].hondo-b[0].hondo);let sitio=0
 for(const g of orden)for(const c of g)c.sitio=sitio++
 const sale=[]
 const columnas=(l,n)=>{for(let k=0;k<n;k++){let antes=0;for(const d of l){
   const f=(d[k]&7)===COMPUESTO?COMPUESTO+8*compuestos[d[k]>>>3].sitio:d[k],salto=f-antes|0
   sale.push((salto<<1^salto>>31)>>>0);antes=f
 }}}
 for(const g of orden)columnas(g.map(c=>c.dentro),g[0].dentro.length)
 columnas(fichas,ancho)
 const planos=new Uint8Array(sale.length*4);sale.forEach((x,i)=>{for(let k=0;k<4;k++)planos[k*sale.length+i]=x>>>8*k})
 const cosas=new TextEncoder().encode(JSON.stringify([[...textos.keys()],[...numeros.keys()],[...formas.keys()].map(k=>JSON.parse(k)),orden.flatMap(g=>[g[0].forma,g[0].dentro.length,g.length])]))
 const cabeza=new Uint8Array(new Uint32Array([sale.length,compuestos.length,filas.length,ancho,cosas.length]).buffer)
 const todo=new Uint8Array(cabeza.length+planos.length+cosas.length)
 todo.set(cabeza);todo.set(planos,cabeza.length);todo.set(cosas,cabeza.length+planos.length)
 return todo
}
// Va aparte para que las respuestas no se queden con los bytes de los que salió: son 10 MB.
function descifra(bytes){
 const [n,cuantos,altas,ancho,largo]=new Uint32Array(bytes.slice(0,CABEZA*4).buffer),p=bytes.subarray(CABEZA*4),n2=n*2,n3=n*3
 const [textos,numeros,formas,grupos]=JSON.parse(new TextDecoder().decode(p.subarray(n*4,n*4+largo)))
 const dentro=new Int32Array(n),inicio=new Int32Array(cuantos+1),forma=new Uint16Array(cuantos);let i=0,sitio=0
 const columnas=(desde,filas,campos)=>{for(let k=0;k<campos;k++)for(let j=0,f=0;j<filas;j++,i++){
   const z=p[i]|p[n+i]<<8|p[n2+i]<<16|p[n3+i]<<24
   dentro[desde+j*campos+k]=f=f+(z>>>1^-(z&1))|0
 }}
 for(let g=0,q=0;g<grupos.length;g+=3){
   const campos=grupos[g+1],veces=grupos[g+2]
   for(let j=0;j<veces;j++,q++){forma[q]=grupos[g];inicio[q]=sitio+j*campos}
   columnas(sitio,veces,campos);sitio+=veces*campos
 }
 inicio[cuantos]=sitio;columnas(sitio,altas,ancho)
 return {altas,ancho,textos,numeros,formas,dentro,inicio,forma,sitio}
}
// Abre la tabla sin fabricar nada: todo queda en unas pocas listas de números, y cada
// valor se saca al pedirlo. Entera eran 1,6 millones de objetos que en el teléfono se
// quedaban toda la partida, para usar solo los de las casas de alrededor.
export function abre(bytes){
 const {altas,ancho,textos,numeros,formas,dentro,inicio,forma,sitio}=descifra(bytes)
 // `hechos`: para que lo repetido salga compartido, como estaba.
 function valor(f,hechos){
   const q=f>>>3
   switch(f&7){case TEXTO:return textos[q];case NUMERO:return numeros[q];case SUELTO:return sueltos[q];case COMPUESTO:break;default:return q}
   const ya=hechos?.get(q);if(ya)return ya
   const a=inicio[q],b=inicio[q+1];let sale
   if(forma[q]){const nombres=formas[forma[q]-1];sale={};for(let k=a;k<b;k++)sale[nombres[k-a]]=valor(dentro[k],hechos)}
   else{sale=[];for(let k=a;k<b;k++)if(dentro[k]===HUECO)sale.length++;else sale.push(valor(dentro[k],hechos))}
   hechos?.set(q,sale);return sale
 }
 // Un objeto que saca cada campo al leerlo, para repasar la tabla sin fabricarla. Solo
 // vale para leer campos por su nombre: no se puede recorrer ni copiar con `...`.
 const clases=[]
 function clase(c){
   const C=class{constructor(q){this._sitio=inicio[q]}}
   formas[c].forEach((nombre,k)=>Object.defineProperty(C.prototype,nombre,{get(){return valor(dentro[this._sitio+k])}}))
   return clases[c]=C
 }
 const casilla=(j,k)=>dentro[sitio+j*ancho+k]
 return {altas,ancho,
   valor:(j,k,hechos)=>valor(casilla(j,k),hechos),
   ojea(j,k){const f=casilla(j,k),q=f>>>3;return (f&7)===COMPUESTO&&forma[q]?new (clases[forma[q]-1]??clase(forma[q]-1))(q):valor(f)}
 }
}
export function lee(bytes){
 const t=abre(bytes),hechos=new Map()
 return Array.from({length:t.altas},(_,j)=>Array.from({length:t.ancho},(_,k)=>t.valor(j,k,hechos)))
}
