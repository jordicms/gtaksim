import {session,picture} from './session.mjs'
import {views} from '../../src/graphics/showcase/layout.js'
import {locations} from '../../src/graphics/diagnostics/scenes.js'
import {collectionId,prototype} from '../../src/graphics/assets/collection.js'
import assert from 'node:assert/strict'

const root=process.env.BRISA_CAPTURAS
if(!root)throw Error('Indica el directorio de salida en BRISA_CAPTURAS')
const swift=process.argv.includes('--paseo')
const names=new Set(process.argv.slice(2).filter(s=>!s.startsWith('--')))
const png=process.argv.includes('--png')
await session({width:1600,height:900,profile:'alto'},async({select,photo,system})=>{
 console.log(system)
 async function save(id,settings,view){
   const state=await select(settings)
   if(view){
     assert.deepEqual(state.matrices,view.matrices,'Pose distinta en '+id)
     assert.equal(state.time,view.time)
   }
   await picture(root,photo,id,png)
   console.log(id,state.time,state.models.high??'',state.models.low??'')
   return state
 }
 for(const [id,scene,values] of [
   ...views.map(([name])=>[name,name]),
   ['noche-lab','paseo-lab',{hour:1340}],['ocaso-lab','duna-lab',{hour:1197}],
   ['copa-lab','paseo-lab',{canopy:false}],['flor-lab','terraza-lab',{flowers:false}],
   ...(swift?[]:[...locations.map(([name])=>[name,name]),
     ['banco-ciudad','heliopolis',{focus:'bench'}],['papelera-ciudad','heliopolis',{focus:'bin'}],
     ['banco-bayer','vitrinas-bayer',{focus:'bench'}],['banco-centro','centro',{focus:'bench'}]])
 ]){
   if(names.size&&!names.has(id))continue
   const profile=id==='copa-lab'?'eco':'alto'
   const flag=({ 'copa-lab':'canopy','flor-lab':'flowers' })[id]
   if(values?.focus)await select({profile,scene,mode:'original'})
   const first=await save(id+'-antes',values?.focus?{values}:{profile,scene,mode:flag?'enhanced':'original',values})
   if(values?.focus)assert.equal(first.focus,values.focus)
   await save(id+'-despues',{mode:'enhanced',values:flag?{[flag]:true}:{}},first)
 }
 if(swift)return
 for(const key of Object.keys(prototype)){
   if(names.size&&!names.has(key))continue
   const scene=collectionId(key)
   const first=await save(key+'-actual',{scene,profile:'alto',mode:'original',values:{reference:'original'}})
   for(const [reference,label] of [['prototype','propio'],['low','low']]){
     await save(key+'-'+label,{values:{reference}},first)
   }
   await save(key+'-real',{mode:'enhanced'},first)
   if(['banco_paseo','papelera','palmera'].includes(key)){
     const city=prototype[key]
     const base=await save(key+'-mapa',{scene:city,mode:'original'})
     await save(key+'-seleccion',{mode:'enhanced',values:{source:'selection'}},base)
   }
 }
})
