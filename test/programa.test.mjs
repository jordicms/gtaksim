import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readdir,readFile} from 'node:fs/promises'
import {bucles} from '../scripts/programa.mjs'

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
