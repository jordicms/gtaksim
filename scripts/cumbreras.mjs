// Optional offline pass over the already checksummed PNOA MA 2024
// files used by cubiertas.mjs. Obra derivada CC BY 4.0 scne.es
import {writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {dist,collides,segment} from '../src/geo.js'
import {floorPoint,worldPoint,roofFrame,planSignature} from '../src/roofPlan.js'
import {probe,align,match,lum,plausible} from './tejados.mjs'
import {photography,eastNorth} from './ortofotos.mjs'
import {fixed} from './familias.mjs'
import {cityBlocks} from '../src/cityBlocks.js'
import {rowStamp} from '../src/roofFamilies.js'
import map from '../data/benicassim.json' with {type:'json'}
import records from '../data/cubiertas.json' with {type:'json'}
import families from '../data/familias.json' with {type:'json'}
import tiles from '../assets/pnoa.json' with {type:'json'}

// Use the original PNOA colour samples. A warm mean alone can describe
// a roof terrace, and a shadow crossing a parapet can look like a ridge.
function observe({frame,p},rgb,fit){
 const {w,d}=frame
 const nx=Math.ceil(w/.524),nz=Math.ceil(d/.524)
 const ring=p.map(v=>floorPoint(frame,...v))
 const points=[]
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
   const x=(i+.5)*w/nx,z=(j+.5)*d/nz
   if(!collides(ring,x,z,0)||ring.some((a,k)=>segment(x,z,a,ring[(k+1)%ring.length]).d<.619))continue
   const [u,v]=eastNorth(worldPoint(frame,x,z))
   const pixel=rgb(u+fit.du,v+fit.dv)
   if(pixel)points.push([x/w,z/d,pixel])
 }
 return evidence(points)
}

// Compare the two sides of the putative ridge at several positions
// along it. A single patch of colour or a chimney is insufficient.
export function evidence(points){
 let clay=0,warm=0,pale=0,light=0,dark=0
 const part=()=>[0,0]
 const rows=()=>Array.from({length:2},()=>Array.from({length:4},()=>[part(),part()]))
 const strips=rows(),slate=rows()
 let n=0
 for(const [x,z,rgb] of points){
   const r=rgb>>>16,g=rgb>>>8&255,b=rgb&255
   const l=lum(rgb)
   if(l<86)dark++
   if(!plausible(rgb))continue
   n++
   const red=r-g>18&&r-b>31&&r>g*1.127
   if(red)warm++
   if(r-g>27&&r-b>44&&r>g*1.17)clay++
   if(Math.abs(r-b)<22&&r-g<10&&l>139)pale++
   light+=l
   for(let axis=0;axis<2;axis++){
     const [u,v]=axis?[z,x]:[x,z]
     if(Math.abs(v-.5)<.065)continue
     const j=Math.min(3,Math.floor(u*4)),k=+(v>.5)
     if(red){const s=strips[axis][j][k];s[0]+=l;s[1]++}
     if(l>112){const s=slate[axis][j][k];s[0]+=l;s[1]++}
   }
 }
 const compare=groups=>{
   const tests=groups.filter(([a,b])=>a[1]>=2&&b[1]>=2).map(([a,b])=>a[0]/a[1]-b[0]/b[1])
   if(tests.length<3)return 0
   const sign=Math.sign(tests.reduce((a,t)=>a+t,0))
   if(tests.filter(n=>n*sign>=6).length<3)return 0
   return sign*Math.round(tests.map(t=>t*sign).sort((a,b)=>a-b)[1])
 }
 const total=points.length||1,average=light/(n||1)
 // Keep only a centroid for each compact light or shadow on a pale
 // roof. It can suggest an accessory if it recurs on adjoining homes.
 const patch=filter=>{
   const spots=points.filter(t=>filter(lum(t[2])-average))
   if(spots.length<4||spots.length>total*.25)return
   const x=mean(spots.map(p=>p[0])),z=mean(spots.map(p=>p[1]))
   if(mean(spots.map(p=>Math.hypot(p[0]-x,p[1]-z)))>.32)return
   return [x,z]
 }
 const marks=pale/total>.515?[patch(d=>d< -42),patch(d=>d>26)]:[]
 return {n,light:average,pale:pale/total,clay:clay/total,warm:warm/total,
   dark:dark/total,valid:n/total,contrast:strips.map(row=>Math.abs(compare(row))),
   neutral:slate.map(compare),marks}
}

function estimate(pic){
 const {n,valid,light,pale,warm,clay,dark,contrast}=pic
 if(n<36||valid<.754||dark>.245)return
 if(pale>.515&&warm<.115&&light>141)return 'terrace'
 if(clay>=.392&&warm>=.573||clay>=.222&&warm>=.53&&Math.max(...contrast)>=11)return 'tile'
 if(clay>.121&&warm>.344&&pale<.278)return 'mixed'
}

const ratio=(a,b)=>Math.min(a,b)/Math.max(a,b)
const gridKey=(x,z)=>Math.floor(x/48)*10000+Math.floor(z/48)
const span=(t,k)=>k?t.frame.d:t.frame.w
const axis=(t,k)=>k?[-t.frame.z,t.frame.x]:[t.frame.x,t.frame.z]
const projection=([x,z],[a,b])=>x*a+z*b
const mean=values=>values.reduce((sum,n)=>sum+n,0)/values.length

// Use previous facade groups to span a gap between two gardens. Away
// from those proven rows only join volumes that are nearly touching.
function rowLinks(list,plans){
 const names=new Map()
 const add=(series)=>{
   if(series.length<2)return
   for(const [i] of series){
     if(!names.has(i))names.set(i,new Set())
     names.get(i).add(series)
   }
 }
 for(const row of plans.pairs)add(row)
 for(const row of plans.rows)add(row[4])
 for(const row of plans.yards)add(row[1])
 const grid=new Map(),edges=[]
 for(const a of list){
   const {x,z,bi,block}=a
   const cell=gridKey(x,z)
   for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
     for(const b of grid.get(cell+10000*dx+dz)||[]){
       if(block.levels!==b.block.levels||Math.abs(block.h-b.block.h)>.35||
          (a.style==='terrace')!==(b.style==='terrace'))continue
       const group=names.has(b.bi)&&[...names.get(b.bi)].some(g=>names.get(bi)?.has(g))
       const line=[x-b.x,z-b.z]
       const k=+(Math.abs(projection(line,axis(a,1)))>Math.abs(projection(line,axis(a,0))))
       const dir=axis(a,k)
       const l=+(Math.abs(projection(dir,axis(b,1)))>.71)
       if(Math.abs(projection(dir,axis(b,l)))<.994||ratio(span(a,k),span(b,l))<.806||
          ratio(span(a,1-k),span(b,1-l))<.867)continue
       const gap=Math.abs(projection(dir,line))-(span(a,k)+span(b,l))*.5
       const shift=Math.abs(projection(axis(a,1-k),line))
       if(gap< -1.02||gap>(group?4.7:.69)||shift>Math.min(1.761,.143*span(a,1-k)))continue
       edges.push({a,b,k,l,weight:(group?0:8)+Math.abs(gap)+shift})
     }
   }
   if(!grid.has(cell))grid.set(cell,[])
   grid.get(cell).push(a)
 }
 // A corner cannot take two intersecting ridges. Choose the most
 // closely aligned neighbour, keeping the axes of a chain consistent.
 for(const {a,b,k,l} of edges.sort((a,b)=>a.weight-b.weight)){
   if(a.axis!=null&&a.axis!==k||b.axis!=null&&b.axis!==l)continue
   a.axis=k;b.axis=l
   a.links.push(b);b.links.push(a)
 }
}

function shapes(block,bi,pic){
 const style=estimate(pic)
 if(!style||style==='terrace'&&block.levels<2)return
 const {p}=block
 const frame=roofFrame(p),{w,d}=frame
 const short=Math.min(w,d),long=Math.max(w,d)
 if(short<4.13||long>29.5||long/short>3.64||p.length<4||p.length>26)return
 const corners=p.map(q=>floorPoint(frame,...q))
 const area=Math.abs(corners.reduce((n,[x,z],i)=>{
   const [u,v]=corners[(i+1)%p.length]
   return n+x*v-z*u
 },0))*.5
 if(area<32||area<.771*w*d||block.levels===1&&area<48)return
 if(style!=='terrace'&&corners.some(([u,v])=>Math.min(u,v,w-u,d-v)>Math.min(1.72,.21*short)))return
 const [x,z]=worldPoint(frame,w/2,d/2)
 return {bi,x,z,block,frame,pic,style,links:[]}
}

// A low wall belongs to the terrace at the boundary, never to the
// middle of a shared deck. Ignore thin scraps and existing buildings.
function partyEdges(buildings){
 const corners=new Map()
 for(const b of buildings)for(const p of b.p){
   const key=p.toString()
   if(!corners.has(key))corners.set(key,[])
   corners.get(key).push(b)
 }
 return ({block:{p,h},block})=>{
   let omit=0
   for(let i=0;i<p.length;i++){
     const a=p[i],b=p[(i+1)%p.length]
     const q=a.map((t,k)=>(t+b[k])/2)
     const linked=v=>corners.get(v.toString()).some(c=>c!==block&&c.h>=h-.27&&collides(c.p,...q,.068))
     if(dist(a,b)<.24||linked(a)||linked(b))omit|=1<<i
   }
   return omit
 }
}

// A pale terrace is the default for neutral colours. Treat it as a
// pitched roof only if the contrast agrees along at least three roofs.
function greyRow(group){
 if(group.length<3)return false
 const first=group[0],normal=axis(first,1-first.axis)
 const values=group.map(t=>t.pic.neutral[t.axis]*Math.sign(projection(normal,axis(t,1-t.axis))))
 return [-1,1].some(s=>values.filter(v=>v*s>=9&&v*s<=39).length>=Math.ceil(group.length*.82))
}

// All members of a run use the same fitting. Keep its position close
// to the actual patch and safely within the measured contour. Omit an
// uncertain placement instead of putting equipment across a party wall.
function equipment(group){
 if(group.length<4)return
 // White service boxes can cast a dark patch of their own.
 const order=mean(group.map(t=>t.pic.light))>187?[1,0]:[0,1]
 for(const k of order){
   const hits=group.filter(t=>t.pic.marks[k])
   if(hits.length<group.length*.67)continue
   const centre=[0,1].map(j=>mean(hits.map(t=>t.pic.marks[k][j])))
   if(mean(hits.map(t=>dist(centre,t.pic.marks[k])))>.241)continue
   for(const t of group){
     const {frame,block}=t,{p}=block
     const spot=t.pic.marks[k]||centre
     const [a,b]=[0,1].map(j=>Math.round((.44*spot[j]+.56*centre[j])*100))
     const point=worldPoint(frame,frame.w*a/100,frame.d*b/100)
     if(!collides(p,...point,0)||p.some((q,i)=>segment(...point,q,p[(i+1)%p.length]).d<1.239))continue
     t.fitting=[k,a,b]
   }
   break
 }
}

export function collections(buildings,observed,records,plans){
 const list=[]
 const omit=partyEdges(buildings)
 for(const [i,photo] of observed){
   const item=shapes(buildings[i],i,photo)
   if(!item)continue
   item.omit=omit(item)
   if(item.omit===(1<<item.block.p.length)-1)continue
   list.push(item)
 }
 rowLinks(list,plans)
 const rows=[],done=new Set()
 for(const first of list){
   if(done.has(first))continue
   const group=[first]
   done.add(first)
   for(const t of group)for(const q of t.links)if(!done.has(q)){
     done.add(q);group.push(q)
   }
   group.sort((a,b)=>a.bi-b.bi)
   if(first.style==='terrace'){
     if(greyRow(group)){
       append('gable',Math.min(143,Math.round(mean(group.map(t=>span(t,1-t.axis)))*10.7)),group,'grey')
     }else{
       equipment(group)
       append('terrace',first.block.levels===2?52:61,group)
     }
     continue
   }
   const direct=group.filter(t=>t.style==='tile')
   if(!direct.length)continue
   if(group.length>1&&direct.length>=group.length*.5){
     const depth=mean(group.map(t=>span(t,1-t.axis)))
     const width=mean(group.map(t=>span(t,t.axis)))
     if(depth<=16.7&&depth<width*2.35){
       append('gable',Math.min(173,Math.round(depth*13.4)),group)
       continue
     }
   }
   for(const t of direct){
     const {frame:{w,d},pic}=t
     // Rafael Gil. The two houses with timber railings share the same
     // low hips (6ag, F1093, F1094), including the porch. F1089 shows
     // the eave returning level over the raised flight, not a gable.
     const gil=({96:[2495317785,64],104:[3557281148,83],106:[2470702479,84]})[t.bi]
     if(gil&&rowStamp([t.bi],buildings,records)===gil[0]){
       t.axis=0
       append('hip',gil[1],[t])
       continue
     }
     // Torre Sant Vicent 32. The orthophoto looks almost evenly lit.
     // The front gable and both eaves can be seen in views 5ap and 5aq.
     if(t.bi===22318&&rowStamp([t.bi],buildings,records)===616105241){
       t.axis=1
       append('gable',154,[t])
       continue
     }
     const [a,b]=pic.contrast
     const known=Math.max(a,b)>=12&&Math.abs(a-b)>5
     t.axis=known?+(b>a):+(d>w)
     const hip=!known&&!t.omit&&Math.max(w,d)<Math.min(w,d)*1.76
     if(!hip&&span(t,1-t.axis)>15.8)t.axis=+(d>w)
     const depth=hip?Math.min(w,d):span(t,1-t.axis)
     if(depth>17.31)continue
     append(hip?'hip':'gable',Math.min(195,Math.round(depth*(hip?16.4:14.1))),[t])
   }
 }
 function append(kind,rise,group,finish){
   const ids=group.map(t=>t.bi)
   const stamp=rowStamp(ids,buildings,records)
   const parts=group.map(t=>[t.bi,kind==='terrace'?t.omit:t.axis,...t.fitting?[t.fitting]:[]])
   rows.push(finish?[kind,rise,stamp,parts,finish]:[kind,rise,stamp,parts])
 }
 return rows.sort((a,b)=>a[3][0][0]-b[3][0][0])
}

function eligible(b,f,blocks){
 const {buildings,fronts,surveyed}=blocks
 if(buildings[f]!==b||surveyed.has(b)||fronts.covers.has(b)||fronts.verandas.has(b)||
   b.h>10.9||b.levels>3||fixed(b))return false
 // A full roof modelled on a signed facade takes precedence over a
 // ridge inferred from colour. Keep terraces and unrelated roof details.
 if(Object.values(fronts.elevations.get(b)||{}).some(f=>f.hip||f.pitch||f.ridge||f.ownRoof))return false
 return !Object.values(fronts.get(b)||{}).some(t=>t.stores||!t.module||t.plate!=null||t.module.type==='salines')
}

export function classify(input,atlas,plans,scan){
 if(planSignature(input.buildings)!==atlas.signature)throw Error('Las plantas no coinciden con la ortofoto')
 const blocks=cityBlocks(input)
 const observed=[]
 for(const [i,b] of input.buildings.entries()){
   const key=atlas.rows[i]
   if(key>>>27||!(key>>>5&2047)||!eligible(b,i,blocks))continue
   const value=scan(i)
   if(value)observed.push([i,value])
 }
 return collections(blocks.buildings,observed,atlas.rows,plans)
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const [dir,...options]=process.argv.slice(2)
 if(!dir)throw Error('Indica la carpeta de ortofotos del PNOA usada para las cubiertas')
 const rgb=photography(dir,tiles,options)
 const all=map.buildings.map(probe),anchors=all.map(b=>align(b,rgb)).filter(Boolean)
 if(anchors.length!==records.stats.anchors)throw Error('Comprueba la procedencia de las ortofotos')
 const rows=classify(map,records,families,i=>{
   const b=all[i],{w,d}=b.frame
   if(b.area<19.1||Math.max(w,d)>45||Math.min(w,d)<3.15)return
   const fit=match(b,rgb,anchors)
   if(!fit||fit.colour!==(records.rows[i]&31))throw Error('Revisa el ajuste de la cubierta '+i)
   return observe(b,rgb,fit)
 })
 const total=kind=>rows.filter(r=>r[0]===kind).flatMap(r=>r[3]).length
 const shared=rows.filter(r=>r[3].length>1)
 writeFileSync('data/cumbreras.json','{"rows":[\n'+rows.map(t=>'  '+JSON.stringify(t)).join(',\n')+'\n]}\n')
 console.log(total('hip')+' a cuatro aguas · '+total('gable')+' a dos aguas · '+total('terrace')+' azoteas')
 console.log(shared.flatMap(r=>r[3]).length+' casas en '+shared.length+' grupos')
}
