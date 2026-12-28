import {test} from 'node:test'
import assert from 'node:assert/strict'
import {deUna,porPartes,recoge} from '../src/recoge.js'

test('un trabajo por partes da lo mismo de una vez que con pausas, y en el mismo orden',async()=>{
 const hecho=[]
 function* dentro(){hecho.push('b');yield 'dos';hecho.push('c');return 7}
 function* todo(){hecho.push('a');yield 'uno';const n=yield* dentro();hecho.push('d');return n+1}
 assert.equal(deUna(todo()),8);assert.equal(hecho.splice(0).join(''),'abcd')
 const entre=[]
 assert.equal(await porPartes(todo(),async q=>{entre.push(q+hecho.length)}),8)
 assert.equal(hecho.join(''),'abcd');assert.deepEqual(entre,['uno1','dos2'])
})
test('la recogida no guarda memoria ni falla en un navegador viejo',async()=>{
 const antes=process.memoryUsage().arrayBuffers;await recoge()
 assert.ok(process.memoryUsage().arrayBuffers-antes<64e6)
 const transfer=ArrayBuffer.prototype.transfer
 try{delete ArrayBuffer.prototype.transfer;await recoge()}finally{if(transfer)Object.defineProperty(ArrayBuffer.prototype,'transfer',{value:transfer,configurable:true,writable:true})}
})

// El laboratorio usa la entrada de una vez, y nadie más: sin esto se rompe sin que se note.
test('El laboratorio gráfico encuentra todo lo que importa',async()=>{
 const {build}=await import('esbuild')
 await build({entryPoints:['src/graphics/lab/main.js'],bundle:true,write:false,logLevel:'silent',loader:{'.webp':'empty','.gz':'empty'}})
})
