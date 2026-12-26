// Qué caras de una urbanización se levantan en volumen: las que se ven desde sus
// calles. Es la misma mirada de scripts/acabado/fachadas.mjs, cuadro a cuadro, y
// de paso apunta las vías de cada cuadro. Lo que ya es de una calle con ficha
// propia se queda con ella.
//   node scripts/ligero/caras.mjs heliopolis [x0 x1 z0 z1]
// Con un rectángulo solo entran los cuadros que lo tocan, para probar un trozo.
//   node scripts/ligero/caras.mjs heliopolis --mas [x0 x1 z0 z1]
// Con --mas conserva la lista y le añade lo que asoma de lejos por encima de lo de
// delante, y lo que solo se ve desde un camino o un paseo. Los lugares de `campo`
// miran siempre desde los caminos, y hasta 60 m.
import {readFileSync,writeFileSync} from 'node:fs'
globalThis.miradaLigera=true
const {ver}=await import('../acabado/fachadas.mjs'),{lugares}=await import('../../src/acabado/ligero/lugares.js'),{cuadros,cuadroDe}=await import('../../src/acabado/ligero/ficha.js'),{escribe,lee}=await import('../../src/acabado/ligero/lista.js'),{calles}=await import('../../src/acabado/calles/indice.js')
const mas=process.argv.includes('--mas'),[,,id,...caja]=process.argv.filter(v=>v!=='--mas'),lugar=lugares.find(l=>l.id===id)
if(!lugar)throw Error('Di cuál: '+lugares.map(l=>l.id).join(', '))
const [a=-1e9,b=1e9,c=-1e9,d=1e9]=caja.map(Number),t0=Date.now()
const clases=['residential','living_street','tertiary','secondary','primary','unclassified','service','pedestrian'],roads=JSON.parse(readFileSync('data/benicassim.json')).roads
// Una cara es de una sola urbanización, y antes de una calle con ficha.
const otra=c=>c.ligera?!c.id.startsWith(id+'-'):true
const ajenas=new Set(calles.filter(c=>c.fachadas&&otra(c)).flatMap(c=>Object.keys(c.fachadas.caras)))
const vale=(b,i)=>!!b.elevations?.[i],caras={},vias={},caminos=['footway','path','track','cycleway']
const viejo=mas?(await import('../../src/acabado/ligero/datos/'+id+'.js')).default:undefined
if(mas){Object.assign(vias,viejo.vias);for(const t of Object.values(viejo.caras))Object.assign(caras,lee(t))}
for(const [n,q] of cuadros(lugar.limites).entries()){
 if(q.x1<=a||q.x0>=b||q.z1<=c||q.z0>=d)continue
 const mira=o=>ver({nombre:'',trozos:true,clases,vale,...q,...o}),antes=Object.keys(caras).length
 const suyas=mas?{...mira({clases:[...clases,...caminos],fondo:85,vale:(b,i)=>vale(b,i)&&b.h>6}),...mira({clases:caminos})}:mira(lugar.campo?{clases:[...clases,...caminos],fondo:60}:{})
 for(const [k,v] of Object.entries(suyas))if(!ajenas.has(k))caras[k]=Math.min(v,caras[k]??1e9)
 if(mas){console.log(`${n}: ${Object.keys(caras).length-antes} caras más · ${Math.round((Date.now()-t0)/1e3)} s`);continue}
 // Un cuadro sin casas a la vista es campo, monte o mar: se deja como está.
 if(Object.keys(suyas).length<12)continue
 vias[n]=roads.filter(r=>clases.includes(r.kind)&&r.p.some((p,i)=>i&&Array.from({length:9},(_,j)=>[0,1].map(e=>r.p[i-1][e]+(p[e]-r.p[i-1][e])*j/8)).some(([x,z])=>x>q.x0&&x<q.x1&&z>q.z0&&z<q.z1))).map(r=>r.id)
 const cuantas=vias[n].length
 if(!cuantas)delete vias[n]
 console.log(`${n}: ${Object.keys(caras).length-antes} caras, ${cuantas} vías · ${Math.round((Date.now()-t0)/1e3)} s`)
}
// Por orden de sitio, las diferencias salen cortas.
const orden=Object.entries(caras).map(e=>[e,...e[0].split(/[/,]/).map(Number)]).sort((p,q)=>Math.floor(p[1]/40)-Math.floor(q[1]/40)||p[2]-q[2]).map(q=>q[0]),grupos={}
for(const e of orden)(grupos[cuadroDe(lugar.limites,e[0])]??=[]).push(e)
const textos=Object.entries(grupos).map(([n,l])=>[n,escribe(Object.fromEntries(l))])
writeFileSync('src/acabado/ligero/datos/'+id+'.js',`// Generado por scripts/ligero/caras.mjs. No se edita a mano. Cómo se lee: ../lista.js
export default {vias:${JSON.stringify(vias)},
caras:{
${textos.map(([n,t])=>n+":'"+t+"'").join(',\n')}
}}
`)
const leidas=textos.reduce((s,[,t])=>s+Object.keys(lee(t)).length,0)
console.log(`${id}: ${leidas} caras de ${orden.length}, ${Object.keys(vias).length} cuadros, ${Math.round(textos.reduce((s,[,t])=>s+t.length,0)/1e3)} KB`)
