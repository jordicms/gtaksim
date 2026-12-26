// Qué hay en un rectángulo: casas, caras medidas y cuánto ocuparían en el móvil.
//   node scripts/ligero/cuenta.mjs x0 x1 z0 z1
import {readFileSync} from 'node:fs'
import {simulation} from '../../src/sim.js'
import {survey} from '../../src/survey.js'
import {recipe} from '../../src/blocks.js'
import {inspection} from '../parcelas-a/fincas.mjs'
import {axes} from '../../src/parcelasA/relieve.js'
import {apta} from '../../src/acabado/fachada/alzado.js'
const [x0,x1,z0,z1]=process.argv.slice(2).map(Number)
const data=JSON.parse(readFileSync('data/benicassim.json')),map={...data,street:survey(data)},{height,buildings,fronts}=inspection(simulation(map),map)
const dentro=buildings.filter(b=>b?.p&&b.p[0][0]>=x0&&b.p[0][0]<=x1&&b.p[0][1]>=z0&&b.p[0][1]<=z1)
const grupo=recipe(dentro,0,0,height,()=>40,fronts).group
let caras=0,medidas=0,sirven=0,cortas=0,largo=0,altas={};const campos={},faltan={}
for(const b of grupo)for(let i=0;i<b.p.length;i++){
 const a=axes(b,i),e=b.elevations?.[i];caras++;if(a.length<.6)cortas++
 if(!e)continue
 medidas++;for(const k in e)campos[k]=(campos[k]||0)+1
 if(apta(e,a)){sirven++;largo+=a.length*a.height}else for(const k in e)faltan[k]=(faltan[k]||0)+1
 altas[a.levels]=(altas[a.levels]||0)+1
}
console.log({casas:grupo.length,caras,cortas,medidas,sirven,m2:Math.round(largo),altas},campos,'no sirven por:',faltan)
