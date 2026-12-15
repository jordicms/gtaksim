import catalog from '../data/locales.json' with {type:'json'}
import {dist} from './geo.js'
import {frontages} from './fronts.js'
import {stalls,shopMap} from './shopStands.js'
import {artwork,catalogueStyles,upperShops,eurosolShops,plazaShops} from './shopStyle.js'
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
   if(!corner&&upperShops.includes(style.id))face.upper=artwork.indexOf(style.id+'-upper')
   face.style='local'
   face.side=side
   face.reach=Math.max(face.reach,reach)
   face.house=style.house||face.house
   const x1=side>0?lo:len-hi,x2=side>0?hi:len-lo
   const headroom=b.arcade?(b.arcade.raised?.38:.423):style.id==='la-rosa-de-los-vientos'?.49:0
   ;(face.stores??=[]).push({...style,headroom,seafront:eurosolShops.includes(style.id)||plazaShops.includes(style.id),left:Math.max(0,x1),right:Math.min(len,x2),reach,corner})
 }
 const styles=catalogueStyles(catalog)
 for(const [i,row] of catalog.entries()){
   if(!row.wall)continue
   const style={...styles[i],tables:row.tables}
   attach(row.wall,style)
   // Continue the dark surround around the clipped corner of the ice
   // cream shop. The door and the full-width lettering face Sant Tomàs.
   if(row.id==='mamma-luisa'){
     const [block]=row.wall
     attach([block,4,-1,0,2.1,0],style,true)
     attach([block,3,-1,0,6.98,.56],style,true)
   }else if(row.id==='casa-vicente'||row.id==='neutral'){
     const side=row.id==='casa-vicente'
     const bi=side?21248:row.wall[0],p=buildings[bi].p
     const styleSide={...style,tables:undefined,elevation:artwork.indexOf(side?'vicente-side':'neutral-side')}
     for(const i of side?[6]:[4,5])attach([bi,i,-1,0,dist(p[i],p[i+1]),.14],styleSide,true)
   }else if(row.id==='clinica-dental'||row.id==='oii-sushi'){
     const [block]=row.wall,clinic=row.id==='clinica-dental'
     const p=buildings[block].p
     const flank={...style,tables:undefined,elevation:clinic?artwork.indexOf('dental-side'):style.elevation}
     for(const i of clinic?[16,17,18,19,20,21,22]:[8]){
       attach([block,i,-1,0,dist(p[i],p[i+1]),clinic?.14:.47],flank,true)
     }
   }
 }
 return {fronts,buildings,labels}
}
