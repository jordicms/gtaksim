// Lector de un recorte de Benicàssim. Va dentro de cada carpeta y no necesita nada más:
// vale en el navegador y en Node. Las coordenadas son metros: x hacia el mar, y hacia
// arriba y z hacia el sur, como en three.js.
//
//   import {abreRecorte} from './ciudad/leer.js'
//   const ciudad=await abreRecorte('./ciudad/')
//   for(const b of ciudad.cerca(x,z,200)){const datos=await ciudad.datos(b)}
const FORMATO=1
const baja=async url=>{const r=await fetch(url);if(!r.ok)throw Error('No se ha podido bajar '+url);return new Uint8Array(await r.arrayBuffer())}
const texto=b=>JSON.parse(new TextDecoder().decode(b))
// Algunos servidores ya entregan descomprimido lo que acaba en .gz.
async function suelta(b){
 if(b[0]!==0x1f||b[1]!==0x8b)return b.slice().buffer
 return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
}
// {cabeza, capas}: cada capa es un Float32Array, con nombres como 'skin.position'.
export async function mallasDe(bytes){
 const b=await suelta(bytes),largo=new DataView(b).getUint32(0,true),cabeza=texto(new Uint8Array(b,4,largo)),capas={}
 let en=4+largo
 for(const [nombre,n] of cabeza.capas){capas[nombre]=new Float32Array(b,en,n);en+=n*4}
 if(en!==b.byteLength)throw Error('Baldosa incompleta')
 return {cabeza,capas}
}
export async function abreRecorte(carpeta='./',{lee=baja}={}){
 const info=texto(await lee(carpeta+'recorte.json'))
 if(info.formato!==FORMATO)throw Error('Este lector es para el formato '+FORMATO+' y el recorte es del '+info.formato)
 const {lado,baldosas}=info,guardadas=new Map(),por=new Map(baldosas.map(b=>[b.i+','+b.j,b]))
 const una=(archivo,abre)=>{
   if(!guardadas.has(archivo)){
     const p=lee(carpeta+archivo).then(abre)
     guardadas.set(archivo,p)
     // Un fallo de red no se queda guardado.
     p.catch(()=>guardadas.delete(archivo))
   }
   return guardadas.get(archivo)
 }
 const cotas=new Map()
 return {
   info,
   baldosa:(x,z)=>por.get(Math.floor(x/lado)+','+Math.floor(z/lado)),
   // Las que asoman a menos de `radio` metros, de la más próxima a la más lejana.
   cerca(x,z,radio){
     return baldosas.map(b=>{const [l,t,r,a]=b.caja;return [Math.hypot(Math.max(0,l-x,x-r),Math.max(0,t-z,z-a)),b]})
       .filter(([d])=>d<=radio).sort((a,b)=>a[0]-b[0]).map(([,b])=>b)
   },
   datos:b=>una(b.datos,texto).then(d=>{if(d.suelo)cotas.set(b.i+','+b.j,d.suelo);return d}),
   mallas:b=>b.mallas?una(b.mallas,mallasDe):Promise.resolve(null),
   comunes:()=>info.comunes?una(info.comunes,mallasDe):Promise.resolve(null),
   // Puntos, colores e índices de un edificio singular, en metros y centrado en su sitio.
   async singular({malla,puntos,indices,bits}){
     const b=await suelta(await lee(carpeta+malla)),v=new DataView(b),position=new Float32Array(puntos*3),color=new Float32Array(puntos*3)
     for(let i=0;i<puntos;i++)for(let k=0;k<3;k++){position[i*3+k]=v.getInt16(i*9+k*2,true)/100;color[i*3+k]=v.getUint8(i*9+6+k)/255}
     const desde=puntos*9+puntos%2,index=bits===32?new Uint32Array(b.slice(desde)):new Uint16Array(b,desde,indices)
     return {position,color,index}
   },
   // Suelta lo de una baldosa que ya queda lejos.
   olvida(b){guardadas.delete(b.datos);guardadas.delete(b.mallas);cotas.delete(b.i+','+b.j)},
   // La altura del terreno, donde ya se han leído los datos. Sin ellos, undefined.
   altura(x,z){
     const i=Math.floor(x/lado),j=Math.floor(z/lado),s=cotas.get(i+','+j)
     if(!s)return
     const u=(x-i*lado)/s.paso,v=(z-j*lado)/s.paso,a=Math.min(s.lado-2,Math.floor(u)),b=Math.min(s.lado-2,Math.floor(v)),f=u-a,g=v-b
     const c=(p,q)=>s.cotas[q*s.lado+p]
     return ((c(a,b)*(1-f)+c(a+1,b)*f)*(1-g)+(c(a,b+1)*(1-f)+c(a+1,b+1)*f)*g)/100
   }
 }
}
