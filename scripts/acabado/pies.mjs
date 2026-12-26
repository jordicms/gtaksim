// Fachadas con acabado que no llegan al suelo porque su calle baja: cuánto les
// falta, en decímetros. Lo lee src/acabado/fachada/alzado.js.
//   node scripts/acabado/pies.mjs   (unos 40 s; hay que repetirlo al añadir calles en cuesta)
import {readFileSync,writeFileSync} from 'node:fs'
import {simulation} from '../../src/sim.js'
import {survey} from '../../src/survey.js'
import {recipe} from '../../src/blocks.js'
import {inspection} from '../parcelas-a/fincas.mjs'
import {axes} from '../../src/parcelasA/relieve.js'
import {calles} from '../../src/acabado/calles/indice.js'
import {claveDe} from '../../src/acabado/fachada/tramo.js'
import {ladoDe} from '../../src/acabado/fachada/pies.js'

const data=JSON.parse(readFileSync('data/benicassim.json')),map={...data,street:survey(data)},{height,buildings,fronts}=inspection(simulation(map),map)
const suyas=new Set(calles.flatMap(c=>Object.keys(c.fachadas?.caras??{}))),ligeras=calles.filter(c=>c.fachadas?.desde),pies={}
for(const b of recipe(buildings.filter(b=>b?.p),0,0,height,()=>40,fronts).group)for(let i=0;i<b.p.length&&!b.overhang;i++){
 const k=claveDe(b,i);if(!suyas.has(k)&&!ligeras.some(c=>c.fachadas.desde(k)!==undefined))continue
 const a=axes(b,i),suelo=Math.min(...[-.48,-.24,0,.24,.48].map(t=>{const [x,,z]=a.point(t*a.length,0,.12);return height(x,z)}))-a.bottom
 if(a.length>.12&&suelo<-.72)pies[ladoDe(b,i)]=Math.ceil(-suelo*10+1)
}
const file='src/acabado/fachada/pies.js',s=readFileSync(file,'utf8'),corte=s.indexOf('export const pies=')
writeFileSync(file,s.slice(0,corte)+'export const pies='+JSON.stringify(pies).replace(/,"/g,',\n"')+'\n')
console.log(Object.keys(pies).length+' caras')
