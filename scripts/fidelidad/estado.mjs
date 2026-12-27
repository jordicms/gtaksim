// Estado de cada edificio del mapa, para scripts/fidelidad/ciudad.py.
// Desde la raíz: node scripts/fidelidad/estado.mjs <salida.json> [--publicado=carpeta] [carpeta de otra rama ...]
//   publicado: lo acabado que ya está en la carpeta con la versión publicada
//   acabado: alguna cara suya está en las fichas de una calle con acabado
//   ramas:   lo mismo, o fachada medida, pero solo en las otras ramas
//   ligero:  casa de urbanización con el acabado ligero, aquí o en otra rama
//   ligeroPublicado: las de esas que ya están en la versión publicada
//   medido:  tiene fachada tomada de fotos
import {readFileSync,readdirSync,existsSync,writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
const [salida,...resto]=process.argv.slice(2),aqui=process.cwd()
const otras=resto.filter(o=>!o.startsWith('--')),web=resto.find(o=>o.startsWith('--publicado='))?.slice(12)
const casas=JSON.parse(readFileSync('data/benicassim.json','utf8')).buildings
const d=v=>Math.round(v*10),lado=new Map()
casas.forEach(({p},i)=>p.forEach((a,j)=>{
 const b=p[(j+1)%p.length],k=[a[0],a[1],b[0],b[1]].map(d).join()
 if(!lado.has(k))lado.set(k,[])
 lado.get(k).push(i)
}))
const caras=raiz=>{
 const s=new Set(),base=`${raiz}/src/acabado/calles`
 for(const c of readdirSync(base).filter(c=>existsSync(`${base}/${c}/calle.js`)))
  for(const f of readdirSync(`${base}/${c}`).filter(f=>f.startsWith('caras')))
   for(const [,...q] of readFileSync(`${base}/${c}/${f}`,'utf8').matchAll(/"(-?[\d.]+),(-?[\d.]+)\/(-?[\d.]+),(-?[\d.]+)\//g))
    for(const i of lado.get(q.map(v=>d(+v)).join())||[])s.add(i)
 return s
}
const ligeras=async raiz=>{
 const base=`${raiz}/src/acabado/ligero`,s=new Set()
 if(!existsSync(base+'/datos'))return s
 const {lee}=await import(base+'/lista.js')
 for(const f of readdirSync(base+'/datos').filter(f=>f!=='indice.js'))
  for(const texto of Object.values((await import(`${base}/datos/${f}`)).default.caras))
   for(const k of Object.keys(lee(texto)))for(const i of lado.get(k.split(/[/,]/).slice(0,4).map(v=>d(+v)).join())||[])s.add(i)
 return s
}
const medidas=async raiz=>new Set((await import(`${raiz}/src/parcelasA/alzados.js`)).surveyedFaces.map(f=>f[0]).filter(i=>casas[i]))
const acabado=caras(aqui),medido=await medidas(aqui),ramas=new Set()
const publicado=web?[...caras(resolve(web))].filter(i=>acabado.has(i)):[...acabado]
for(const o of otras.map(o=>resolve(o))){
 for(const i of caras(o))if(!acabado.has(i))ramas.add(i)
 if(existsSync(`${o}/src/singulares`))for(const i of await medidas(o))if(!acabado.has(i)&&!medido.has(i))ramas.add(i)
}
const ligero=new Set()
for(const o of [aqui,...otras])for(const i of await ligeras(resolve(o)))if(!acabado.has(i)&&!ramas.has(i))ligero.add(i)
const ligeroPublicado=web?[...await ligeras(resolve(web))].filter(i=>ligero.has(i)):[...ligero]
writeFileSync(salida,JSON.stringify({publicado,ligeroPublicado,acabado:[...acabado],ramas:[...ramas],ligero:[...ligero],medido:[...medido]}))
console.log({publicado:publicado.length,ligeroPublicado:ligeroPublicado.length,acabado:acabado.size,ramas:ramas.size,ligero:ligero.size,medido:medido.size,total:casas.length})
