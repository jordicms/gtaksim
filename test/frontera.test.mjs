import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {dirname,join,normalize} from 'node:path'
import {fileURLToPath} from 'node:url'
import {llegadas} from '../scripts/llegadas.mjs'
import {aPie,enCoche} from '../src/llegadas.js'

// La ciudad no puede depender del juego: así se podrá usar en otros
// (docs/base-para-otros-juegos.md). Todo lo que no esté en estas dos listas es
// ciudad, también lo que se añada mañana.
const lista=t=>new Set(t.trim().split(/\s+/).map(f=>f+'.js'))
const juego=lista(`trips tripSearch venues venues3d venueArt culture photos photoUI album prints hill hillView guidance towerWalk
 lab labUI mohinoTraffic trafficRun incidents diversions bypass giveWay flight flightUI airPath rides interaction neighbours
 freePhysics rapier contact impactView vehicles showroom garageUI roadCars polestar levante mirrors
 bici bikeView bikeControls bikeUI traffic navigation radar tourUI tourMeter coastTour galleryTour nightTour coastRoute touch
 mobileSession deviceTest pursuit meter motion actors shopRoutes aircraft viario/traffic llegada/bajada`)
// Llevan de los dos y todavía no se han partido. Pueden importar del juego, y la ciudad no puede importarlos.
const mezcla=lista('main sim render litoral graphics/game ciudad')

const src=fileURLToPath(new URL('../src/',import.meta.url))
const pide=/(?:^|[;\n])\s*(?:import|export)\b[^'"`;]*?from\s*['"](\.[^'"]+)['"]|(?:^|[;\n])\s*import\s*['"](\.[^'"]+)['"]|\bimport\(\s*['"](\.[^'"]+)['"]/g
const importados=f=>[...readFileSync(join(src,f),'utf8').matchAll(pide)].map(m=>normalize(join(dirname(f),m[1]??m[2]??m[3]))).filter(t=>t.endsWith('.js')&&!t.startsWith('..'))
// Solo lo que va en el programa: las herramientas y el laboratorio gráfico no cuentan.
const grafo=new Map(),cola=['main.js','worker.js','ciudad.js']
for(const f of cola)if(!grafo.has(f)){const t=[...new Set(importados(f))];grafo.set(f,t);cola.push(...t)}

test('la ciudad no pide nada al juego',()=>{
 assert.ok(grafo.size>2000,'solo se han leído '+grafo.size+' archivos')
 const hay=[]
 for(const [f,todos] of grafo)if(!juego.has(f)&&!mezcla.has(f))for(const t of todos)if(juego.has(t)||mezcla.has(t))hay.push(f+' → '+t)
 assert.deepEqual(hay,[],'La ciudad no puede importar del juego. Pasa lo que haga falta a un archivo de ciudad')
})
test('las listas nombran archivos que existen',()=>{
 for(const f of [...juego,...mezcla])assert.ok(existsSync(join(src,f)),f)
})
test('las llegadas de la ciudad son las de los viajes',()=>{
 assert.deepEqual({coche:enCoche,pie:aPie},llegadas(),'Pasa npm run llegadas')
})
