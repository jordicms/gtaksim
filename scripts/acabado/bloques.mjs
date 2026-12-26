// Caras de los bloques altos de una calle, se vean o no desde ella: una torre se
// ve desde media ciudad. Deja fuera lo que está pegado a otro cuerpo. Escribe
// bloques.js al lado de caras.js, con la altura desde la que asoma cada cara.
//   node scripts/acabado/bloques.mjs mas-vell oviedo     (PLANTAS=5 por defecto)
import {readFileSync,writeFileSync} from 'node:fs'
import {simulation} from '../../src/sim.js'
import {survey} from '../../src/survey.js'
import {recipe} from '../../src/blocks.js'
import {inspection} from '../parcelas-a/fincas.mjs'
import {axes} from '../../src/parcelasA/relieve.js'
import {calles} from '../../src/acabado/calles/indice.js'
import {claveDe} from '../../src/acabado/fachada/tramo.js'

const PLANTAS=+(process.env.PLANTAS??5),data=JSON.parse(readFileSync('data/benicassim.json')),map={...data,street:survey(data)},{height,buildings,fronts}=inspection(simulation(map),map)
const dentro=(p,x,z)=>{let si=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if(p[i][1]>z!==p[j][1]>z&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])si=!si;return si}
for(const id of process.argv.slice(2)){
 const {x0,x1,z0,z1}=calles.find(c=>c.id===id).marco,cerca=buildings.filter(b=>b?.p?.some(([x,z])=>x>x0-20&&x<x1+20&&z>z0-20&&z<z1+20)),grupo=recipe(cerca,0,0,height,()=>40,fronts).group,out={}
 for(const b of grupo){
   const cx=b.p.reduce((t,q)=>t+q[0],0)/b.p.length,cz=b.p.reduce((t,q)=>t+q[1],0)/b.p.length
   if(b.levels<PLANTAS||cx<x0||cx>x1||cz<z0||cz>z1)continue
   for(let i=0;i<b.p.length;i++){
     const a=axes(b,i);if(a.length<.13)continue
     let asoma=1e9
     for(const f of [-.42,0,.42]){
       const [x,,z]=a.point(f*a.length,0,.25)
       let y=0
       for(const o of grupo)if(o!==b&&o.base<a.bottom+1.5&&dentro(o.p,x,z))y=Math.max(y,o.base+o.h-a.bottom)
       asoma=Math.min(asoma,y)
     }
     if(asoma<a.height-.3)out[claveDe(b,i)]=Math.round(asoma*10)
   }
 }
 writeFileSync(`src/acabado/calles/${id}/bloques.js`,'// Bloques altos, enteros. Sale de bloques.mjs.\nexport const bloques={'+Object.entries(out).map(([k,v])=>JSON.stringify(k)+':'+v).join(',\n')+'}\n')
 console.log(id,Object.keys(out).length,'caras')
}
