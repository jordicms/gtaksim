import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {join} from 'node:path'
import {scenes,captureCars} from './retratos.mjs'
import assert from 'node:assert/strict'
import {fleet} from '../src/vehicles.js'

const [life,hill,mirrors,portraits]=process.argv.slice(2)
if(!portraits)throw Error('Indica las carpetas de vida, subida, retrovisores y retratos')
await mkdir(portraits,{recursive:true})
if(!process.argv.includes('--reutilizar'))await captureCars(portraits)
const chapters=[
 ['Bartolo','Subida al Bartolo','Doce arcos desde el cruce del Desert hasta la cima. Acelera para poner en marcha el reloj.','mision=bartolo&coche=serra',
  [[hill,'Alta-paso-0-4','Control 4'],[hill,'Alta-salida','Salida'],[hill,'Alta-paso-0-8','Control 8'],[hill,'Alta-meta-0','Meta']]],
 ['Estació','La lata azul','Pregunta a Mar por la película, abre la consigna y conduce hasta el teatro.','mision=lata',
  [[life,'Alta-vestibulo','Vestíbulo'],[life,'Alta-mar','Mar'],[life,'Alta-consigna','La película'],[life,'Alta-rumbo','Rumbo al teatro']]],
 ['Teatre','A telón abierto','Júlia te espera junto a las butacas. En la mesa de luces, cada foco tiene su propia nota.','mision=telon',
  [[life,'Alta-estreno','Estreno'],[life,'Alta-butacas','Patio de butacas'],[life,'Alta-julia','Júlia'],[life,'Alta-secuencia','Mesa de luces']]],
 ['Moll','Tres tintas','Haz una estampa en cada pared de la galería. Vicent conoce el orden de las tintas.','mision=tintas',
  [[life,'Alta-galeria','Galería'],[life,'Alta-vicent','Vicent'],[life,'Alta-triptico','Tríptico']]],
 ...fleet.map((v,i)=>[v.name,v.name,v.kind+' · '+Math.round(v.limit*3.6)+' km/h · '+Math.round(v.size[2]*1000).toLocaleString('es-ES')+' kg. '+v.note,
  'vista='+scenes[i][0]+'&coche='+v.id,[[portraits,v.id,'Exterior'],[mirrors,'Alta-actual-'+v.id,'Cabina'],[life,'Alta-garaje-'+v.id,'Garaje']]])
]
let n=0
for(const [,,,,frames] of chapters)for(const item of frames){
 const [folder,name,caption]=item
 const bytes=await readFile(join(folder,name+'.jpg'))
 assert.equal(bytes.readUInt16BE(),0xffd8)
 item.splice(0,3,caption,'data:image/jpeg;base64,'+bytes.toString('base64'))
 n++
}
const html=await readFile(new URL('album.html',import.meta.url),'utf8')
await writeFile('Brisa-Historias.html',html.replace('/*CHAPTERS*/',JSON.stringify(chapters)))
console.log(n,'vistas · Brisa-Historias.html')
