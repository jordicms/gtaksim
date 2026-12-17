// Build an optional, offline launcher from actual game data and captures.
// No game assets or screenshots are uploaded by this script.
import {access,readFile,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {build} from 'esbuild'
import assert from 'node:assert/strict'
import {fleet} from '../src/vehicles.js'
import {jobs} from '../src/sim.js'
import {trips,tripGroups} from '../src/trips.js'
import {captureCars} from './retratos.mjs'

await access('Brisa.html')
const folder=process.argv.slice(2).find(a=>a.startsWith('--retratos='))?.slice(11)
const captures=folder?await Promise.all(fleet.map(v=>readFile(join(folder,v.id+'.jpg')))):await captureCars()
const cars=fleet.map(({id,name,kind,note,limit},i)=>{
 const img=captures[i]
 assert.equal(img.readUInt16BE(),0xffd8)
 return {id,name,kind,note,km:Math.round(limit*3.6),photo:'data:image/jpeg;base64,'+img.toString('base64')}
})
const albums=[]
for(const [file,title] of [
 ['Brisa-Aeroclub.html','De la Ratlla a la cabina'],
 ['Brisa-Rellanos.html','Pintor Ribera, Pintor Murillo y los patios'],
 ['Brisa-Balconadas.html','Galerías y balcones'],
 ['Brisa-Medianeras.html','Tapias y setos'],
 ['Brisa-Solados.html','Patios y piscinas'],
 ['Brisa-Tejados.html','Tejados y azoteas'],
 ['Brisa-Portones.html','Porches y portones'],
 ['Brisa-Parcelas.html','Parcelas y jardines'],
 ['Brisa-Hileras.html','Patios e hileras'],
 ['Brisa-Montornes.html','Montornés'],
 ['Brisa-Miradores.html','Miradores'],
 ['Brisa-Aquarama.html','Aquarama'],
 ['Brisa-Buddha.html','Buddha'],
 ['Brisa-Karts.html','Benikarts'],
 ['Brisa-Ocio.html','Frares, Kristal y El Barko'],
 ['Brisa-Naves.html','El polígono del Desert'],
 ['Brisa-Torres.html','Évian y Les Torres'],
 ['Brisa-Gual.html','Jutge Manuel Gual y Marabrasa'],
 ['Brisa-Piscina.html','La piscina y el pabellón'],
 ['Brisa-Clot.html','El Clot y las estaciones de la N-340'],
 ['Brisa-Albereda.html','Sant Antoni y l’Alameda'],
 ['Brisa-Salines.html','Salines de Santa Pola'],
 ['Brisa-Creus.html','Les Creus y la guitarra'],
 ['Brisa-Paso.html','El paso de Les Oliveres'],
 ['Brisa-Oliveres.html','Les Oliveres y Quatre Camins'],
 ['Brisa-Cubells.html','Desert, Cubells y Guitarrista Tárrega'],
 ['Brisa-Mestres.html','Albéniz, Colón y Mestre Segarra'],
 ['Brisa-Sequiota.html','La Sequiota y Secretari Chornet'],
 ['Brisa-Ilustracio.html','Il·lustració, Bodolz y Pere el Ceremoniós'],
 ['Brisa-Transversales.html','Querol, Estatut y Barberà'],
 ['Brisa-Manzanas.html','Casas de Benicàssim'],
 ['Brisa-Ferrocarril.html','Las casas de Ferrocarril'],
 ['Brisa-Castello.html','Quatre Camins y Castelló'],
 ['Brisa-Bayer.html','Bayer, La Pau y Els Dolors'],
 ['Brisa-Sant-Tomas.html','Las dos aceras de Sant Tomàs'],
 ['Brisa-Pinar.html','De Vilamar a Pinarlandia'],
 ['Brisa-Villas.html','De Villa Sofía a Palasiet'],
 ['Brisa-Nitidez.html','Nitidez en móvil'],
 ['Brisa-Relieve.html','Cubiertas y materiales'],
 ['Brisa-Plaza.html','Las terrazas del Torreón'],
 ['Brisa-Ribalta.html','De Sénia Sevilla a Ribalta'],
 ['Brisa-Hoteles.html','Hoteles y Mas dels Frares'],
 ['Brisa-Eurosol.html','Las galerías de Eurosol'],
 ['Brisa-Verano.html','Los jardines de Heliòpolis'],
 ['Brisa-Noches.html','Bares y terrazas'],
 ['Brisa-Avenida.html','Castelló y les Corts'],
 ['Brisa-Centro.html','Los escaparates del casco'],
 ['Brisa-Vela.html','La Escuela de Vela'],
 ['Brisa-Comercios.html','Fachadas y comercios'],
 ['Brisa-Historias.html','Historias y garaje'],
 ['Brisa-Centro-Montana.html','Centro y montaña'],
 ['Brisa-Heliopolis.html','Heliòpolis'],
 ['Brisa-Ratlla.html','La Ratlla'],
 ['Brisa-Terrers.html','Els Terrers'],
 ['Brisa-Torreon.html','El Torreón'],
 ['Brisa-Norte.html','El paseo de las villas'],
 ['Brisa-Album.png','Las cuatro fotografías'],
 ['Brisa-Ilustraciones.png','Las cuatro ilustraciones']
]){
 try{await access(file)}catch{continue}
 albums.push({file,title})
}
const data={
 cars,albums,groups:tripGroups,
 missions:jobs.map(({id,title,intro,cash,time,gold})=>({id,title,intro,cash,time,gold})),
 stops:trips.map(({id,name,detail,alias,street})=>({id,name,detail,alias,street}))
}
const xml=await readFile(new URL('guia.html',import.meta.url),'utf8')
const json=JSON.stringify(data).replaceAll('<','\\u003c')
const app=await build({entryPoints:['scripts/guia-ui.js'],bundle:true,write:false,format:'iife',target:'es2020'})
const brand=(await readFile('src/page.html','utf8')).match(/id="brand">(<svg.*?<\/svg>)/)[1]
const html=xml.replace('<!--BRAND-->',()=>brand).replace('/*APP*/',()=>app.outputFiles[0].text).replace('/*DATA*/',()=>json)
await writeFile('Brisa-Guia.html',html)
console.log('Guía local ·',cars.length,'coches ·',jobs.length,'misiones ·',trips.length,'destinos ·',albums.length,'galerías y láminas')
