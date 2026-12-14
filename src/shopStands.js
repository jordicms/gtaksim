import {move,yaw} from './geo.js'

// Low freestanding premises missing from the building extract. The local
// origin is the centre of the public counter. Sizes are artistic estimates.
export const counters={
 'jimena':[-61.8,-668.2,1.54,8.5,4.8],
 'jota-s':[-46.1,-661.7,-1.6,6.4,4],
 'kiosco-pizarro-playa':[-53.8,-956.4,1.67,4.4,3.8],
 'mares-benicassim':[874.2,4335.4,1.51,10,5],
 'gorilla-box-benicassim':[-604.2,1086.6,0,9,5.3],
 'columbretes':[130,2851,-1.2,7,5.2],
 'botavara':[-94.9,508.7,1.31,9.85,4.87]
}
export const stalls=Object.entries(counters).map(([id,[x,z,a,w,d]])=>({
 id,p:[[0,1],[0,-1],[-d,-1],[-d,1]].map(([v,k])=>move([x,z],a,v,k*w/2)),h:3.47,levels:1
}))

// These signs belong to existing custom models, rather than a second
// building or an invented storefront on the next parcel.
export const terraceSigns={
 'villa-sofia':{p:[-56.06,-518.76],walk:[-52.49,-513.68],width:3.53},
 'terraza-voramar':{p:[8.67,-1692.49],walk:[8.24,-1685.49],width:5.82}
}

// The same offsets place both the furniture and its solid outline. A
// table runs along the wall, leaving a through path on the pavement.
export const seatingDepth=.805
export const seatingWidth=1.69
export function tablePoints(map,row,u){
 const [bi,i,side]=row.wall
 const {p}=map.buildings[bi]||stalls[bi-map.buildings.length]
 const a=p[i],end=p[(i+1)%p.length]
 const a0=yaw(a,end)
 const corner=(k,s)=>move(row.p,a0,side*(u+k*seatingWidth/2),side*(seatingDepth+s*.354))
 return [corner(-1,-1),corner(1,-1),corner(1,1),corner(-1,1)]
}
export function tables(map,items){
 return items.flatMap(row=>row.tables?.map(u=>({p:tablePoints(map,row,u)}))||[])
}
