import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Surface} from '../src/art.js'
import {Losas} from '../src/sueloJunto.js'

test('el suelo guardado compacto da la misma geometría, número a número',()=>{
 let n=7;const azar=()=>(n=n*16807%2147483647)/2147483647,punto=()=>[azar()*9000-4500,azar()*40,azar()*9000-4500]
 const tonos=['#e5e1d7','rgb(12,40,200)',0x88aa11,'white'],a=new Surface(),b=new Losas()
 assert.ok(b.vacia)
 for(let i=0;i<700;i++){
   const p=[punto(),punto(),punto(),punto()],c=tonos[i%4],otros=[[],[azar()*8],[azar()*8,azar()],[azar(),azar(),azar()*3]][i%5%4]
   for(const s of [a,b]){
     if(i%7===3)s.tri(p[0],p[1],p[2],c)
     else if(i%7===5)s.tri(p[0],p[1],p[2],c,[[.1,.2],[.3,.7],[.9,1.3]])
     else s.quad(...p,c,...otros)
   }
 }
 const x=a.geometry(),y=b.geometry()
 assert.deepEqual(Object.keys(x.attributes),Object.keys(y.attributes))
 for(const k in x.attributes)assert.deepEqual(y.attributes[k].array,x.attributes[k].array,k)
 assert.ok(b.vacia)
})
