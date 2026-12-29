// Revisión rápida para el día a día. Compila, pasa las pruebas básicas y las
// de los archivos tocados, y arranca el juego de verdad. No sustituye a
// npm run check, que es obligatoria antes de publicar.
//   npm run rapida                     lo tocado desde main
//   npm run rapida -- --desde=REF      lo tocado desde otra versión
//   npm run rapida -- --base           solo las básicas y el arranque
//   npm run rapida -- --lista          dice qué pasaría, sin ejecutarlo
//   --sin-navegador                    omite el arranque real
import {execFileSync,spawn} from 'node:child_process'
import {existsSync,readFileSync,readdirSync} from 'node:fs'
import {cpus} from 'node:os'
import {dirname,join,normalize} from 'node:path'

const args=process.argv.slice(2),has=f=>args.includes(f)
const known=['--base','--lista','--sin-navegador']
for(const a of args)if(!known.includes(a)&&!a.startsWith('--desde='))throw Error('Opción desconocida '+a)
const since=args.find(a=>a.startsWith('--desde='))?.slice(8)||'main'
const git=(...a)=>execFileSync('git',a,{encoding:'utf8'}).split('\n').filter(Boolean)

// Conducir, caminar, chocar, cargar y el móvil. Poco más de un segundo cada una.
const basic=['game','bici','rapier','loading','llegada','zones','stream','mobile-engine','mobile-alerts','viario-continuidad','litoral','familias','frontera']
// Un cierre o una calle nuevos pueden tapar una llegada lejos de su módulo.
const rules=[
 [/^src\/(parcelas|viario)|^data\/(calles|benicassim|plots)/,['streets','familias','viario-continuidad']],
 [/^data\/locales|^src\/(shops|premises|storefronts)/,['shops']],
 [/^src\/(sim|contact|freePhysics|roadCars)\.js/,['game','rapier','trips','portones']],
]
// Segundos de trabajo por archivo en la revisión completa del 22 de diciembre
// de 2026. Solo sirven para ordenar y repartir el tope, no hace falta afinarlos.
const times=JSON.parse(readFileSync('test/tiempos.json','utf8')),opening=8,budget=400
const cost=f=>(times[f.replace('.test.mjs','')]??20)+opening
const all=readdirSync('test').filter(f=>f.endsWith('.test.mjs'))
const imports=new Map(all.map(f=>[f,new Set([...readFileSync('test/'+f,'utf8').matchAll(/(?:from|import\()\s*['"](\.[^'"]+)['"]/g)].map(m=>normalize(join('test',m[1]))))]))

const why=new Map(),add=(f,reason)=>{if(all.includes(f)&&!why.has(f))why.set(f,reason)}
for(const n of basic)add(n+'.test.mjs','básica')
const left=[]
if(!has('--base')){
 const from=git('merge-base',since,'HEAD')[0]
 const touched=[...new Set([...git('diff','--name-only',from),...git('ls-files','--others','--exclude-standard')])]
 const loose=new Map(),consider=(f,reason,rank)=>{if(!loose.has(f)||loose.get(f).rank>rank)loose.set(f,{reason,rank})}
 for(const file of touched){
   if(/^test\/[^/]+\.test\.mjs$/.test(file))consider(file.slice(5),'cambiada',0)
   for(const [test,names] of rules)if(test.test(file))for(const n of names)consider(n+'.test.mjs',file,1)
   if(!/^(src|scripts|data)\//.test(file))continue
   // Cuantas menos pruebas usan un módulo, más dice cada una sobre él.
   const users=all.filter(f=>imports.get(f).has(normalize(file)))
   for(const f of users)consider(f,file,1+users.length)
   // Las piezas de una entrega se prueban desde su índice, en la misma carpeta.
   const dir=dirname(file)
   if(/^src\/(parcelas|viario\/|llegada)/.test(file)&&dir!=='src/parcelasA'){
     const near=all.filter(f=>[...imports.get(f)].some(p=>dirname(p)===dir))
     for(const f of near)consider(f,dir,1+near.length)
   }
 }
 let spent=0
 for(const [f,{reason,rank}] of [...loose].filter(([f])=>all.includes(f)&&!why.has(f)).sort((a,b)=>a[1].rank-b[1].rank||cost(a[0])-cost(b[0]))){
   // Lo cambiado y las reglas entran siempre. El resto, mientras quepa.
   if(rank>1){if(spent+cost(f)>budget){left.push(f);continue}spent+=cost(f)}
   add(f,reason)
 }
}
const files=[...why.keys()]
console.log(`${files.length} de ${all.length} archivos de pruebas`)
for(const f of files)if(why.get(f)!=='básica')console.log('  '+f.replace('.test.mjs','').padEnd(26)+why.get(f))
if(left.length)console.log(`Otras ${left.length} relacionadas quedan para npm run check: `+left.slice(0,8).map(f=>f.replace('.test.mjs','')).join(', ')+(left.length>8?'…':''))
if(has('--lista'))process.exit()

// Con varios agentes en el mismo ordenador, más de cuatro a la vez llenan la memoria y todo va más lento.
const hilos=+process.env.BRISA_HILOS||Math.max(2,Math.min(4,cpus().length-3))
const begin=Date.now(),clock=()=>((Date.now()-begin)/1000).toFixed(0)+' s'
const run=(name,command,list,summary)=>new Promise(done=>{
 let out=''
 const child=spawn(command,list,{stdio:['ignore','pipe','pipe']})
 for(const s of [child.stdout,child.stderr])s.on('data',d=>out+=d)
 child.on('error',e=>{out+=e.message;done(false)})
 child.on('close',code=>{
   console.log(`${code?'✖':'✔'} ${name} · ${clock()}${code?'':' · '+summary(out)}`)
   // Primero la lista completa: un fallo largo recortaba los siguientes.
   if(code)console.log([...new Set(out.match(/^✖ (?!failing tests).+$/gm))].join('\n'))
   if(code)console.log(out.slice(out.includes('✖ failing tests')?out.indexOf('✖ failing tests'):-4000).slice(0,8000))
   done(code===0)
 })
})
const last=o=>o.trim().split('\n').at(-1)
let ok=existsSync('assets/Monumentos.glb')||await run('Monumentos',process.execPath,['scripts/monuments.mjs'],()=>'generados')
if(ok)ok=await run('Compilación',process.execPath,['scripts/build.mjs'],last)
if(ok){
 const jobs=[run('Pruebas',process.execPath,['--test','--test-reporter=spec','--test-concurrency='+hilos,...files.map(f=>'test/'+f)],o=>(o.match(/ℹ pass (\d+)/)?.[1]??'?')+' correctas')]
 if(!has('--sin-navegador'))jobs.push(run('Navegador',process.execPath,['scripts/arranque.mjs'],last))
 ok=(await Promise.all(jobs)).every(Boolean)
}
console.log(ok?`Revisión rápida superada en ${clock()}`:'Revisión rápida con fallos')
process.exitCode=ok?0:1
