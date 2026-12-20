import {writeFileSync} from 'node:fs'
import map from '../../data/benicassim.json' with {type:'json'}
import {elevation,dist} from '../../src/geo.js'
import {lotPlan} from '../../src/parcelasA/parcelas.js'

const h=elevation(map)
const decimal=n=>n.toFixed(2).replace('.',',').replace('-','−')
const pair=p=>p.map(decimal).join(' / ')
const list=[]
for(const row of lotPlan(map).rows){
 for(const e of row.entries||[]){
   const left=row.point(e.u-e.w/2),right=row.point(e.u+e.w/2)
   const kind=e.boom?'Barrera':e.basement?'Rampa':e.steps?'Escalones':!e.leaf?'Abierto':'Hoja'
   if(!Number.isFinite(h(...left)+h(...right))||Math.abs(dist(left,right)-e.w)>1e-4)throw Error(row.id)
   list.push([row.plot??'—',row.id,row.source,kind,pair(left),pair(right),decimal(e.w),
     decimal(h(...left))+' / '+decimal(h(...right)),decimal(e.recess??0)])
 }
}
const heading=[
 '# Encuentros con la calle',
 '',
 '[Recorrido](recorrido.md) · [Comparador](comparar.html) · [Referencia visual](fuentes.md)',
 '',
 'Bocas de paso registradas en los tramos de cerramiento. Las coordenadas X / Z siguen el orden de izquierda a derecha desde el exterior. Se indican las dos cotas del terreno del juego en el límite de propiedad y la distancia hasta la hoja o la cadena. Todo en metros, redondeado a centímetros para reproducir los encuentros. Las dimensiones visuales se estiman a partir de las fotos y del plano. No son mediciones de obra.',
 '',
 'Las puertas recogidas directamente en alzados de edificios y los pasos libres entre dos tramos de tapia se documentan aparte. Esta tabla tampoco describe una propuesta para el bordillo o la acera. Se obtiene con `node scripts/parcelas-a/umbrales.mjs`.',
 '',
 '| CP | Tramo | Fuente | Cierre | Extremo izquierdo | Extremo derecho | Ancho | Cotas | Retranqueo |',
 '|---:|---|---|---|---:|---:|---:|---:|---:|'
]
list.sort((a,b)=>a[0]-b[0]||a[1].localeCompare(b[1],'es'))
const contents=heading.concat(list.map(r=>'| '+r.join(' | ')+' |')).join('\n')+'\n'
writeFileSync(new URL('../../docs/fidelidad/parcelas/umbrales.md',import.meta.url),contents)
console.log(list.length+' bocas')
