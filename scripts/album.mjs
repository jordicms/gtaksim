import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {fleet} from '../src/vehicles.js'

const [life,hill,mirrors,portraits]=process.argv.slice(2)
if(!portraits)throw Error('Indica las carpetas de vida, subida, retrovisores y retratos')
await mkdir(portraits,{recursive:true})
const scenes=[
 ['mohino',2.4],['centro',-2.61],['horquilla',2.34],['parada',-2.36]
]
// Compose a front three-quarter view using only the stock orbital camera.
if(!process.argv.includes('--reutilizar')){
 const executablePath=process.env.BRISA_CHROME
 const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu']})
 try{
   const page=await browser.newPage({viewport:{width:1440,height:810},deviceScaleFactor:1})
   const errors=[]
   page.on('pageerror',err=>errors.push(String(err)))
   await page.context().setOffline(true)
   for(const [i,car] of fleet.entries()){
     const url=pathToFileURL('Brisa.html'),[vista,angle]=scenes[i]
     url.searchParams.set('vista',vista);url.searchParams.set('coche',car.id)
     await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:65000})
     await page.waitForSelector('#load',{state:'hidden',timeout:65000})
     await page.waitForSelector('#view')
     await page.waitForTimeout(1400)
     assert.ok((await page.textContent('#carKey')).includes(car.name))
     await page.mouse.move(755,350)
     await page.mouse.down()
     await page.mouse.move(755-angle/.008,320,{steps:10})
     await page.mouse.up()
     await page.waitForTimeout(730)
     const path=join(portraits,car.id+'.jpg')
     await page.screenshot({path,quality:94,style:'#hud{display:none!important}'})
     console.log(path)
   }
   assert.deepEqual(errors,[])
 }finally{await browser.close()}
}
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
