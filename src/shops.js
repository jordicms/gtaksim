import catalog from '../data/locales.json' with {type:'json'}
import {dist} from './geo.js'
import {frontages} from './fronts.js'
import {stalls,shopMap} from './shopStands.js'
import {design} from './shopStyle.js'
export {catalog}

// Convert metre offsets along a cadastral edge into offsets increasing to
// the right as seen from the pavement. The recipe is shared by the worker,
// the standalone build and the server-side detail baker.
export function retailBlocks(map,solid,labels=[]){
 map=shopMap(map)
 const fronts=frontages(map,solid,labels)
 const buildings=map.buildings.concat(stalls)
 function attach(wall,style,corner=false){
   const [bi,i,side,lo,hi,reach]=wall
   const b=buildings[bi]
   const a=b.p[i],end=b.p[(i+1)%b.p.length],len=dist(a,end)
   if(!fronts.has(b))fronts.set(b,{})
   const faces=fronts.get(b)
   if(!faces[i])faces[i]={kind:a[0]< -640?'lane':'seaside',side,reach,seed:Math.round(Math.abs(a[0]*73+a[1]*13))}
   const face=faces[i]
   face.style='local'
   face.side=side
   face.reach=Math.max(face.reach,reach)
   face.house=style.house||face.house
   const x1=side>0?lo:len-hi,x2=side>0?hi:len-lo
   ;(face.stores??=[]).push({...style,left:Math.max(0,x1),right:Math.min(len,x2),reach,corner})
 }
 for(const [i,row] of catalog.entries()){
   if(!row.wall)continue
   const style={...design(row,i,catalog.length),tables:row.tables}
   attach(row.wall,style)
   // Continue the dark surround around the clipped corner of the ice
   // cream shop. The door and the full-width lettering face Sant Tomàs.
   if(row.id==='mamma-luisa'){
     const [block]=row.wall
     attach([block,4,-1,0,2.1,0],style,true)
     attach([block,3,-1,0,6.98,.56],style,true)
   }
 }
 return {fronts,buildings,labels}
}
