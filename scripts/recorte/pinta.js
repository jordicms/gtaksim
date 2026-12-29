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
window.lamina=(tipo,datos,calidad)=>{
 const l=laminas[tipo](datos??{})
 return {ancho:l.width,alto:l.height,webp:l.toDataURL('image/webp',calidad).split(',')[1]}
}
