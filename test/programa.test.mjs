import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readdir,readFile} from 'node:fs/promises'
import {bucles,posiciones} from '../scripts/programa.mjs'

test('un bucle suelto va en su función y lo demás no se toca',()=>{
 const antes="const a=[]\nfor(const x of [1,2]){\n a.push(x)\n}\nfor(let i=0;i<2;i++)\n a.push(i)\nexport const n=a.length\nfunction f(){\n for(;;)return\n}"
 const sale=bucles(antes)
 assert.equal((sale.match(/\(\(\)=>\{for/g)||[]).length,2)
 assert.deepEqual(new Function(sale.replace('export ','')+'\nreturn [a,n]')(),[[1,2,0,1],4])
 const quieto='export const x=1\n'
 assert.equal(bucles(quieto),quieto)
})
test('no entra en un sombreador escrito entre comillas invertidas',()=>{
 const t='const s=`void main(){\nfor(int i=0;i<4;i++)x+=1.;\n}`\nfor(const k of l)k()\n',sale=bucles(t)
 assert.ok(sale.startsWith('const s=`void main(){\nfor(int i=0;i<4;i++)x+=1.;\n}`\n'))
 assert.match(sale,/\(\(\)=>\{for\(const k of l\)k\(\)/)
})
test('ningún bucle suelto del juego se queda fuera ni declara algo que se use después',async()=>{
 for(const e of await readdir('src',{recursive:true,withFileTypes:true})){
  if(!e.isFile()||!e.name.endsWith('.js'))continue
  const t=await readFile(e.parentPath+'/'+e.name,'utf8'),n=t.match(/^(for|while|do)\b.*$/gm)||[]
  assert.equal((bucles(t).match(/^;\(\(\)=>\{(for|while|do)\b/gm)||[]).length,n.length,e.name)
  for(const l of n)assert.doesNotMatch(l,/\bvar\b|\bawait\b/,e.name)
 }
})
test('leer una lista por posiciones da lo mismo que repartirla, también con huecos',()=>{
 const casos=["for(const [a,b='x',c] of l)s.push([a,b,c])","for(const [a,,b=[1,2],{c,d=3}={},[e]=['k,']] of l)s.push([a,b,c,d,e])","for (const [a,b=q(1,'],'),c=b] of l){\n s.push([a,b,c])\n}"]
 const l=[[1,2,{c:4},,[5]],[1,undefined,undefined,undefined,'zz'],[,null,0,{c:1,d:2}],[]]
 for(const t of casos){
  const sale=posiciones(t),haz=c=>new Function('l','s','q',c+'\nreturn s')(l,[],(a,b)=>a+b)
  assert.match(sale,/^for ?\(const \{0:a,/);assert.deepEqual(haz(sale),haz(t))
 }
 // Sin valor por defecto, con resto o fuera de un `of`, no se toca.
 for(const t of ["for(const [a,b] of l)f()","for(const [a=1,...b] of l)f()","for(const [i,[j=1]] of l)f()","const [a=1]=l"])assert.equal(posiciones(t),t)
})
test('el programa y el trabajador salen sin bucles que repartan con valor por defecto',async()=>{
 const {build}=await import('esbuild'),{sinListas}=await import('../scripts/listas.mjs')
 for(const entra of ['src/main.js','src/worker.js']){
  const {outputFiles:[{text}]}=await build({entryPoints:[entra],plugins:[sinListas],bundle:true,write:false,target:'es2022',logLevel:'silent'})
  assert.equal(text.match(/for \(const \[[^\[\]{}()\n]*=[^\n]*?\] of /g)?.length??0,0,entra)
 }
})
