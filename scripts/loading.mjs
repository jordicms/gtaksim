import {build} from 'esbuild'
import {readFile,copyFile,mkdir} from 'node:fs/promises'

// The cover is supplied by the author. All six stills were captured in Brisa.
export const scenes=[
 ['carga-vuelo.webp','El litoral de Benicàssim','Desde la avioneta'],
 ['carga-torreon.webp','Restaurante Torreón','Passeig de Bernat Artola'],
 ['carga-villa.webp','Villa El Barco','Ruta de las Villas'],
 ['carga-galeria.webp','Galería del 152','Sénia Sevilla'],
 ['carga-trinimar.webp','Hotel Trinimar','Heliòpolis'],
 ['carga-centro.webp','Red Burger Company','Carrer dels Dolors']
]
export const artwork=['portada.webp','portada-vertical.webp',...scenes.map(([name])=>name)]
export async function loading(arrival){
 const pilot=arrival&&(await build({entryPoints:['src/llegada/trabajador.js'],bundle:true,write:false,target:'es2022',minify:true})).outputFiles[0].text
 await mkdir('web',{recursive:true})
 const data=async name=>'data:image/webp;base64,'+(await readFile('assets/'+name)).toString('base64')
 const images=new Map()
 for(const name of artwork){
   await copyFile('assets/'+name,'web/'+name)
   images.set(name,await data(name))
 }
 const css=await readFile('src/loading.css','utf8')
 const layout=(await readFile('src/loading.html','utf8'))
   .replace('/*THUMB*/',await data('miniportada.webp'))
   .replace('/*THUMB_VERTICAL*/',await data('miniportada-vertical.webp'))
 const screen=async(offline,collection=false)=>{
   const path=name=>offline?images.get(name):'./'+name
   const cards=collection?[]:scenes.map(([name,...caption])=>[path(name),...caption])
   const code=await build({entryPoints:['src/loading.js'],bundle:true,write:false,globalName:'brisaLoading',
     target:'es2022',minify:true,define:{BRISA_SLIDES:JSON.stringify(cards),
     BRISA_ARRIVAL:JSON.stringify(collection||!arrival?null:{code:pilot,url:offline?'':'./llegada.gz'})}})
   // La copia autónoma lleva dentro la ciudad ligera, antes que lo demás.
   const inline=offline&&!collection&&arrival?'window.arrivalPack="'+arrival.toString('base64')+'";':''
   const markup=layout.replace('/*COVER*/',path('portada.webp'))
     .replace('/*COVER_VERTICAL*/',path('portada-vertical.webp'))
     .replace('/*INTRO*/',()=>inline+code.outputFiles[0].text.replace(/<\/script/gi,'<\\/script'))
   return collection?markup.replace('Preparando Benicàssim…','Abriendo la colección…'):markup
 }
 return {css,online:await screen(false),offline:await screen(true),collection:await screen(true,true)}
}
