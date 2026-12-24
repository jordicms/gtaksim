// Pone al día dos listas deducidas cuando una zona de H pasa a estar medida, sin tocar
// la ortofoto: quita de data/cumbreras.json los tejados supuestos de sus casas y rehace en
// data/medianeras.json los tramos y las piezas que cambian con el terreno o los cierres.
// El acabado de cada medianera se conserva.
//   node scripts/parcelas-h/inventarios.mjs refugi bartola
import {readFileSync,writeFileSync} from 'node:fs'
import map from '../../data/benicassim.json' with {type:'json'}
import land from '../../data/plots.json' with {type:'json'}
import {partyLines,partition,surveys} from '../medianeras.mjs'

const lee=f=>readFileSync(new URL('../../data/'+f,import.meta.url),'utf8'),guarda=(f,t)=>{JSON.parse(t);writeFileSync(new URL('../../data/'+f,import.meta.url),t)}
const mios=new Set()
for(const zona of process.argv.slice(2))for(const l of (await import(`../../src/parcelasH/${zona}/plano.js`)).default.split('\n'))mios.add(+l.split(':')[1])
const techos=lee('cumbreras.json'),filas=JSON.parse(techos).rows,fuera=filas.filter(r=>r[3].some(t=>mios.has(t[0])))
if(fuera.some(r=>r[3].some(t=>!mios.has(t[0]))))throw Error('Una hilera de tejados sale de la zona')
if(fuera.length){
 const cabos=fuera.map(r=>JSON.stringify(r).slice(0,28))
 guarda('cumbreras.json',techos.split('\n').filter(l=>!cabos.some(c=>l.trim().startsWith(c))).join('\n').replace(/,(\s*\]\s*\})/,'$1'))
}
console.log('tejados supuestos retirados:',fuera.reduce((n,r)=>n+r[3].length,0))
const texto=lee('medianeras.json'),antes=JSON.parse(texto).rows,clave=r=>r.slice(0,5).join(),viejas=new Map(antes.map(r=>[clave(r),r]))
const acabado=p=>(antes.filter(r=>r[0]===p[0]&&r[1]===p[1]).sort((a,b)=>Math.abs(a[3]-p[3])-Math.abs(b[3]-p[3]))[0]??antes.find(r=>r[0]===p[0])??[,,,,,'white'])[5]
const rows=partition(partyLines(map,land),surveys(map),()=>0).map(p=>[...p.slice(0,5),viejas.get(clave(p))?.[5]??acabado(p),...(p[6]?[p[6]]:[])])
const nuevas=new Set(rows.map(clave))
console.log('medianeras · salen',antes.filter(r=>!nuevas.has(clave(r))).length,'· entran',rows.filter(r=>!viejas.has(clave(r))).length,'· cambian de piezas',rows.filter(r=>viejas.has(clave(r))&&viejas.get(clave(r))[6]!==r[6]).length)
guarda('medianeras.json',texto.slice(0,texto.indexOf('[')+1)+'\n'+rows.map(r=>'  '+JSON.stringify(r)).join(',\n')+'\n'+texto.slice(texto.lastIndexOf(']')))
