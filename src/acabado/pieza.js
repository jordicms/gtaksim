// Mallas de coches y gente. En el archivo suelto van dentro de la página; en la
// web se piden aparte, como los sectores, y no retrasan el arranque.
const pedidas=new Map()
async function traer(nombre){
 const dentro=globalThis.modelosPack?.[nombre]
 if(dentro){
   delete globalThis.modelosPack[nombre]
   return Uint8Array.from(atob(dentro),c=>c.charCodeAt(0))
 }
 const hash=globalThis.zones?.[nombre]
 if(!hash)throw Error('Falta '+nombre)
 for(let n=0;;n++)try{
   // Lo que la cabecera de la página ya había pedido, una sola vez.
   const ya=globalThis.adelanto?.[nombre]
   if(ya)delete globalThis.adelanto[nombre]
   const r=await(ya??fetch(new URL('zones/'+hash+'.gz',document.baseURI)))
   if(!r.ok)throw Error(nombre+' '+r.status)
   return await r.arrayBuffer()
 }catch(e){
   // Sin conexión siguen los modelos sencillos y se vuelve a probar.
   if(n>=6)throw e
   await new Promise(sigue=>setTimeout(sigue,2000*2**n))
 }
}
const pedir=nombre=>traer(nombre).then(b=>new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
export function adelantar(nombre){
 const p=pedir(nombre)
 pedidas.set(nombre,p);p.catch(()=>{})
}
// Se entrega una vez y no se guarda copia: son varios megas.
export function pieza(nombre){
 const p=pedidas.get(nombre)??pedir(nombre)
 pedidas.delete(nombre)
 return p
}
// En la web se piden nada más leer el guion, mientras se levanta la ciudad.
if(globalThis.zones?.coches)for(const n of ['coches','lamina-coches','gente'])adelantar(n)
