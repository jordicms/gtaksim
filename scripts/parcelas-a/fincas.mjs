import {strict as assert} from 'node:assert'
import {lotPlan} from '../../src/parcelasA/parcelas.js'
import {boundary} from '../../src/parcelasA/tapias.js'
import {cityBlocks} from '../../src/cityBlocks.js'
import {recipe,shell,skyline,details} from '../../src/blocks.js'
import {Surface} from '../../src/art.js'
import {lineSafe,walk} from './pie.mjs'

// Follow the same geometry path as the streamed sectors. Never need
// WebGL or DOM in this test, so it also catches broken worker payloads.
export function inspection(s,map){
 const lots=lotPlan(map),height=map.street.height
 const {buildings,fronts}=cityBlocks(map)
 function around(path){
   return walk(s,[...path,...path.slice(0,-1).reverse()])
 }
 function edges(...plots){
   return lots.rows.filter(r=>plots.includes(r.plot)||plots.includes(r.id))
 }
 function checkWalls(rows){
   const assertFinite=(...args)=>{for(const n of args)if(typeof n==='number')assert.ok(Number.isFinite(n))}
   const batch={add:assertFinite,block:assertFinite}
   for(const row of rows){
     const tiles=new Surface(),stone=new Surface(),garden=new Surface()
     boundary(row,{b:batch,trim:batch,forest:batch,foliage:batch,props:batch,height,tiles,stone,garden})
     for(const g of [stone,tiles,garden]){
       assert.ok(g.p.every(Number.isFinite)&&g.uv.every(Number.isFinite),row.id)
     }
   }
 }
 function forms(...ids){
   for(const i of ids){
     const b=buildings[i],job=recipe([b],0,0,height,()=>40,fronts)
     assert.ok(fronts.elevations.has(b),'BU '+i)
     assert.equal(job.group.length,1)
     for(const parts of [shell(job),skyline(job)])for(const g of Object.values(parts)){
       if(g)for(const v of Object.values(g))assert.ok(v.every(Number.isFinite),'BU '+i)
     }
     assert.ok(details(job).every(Number.isFinite),'BU '+i)
   }
 }
 function checkDoors(rows,{r=.335,foot=true,cars=false}={}){
   let count=0
   for(const row of rows)for(const e of row.entries||[]){
     const d=e.recess??0,key=row.id+' '+e.u
     const p=(v,off=0)=>row.point(e.u+off,v)
     const last=p(d+(e.leaf?-.422:.739))
     const start=[p(-1.658),p(-1.034),p(-.738,-1.741),p(-.738,1.741)]
       .find(a=>lineSafe(s,a,last,r))
     assert.ok(start,key+' aproximación')
     if(foot)around([start,last])
     if(e.leaf)assert.ok(!s.walkable(p(d),r),key+' cierre')
     if(cars&&e.w>2.65){
       const R=1.126
       assert.ok(s.safe(p(-1.374),R),key+' desde fuera')
       assert.equal(s.safe(p(d),R),!e.leaf,key+' umbral')
       assert.ok(s.safe(p(d+1.528),R),key+' desde dentro')
     }
     count++
   }
   return count
 }
 return {around,edges,checkDoors,checkWalls,forms,buildings,fronts,height,lots}
}
