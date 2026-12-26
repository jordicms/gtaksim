// Lista los edificios de más de 60 m² que siguen con la fachada general: ni medidos,
// ni hechos a mano, ni suelo abierto.
//   node scripts/singulares/pendientes.mjs [mínimo] [--json]
import data from '../../data/benicassim.json' with {type:'json'}
import plots from '../../data/plots.json' with {type:'json'}
import {cityBlocks} from '../../src/cityBlocks.js'
import {special,summitBlock} from '../../src/visits.js'
import {civicBlock,suspended,openCourt,railBlock} from '../../src/civic.js'
import {hotelFinish} from '../../src/hotelBlocks.js'
import {ribaltaFinish} from '../../src/ribaltaFinish.js'
import {pinarFinish} from '../../src/pinarFinish.js'
import {nordFinish} from '../../src/nordFinish.js'
import {plazaFinish} from '../../src/plazaFinish.js'
import {tomasFinish} from '../../src/tomasFinish.js'
import {centreFinish} from '../../src/centreFinish.js'
import {bayerFinish} from '../../src/bayerFinish.js'

const args=process.argv.slice(2),minimo=+(args.find(a=>/^\d+$/.test(a))??60)
export const area=p=>Math.abs(p.reduce((s,[a,b],i)=>{const [c,d]=p[(i+1)%p.length];return s+a*d-c*b},0)/2)
export const centro=p=>[0,1].map(k=>(Math.min(...p.map(q=>q[k]))+Math.max(...p.map(q=>q[k])))/2)
const dentro=(p,[x,z])=>{let h=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)h=!h}return h}
export const {buildings,fronts,surveyed}=cityBlocks(data)
const acabados={hotelFinish,ribaltaFinish,pinarFinish,nordFinish,plazaFinish,tomasFinish,centreFinish,bayerFinish}
export const motivo=(b,o)=>{
 if(openCourt(o))return 'suelo'
 if(special(b))return 'monumento'
 if(summitBlock(b))return 'cima'
 if(railBlock(b))return 'via'
 if(suspended(b))return 'volado'
 if(fronts.elevations.has(b))return 'medido'
 for(const [k,f]of Object.entries(acabados))if(f(b))return k
 if(civicBlock(b))return 'civico'
 if(fronts.painters?.get(b)||fronts.verandas?.get(b)||fronts.high?.get(b))return 'serie'
 const f=surveyed.get(b)
 if(f&&Object.values(f).some(t=>t.stores?.length||t.style==='school'||t.upper!=null))return 'local'
 return ''
}
if(process.argv[1].endsWith('pendientes.mjs')){
const cuenta={},lista=[]
data.buildings.forEach((o,i)=>{
 const b=buildings[i],a=area(o.p);if(a<minimo)return
 const m=motivo(b,o);cuenta[m||'general']=(cuenta[m||'general']||0)+1
 if(m)return
 // Punto interior para la finca: el centro de la caja puede caer fuera de una L.
 const c=centro(o.p),q=dentro(o.p,c)?c:o.p[0].map((v,k)=>v+(c[k]-v)*.05)
 const cp=plots.findIndex(p=>dentro(p,q))
 lista.push({i,cp,area:Math.round(a),plantas:o.levels,c:c.map(Math.round),casilla:c.map(v=>Math.floor(v/180)).join()})
})
lista.sort((a,b)=>b.area-a.area)
if(args.includes('--json'))console.log(JSON.stringify(lista))
else{
 console.log(cuenta)
 for(const l of lista.slice(0,60))console.log(l.i,'finca',l.cp,l.area+' m²',l.plantas+'p',l.c.join(),'casilla',l.casilla)
 const por={};for(const l of lista)(por[l.casilla]??=[]).push(l)
 console.log(lista.length,'pendientes',Object.entries(por).sort((a,b)=>b[1].length-a[1].length).slice(0,40).map(([k,v])=>k+':'+v.length).join(' · '))
}
}
