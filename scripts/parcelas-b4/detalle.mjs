// Offline attribution for individual property edges. Counts one copy of
// each submitted triangle before culling and shadow passes. It deliberately
// keeps forest handles separate. The active LOD is chosen by the game.
import data from '../../data/benicassim.json' with {type:'json'}
import {survey} from '../../src/survey.js'
import {lotPlan} from '../../src/parcelasA/parcelas.js'
import {boundary} from '../../src/parcelasA/tapias.js'
import {Surface} from '../../src/art.js'
const bounds=process.argv.slice(2).map(Number)
const map={...data,street:survey(data)},totals=[]
for(const row of lotPlan(map).rows){
 if(!row.wall)continue
 const {id,a,b}=row
 if(bounds.length===4&&(Math.max(a[0],b[0])<bounds[0]||Math.max(a[1],b[1])<bounds[1]||
    Math.min(a[0],b[0])>=bounds[2]||Math.min(a[1],b[1])>=bounds[3]))continue
 const sum={id,source:row.source,plot:row.plot,base:0,trim:0,foliage:0,trees:0}
 const instances=key=>({
   add(g){sum[key]+=(g.index||g.attributes.position).count/3},
   block(){sum[key]+=12}
 })
 const tiles=new Surface(),stone=new Surface(),garden=new Surface()
 const batch=instances('base')
 boundary(row,{tiles,stone,garden,b:batch,props:batch,height:map.street.height,
   forest:{add(){sum.trees++}},trim:instances('trim'),foliage:instances('foliage')})
 for(const [k,g]of Object.entries({tiles,stone,garden}))sum[k]=g.p.length/9
 sum.total=sum.base+sum.trim+sum.foliage+sum.tiles+sum.stone+sum.garden
 totals.push(sum)
}
console.log('id,source,plot,base,trim,foliage,treeHandles,tiles,stone,garden,total')
for(const row of totals.sort((a,b)=>b.total-a.total))console.log(Object.values(row).join(','))
