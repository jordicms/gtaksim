// Los dibujos de los escaparates, las fachadas y los murales. Va dentro de una página en
// blanco de Chrome, que es la que sabe pintar: scripts/recorte/laminas.mjs la abre.
import {elevationArt} from '../../src/elevationArt.js'
import {artwork} from '../../src/shopStyle.js'
import {catalog} from '../../src/shops.js'
import {storefrontAtlas} from '../../src/windowArt.js'
import {residentialAtlas} from '../../src/residentialAtlas.js'
import {townMap} from '../../src/townMap.js'
import {makeTiles} from '../../src/parcelasA/azulejos.js'
import {merchants,berries} from '../../src/bayerPaint.js'

const lienzo=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
// Una rejilla de fachadas de comercio, cada una el doble de ancha que de alta.
function rejilla(dibujos,alto,columnas,filas,fondo){
 const l=lienzo(columnas*alto*2,filas*alto),c=l.getContext('2d')
 dibujos.forEach((id,i)=>{
   c.save()
   c.translate(i%columnas*alto*2,Math.floor(i/columnas)*alto);c.scale(alto/256,alto/256)
   c.beginPath();c.rect(0,0,512,256);c.clip()
   if(id)elevationArt(c,id)
   c.restore()
 })
 // En el dibujo, lo transparente es el cristal.
 if(fondo){c.globalCompositeOperation='destination-over';c.fillStyle=fondo;c.fillRect(0,0,l.width,l.height)}
 return l
}
const mural=(dibuja,w,h)=>{const l=lienzo(w,h);dibuja(l.getContext('2d'),w,h);return l}
const laminas={
 locales:({dibujos,alto,columnas,filas})=>rejilla(dibujos,alto,columnas,filas,'#28465a'),
 gallery:({celdas,alto,columnas,filas})=>rejilla(celdas.map(i=>artwork[i]),alto,columnas,filas),
 town:({rotulos})=>townMap(rotulos).image,
 skin:()=>residentialAtlas(true).image,
 shops:()=>storefrontAtlas(catalog,true).image,
 carpentry:()=>makeTiles().image,
 mural:()=>mural(merchants,2048,Math.round(2048*2.113/23.737)),
 rosa:()=>mural(berries,768,Math.round(768*2.892/6.829))
}
// Las mismas láminas para un GLB: JPG con el cristal pintado de azul oscuro, o PNG si son caladas.
// Las fachadas repiten plantas dentro de una lámina con varias filas, y eso un GLB no sabe
// hacerlo: sale una imagen por fila.
const suma=l=>{const m=lienzo(16,16),c=m.getContext('2d');c.drawImage(l,0,0,16,16);const a=c.getImageData(0,0,16,16).data,r=[0,0,0];for(let i=0;i<a.length;i+=4)for(let k=0;k<3;k++)r[k]+=(a[i+k]/255)**2.2/256;return r}
window.laminaGlb=(tipo,datos,{filas=1,calada=false,calidad=.84,ancho}={})=>{
 const l=tipo==='skin'?residentialAtlas(false).image:laminas[tipo](datos??{}),alto=l.height/filas,e=Math.min(1,(ancho??4096)/l.width),mime=calada?'image/png':'image/jpeg'
 return Array.from({length:filas},(_,f)=>{
   const m=lienzo(Math.round(l.width*e),Math.round(alto*e)),c=m.getContext('2d')
   if(!calada){c.fillStyle='#28465a';c.fillRect(0,0,m.width,m.height)}
   c.drawImage(l,0,f*alto,l.width,alto,0,0,m.width,m.height)
   // Lo medio transparente es cristal: se queda con su color, sin agujero.
   if(calada){
     const a=c.getImageData(0,0,m.width,m.height).data
     for(let i=3;i<a.length;i+=4)a[i]=a[i]<51?0:255
     let t='';for(let i=0;i<a.length;i+=32768)t+=String.fromCharCode(...a.subarray(i,i+32768))
     return {tipo:mime,calada,media:suma(m),ancho:m.width,alto:m.height,bytes:btoa(t)}
   }
   return {tipo:mime,calada,media:suma(m),ancho:m.width,alto:m.height,bytes:m.toDataURL(mime,calidad).split(',')[1]}
 })
}
window.lamina=(tipo,datos,calidad)=>{
 const l=laminas[tipo](datos??{})
 return {ancho:l.width,alto:l.height,webp:l.toDataURL('image/webp',calidad).split(',')[1]}
}
