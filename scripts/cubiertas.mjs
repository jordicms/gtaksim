// Optional offline processing. The compiled game does not contact IGN.
// Obra derivada de PNOA MA · CC BY 4.0 scne.es
import {writeFileSync} from 'node:fs'
import map from '../data/benicassim.json' with {type:'json'}
import {collides,clamp} from '../src/geo.js'
import {padding,roofRecord,sampleStep,roofSheet,worldPoint,planSignature} from '../src/roofPlan.js'
import {photography,eastNorth,encodeSheet} from './ortofotos.mjs'
import {probe,align,match,features,plausible,lum} from './tejados.mjs'
import {gardens} from './jardines.mjs'
import {bakeCoast} from './panorama.mjs'
import tiles from '../assets/pnoa.json' with {type:'json'}

const [dir,...options]=process.argv.slice(2)
if(!dir)throw Error('Indica dónde conservar las ortofotos del PNOA')
const rgb=photography(dir,tiles,options)
const all=map.buildings.map(probe),anchors=all.map(b=>align(b,rgb)).filter(Boolean)
console.log(anchors.length,'anclajes')
const cells=new Map(),rows=Array(all.length).fill(0)
for(const b of all){
 if(!b.sample.length)continue
 b.key=Math.floor(b.e/72)+Math.floor(b.n/72)*1000
 if(!cells.has(b.key))cells.set(b.key,[])
 cells.get(b.key).push(b)
}
const records=[]
for(const b of all){
 const fit=match(b,rgb,anchors)
 if(!fit)continue
 const near=[-1000,0,1000].flatMap(a=>[-1,0,1].flatMap(q=>cells.get(b.key+a+q)||[]))
 const {hip=false,stair=0}=features(b,rgb,near,fit)
 const {w,d}=b.frame
 const width=Math.ceil(w/sampleStep),height=Math.ceil(d/sampleStep)
 rows[b.i]=roofRecord(fit.colour,0,0,hip,stair)
 records.push({b,fit,width,height,hip,stair})
}
const sheet=Buffer.alloc(roofSheet*roofSheet*3,128)
let left=0,top=0,band=0,count=0
for(const {b,fit,width,height,hip,stair} of records.sort((a,b)=>b.height-a.height||b.width-a.width)){
 if(b.area<22||b.frame.d<2.1||b.sample.length<7)continue
 const w=width+padding*2,h=height+padding*2
 if(w>roofSheet||h>roofSheet)continue
 if(left+w>roofSheet){left=0;top+=band;band=0}
 if(top+h>roofSheet)throw Error('Atlas de cubiertas lleno')
 const x0=left+padding,y0=top+padding
 rows[b.i]=roofRecord(fit.colour,x0,y0,hip,stair)
 for(let y=-padding;y<height+padding;y++)for(let x=-padding;x<width+padding;x++){
   const u=clamp(x,0,width-1)+.5,v=clamp(y,0,height-1)+.5
   const pt=worldPoint(b.frame,u*sampleStep,v*sampleStep)
   const [e,n]=eastNorth(pt),p=rgb(e+fit.du,n+fit.dv)
   // Store luminance relative to the measured albedo. Reject trees, water,
   // deep shadows and adjoining volumes visible inside the bounding box.
   let l=128
   if(plausible(p)&&collides(b.p,...pt,.43)&&!b.holes?.some(r=>collides(r,...pt,0))){
     l=clamp(Math.round(128+196*(lum(p)/fit.light-1)),69,190)
   }
   const i=((y0+y)*roofSheet+x0+x)*3
   sheet[i]=sheet[i+1]=sheet[i+2]=l
 }
 left+=w;band=Math.max(band,h);count++
}
const stats={anchors:anchors.length,matched:records.length,panels:count,
 hips:records.filter(r=>r.hip).length,stairs:records.filter(r=>r.stair).length}
const trees=gardens(map,rgb)
stats.trees=trees.length
const output={signature:planSignature(map.buildings),stats,rows,trees}
writeFileSync('data/cubiertas.json',JSON.stringify(output)+'\n')
console.log(stats,'ocupación vertical',top+band)
encodeSheet('assets/cubiertas.webp',sheet,roofSheet,roofSheet,85)
if(!options.includes('--solo-cubiertas'))bakeCoast(map,rgb,records)
