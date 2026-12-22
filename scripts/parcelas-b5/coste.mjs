// B5: prefixes 50, 51, 52, 58 and 59, one per square. Compare independent settled shots on disk. A renamed or shifted camera,
// a different set of resident sectors or an unmatched profile is not a pair.
import {readFileSync as read,readdirSync as ls} from 'node:fs'
import {join} from 'node:path'
import {isDeepStrictEqual as equal} from 'node:util'
import {strict as assert} from 'node:assert'
const [before,after,prefix='5']=process.argv.slice(2)
assert.ok(before&&after,'node scripts/parcelas-b5/coste.mjs antes despues [51]')
const views=new Map()
for(const file of ls(after).sort()){
 const [,key,eco]=file.match(/^(5[0-9])-[\w-]+?(-eco)?\.json$/)||[]
 if(!key||!file.startsWith(prefix))continue
 const capture=dir=>JSON.parse(read(join(dir,file),'utf8'))
 const {stats:a,...first}=capture(before),{stats:b,...second}=capture(after)
 if(!equal(first,second)||a[2]!==b[2]){
   console.error('Difiere',file,Object.keys(first).filter(k=>!equal(first[k],second[k])),a[2],b[2])
   process.exitCode=1
   continue
 }
 const id=key+(eco?' Eco':' Alta')
 if(!views.has(id))views.set(id,[])
 views.get(id).push({file,a,b})
}
assert.ok(views.size,'No hay cámaras')
const round=x=>Math.round(x*100)/100
const median=v=>{
 const a=[...v].sort((a,b)=>a-b),mid=a.length>>1
 return a.length%2?a[mid]:(a[mid-1]+a[mid])/2
}
for(const [id,pairs]of [...views].sort(([a],[b])=>a.localeCompare(b))){
 const summary=i=>{
   const a=median(pairs.map(p=>p.a[i])),b=median(pairs.map(p=>p.b[i]))
   const per=pairs.map(({a,b,file})=>[100*(b[i]/a[i]-1),file]).sort(([x],[y])=>y-x)
   return [a,b,round(100*(b/a-1))+'%',round(median(per.map(r=>r[0])))+'%',
     round(per[0][0])+'%',per[0][1].replace(/(-eco)?\.json$/,'')].join(' ')
 }
 console.log(id,pairs.length,'· mediana, cambio, mediana por cámara, peor cámara')
 console.log('  triángulos',summary(0))
 console.log('  llamadas',summary(1))
}
