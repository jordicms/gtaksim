// En la web, tanto los paquetes de arranque como los modelos opcionales se
// piden aparte. Solo los primeros impiden empezar a jugar.
const pedidas=new Map()
const obligatorias=new Set(['pack','caras','levante','litoral','paseo','workerCode'])
export class FalloCarga extends Error{
 constructor(nombre,causa){
   super(nombre+' '+causa.message,{cause:causa})
   this.name='FalloCarga'
   this.aviso=[404,410].includes(causa.status)?
     'Faltan datos de esta versión de Benicàssim. Vuelve a cargar la página.':
     'No se han podido descargar los datos de Benicàssim. Comprueba la conexión y vuelve a intentarlo.'
 }
}
async function traer(nombre){
 const dentro=globalThis.modelosPack?.[nombre]
 if(dentro){
   delete globalThis.modelosPack[nombre]
   return Uint8Array.from(atob(dentro),c=>c.charCodeAt(0))
 }
 const hash=globalThis.zones?.[nombre]
 if(!hash)throw Error('Falta '+nombre)
 const ya=globalThis.adelanto?.[nombre]
 if(ya)delete globalThis.adelanto[nombre]
 const inicio=obligatorias.has(nombre)
 // Un minuto para todos los intentos de esta pieza, incluido leer el cuerpo
 // de una petición adelantada. El trazado tiene su propia alternativa local.
 const control=inicio?(ya?.control??new AbortController()):null
 const tope=inicio?setTimeout(()=>control.abort(),60000):null
 try{
   for(let n=0;;n++)try{
     const previa=n===0&&(ya?.respuesta??ya)
     const r=await(previa||fetch(new URL('zones/'+hash+'.gz',globalThis.zonesBase??document.baseURI),{signal:control?.signal}))
     if(!r.ok)throw Object.assign(Error('HTTP '+r.status),{status:r.status})
     return await r.arrayBuffer()
   }catch(e){
     // La página ya consulta version.json al abrir. Una ruta con huella
     // ausente no se sustituye por una pieza de otra versión.
     if(inicio&&(n>=2||control.signal.aborted||e.status===404||e.status===410))throw new FalloCarga(nombre,e)
     if(n>=6||nombre==='trazado')throw e
     await new Promise(sigue=>setTimeout(sigue,inicio?(n?1500:500):2000*2**n))
   }
 }finally{if(inicio)clearTimeout(tope)}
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
