// Obra derivada de PNOA MA · CC BY 4.0 scne.es
// Only save material classes. Do not copy cars, shadows or roofs to the
// ground. Long edges of the cadastral lot set the axes of the paving.
import {writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {laneWidth} from '../src/streets.js'
import {terrainBed} from '../src/terrain.js'
import {storefrontView} from '../src/shopPaths.js'
import {collides,dist,lineX,buildingIndex} from '../src/geo.js'
import {worldPoint,floorPoint,roofFrame} from '../src/roofPlan.js'
import {gardenKey,finishes,terraceOutline} from '../src/outdoorFloors.js'
import {photography,eastNorth} from './ortofotos.mjs'
import {inlandPlan} from '../src/survey.js'
import {protectedLand} from '../src/landReservations.js'
import map from '../data/benicassim.json' with {type:'json'}
import tiles from '../assets/pnoa.json' with {type:'json'}

// Return -1 where reflections, trees in deep shadow, open water or
// saturated white pixels leave too little information about the surface.
export function paving(pixel){
 const r=pixel>>16,g=pixel>>8&255,b=pixel&255
 const v=.28*r+.56*g+.16*b
 if(v<39||v>238||b>g+11||r+g<2*b-11||g>r+11&&b>=g-14)return -1
 if(g-b>7&&g>=r-1&&g-b>g*.083||g>=r+6&&g>b+2)return 0
 if(v<79)return -1
 if(r>g+13&&r>b+21&&g>b+3)return 2
 if(v>161&&r>=g-6)return 3
 if(r-b>=13&&r>=g-1)return 1
 return 4
}
const counts=()=>finishes.map(()=>0)
const maxIndex=a=>a.indexOf(Math.max(...a))
const sum=a=>a.reduce((n,x)=>n+x,0)
const mean=p=>[0,1].map(k=>p.reduce((n,t)=>n+t[k],0)/p.length)

// Mask cadastral outlines before sampling. Work on one rotated plot
// at a time, never allocate a fine grid for the whole town.
function cover(mask,w,h,frame,p,value){
 const poly=p.map(([x,z])=>{
   const [u,v]=floorPoint(frame,x,z)
   return [u*w/frame.w-.5,v*h/frame.d-.5]
 })
 const top=Math.max(0,Math.ceil(Math.min(...poly.map(a=>a[1]))))
 const bottom=Math.min(h,Math.ceil(Math.max(...poly.map(a=>a[1]))))
 for(let i=top;i<bottom;i++){
   const ends=[]
   for(let j=0;j<poly.length;j++){
     const a=poly[j],b=poly[(j+1)%poly.length]
     if((a[1]>i)!==(b[1]>i))ends.push(a[0]+(b[0]-a[0])*(i-a[1])/(b[1]-a[1]))
   }
   ends.sort((a,b)=>a-b)
   for(let j=0;j+1<ends.length;j+=2){
     const u=Math.max(0,Math.ceil(ends[j])),v=Math.min(w,Math.ceil(ends[j+1]))
     if(v>u)mask.fill(value,i*w+u,i*w+v)
   }
 }
}

export function evidence(p,shapes,photo){
 const frame=roofFrame(p)
 if(frame.d<2.8||frame.w<2.8)return
 const n=Math.ceil(frame.w/1.95),m=Math.ceil(frame.d/1.95),w=n*3,h=m*3
 const mask=new Uint8Array(w*h)
 cover(mask,w,h,frame,p,1)
 for(const q of shapes)cover(mask,w,h,frame,q,0)
 const cells=Array.from({length:n*m},counts)
 const global=counts()
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   if(!mask[j*w+i])continue
   const c=paving(photo(...worldPoint(frame,(i+.5)*frame.w/w,(j+.5)*frame.d/h)))
   if(c<0)continue
   global[c]++
   cells[Math.floor(j/3)*n+Math.floor(i/3)][c]++
 }
 if(sum(global)<35)return
 return {cells,frame,n,m,global}
}

// Subdivide into a small number of contiguous rectangular areas. A
// reduction in Gini impurity must justify both ends of a new seam.
// Empty cells (including the inside of a building) have no vote.
function purity(a){
 const total=sum(a)
 return total?a.reduce((s,n)=>s+n*n,0)/total:0
}

export function subdivide({cells,global,n,m}){
 const base=maxIndex(global),panels=[]
 function cut(u,v,w,h,depth,parent){
   const value=purity(parent),count=sum(parent),finish=maxIndex(parent)
   let best=Math.max(11.9,1.14*Math.sqrt(count))
   let split
   if(depth<5&&count>46){
     for(const vertical of [true,false]){
       const left=counts(),right=parent.slice()
       const parts=vertical?w:h,length=vertical?h:w
       for(let at=1;at<parts;at++){
         for(let j=0;j<length;j++){
           const a=cells[(v+(vertical?j:at-1))*n+u+(vertical?at-1:j)]
           for(let k=0;k<a.length;k++){left[k]+=a[k];right[k]-=a[k]}
         }
         if(sum(left)<19||sum(right)<19)continue
         const gain=purity(left)+purity(right)-value-.38*length
         if(gain>best){
           best=gain
           split={vertical,at,a:left.slice(),b:right.slice()}
         }
       }
     }
   }
   if(!split){
     if(finish!==base)panels.push(finish,u,v,w,h)
     return
   }
   const {vertical,at,a,b}=split
   if(vertical){
     cut(u,v,at,h,depth+1,a);cut(u+at,v,w-at,h,depth+1,b)
   }else{
     cut(u,v,w,at,depth+1,a);cut(u,v+at,w,h-at,depth+1,b)
   }
 }
 cut(0,0,n,m,0,global)
 return {base,panels}
}

function margins(p,photo){
 // Read several bands beyond the water, independently of the shape
 // of the basin. A lawn tight against the coping needs a narrow border.
 const cx=mean(p),votes=counts(),bands=[[0,0],[0,0],[0,0]]
 let width=0
 for(let j=0;j<p.length;j++){
   const a=p[j],b=p[(j+1)%p.length],length=dist(a,b)
   if(length<.35)continue
   const x=(b[0]-a[0])/length,z=(b[1]-a[1])/length
   const sign=((cx[0]-a[0])*z-(cx[1]-a[1])*x)>0?-1:1
   const steps=Math.ceil(length/.87)
   for(let i=0;i<steps;i++){
     const along=length*(i+.5)/steps
     for(const [k,d]of [.66,1.24,2.1].entries()){
       const mark=paving(photo(a[0]+x*along+sign*z*d,a[1]+z*along-sign*x*d))
       if(mark<0)continue
       bands[k][mark===0?0:1]++
       if(k<2)votes[mark]++
     }
   }
 }
 for(const [k,[grass,hard]] of bands.entries()){
   if(hard<5||hard<(hard+grass)*.67)break
   width=[9,14,19][k]
 }
 votes[0]=0
 const c=sum(votes)?maxIndex(votes):3
 return [width||6,c===4?1:c]
}

function spatial(input){
 const grid=new Map()
 function each(p,fn){
   const xs=p.map(a=>a[0]),zs=p.map(a=>a[1])
   const [x0,z0,x1,z1]=[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)].map(x=>Math.floor(x/26))
   for(let i=x0;i<=x1;i++)for(let j=z0;j<=z1;j++)fn(i*10000+j)
 }
 for(const p of [...input.buildings.map(b=>b.p),...input.pools]){
   each(p,k=>{
     if(!grid.has(k))grid.set(k,[])
     grid.get(k).push(p)
   })
 }
 return p=>{
   const set=new Set()
   each(p,k=>{for(const t of grid.get(k)||[])set.add(t)})
   return [...set]
 }
}


// Test both lips of a raised deck against the actual triangulated ground,
// including the six-metre grid between height samples. Keep public routes
// and steep sites clear. The pool itself retains its original waterline.
export function terraceFit(input,inside,skip){
 const {obstacles,setbacks,gardens,height}=inside
 const clearances=[...input.walls,...input.borders,...input.tracks].flatMap(([,line])=>
   line.slice(1).map((b,i)=>({p:[line[i],b]})))
 const solid=buildingIndex([...input.buildings,...obstacles,...clearances])
 const water=buildingIndex(input.pools.map(p=>({p})))
 const streets=new Map()
 for(const r of input.roads){
   const half=(r.walk?r.w:laneWidth(r))*.5||.46
   const margin=Math.ceil(half*2)/2+(r.walk?.6:1.55)
   if(!streets.has(margin))streets.set(margin,[])
   const runs=streets.get(margin)
   for(let i=1;i<r.p.length;i++)runs.push({p:[r.p[i-1],r.p[i]]})
 }
 const ways=[...streets].map(([d,list])=>[d,buildingIndex(list)])
 const pt=(x,z)=>[x,height(x,z)-.23,z],bed=q=>terrainBed(...q,pt,height.corridor)
 return (p,ring,width)=>{
   const outer=terraceOutline(ring,width)
   if(!outer||outer.some(q=>!collides(p,...q,0)))return false
   const edge=terraceOutline(ring,.195)
   let hi=-Infinity,lo=Infinity,top=-Infinity
   for(let i=0;i<ring.length;i++){
     const a=outer[i],b=outer[(i+1)%ring.length],n=Math.ceil(dist(a,b)/.68)
     const c=edge[i],d=edge[(i+1)%ring.length]
     for(let j=0;j<n;j++){
       const t=j/n
       const q=[0,1].map(k=>a[k]+(b[k]-a[k])*t)
       if(!collides(p,...q,0)||skip(...q)||solid(...q,.41)||water(...q,.36)||
         storefrontView(...q,.78)||gardens.reserved(...q,.42)||setbacks.reserved(...q,.42)||
         ways.some(([r,road])=>road(...q,r)))return false
       const h=bed(q)
       const e=bed([0,1].map(k=>c[k]+(d[k]-c[k])*t))
       hi=Math.max(hi,h,e);lo=Math.min(lo,h,e)
       top=Math.max(top,e)
     }
   }
   return hi-lo<.44&&hi-top<.068
 }
}


function bounds(p){
 const xs=p.map(a=>a[0]),zs=p.map(a=>a[1])
 return [Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]
}
// Both decks have convex outlines. Test the normal to each edge, not
// just the corners, because two long opposing edges can also intersect.
export function separated(a,b){
 for(const ring of [a,b])for(let i=0;i<ring.length;i++){
   const p=ring[i],q=ring[(i+1)%ring.length],nx=q[1]-p[1],nz=p[0]-q[0]
   const project=v=>v[0]*nx+v[1]*nz
   const x=a.map(project),y=b.map(project)
   if(Math.min(...x)>Math.max(...y)||Math.min(...y)>Math.max(...x))return true
 }
 return false
}

// Adjacent or children's pools often share a terrace. Leave a strip of
// the underlying paving between their two levels, even on a flat site.
function reconcile(rows,input,fits){
 const list=[]
 for(const [id,,,,,water]of rows)for(const info of water)if(info[3]){
   const p=input.yards[id][1],ring=input.pools[info[0]]
   const outer=terraceOutline(ring,info[1]/10)
   list.push({p,ring,info,outer,box:bounds(outer)})
 }
 function narrow(t){
   for(const width of [14,9,7,6,5])if(width<t.info[1]&&fits(t.p,t.ring,width/10)){
     t.info[1]=width
     t.outer=terraceOutline(t.ring,width/10)
     return
   }
   t.info.length=3
   t.outer=null
 }
 list.sort((a,b)=>a.box[0]-b.box[0])
 for(let i=0;i<list.length;i++){
   const a=list[i]
   for(let j=i+1;j<list.length;j++){
     const b=list[j]
     if(a.box[2]<b.box[0])break
     if(a.box[1]>b.box[3]||b.box[1]>a.box[3])continue
     while(a.outer&&b.outer&&!separated(a.outer,b.outer)){
       narrow(a.info[1]>b.info[1]?a:b)
     }
   }
 }
}

export function infer(input,photo,skip=()=>false,fits=()=>false){
 const shapes=spatial(input)
 const water=new Map(input.pools.map((p,i)=>[p,i])),assigned=new Set(),rows=[]
 for(const [index,[kind,p]]of input.yards.entries()){
   const mid=mean(p)
   if(mid[0]>lineX(input.shore,mid[1])-48||skip(...mid))continue
   const near=shapes(p),report=evidence(p,near,photo)
   if(!report)continue
   const {base,panels}=subdivide(report),basins=[]
   for(const ring of near){
     if(!water.has(ring)||assigned.has(ring)||skip(...mean(ring)))continue
     if(!ring.every(q=>collides(p,...q,.16)))continue
     assigned.add(ring)
     const [width,colour]=margins(ring,photo)
     const info=[water.get(ring),width,colour]
     // A narrower apron can still fit a tight or slightly sloping garden.
     for(const span of [19,14,9,6])if(span<=width&&fits(p,ring,span/10)){
       info[1]=span;info.push(1);break
     }
     basins.push(info)
   }
   if(!panels.length&&!basins.length&&base===(kind==='lawn'?0:1))continue
   rows.push([index,base,report.n,report.m,panels,basins])
 }
 reconcile(rows,input,fits)
 return {signature:gardenKey(input),rows}
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const [dir,...options]=process.argv.slice(2)
 if(!dir)throw Error('Indica la carpeta de ortofotos del PNOA')
 const inland=inlandPlan(map)
 const reserve=protectedLand({...map,inland})
 const rgb=photography(dir,tiles,options)
 const sheet=infer(map,(x,z)=>rgb(...eastNorth([x,z])),reserve,terraceFit(map,inland,reserve))
 writeFileSync('data/solados.json','{"signature":"'+sheet.signature+'","rows":[\n'+sheet.rows.map(row=>'  '+JSON.stringify(row)).join(',\n')+'\n]}\n')
 console.log(sheet.rows.length+' parcelas · '+sheet.rows.reduce((n,q)=>n+q[4].length/5,0)+' paños · '+sheet.rows.reduce((n,q)=>n+q[5].length,0)+' piscinas · '+sheet.rows.flatMap(q=>q[5]).filter(t=>t[3]).length+' terrazas elevadas')
}
