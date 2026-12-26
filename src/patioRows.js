import {buildingIndex,dist} from './geo.js'
import {offset,footprint} from './ratlla.js'
import {edgeMark} from './rowHomes.js'

// Streets run along local x. Negative z goes into the plot.
// Footprint, checksum, left boundary, centre and span of the gate.
// A sixth value is the wall colour of a house painted apart from its row.
// Gates are offset to keep the corresponding pool or return clear.
export const patioRows=[
 {site:'cremaller',road:24035207,frame:[-704.06,431.48,1.6228326],end:40.96,homes:[
   [18759,3134771745,-45.62,-41,2.77],
   [18760,1263603780,-35.55,-34.11,1.14],
   [18763,1226285531,-30.94,-29.07,2.4],
   [18766,1172058481,-26.29,-21.03,1.08],
   [18769,1117831431,-20.01,-16.92,1.63],
   [18772,1063604381,-15.04,-13.1,2.28],
   [18775,941874226,-10.08,-2.62,1.04],
   [18781,2681536644,-1.28,6.83,1.06],
   [18782,810302631,8.65,10.43,2.53],
   [18785,756075580,13.74,16.12,1.08],
   [18788,701782481,17.31,22.64,1.22],
   [18791,647555431,23.81,25.39,2.38],
   [18794,610303231,28.82,32.35,1.16],
   [18797,488573076,33.86,36.18,2.98]
 ]},
 {site:'sarasate',road:586081203,frame:[289.59,4050.34,0.0756675],end:36.03,homes:[
   [7905,775296241,-81.11,-75.51,3.01],
   [7901,1896165818,-71.23,-67.12,3.04],
   [7898,3066504165,-64.16,-59.43,2.82],
   [7895,128865983,-57.05,-53.86,2.78],
   [7892,1147288805,-50.11,-46.71,2.91],
   [7891,2301712822,-43.29,-38.06,2.87],
   [7886,3573503204,-36.03,-31.06,2.9],
   [7883,416381627,-29.14,-24.4,2.83],
   [7880,1603365092,-22.23,-17.85,3.01],
   [7877,2775093178,-15.11,-12.97,2.91],
   [7874,3911614180,-8.37,-4.88,3.24],
   [7871,872457143,-1.36,1.18,2.92],
   [7868,1992333541,5.75,9.7,2.94],
   [7867,3791923427,12.35,18.62,1.56],
   [7863,73117667,19.79,22.12,2.89],
   [7860,1514793151,26.9,30.93,2.9]
 ]},
 {site:'delibes',road:24748363,frame:[-304.35,3380.49,-0.1743176],end:62.31,homes:[
   [8622,3049576813,-65.55,-60.46,3.24],
   [8619,3522120625,-52.77,-45.14,2.91],
   [8616,1215918813,-42.21,-39.09,3.09],
   [8614,2470294959,-31.64,-23.9,2.98,'#7d3437'],
   [8611,740754895,-21.45,-18.52,3.13],
   [8606,1947752832,-10.76,-3.23,3.09],
   [8602,4088763078,0.53,2.63,2.9],
   [8598,1321332892,10.14,17.92,3.14],
   [8594,3091078060,21.4,24.3,3.17],
   [8591,593593996,31.56,38.52,3.13],
   [8588,2260895614,41.78,44.82,3.01],
   [8580,582080945,52.19,59.42,3.14]
 ]}
]

const wall=3.94
function rowFits({road,homes},map){
 return map.roads?.some(r=>r.id===road)&&homes.every(([i,stamp])=>{
   const b=map.buildings[i]
   return b&&edgeMark(b,0)===stamp
 })
}
const position=([x,z,a],[u,v])=>[(u-x)*Math.cos(a)-(v-z)*Math.sin(a),(v-z)*Math.cos(a)+(u-x)*Math.sin(a)]
// Each house is a different polygon, including the two mirrored plans.
// Take the ends of its own eaves. Do not straighten the party walls.
export function pitched(p,site,order){
 const xs=p.map(a=>a[0]),zs=p.map(a=>a[1])
 const corner=(x,z)=>{
   let best=Infinity,index
   for(const [j,q] of p.entries()){
     const d=dist(q,[x,z])
     if(d<best){best=d;index=j}
   }
   return index
 }
 const l=Math.min(...xs),r=Math.max(...xs),a=Math.min(...zs),b=Math.max(...zs)
 const ids=[corner(l,a),corner(l,b),corner(r,b),corner(r,a)]
 if(new Set(ids).size<4)return
 const rise=site==='cremaller'?.812:site==='sarasate'?.963:site==='machado'?1.04:site==='turina'?.98:.69
 const solar=site==='cremaller'?[2,3,11].includes(order):site==='sarasate'?order===12:site==='delibes'&&(order===6||order===9)
 return [...ids,rise,...solar?[[0,site==='cremaller'?3:4,2]]:[]]
}
const tones={
 cremaller:['#fcf8ec','#a07b65'],sarasate:['#fff9ed','#c77656'],delibes:['#fffdf9','#c57453']
}

// Map the checked street side only. A house may have an upper return
// and several lower porches. All of them use the same coloured render.
export function patioFinishes(map,buildings,fronts,plans){
 const covers=fronts.covers=new Map()
 const attached=new Map()
 for(const [root,,i] of plans.wings){
   if(!attached.has(root))attached.set(root,[])
   attached.get(root).push(i)
 }
 const treated=new Map()
 for(const row of patioRows){
   if(!rowFits(row,map))continue
   const {site,frame,homes}=row,[plain,roof]=tones[site]
   for(const [order,[owner,,,,,tint=plain]] of homes.entries()){
     const series=new Set([owner])
     for(const i of series)for(const child of attached.get(i)||[])series.add(child)
     for(const i of series){
       const b=buildings[i],faces=fronts.get(b)
       if(!faces||Object.values(faces).some(f=>!f.module||f.stores||f.plate!=null))continue
       const p=b.p.map(q=>position(frame,q)),main=i===owner
       const seriesFinish=fronts.finishes.get(b)
       if(seriesFinish)treated.set(seriesFinish,plain)
       const ridge=main&&pitched(p,site,order)
       covers.set(b,{body:tint,own:tint!==plain,roof,quiet:order%3===1,ridges:ridge?[ridge]:undefined})
       for(const f of Object.values(faces))f.tint=plain
       for(let j=0;j<p.length;j++){
         const a=p[(j+1)%p.length],d=p[j],w=d[0]-a[0]
         if(w<1.73||w<Math.abs(d[1]-a[1])*1.9)continue
         const setback=-(a[1]+d[1])/2
         if(setback>(site==='cremaller'?18.68:site==='sarasate'?16.18:12.81))continue
         // Small alternating steps can split one shutter bay into
         // two walls. The upper opening still sits above the porch.
         if(!faces[j]&&b.levels===2&&site!=='cremaller'&&w<=4.54){
           const module={bays:1,entry:-1,gate:-1,trim:seriesFinish?.seed%4||0,timber:site==='sarasate',
             balcony:false,blocked:1}
           faces[j]={kind:'dwelling',style:'side',seed:edgeMark(b,j),side:-1,house:'white',reach:.17,tint:plain,module}
         }
         const face=faces[j]
         if(!face||face.style!=='side')continue
         const module=face.module
         module.patio=site
         module.order=order
         // A balcony over an existing low roof is part of the upper
         // bay only. It never projects beyond the porch into the path.
         if(site==='delibes'&&b.levels===2&&module.blocked&&w>=4.8)
           module.loggia=order%2?0:module.bays-1
       }
     }
   }
 }
 // Parallel terraces of the same development share their plaster even
 // when the other street has no reference for its garden or eaves.
 for(const [b,f] of fronts.finishes){
   if(!treated.has(f))continue
   f.tint=treated.get(f)
   for(const face of Object.values(fronts.get(b)||{}))face.tint=f.tint
 }
 // Continue that coat onto the blind side's porch as well.
 for(const [owner,,i] of plans.wings){
   const b=buildings[i],parent=buildings[owner]
   if(!treated.has(fronts.finishes.get(parent))&&!covers.has(parent))continue
   const tint=fronts.finishes.get(parent)?.tint||covers.get(parent).body
   for(const face of Object.values(fronts.get(b)||{}))face.tint=tint
 }
 // The shared finish stays as it is: only the walls of that house change.
 for(const [b,{own,body}] of covers)if(own)for(const face of Object.values(fronts.get(b)||{}))face.own=body
}

export function terracedPlots(map,obstacles=[],parked=[]){
 const plots=[],reserved=[],fields=[]
 for(const row of patioRows){
   if(!rowFits(row,map))continue
   const {site,frame,homes}=row
   verge(row,obstacles,parked,fields,reserved)
   for(const [order,[index,seed,l,entrance,width]] of homes.entries()){
     const r=homes[order+1]?.[2]??row.end,w=r-l,mid=(l+r)/2
     const p=offset(frame,mid,-wall)
     const point=(u,v)=>offset(p,u,v).slice(0,2)
     const depth=(site==='cremaller'?16.35:site==='sarasate'?12.93:order<6?10.76:9.53)-wall
     const left=point(-w/2,0),right=point(w/2,0),gate=entrance-mid
     const drive=index===7891?4.75:index===8614?5.27:depth
     const plot=[point(-w/2,-depth-.67),point(w/2,-depth-.67),right,left]
     const fence=footprint(p,w,.28),dividers=[]
     obstacles.push({p:fence,patio:'front'})
     for(const sign of order===0?[-1,1]:[1]){
       const u=sign*w/2
       // A solar with a projecting garden room stops the return early.
       const d=site==='sarasate'&&order===5?4.7:site==='delibes'&&order===9?4.08:
         site==='delibes'&&(order===2||order===3)?5.15:depth
       const side=footprint(offset(p,u,-d/2),.158,d)
       obstacles.push({p:side,patio:'side'})
       dividers.push({u,d})
     }
     plots.push({courts:true,site,index,order,seed,gate,width,w,depth,drive,p,left,right,point,fence,dividers,
       x:p[0],z:p[1]})
     reserved.push({p:plot})
     fields.push([site==='delibes'&&order%3===0?'patio':'lawn',plot])
   }
 }
 return {plots,fields,reserved:buildingIndex(reserved)}
}

// The open side of each street leaves a dirt shoulder beside the field.
// Keep the full road and footpath clear, including the car doors.
function verge({site,frame},obstacles,parked,fields,reserved){
 if(site==='cremaller')return
 const one=site==='delibes',z=one?5.173:4.232
 const left=one?-64.28:-89.89,right=one?49.38:36.91
 const pt=(u,v)=>offset(frame,u,v).slice(0,2)
 const edge=one?3.758:2.16
 const apron=[pt(left,edge),pt(right,edge),pt(right,z+1.269),pt(right-16.2,z+1.956),
   pt(right-29.636,z+1.541),pt(4.2,z+2.238),pt(-11.56,z+1.526),pt(-31.23,z+2.041),
   pt(left+12.57,z+1.463),pt(left,z+1.845)]
 fields.push(['verge',apron])
 reserved.push({p:apron})
 // Stagger the edge of the uncultivated plot. A single rectangle
 // would paint over the driveways at both ends of Delibes.
 const field=[...apron.slice(2),pt(left+5.25,17.832),pt(left+21.74,24.313),pt(-11.63,21.29),
   pt(.427,26.437),pt(right-14.414,22.53),pt(right-5.8,14.538)]
 fields.push([one?'grassland':'grass',field])
 const cars=one?[[-50.83,.56],[-24.17,.348],[14.01,.231],[42.01,.702]]:
   [[-73.2,.926],[-55.5,.58],[-43.7,.484],[-12.56,.218],[6.36,.63],[22.87,.331]]
 for(const [j,[x,seed]] of cars.entries()){
   const p=offset(frame,x,z+[.132,-.023,.098,-.144][j%4])
   // El último de Delibes mira al otro lado: tiene delante la tapia de la 3395.
   const a=((one?j<3:j%2===0)?1:-1)*Math.PI/2-p[2]
   parked.push({p:p.slice(0,2),a,seed,parked:true,v:0,patio:site})
   obstacles.push({p:footprint(p,4.49,1.91),parked:true,patio:'car'})
 }
}
