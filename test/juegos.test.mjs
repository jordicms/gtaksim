import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {recorta} from '../scripts/recorte.mjs'
import {abreRecorte} from '../scripts/recorte/leer.js'
import {ciudad} from '../scripts/recorte/ciudad.mjs'
import {cortaLinea,cortaRecinto} from '../scripts/recorte/zona.mjs'
import {recipe,shell} from '../src/blocks.js'
import {lineX} from '../src/geo.js'

// Dos juegos publicados sacan su trozo de ciudad importando archivos nuestros, cada uno
// con su propio programa. Al subir de versión tienen que seguir encontrando estos nombres.
// Si hay que quitar uno, antes se les pasa a scripts/recorte.mjs.
const usan={
 'jordicms/benidoom':{cityBlocks:'cityBlocks',blocks:'recipe shell details STRIDE',civic:'suspended openCourt',geo:'lineX',landmarks:'model',visits:'visits',litoral:'litoral',town:'plaza planters',
   arboladoCasco:'arbolado',civicView:'civicCentre',bayer:'bayerPlan',bayerView:'bayerView',ratlla:'offset',art:'box ball tube Surface','parcelasA/azulejos':'makeTiles',shopStyle:'artwork thumbnailColumns thumbnailRows',
   elevationArt:'elevationArt',townMap:'townMap',shops:'catalog',windowArt:'storefrontAtlas',residentialAtlas:'residentialAtlas',housing:'courses skins',streets:'laneWidth'},
 'jordicms/walking-fibers':{cityBlocks:'cityBlocks',blocks:'recipe',geo:'lineX',civic:'suspended openCourt civicBlock',visits:'visits special',landmarks:'model',arboladoCasco:'arbolado',town:'plaza station',streets:'laneWidth',
   shops:'catalog','parcelasA/angelita':'angelita',civicView:'civicCentre',shopStyle:'artwork catalogueStyles',elevationArt:'elevationArt',bayerPaint:'merchants berries',bayer:'bayerSites',ratlla:'offset footprint',evening:'canopies',bayerParking:'carPark'}
}
for(const [juego,archivos] of Object.entries(usan))test(juego+' encuentra lo que importa',async()=>{
 const falta=[]
 for(const [f,nombres] of Object.entries(archivos)){
   const m=await import('../src/'+f+'.js').catch(e=>{falta.push(f+'.js: '+e.message);return null})
   if(m)for(const n of nombres.split(' '))if(!(n in m))falta.push(f+'.js → '+n)
 }
 assert.deepEqual(falta,[])
})
test('lo que esos juegos buscan por su posición sigue en su sitio',async()=>{
 const {visits}=await import('../src/visits.js'),{catalog}=await import('../src/shops.js'),{angelita}=await import('../src/parcelasA/angelita.js'),{bayerSites}=await import('../src/bayer.js')
 const {map,buildings,fronts}=await ciudad()
 assert.match(visits[5][0],/Sant Tomàs/)
 assert.ok(catalog.find(c=>c.id==='el-corb')?.walk)
 assert.ok(angelita.some(f=>f[4].sign?.includes('tren')))
 assert.ok(bayerSites.mural&&bayerSites.rosa)
 assert.ok(fronts.get&&buildings.length>map.buildings.length)
 for(const k of ['roads','shore','tracks','parks','surfaces','crossings'])assert.ok(map[k]?.length,k)
 for(const {id,wall} of catalog)if(wall)assert.ok(buildings[wall[0]]?.p[wall[1]],id+' se ha quedado sin pared')
})

const abre=r=>abreRecorte('',{lee:async n=>new Uint8Array(r.archivos.get(n))})
test('un recorte del casco sale entero y con la forma acordada',async()=>{
 const r=await recorta({zona:[-1005,-344,-892,-207],nivel:'mallas',laminas:false}),c=await abre(r),{info}=c
 assert.equal(info.formato,1)
 assert.match(info.creditos[0],/OpenStreetMap.*Catastro/)
 for(const k of ['nivel','ciudad','ejes','zona','margen','llano','lado','baldosas','comercios','formas','laminas','detalle','pisos'])assert.ok(k in info,k)
 const todo=await Promise.all(info.baldosas.map(b=>c.datos(b))),hay=k=>todo.flatMap(t=>t[k]??[])
 // Los nombres de cada lista son parte del formato: quitar uno rompe a quien lo lee.
 for(const k of ['edificios','calles','pasos','arboles','muebles','aparcados','piezas','caras','rotulos','pinturas','singulares'])assert.ok(hay(k).length,'falta '+k)
 const {p,h,base}=hay('edificios')[0]
 assert.ok(p.length>2&&h>0&&Number.isFinite(base))
 for(const e of hay('edificios'))for(const l of e.locales??[])assert.ok(info.comercios[l.local]&&e.p[l.cara])
 assert.equal(hay('edificios').flatMap(e=>e.locales??[]).length,info.comercios.length)
 // La iglesia llega entera, y el terreno coincide con el de Brisa.
 const [iglesia]=hay('singulares'),m=await c.singular(iglesia)
 assert.equal(m.position.length,iglesia.puntos*3);assert.ok(m.index.every(i=>i<iglesia.puntos))
 const {altura}=await ciudad()
 for(const e of hay('edificios').slice(0,200)){const [x,z]=e.p[0],y=c.altura(x,z);if(y!==undefined)assert.ok(Math.abs(y-altura(x,z))<.3,x+','+z)}
 // Fuera de la zona no hay nada, y lo de dentro conserva los colores de Brisa.
 const b=c.baldosa(-960,-250),{capas}=await c.mallas(b),{map,cells,fronts}=await ciudad()
 const entera=shell(recipe(cells.get(b.i+','+b.j),b.i*info.lado,b.j*info.lado,altura,z=>lineX(map.shore,z),fronts))
 const clave=(q,i)=>[...q.position.subarray(i,i+9),...q.color.subarray(i,i+3)].join(),suyos=new Set()
 for(let i=0;i<entera.tops.position.length;i+=9)suyos.add(clave(entera.tops,i))
 const tops={position:capas['tops.position'],color:capas['tops.color']}
 assert.ok(tops.position.length<entera.tops.position.length)
 for(let i=0;i<tops.position.length;i+=9)assert.ok(suyos.has(clave(tops,i)),'una pared cambia al recortar')
 for(const k of ['tops','carpentry','gallery'])assert.ok(capas[k+'.uv'].length,k)
 assert.ok(capas['gallery.uv'].every(v=>v>-.01&&v<1.01))
 assert.equal(capas.detalle.length%info.detalle.paso,0)
 const comun=(await c.comunes()).capas
 for(const k of ['banco','balcon'])assert.ok(comun[k+'.position'].length&&comun[k+'.position'].length===comun[k+'.color'].length,k)
})
test('fuera del casco también: por su nombre, por baldosas y sin repetir nada',async()=>{
 const r=await recorta({sitio:'Heliopolis',radio:200,laminas:false}),c=await abre(r)
 assert.equal(c.info.nombre,'Heliòpolis')
 const [x,z]=[165,3000],cerca=c.cerca(x,z,60)
 assert.ok(cerca.length&&cerca.length<c.info.baldosas.length)
 const todo=await Promise.all(c.info.baldosas.map(b=>c.datos(b))),casas=todo.flatMap(t=>t.edificios??[]),arboles=todo.flatMap(t=>t.arboles??[])
 assert.ok(casas.length>20&&arboles.length>50&&todo.some(t=>t.costa)&&todo.some(t=>t.aparcados))
 assert.equal(new Set(casas.map(e=>JSON.stringify(e.p))).size,casas.length)
 assert.equal(new Set(arboles.map(t=>t.x+','+t.z)).size,arboles.length)
 await assert.rejects(recorta({sitio:'Calle que no existe',laminas:false}),/No hay ningún sitio/)
 await assert.rejects(recorta({zona:[5,5,1,1],laminas:false}),/Falta la zona/)
})
test('una calle partida en dos baldosas casa punta con punta',()=>{
 const p=[[-10,5],[30,5],[30,25]],a=cortaLinea(p,[-20,0,10,20]),b=cortaLinea(p,[10,0,40,20])
 assert.deepEqual(a,[[[-10,5],[10,5]]]);assert.deepEqual(b,[[[10,5],[30,5],[30,20]]])
 assert.deepEqual(cortaRecinto([[-5,-5],[5,-5],[5,5],[-5,5]],[0,0,9,9]).sort(),[[0,0],[0,5],[5,0],[5,5]])
 assert.equal(cortaRecinto([[-5,-5],[-1,-5],[-1,-1]],[0,0,9,9]),undefined)
})
test('el lector y el programa dicen el mismo formato',()=>{
 const n=f=>readFileSync(new URL('../scripts/'+f,import.meta.url),'utf8').match(/const FORMATO=(\d+)/)[1]
 assert.equal(n('recorte.mjs'),n('recorte/leer.js'))
})
