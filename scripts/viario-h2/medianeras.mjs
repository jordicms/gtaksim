// Pone al día data/medianeras.json cuando cambian calles o cierres medidos: vuelve a
// deducir los tramos y conserva el acabado que ya tenía cada linde.
import {readFileSync,writeFileSync} from 'node:fs'
import {partyLines,partition,surveys} from '../medianeras.mjs'
const lee=f=>JSON.parse(readFileSync(f,'utf8')),map=lee('data/benicassim.json'),land=lee('data/plots.json'),inv=lee('data/medianeras.json')
const nuevos=partition(partyLines(map,land),surveys(map),()=>0),viejos=inv.rows,clave=t=>t.slice(0,3).join()
const antes=new Map();for(const t of viejos)antes.set(clave(t),[...antes.get(clave(t))??[],t])
const igual=new Set(viejos.map(t=>t.slice(0,5).join())),va=new Set(nuevos.map(t=>t.slice(0,5).join()))
let sin=0
const rows=nuevos.map(t=>{
 const c=(antes.get(clave(t))??[]).sort((a,b)=>Math.min(b[4],t[4])-Math.max(b[3],t[3])-Math.min(a[4],t[4])+Math.max(a[3],t[3]))[0]
 if(!c)sin++
 return [...t.slice(0,5),c?.[5]??'white',...t.slice(6)]
})
console.log('entran',nuevos.filter(t=>!igual.has(t.slice(0,5).join())).map(t=>t.join()).join(' · '),'| salen',viejos.filter(t=>!va.has(t.slice(0,5).join())).map(t=>t.join()).join(' · '),'| sin acabado previo',sin)
let s=readFileSync('data/medianeras.json','utf8'),i=s.indexOf('"rows":[')+8,f=s.indexOf('\n]',i)
writeFileSync('data/medianeras.json',s.slice(0,i)+'\n'+rows.map(r=>'  '+JSON.stringify(r)).join(',\n')+s.slice(f))
