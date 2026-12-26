// Todas las listas de lo visible en un solo archivo. Cada pieza se nombra una vez
// y cada casilla guarda solo lo que cambia respecto a una vecina ya puesta, la que
// más se le parece. Así ocupa menos de la mitad que las listas sueltas.
// Lo escribe la compilación (scripts/listas.mjs) y lo lee el juego (oculto.js).
//   4 bytes  largo de la cabecera
//   cabecera {lado,alto,nombres,casillas,fichas}
//   fichas   por casilla: cuántas atrás está su vecina (0, ninguna), dónde queda
//            y cuántos bytes ocupan sus cambios
//   cambios  piezas que cambian, en orden y contando desde la anterior
import {lee as bitsDe} from './lista.js'

const LADOS=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]
const numero=(i,j)=>(i+32768)*65536+j+32768
const pon=(l,n)=>{while(n>127){l.push(n&127|128);n>>>=7}l.push(n)}
const conSigno=n=>n<0?-2*n-1:2*n,sinSigno=n=>n&1?-(n+1)/2:n/2
const unos=n=>{n-=n>>>1&0x55555555;n=(n&0x33333333)+(n>>>2&0x33333333);return (n+(n>>>4)&0x0f0f0f0f)*0x01010101>>>24}

// `listas`: las de los vista.js, en el orden en que manda el juego. Donde se pisan dos
// calles vale la primera, igual que con las listas sueltas.
export function junta(listas){
 const {lado,alto}=listas[0]
 if(listas.some(l=>l.lado!==lado||l.alto!==alto))throw Error('Hay listas de otra medida')
 const orden=new Map(),puestas=new Map()
 for(const l of listas)for(const n of l.nombres.split(' '))if(!orden.has(n))orden.set(n,orden.size)
 const W=Math.ceil(orden.size/32)
 for(const l of listas){
   const ids=l.nombres.split(' ').map(n=>orden.get(n))
   for(const [k,texto] of Object.entries(l.casillas)){
     const [i,j]=k.split(',').map(Number),q=numero(i,j);if(puestas.has(q))continue
     const bits=bitsDe(texto),b=new Uint32Array(W);ids.forEach((n,u)=>{if(bits[u>>3]&1<<(u&7))b[n>>5]|=1<<(n&31)});puestas.set(q,{i,j,b})
   }
 }
 const lejos=(a,b)=>{let n=0;for(let w=0;w<W;w++)n+=unos(a[w]^b[w]);return n}
 // De vecina en vecina, siempre por la que menos cambia. Las cajas van por cambios.
 const fila=[],donde=new Map(),cajas=[];let baja=0
 const espera=(q,de)=>{const n=lejos(q.b,de.b);(cajas[n]??=[]).push([q,de]);if(n<baja)baja=n}
 const entra=(q,de)=>{
   donde.set(q,fila.length);fila.push([q,de])
   for(const [a,b] of LADOS){const v=puestas.get(numero(q.i+a,q.j+b));if(v&&!donde.has(v))espera(v,q)}
 }
 for(const raiz of puestas.values()){
   if(donde.has(raiz))continue
   entra(raiz)
   for(baja=0;baja<cajas.length;)if(cajas[baja]?.length){const [q,de]=cajas[baja].pop();if(!donde.has(q))entra(q,de)}else baja++
 }
 // Las piezas se numeran según salen: las que cambian juntas quedan seguidas.
 const nuevo=new Map(),nombres=[...orden.keys()],fichas=[],cambios=[]
 for(const [n,[q,de]] of fila.entries()){
   const l=[]
   for(let w=0;w<W;w++)for(let x=(q.b[w]^(de?de.b[w]:0))>>>0;x;x=(x&x-1)>>>0){const u=w*32+31-Math.clz32(x&-x);if(!nuevo.has(u))nuevo.set(u,nuevo.size);l.push(nuevo.get(u))}
   const antes=cambios.length;let a=-1
   for(const u of l.sort((a,b)=>a-b)){pon(cambios,u-a-1);a=u}
   pon(fichas,de?n-donde.get(de):0)
   if(de)fichas.push(LADOS.findIndex(([a,b])=>de.i+a===q.i&&de.j+b===q.j));else{pon(fichas,conSigno(q.i));pon(fichas,conSigno(q.j))}
   pon(fichas,cambios.length-antes)
 }
 const cabeza=new TextEncoder().encode(JSON.stringify({lado,alto,casillas:fila.length,fichas:fichas.length,nombres:[...nuevo.keys()].map(u=>nombres[u]).join(' ')}))
 const o=new Uint8Array(4+cabeza.length+fichas.length+cambios.length)
 new DataView(o.buffer).setUint32(0,cabeza.length,true);o.set(cabeza,4);o.set(fichas,4+cabeza.length);o.set(cambios,4+cabeza.length+fichas.length)
 return o
}

export function abreJunta(datos){
 const o=new Uint8Array(datos),largo=new DataView(o.buffer,o.byteOffset).getUint32(0,true),{lado,alto,nombres,casillas:N,fichas}=JSON.parse(new TextDecoder().decode(o.subarray(4,4+largo)))
 const orden=new Map(nombres.split(' ').map((n,i)=>[n,i])),bytes=Math.ceil(orden.size/8)
 let p=4+largo
 const lee=()=>{let n=0,s=0,b;do{b=o[p++];n|=(b&127)<<s;s+=7}while(b>127);return n}
 const de=new Int32Array(N),desde=new Uint32Array(N+1),I=new Int16Array(N),J=new Int16Array(N),sitio=new Map()
 desde[0]=p+fichas
 for(let n=0;n<N;n++){
   const atras=lee();de[n]=atras?n-atras:-1
   if(atras){const [a,b]=LADOS[o[p++]];I[n]=I[n-atras]+a;J[n]=J[n-atras]+b}else{I[n]=sinSigno(lee());J[n]=sinSigno(lee())}
   desde[n+1]=desde[n]+lee();sitio.set(numero(I[n],J[n]),n)
 }
 let ultima={n:-1,bits:new Uint8Array(bytes)}
 // Las piezas tapadas desde una casilla: sus cambios y los de todas las que la
 // unen con la primera. Se parte de la última que se miró, que suele ser la de al
 // lado: solo cuentan los cambios hasta donde se juntan los dos caminos.
 function abre(n){
   const bits=ultima.bits.slice(),cambia=q=>{let u=-1;for(p=desde[q];p<desde[q+1];){u+=lee()+1;bits[u>>3]^=1<<(u&7)}return de[q]}
   for(let a=ultima.n,b=n;a!==b;)if(a>b)a=cambia(a);else b=cambia(b)
   return {n,bits,k:I[n]+','+J[n],tapa(nombre){const i=orden.get(nombre);return i!==undefined&&!!(bits[i>>3]&1<<(i&7))}}
 }
 return {lado,alto,get casillas(){return N},
   en(x,z){
     const n=sitio.get(numero(Math.floor(x/lado),Math.floor(z/lado)))
     return n===undefined?null:ultima.n===n?ultima:ultima=abre(n)
   }}
}
