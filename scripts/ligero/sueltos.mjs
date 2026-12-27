// Edificios sueltos con el acabado ligero: los que se ven desde una calle, un camino, la
// N-340 o el paseo y no son de ninguna calle con ficha ni de las urbanizaciones de
// lugares.js. Se dicen uno a uno; de cada uno entran las caras medidas que se ven.
//   node scripts/ligero/sueltos.mjs [--lista números,… | --mas números,…]
// Con --lista solo dice qué caras se ven de esos edificios, sin escribir nada. Con --mas
// conserva lo que hay y añade las caras de esos: la lista entera tarda un cuarto de hora.
import {readFileSync,writeFileSync} from 'node:fs'
globalThis.miradaLigera=true
const {ver}=await import('../acabado/fachadas.mjs'),{simulation}=await import('../../src/sim.js'),{survey}=await import('../../src/survey.js'),{inspection}=await import('../parcelas-a/fincas.mjs')
const {recipe}=await import('../../src/blocks.js'),{claveDe}=await import('../../src/acabado/fachada/tramo.js'),{calles}=await import('../../src/acabado/calles/indice.js')
const {lugares}=await import('../../src/acabado/ligero/lugares.js'),{cuadroDe}=await import('../../src/acabado/ligero/ficha.js'),{escribe,lee}=await import('../../src/acabado/ligero/lista.js')
const {sueltos}=await import('../../src/acabado/ligero/sueltos.js')
const pide=o=>{const k=process.argv.indexOf(o);return k>0?process.argv[k+1].split(',').map(Number):undefined},lista=pide('--lista'),mas=pide('--mas')
// Hasta dónde se mira, y qué vías no cuentan: por el circuito de karts no se anda.
const FONDO=75,MARGEN=95
const data=JSON.parse(readFileSync('data/benicassim.json')),clases=[...new Set(data.roads.map(r=>r.kind))].filter(c=>c!=='raceway')
const map={...data,street:survey(data)},{height,buildings,fronts}=inspection(simulation(map),map)
const lugar=lugares.find(l=>l.id==='sueltos'),ajenas=new Set(calles.filter(c=>c.fachadas&&!c.id.startsWith('sueltos')).flatMap(c=>Object.keys(c.fachadas.caras)))
const caras=mas?Object.assign({},...Object.values((await import('../../src/acabado/ligero/datos/sueltos.js')).default.caras).map(lee)):{},t0=Date.now()
let n=0
for(const bu of lista??mas??sueltos){
 const casa=recipe([buildings[bu]],0,0,height,()=>40,fronts).group
 if(!casa.length){console.log(bu+': no se levanta');continue}
 const suyas=new Set(casa.flatMap(b=>b.p.flatMap((_,i)=>b.elevations?.[i]?[claveDe(b,i)]:[])))
 const xs=buildings[bu].p.map(p=>p[0]),zs=buildings[bu].p.map(p=>p[1])
 const ven=ver({nombre:'',trozos:true,clases,fondo:FONDO,x0:Math.min(...xs)-MARGEN,x1:Math.max(...xs)+MARGEN,z0:Math.min(...zs)-MARGEN,z1:Math.max(...zs)+MARGEN})
 const de=Object.entries(ven).filter(([c])=>suyas.has(c)&&!ajenas.has(c))
 for(const [c,v]of de)caras[c]=v
 if(lista||mas||!de.length)console.log(`${bu}: ${de.length} de ${suyas.size} caras medidas`)
 if(++n%25===0)console.log(`${n} edificios · ${Math.round((Date.now()-t0)/1e3)} s`)
}
if(!lista){
 const grupos={}
 for(const [c,v]of Object.entries(caras))(grupos[cuadroDe(lugar.limites,c)]??={})[c]=v
 writeFileSync('src/acabado/ligero/datos/sueltos.js',`// Generado por scripts/ligero/sueltos.mjs. No se edita a mano. Cómo se lee: ../lista.js
export default {vias:{},
caras:{
${Object.entries(grupos).map(([n,g])=>n+":'"+escribe(g)+"'").join(',\n')}
}}
`)
 console.log(`sueltos: ${Object.keys(caras).length} caras de ${sueltos.length} edificios`)
}
