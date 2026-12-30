// Lector de los sectores de Benicàssim. No dibuja nada y no necesita nada más: dice qué
// archivos hay cerca, por dónde se puede andar y dónde está cada sitio. Metros: x hacia el
// mar, y hacia arriba y z hacia el sur.
//
//   import {abreSector} from './sectores/leer.js'
//   const casco=await abreSector('./sectores/casco/')
//   const {aPie,mira}=casco.punto('iglesia')
//   for(const b of casco.cerca(x,z,250))carga(casco.carpeta+b.malla)   // GLTFLoader
//   await casco.lee(casco.cerca(x,z,60));casco.anda(x,z);casco.altura(x,z)
const FORMATO=1
const baja=async url=>{const r=await fetch(url);if(!r.ok)throw Error('No se ha podido bajar '+url);return r.json()}
export async function abreSector(carpeta,{lee=baja}={}){
 if(!carpeta.endsWith('/'))carpeta+='/'
 const id=carpeta.split('/').at(-2),ficha=await lee(carpeta+id+'.json')
 if(ficha.formato!==FORMATO)throw Error('Este lector es para el formato '+FORMATO+' y el sector es del '+ficha.formato)
 const {lado,baldosas}=ficha,leidas=new Map(),listas=new Map()
 const clave=(x,z)=>Math.floor(x/lado)+','+Math.floor(z/lado)
 async function uno(b){
   const k=b.i+','+b.j
   if(!leidas.has(k)){const p=lee(carpeta+b.datos);leidas.set(k,p);p.catch(()=>leidas.delete(k))}
   const d=await leidas.get(k)
   if(!listas.has(k))listas.set(k,{suelo:d.suelo,bits:Uint8Array.from(atob(d.andable.bits),c=>c.charCodeAt(0))})
   return d
 }
 return {
   ficha,carpeta,
   punto:id=>ficha.puntos.find(p=>p.id===id),
   // Las baldosas a menos de `radio` metros, de la más próxima a la más lejana.
   cerca:(x,z,radio)=>baldosas.map(b=>{const [l,t,r,a]=b.caja;return [Math.hypot(Math.max(0,l-x,x-r),Math.max(0,t-z,z-a)),b]}).filter(([d])=>d<=radio).sort((a,b)=>a[0]-b[0]).map(([,b])=>b),
   // Casas, calles, árboles y muebles de una baldosa o de varias.
   lee:b=>Array.isArray(b)?Promise.all(b.map(uno)):uno(b),
   olvida(b){const k=b.i+','+b.j;leidas.delete(k);listas.delete(k)},
   // Si cabe una persona de pie. Donde no se han leído los datos, undefined.
   anda(x,z){
     const q=listas.get(clave(x,z));if(!q)return
     const n=Math.floor(z-Math.floor(z/lado)*lado)*lado+Math.floor(x-Math.floor(x/lado)*lado)
     return !!(q.bits[n>>3]>>(n&7)&1)
   },
   // La altura del terreno. Las aceras van unos centímetros por encima.
   altura(x,z){
     const s=listas.get(clave(x,z))?.suelo;if(!s)return
     const u=(x-Math.floor(x/lado)*lado)/s.paso,v=(z-Math.floor(z/lado)*lado)/s.paso,a=Math.min(s.lado-2,Math.floor(u)),b=Math.min(s.lado-2,Math.floor(v)),f=u-a,g=v-b,c=(p,q)=>s.cotas[q*s.lado+p]
     return ((c(a,b)*(1-f)+c(a+1,b)*f)*(1-g)+(c(a,b+1)*(1-f)+c(a+1,b+1)*f)*g)/100
   }
 }
}
