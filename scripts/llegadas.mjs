import {writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {trips} from '../src/trips.js'

// Los sitios fijos donde aparece quien juega, sacados de los viajes. La ciudad solo
// necesita los puntos, para no aparcar encima. Las calles y los comercios no cuentan:
// sus puntos salen de la ciudad ya aparcada, y se morderían la cola.
export function llegadas(){
 const fijos=trips.filter(t=>!t.street&&!t.shop),unicos=l=>[...new Map(l.filter(Boolean).map(p=>[p.join(),p])).values()]
 return {coche:unicos(fijos.map(t=>t.point)),pie:unicos(fijos.map(t=>t.walk))}
}
export const texto=({coche,pie})=>'{"coche":[\n'+coche.map(p=>JSON.stringify(p)).join(',\n')+'\n],"pie":[\n'+pie.map(p=>JSON.stringify(p)).join(',\n')+'\n]}\n'
if(import.meta.url===pathToFileURL(process.argv[1]).href){
 const l=llegadas()
 writeFileSync(new URL('../data/llegadas.json',import.meta.url),texto(l))
 console.log(l.coche.length+' llegadas en coche · '+l.pie.length+' a pie')
}
