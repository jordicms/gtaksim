import {bloques} from './astc.js'
// Las láminas grandes de rótulos, fachadas y carpinterías ocupan en la gráfica
// cuatro bytes por punto, y con sus reducciones pasan de 95 MB. En el móvil, con el
// juego ya en marcha, se leen de la gráfica a trozos, el trabajador las aprieta a un
// byte por punto (astc.js) y se cambian por la apretada. Si se pierde el contexto,
// Three vuelve a subir la de siempre y se empieza otra vez.
// `prensa=no` en la dirección las deja enteras, para comparar.
const EMPIEZA=420,TROZO=1<<17,MINIMO=1<<19,RESPIRO=2
const quitada=()=>new URLSearchParams(globalThis.location?.search).get('prensa')==='no'

export function prensa(renderer,laminas,pide,{empieza=EMPIEZA,respiro=RESPIRO,activa=!quitada()}={}){
 const gl=renderer.getContext()
 const hechas=new Map(),fuera=new WeakSet()
 let obra=null,cuadro=0,ultimo=0,formato=null,lona=null,cubo=null,ahorro=0,fallos=0
 const prepara=()=>{
   const e=gl.getExtension('WEBGL_compressed_texture_astc')
   formato=e?e.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:0
 }
 // Siempre desde `renderer`: al recuperar el contexto, Three estrena sus tablas.
 const suya=t=>renderer.properties.get(t).__webglTexture
 // Three crea otra textura si se pierde el contexto o si la lámina se repinta.
 function repasa(){
   for(const [t,h] of hechas){
     if(suya(t)!==h.tex){hechas.delete(t);ahorro-=h.ahorro}
     else if(t.version!==h.version){t.dispose();hechas.delete(t);ahorro-=h.ahorro}
   }
 }
 function busca(){
   let mejor=null
   for(const t of laminas){
     const n=t.userData.puntos
     if(n<MINIMO||hechas.has(t)||fuera.has(t)||t.colorSpace!=='srgb'||!suya(t))continue
     if(renderer.properties.get(t).__version!==t.version)continue
     if(!mejor||n>mejor.userData.puntos)mejor=t
   }
   return mejor
 }
 function abre(t){
   const vieja=suya(t),[w,h]=t.userData.medidas
   renderer.state.bindTexture(gl.TEXTURE_2D,vieja)
   const modos=[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER,gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].map(k=>[k,gl.getTexParameter(gl.TEXTURE_2D,k)])
   const af=gl.getExtension('EXT_texture_filter_anisotropic')
   if(af)modos.push([af.TEXTURE_MAX_ANISOTROPY_EXT,gl.getTexParameter(gl.TEXTURE_2D,af.TEXTURE_MAX_ANISOTROPY_EXT)])
   const niveles=t.generateMipmaps?Math.floor(Math.log2(Math.max(w,h)))+1:1,nueva=gl.createTexture()
   renderer.state.bindTexture(gl.TEXTURE_2D,nueva)
   gl.texStorage2D(gl.TEXTURE_2D,niveles,formato,w,h)
   for(const [k,v] of modos)(v%1?gl.texParameterf:gl.texParameteri).call(gl,gl.TEXTURE_2D,k,v)
   lona??=gl.createFramebuffer();cubo??=gl.createBuffer()
   obra={t,vieja,nueva,w,h,niveles,nivel:0,y:0,version:t.version,vale:null,trozo:null,listo:null}
 }
 function lee(o){
   const w=Math.max(1,o.w>>o.nivel),alto=Math.max(1,o.h>>o.nivel),h=Math.min(alto-o.y,Math.max(4,Math.floor(TROZO/w/4)*4))
   o.trozo={w,h,y:o.y,nivel:o.nivel}
   renderer.state.bindFramebuffer(gl.READ_FRAMEBUFFER,lona)
   gl.framebufferTexture2D(gl.READ_FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,o.vieja,o.nivel)
   gl.bindBuffer(gl.PIXEL_PACK_BUFFER,cubo)
   gl.bufferData(gl.PIXEL_PACK_BUFFER,w*h*4,gl.STREAM_READ)
   gl.readPixels(0,o.y,w,h,gl.RGBA,gl.UNSIGNED_BYTE,0)
   gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null)
   gl.framebufferTexture2D(gl.READ_FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,null,0)
   renderer.state.bindFramebuffer(gl.READ_FRAMEBUFFER,null)
   o.vale=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
 }
 function manda(o){
   const e=gl.getSyncParameter(o.vale,gl.SYNC_STATUS)
   if(e!==gl.SIGNALED)return
   gl.deleteSync(o.vale);o.vale=null
   const {w,h}=o.trozo,px=new Uint8Array(w*h*4)
   gl.bindBuffer(gl.PIXEL_PACK_BUFFER,cubo);gl.getBufferSubData(gl.PIXEL_PACK_BUFFER,0,px);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null)
   o.pedido=true
   pide('astc',{px,w,h},datos=>{o.pedido=false;o.listo=datos&&datos.byteLength===bloques(w,h)?datos:'fallo'})
 }
 function pega(o){
   const {w,h,y,nivel}=o.trozo
   renderer.state.bindTexture(gl.TEXTURE_2D,o.nueva)
   gl.compressedTexSubImage2D(gl.TEXTURE_2D,nivel,0,y,w,h,formato,o.listo)
   o.listo=o.trozo=null;o.y=y+h
   if(o.y>=Math.max(1,o.h>>nivel)){o.y=0;o.nivel++}
   return o.nivel>=o.niveles
 }
 function deja(o,mala){
   gl.deleteTexture(o.nueva);if(o.vale)gl.deleteSync(o.vale)
   if(mala){fuera.add(o.t);fallos++}
   obra=null
 }
 function paso(){
   if(!activa||!pide||formato===0)return
   if(hechas.size)repasa()
   if(++cuadro<empieza||cuadro-ultimo<respiro||gl.isContextLost())return
   ultimo=cuadro
   if(formato===null){prepara();return}
   const o=obra
   if(!o){const t=busca();if(t)abre(t);return}
   // Mientras tanto la lámina ha cambiado, o ya no está.
   if(suya(o.t)!==o.vieja||o.t.version!==o.version){if(!o.pedido)deja(o);return}
   if(o.listo==='fallo'){deja(o,true);return}
   if(o.listo){
     if(!pega(o))return
     renderer.properties.get(o.t).__webglTexture=o.nueva
     gl.deleteTexture(o.vieja)
     const bytes=o.w*o.h*4*(o.niveles>1?4/3:1)
     hechas.set(o.t,{tex:o.nueva,version:o.version,ahorro:bytes*.75});ahorro+=bytes*.75
     obra=null
   }else if(o.vale)manda(o)
   else if(!o.pedido)lee(o)
 }
 return {
   paso,
   restaura(){obra=null;hechas.clear();ahorro=0;lona=cubo=null;formato=formato===0?0:null},
   get estado(){return {hechas:hechas.size,faltan:laminas.filter(t=>t.userData.puntos>=MINIMO&&!hechas.has(t)&&!fuera.has(t)&&suya(t)).length,ahorro,fallos,obra:obra&&obra.nivel+'/'+obra.niveles}}
 }
}
