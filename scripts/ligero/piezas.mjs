// Qué barandillas, aplacados y carpinterías usa el registro medido de cada zona,
// para ver cuáles no sabe hacer el acabado.  node scripts/ligero/piezas.mjs x0 x1 z0 z1
import {readFileSync} from 'node:fs'
import {simulation} from '../../src/sim.js'
import {survey} from '../../src/survey.js'
import {recipe} from '../../src/blocks.js'
import {inspection} from '../parcelas-a/fincas.mjs'
import {axes,opening,rows} from '../../src/parcelasA/relieve.js'
import {apta} from '../../src/acabado/fachada/alzado.js'
const [x0,x1,z0,z1]=process.argv.slice(2).map(Number)
const data=JSON.parse(readFileSync('data/benicassim.json')),map={...data,street:survey(data)},{height,buildings,fronts}=inspection(simulation(map),map)
const grupo=recipe(buildings.filter(b=>b?.p&&b.p[0][0]>=x0&&b.p[0][0]<=x1&&b.p[0][1]>=z0&&b.p[0][1]<=z1),0,0,height,()=>40,fronts).group
const n={}
const suma=(k,v)=>{(n[k]??={})[v]=(n[k][v]||0)+1}
for(const b of grupo)for(let i=0;i<b.p.length;i++){
 const a=axes(b,i),e=b.elevations?.[i]
 if(!e){suma('sin medir',Object.keys(b).filter(k=>!['p','base','h','levels','foot','elevations'].includes(k)).join('+')+' @'+b.p[i].map(Math.round));continue}
 if(!apta(e,a)){suma('no apta',Object.keys(e).join('+')+' @'+(e.source??''));continue}
 if(e.finish)suma('finish',e.finish);if(e.dado?.[2])suma('dado',e.dado[2])
 for(const q of e.patches||[])suma('patches',q[5]);for(const q of e.strips||[])suma('strips',q[3])
 for(const q of e.rails||[])suma('rails',q[3]);for(const q of e.bows||[])suma('bows',q[4]);for(const q of e.boxes||[])suma('boxes',q[6])
 for(const g of e.loggias||[])for(const [k,v] of Object.entries(g))if(typeof v==='string'&&v[0]!=='#'||typeof v==='boolean')suma('loggia.'+k,v)
 for(let f=0;f<a.levels;f++)for(const s of f?rows(e,f):e.ground||[]){const o=opening(s,a,f,e);suma(f?'arriba':'bajo',o.name);if(o.metal)suma('metal',o.metal)}
}
for(const k in n)console.log(k,JSON.stringify(Object.fromEntries(Object.entries(n[k]).sort((a,b)=>b[1]-a[1]).slice(0,40))))
