// node scripts/parcelas-a/paseos-b3.mjs [B3.1 ...] desde la raíz.
// Puntos de paso en el exterior. Ida y vuelta a pie con el mismo personaje.
import data from '../../data/benicassim.json' with {type:'json'}
import {simulation} from '../../src/sim.js'
import {survey} from '../../src/survey.js'
import {walk} from './pie.mjs'

const paths={
 'B3.1':[
  ["Azahar y Casino",[[-877,-218.2],[-866.1,-217.8],[-858,-218.5]]],
  ["Paseo, del número 1 al mural",[[-851.2,-227.5],[-852.5,-239.3],[-854.4,-254.1],[-855.9,-269.8],[-858.5,-291.5],[-859.6,-304.9],[-861.3,-316.5]]],
  ["Fachada número 11",[[-855.9,-266],[-857.7,-266.3]]],
  ["Fachada número 15",[[-859.4,-298],[-861.1,-297.6]]],
  ["Campo al este del Clot",[[-804.3,-219.2],[-806.4,-249.3],[-807.4,-259.1],[-805.7,-261.6]]],
  ["Clot y Asín Osés",[[-804.6,-261.8],[-800.9,-265.8],[-796.3,-266.6],[-736.6,-262.44]]],
  ["Bocacalle y portones",[[-813.4,-330.7],[-811.1,-313.2],[-804,-306.5],[-759.4,-303.76]]],
  ["Entrada a jardines interiores",[[-756.5,-302.5],[-756.83,-305.3],[-758.58,-331.4],[-758.85,-337.3]]],
  ["Lamas del Clot",[[-817.6,-359.6],[-816.3,-349.5],[-813.4,-330.7]]],
  ["Tapia al final del Clot",[[-796.6,-185.7],[-799.1,-191.9],[-802,-197.3],[-803.3,-211]]]
 ]
}
const sectors=process.argv.length>2?process.argv.slice(2):Object.keys(paths)
const map={...data,street:survey(data)},s=simulation(map)
let count=0,total=0
for(const key of sectors){
 if(!paths[key])throw Error('Casilla desconocida '+key)
 let distance=0,steps=0
 for(const [name,path]of paths[key]){
   const {metres,ticks}=walk(s,[...path,...path.slice(0,-1).reverse()])
   console.log(key,name,metres.toFixed(2)+' m')
   distance+=metres
   steps+=ticks
   count++
 }
 total+=distance
 console.log(key,paths[key].length,'recorridos',distance.toFixed(2)+' m',steps,'pasos de simulación')
}
console.log(count,'idas y vueltas',total.toFixed(2)+' m')
