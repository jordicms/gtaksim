// node scripts/parcelas-b4/encuentros.mjs | node docs/fidelidad/parcelas/b4/vistas-este/umbrales.mjs
// Se queda con los accesos de los cierres del este y escribe umbrales-este.csv.
import {readFileSync,writeFileSync} from 'node:fs'
import {limitesEste} from '../../../../../src/parcelasB4/este/cierres.js'
const ids=new Set(limitesEste.map(r=>r.id)),[cabeza,...filas]=readFileSync(0,'utf8').trim().split('\n')
const mias=filas.filter(f=>ids.has(f.split(',')[1]))
writeFileSync(new URL('../umbrales-este.csv',import.meta.url),[cabeza,...mias].join('\n')+'\n')
console.log(mias.length+' accesos')
