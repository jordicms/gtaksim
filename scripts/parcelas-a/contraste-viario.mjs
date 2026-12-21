// node scripts/parcelas-a/contraste-viario.mjs /ruta/a/la/copia-de-5d29e3a
// Compare two local surveys. No git operation, game rendering or data writes.
import {readFileSync as read} from 'node:fs'
import {resolve} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {isDeepStrictEqual as same} from 'node:util'
import assert from 'node:assert/strict'

const current=fileURLToPath(new URL('../..',import.meta.url))
const base=process.argv[2]
if(!base)throw Error('Indica la ruta local del juego de partida con sus dependencias.')
assert.notEqual(resolve(base),resolve(current),'Se necesitan dos copias distintas.')

async function inspect(dir){
 const file=name=>pathToFileURL(resolve(dir,name))
 const map=JSON.parse(read(file('data/benicassim.json')))
 const {survey}=await import(file('src/survey.js'))
 const {edge,outer}=await import(file('src/viario/curbs.js'))
 const {viario,parked,obstacles}=survey(map)
 const out={}
 for(const [label,lot]of [['A',viario],['B3',viario.b3]]){
   const runs=[...lot.runs.values()]
   const profiles=[]
   for(const r of runs)for(const k of [-1,1]){
     // The width can change within a run at bays and corners.
     const n=Math.ceil(r.length/.25)
     for(let i=0;i<=n;i++){
       const s=r.length*i/n
       profiles.push([r.id,k,s,edge(r,s,k),outer(r,s,k)])
     }
   }
   out[label]={
     tramos:runs.map(({id,p,w,left,right,kind,axis,cuts,openings})=>({id,p,w,left,right,kind,axis,cuts,openings})),
     perfiles:profiles,
     pasos:lot.marks.map(({id,s,p,a,z,from,far,width})=>({id,s,p,a,z,from,far,width})),
     portales:lot.gates.map(({id,plot,door,k,s,width,drop,p})=>({id,plot,door,k,s,width,drop,p})),
     plazas:lot.slots.map(({id,p,a,s,k,axis,angle,width,step,blue,occupied})=>({id,p,a,s,k,axis,angle,width,step,blue,occupied})),
     peatonales:[...lot.footpaths]
   }
 }
 out.mapa={
   estacionados:parked.map(({p,a,viario,seed})=>({p,a,viario,seed})),
   obstáculos:obstacles.filter(o=>o.viario).map(({p,viario})=>({p,viario}))
 }
 return out
}

const before=await inspect(base),after=await inspect(current)
for(const [area,series]of Object.entries(before))for(const [name,a]of Object.entries(series)){
 const b=after[area][name],id=area+' · '+name
 assert.equal(a.length,b.length,id)
 for(let i=0;i<a.length;i++){
   if(!same(a[i],b[i]))assert.deepEqual(b[i],a[i],id+' · registro '+i)
 }
 console.log(id,a.length,'sin cambios')
}
