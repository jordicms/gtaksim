import test from 'node:test'
import assert from 'node:assert/strict'
import {calles} from '../src/acabado/calles/indice.js'
import {logia} from '../src/acabado/fachada/remates.js'

const de=id=>calles.find(c=>c.id===id),caras=id=>Object.keys(de(id).fachadas.caras)
test('las torres llevan el acabado por los cuatro lados',()=>{
 // Las tres de dieciocho plantas, la de Oviedo, la de Espadilla y las de Montornés.
 for(const [id,plantas,minimo] of [['mas-vell',18,40],['oviedo',8,20],['espadilla',9,30],['castell-montornes',6,10]])
   assert.ok(caras(id).filter(k=>+k.split('/').at(-1)>=plantas).length>=minimo,id)
})

test('la avenida, Bisbe Serra y las calles hasta Voramar llevan su acabado',()=>{
 const minimos={'barcelona-bonterra':150,'barcelona-mig':60,'bisbe-serra-dalt':20,'comin-baix':250,'bau-nord':250,valencia:150,'sanchis-guarner':40,'vila-roig':40}
 for(const [id,n] of Object.entries(minimos))assert.ok(caras(id).length>=n,id+' '+caras(id).length)
 // La manzana del supermercado de Jorge Comín tiene su propio modelo.
 for(const id of ['comin-dalt','juan-carlos-mig','barcelona-dalt'])for(const k of caras(id)){
   const [a,b]=k.split('/').map(p=>p.split(',').map(Number)),x=(a[0]+b[0])/2,z=(a[1]+b[1])/2
   assert.ok(!(x>-846&&x<-764.6&&z>-790&&z<-742),id+' '+k)
 }
})

test('una terraza cerrada lleva su cristal y solo en las plantas que dice',()=>{
 const cristales=n=>{
   const m=[],k={fino:true,cara:(q,p)=>m.push([q,p]),caja(){},tubo(){}}
   logia(k,{l:-2,r:2,x:0,w:4,b:.2,t:2.6,d:1.2,y:0,n,slots:[],guard:0,wall:.1,glass:[3],trim:'#ffffff'},()=>.5,false)
   return m.filter(([q])=>q==='mate').map(([,p])=>p)
 }
 assert.equal(cristales(2).length,0)
 const c=cristales(3);assert.equal(c.length,4)
 // Detrás de la barandilla y dentro del hueco.
 for(const p of c)for(const [u,y,v] of p){assert.ok(Math.abs(u)<2&&y>.2&&y<2.6);assert.ok(v<-.1&&v>-1.2)}
})
