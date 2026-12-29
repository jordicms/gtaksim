// Pone al día data/medianeras.json después de mover piscinas o añadir escaleras: vuelve a
// deducir los tramos y conserva el acabado de cada uno. Solo toca las filas que cambian.
import {readFileSync,writeFileSync} from 'node:fs'
import map from '../../data/benicassim.json' with {type:'json'}
import parcels from '../../data/plots.json' with {type:'json'}
import {partyLines,partition,surveys} from '../medianeras.mjs'
const archivo=new URL('../../data/medianeras.json',import.meta.url),texto=readFileSync(archivo,'utf8'),datos=JSON.parse(texto)
const hechos=partition(partyLines(map,parcels),surveys(map),()=>0)
const clave=t=>t.slice(0,3).join(),viejas=Map.groupBy(datos.rows,clave)
const comun=(a,b)=>Math.min(a[4],b[4])-Math.max(a[3],b[3])
const rows=hechos.map(t=>{
 const g=viejas.get(clave(t))
 // Un lindero que antes no cabía, por un escalón del terreno, no tiene acabado visto: va el corriente.
 if(!g){console.log('Tramo nuevo, con acabado supuesto:',t.join());return t}
 const v=g.toSorted((a,b)=>comun(b,t)-comun(a,t))[0]
 return [...t.slice(0,5),v[5],...t.slice(6)]
})
const antes=new Set(datos.rows.map(r=>JSON.stringify(r))),ahora=new Set(rows.map(r=>JSON.stringify(r)))
for(const r of datos.rows)if(!ahora.has(JSON.stringify(r)))console.log('-',JSON.stringify(r))
for(const r of rows)if(!antes.has(JSON.stringify(r)))console.log('+',JSON.stringify(r))
if(process.argv.includes('--escribe'))writeFileSync(archivo,'{"signature":"'+datos.signature+'","rows":[\n'+rows.map(t=>'  '+JSON.stringify(t)).join(',\n')+'\n]}\n')
