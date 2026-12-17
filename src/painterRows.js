import {rowStamp} from './roofFamilies.js'
import {dist} from './geo.js'

// Main volume, continuation of the roof, street projection and rear
// lean-to. Number 8002 also has an enclosed single-storey garage.
const ribera=[
 [7953,7954,7952,7955],
 [7957,7958,7956,7959],
 [7961,7962,7960,7963],
 [7965,7966,7964,7967],
 [7969,7970,7968,7971],
 [7973,7974,7972,7975],
 [7977,7978,7976,7979],
 [7981,7982,7980,7983],
 [7985,7986,7984,7987],
 [7989,7990,7988,7991],
 [7993,7994,7992,7995],
 [7997,7998,7996,7999],
 [8002,8003,8001,8004,8000],
 [8006,8007,8005,8008],
 [8010,8011,8009,8012],
 [8014,8015,8013,8016]
]
const murillo=[
 [7743,7722,7754,7725],
 [7744,7723,7726,7727],
 [7745,7724,7728,7729],
 [7746,7737,7730,7731],
 [7747,7738,7732,7733],
 [7748,7739,7734,7735],
 [7749,7740,7736,7719],
 [7750,7741,7720,7721],
 [7751,7742,7752,7753]
]
const colours=['#ffecb9','#fff1d2','#eecc9f','#de957e','#b95146','#89ab91','#e39a79','#f5d992','#f1b58d']

export function steppedRows(buildings,known=new Map()){
 const result=new Map()
 for(const [street,houses,stamp]of [['ribera',ribera,4191117491],['murillo',murillo,1751871778]]){
   const ids=houses.flat()
   // Only the geometry matters here. Some small return walls have no
   // aerial record and the collision plan can run before installSurvey.
   if(rowStamp(ids,buildings,Object.fromEntries(ids.map(i=>[i,1])))!==stamp||
     ids.some(i=>known.has(buildings[i])))continue
   const external=street==='murillo'
   for(const [order,set]of houses.entries()){
     const [id,back,low]=set,main=buildings[id],p=main.p
     const i=id===7744||id===7993?2:id===8002?4:3,j=id===7993?0:1
     const a=p[i],b=p[j],w=dist(a,b),x=(b[0]-a[0])/w,z=(b[1]-a[1])/w
     const left=x*a[0]+z*a[1],front=x*a[1]-z*a[0]
     const projection=([u,v])=>v*x-u*z
     const ends=[...p,...buildings[back].p].map(projection)
     const top=Math.min(...ends),d=Math.max(...ends)-top
     const frame={left,top,w,d,x,z}
     const depth=Math.max(...buildings[low].p.map(projection))-front
     const tint=external?colours[order]:'#faf8ee'
     const design={id,order,street,tint,a,w,x,z,depth,frame,external,solar:id===7747}
     for(const [part,k]of set.entries()){
       result.set(buildings[k],part?{a,tint,part,id,...(part===1?{frame}:{})}:{part,...design})
     }
   }
 }
 return result
}

export function paintPoint({a,w,x,z},u=w/2,v=0){
 return [a[0]+x*u-z*v,a[1]+z*u+x*v]
}
