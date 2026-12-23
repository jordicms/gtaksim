// Levanta la calle entera y apunta en caras.js cuántos vértices e índices
// ocupa cada material. Lo llama fachadas.mjs; suelto sirve para ver el coste.
import {readFileSync,writeFileSync} from 'node:fs'
import {simulation} from '../../src/sim.js'
import {survey} from '../../src/survey.js'
import {recipe} from '../../src/blocks.js'
import {inspection} from '../parcelas-a/fincas.mjs'
import {alzado,medidas} from '../../src/acabado/fachada/alzado.js'
import {fachadasDe,calle,funde} from '../../src/acabado/fachada/tramo.js'

const data=JSON.parse(readFileSync('data/benicassim.json')),map={...data,street:survey(data)},{height,buildings,fronts}=inspection(simulation(map),map)
const dentro=buildings.filter(b=>b?.p?.some(([x,z])=>x>calle.x0&&x<calle.x1&&z>calle.z0&&z<calle.z1))
const casas=fachadasDe(recipe(dentro,0,0,height,()=>40,fronts).group),cuenta={ordenador:{},movil:{}},tri=[0,0],ms=[0,0,0],lista=[]
for(const f of casas){
 const m=medidas(f.block,f.i,f.spec,f),fila=[]
 for(const [n,donde,fino,vida] of [[0,'movil',false,{funde}],[0,'ordenador',false,{}],[1,'ordenador',true,{}]]){
   let t=performance.now()
   const c=alzado(f.block,f.i,f.spec,{...vida,capa:1},fino,m)
   if(donde==='ordenador'){ms[n]+=performance.now()-t;tri[n]+=c.triangulos;fila[n]=c.triangulos}
   else{t=performance.now();c.huella;ms[2]+=performance.now()-t}
   for(const [k,g] of Object.entries(c.geometrias)){const q=cuenta[donde][k]??=[0,0];q[0]+=g.attributes.position.count;q[1]+=g.index.count}
 }
 lista.push([f.block.p[f.i].map(Math.round).join(),f.spec.source,...fila])
}
const reserva=Object.fromEntries(Object.entries(cuenta).map(([k,v])=>[k,Object.fromEntries(Object.entries(v).map(([m,q])=>[m,q.map(x=>Math.ceil(x*1.06/1000)*1000)]))]))
const file='src/acabado/fachada/caras.js',antes=readFileSync(file,'utf8')
writeFileSync(file,antes.replace(/export const RESERVA=.*/,'export const RESERVA='+JSON.stringify(reserva)))
console.log(`${casas.length} fachadas (${casas.filter(f=>f.spec.estimado).length} estimadas) · triángulos: ligera ${tri[0]}, completa ${tri[1]} · ms: ${ms.map(x=>x.toFixed(0)).join(' / ')} (ligera, completa, huella)`)
if(process.argv[2])for(const l of lista.sort((a,b)=>b[3]-a[3]).slice(0,+process.argv[2]))console.log(l.join(' '))
