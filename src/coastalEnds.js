// The return walls behind Sant Roc and on les Barraques were checked
// from the adjoining street. Bind each to a complete surveyed tower,
// including the recessed volume and the staircase in the next sector.
import {ShapeUtils,Vector2} from 'three'
import {dist} from './geo.js'
import {stripedCanopy} from './rowHomes.js'

// Mint and sand follow the 2017 cadastral photographs of both plots. Sant Roc
// keeps its white slabs; on les Barraques parapets and arches share the sand.
const ivory='#fffdf2',jade='#2b5546',mint='#a9cba8',steel='#817d73'
const sand='#d8cbb4',rim='#e6dcc8'
const slabOf=site=>site==='barraques'?rim:ivory
const roc={
 15690:{bands:[11]},
 15692:{corner:[0,1]},
 15693:{bands:[0,2,3,4,5,6,7,8,10,24,26,27,28,29,30,31,32,33,34,36]},
 15695:{corner:[2,3]},
 15696:{corner:[0,1,2]},
 15697:{corner:[0,1,2]}
}
const barraques={
 15721:{corner:[0,1,2,3,4,5,6]},15724:{corner:[0,1,2,3,4,5]},
 15728:{corner:[0,1,2,3,4,5]},15734:{corner:[1,2,3,4,5,6]},
 15722:{returns:[13,17],bands:[0,9,14,16]},
 15729:{returns:[11,15],bands:[1,9,12,14]}
}
const sites={
 '2a9bd1ff-b45c38a2':{site:'roc',tint:mint,datum:[-363.4,1638.9],ends:roc},
 'd6b9fa3b-de147e44':{site:'barraques',tint:sand,datum:[-269.5,1658.5],ends:barraques},
 'b6ac4e3d-de147e44':{site:'barraques',tint:sand,datum:[-264.3,1614.8],ends:barraques}
}
export const checkedTower=signature=>sites[signature]

export function parapetRails(front,site,left,end,y,far){
 if(site==='roc'){
   front(jade,left,end,y+.096,y+.153,.049)
   front(jade,left,end,y+1.018,y+1.086,.049)
   if(!far){
     const n=Math.max(2,Math.ceil((end-left)/.158))
     for(let j=0;j<n;j++){
       const u=left+(end-left)*(j+.5)/n
       front(jade,u-.012,u+.012,y+.151,y+1.019,.05)
     }
   }
 }else{
   front(rim,left,end,y,y+.703)
   front(steel,left,end,y+1.016,y+1.072,.053)
   if(!far){
     for(const h of [.756,.893])front(steel,left,end,y+h,y+h+.038,.053)
     const n=Math.ceil((end-left)/1.854)
     for(let j=1;j<n;j++){
       const u=left+(end-left)*j/n
       front(steel,u-.022,u+.022,y+.698,y+1.019,.054)
     }
   }
 }
}

// Model both the curved and the L-shaped corner slabs on their exact
// footprint. Never span the notch with a rectangle or bury a window.
function slab(surface,{p,h,levels,base},far){
 const faces=ShapeUtils.triangulateShape(p.map(([x,z])=>new Vector2(x,z)),[])
 const at=(i,y)=>[p[i][0],y+base,p[i][1]]
 const blank=[[0,0],[0,0],[0,0]]
 for(let k=1;k<=levels;k++){
   const y=k*h/levels
   for(const [a,b,c]of faces){
     if(k<levels)surface.tri(at(a,y),at(c,y),at(b,y),'#e4d7bf',blank)
     if(!far||k===1)surface.tri(at(a,y-.166),at(b,y-.166),at(c,y-.166),'#cbbfac',blank)
   }
 }
}

function edge({p,base},i){
 const a=p[i],b=p[(i+1)%p.length],w=dist(a,b)
 const x=(b[0]-a[0])/w,z=(b[1]-a[1])/w
 const pt=(u,y,v=0)=>[a[0]+u*x-v*z,base+y,a[1]+u*z+v*x]
 return {pt,w,yaw:-Math.atan2(z,x)}
}

function enclosed(k,salt){
 return (k*11+salt)%7<2
}

export function endWall(surface,block,i,far,outside){
 const {returns,bands,corner,salt}=block.endWall
 if(!corner&&!bands?.includes(i))return false
 const {site,tint}=block.family
 const {w,pt}=edge(block,i),{h,levels}=block
 const step=h/levels
 const front=(c,l,r,y,t,v=0)=>surface.quad(pt(l,y,v),pt(l,t,v),pt(r,t,v),pt(r,y,v),c,0,0)
 if(corner){
   if(i===0)slab(surface,block,far)
   if(!corner.includes(i))return true
   front(tint,0,w,0,step-.166)
   for(let k=1;k<=levels;k++){
     const y=k*step
     front(slabOf(site),0,w,y-.166,y)
     if(k===levels)break
     parapetRails(front,site,0,w,y,far)
     if(site==='roc'&&enclosed(k,salt)){
       front('#758c90',0,w,y+.111,y+step-.166,.087)
       if(!far)front(ivory,0,w,y+1.101,y+1.162,.071)
     }
   }
   return true
 }
 outside(surface,pt(0,0),pt(w,0),pt(w,h),pt(0,h),tint,far?Math.round(w/3.15):0,far?levels:0)
 if(!returns)for(let k=1;k<=levels;k++)front(slabOf(site),0,w,k*step-.178,k*step,-.027)
 return true
}

// Contemporary light render, dark green ironwork and short fabric
// hoods. A partly lowered blind covers the pane, never the outer trim.
export function endTrim(writer,block){
 const {bands,corner,salt}=block.endWall
 const {site}=block.family
 const step=block.h/block.levels
 for(const i of corner??bands){
   const {pt,w,yaw}=edge(block,i)
   const box=(c,u,y,v,a,b,d,pitch=0)=>writer.block(c,...pt(u,y,-v),a,b,d,yaw,-pitch)
   if(corner){
     for(let k=1;k<block.levels;k++){
       if(site!=='roc'||!enclosed(k,salt))continue
       const n=Math.ceil(w/.806)
       for(let j=0;j<n;j++)box(ivory,w*(j+.5)/n,(k+.5)*step,-.064,.049,step-.16,.062)
     }
     if(site==='roc'&&w>2.5)box(mint,.153,block.h*.5+step*.5,-.136,.186,block.h-step,.197)
     continue
   }
   if(w<2.1)continue
   const bays=Math.round(w/3.15)
   const size=Math.min(1.403,w/bays-.568)
   for(let j=0;j<bays;j++)for(let k=0;k<block.levels;k++){
     const x=w*(j+.5)/bays,y=step*k
     const key=(salt+i*7+k*19+j*3)%17
     const head=y+2.408,sill=y+.949
     const shade=key%5===1?1.459:key%7===2?1.068:key%3===0?.34:.084
     box('#bea886',x,(head+sill)/2,.048,size+.088,head-sill+.126,.124)
     if(shade<1.453){
       box(key%2?'#58727a':'#779390',x,(head+sill)/2,.11,size,head-sill,.024)
       box(ivory,x,(head+sill)/2,.135,.048,head-sill,.056)
     }
     box('#ede9d8',x,head-shade*.5,.162,size,shade,.049)
     box(ivory,x,sill-.022,.106,size+.198,.084,.257)
     if(site==='roc'&&k>0&&k<block.levels-1&&key<3&&w>4.5){
       stripedCanopy((c,x,y,z,...dim)=>box(c,x,y,z+.155,...dim),x,size+.226,head+.104,'#917452',.79)
     }
   }
 }
}

// The top storey of the sand blocks has a pair of arched openings.
// The wall's base may be several metres above zero. Project the top
// edge with the same local datum as the arch to keep its opening clear.
export function archedOpening(tops,pt,l,r,spring,crown,top,far){
 const n=far?6:14,lintel=pt(l,top,0)[1]
 const at=(i,v)=>{
   const a=Math.PI*i/n
   return pt(l+(r-l)*(.5-.5*Math.cos(a)),spring+(crown-spring)*Math.sin(a),v)
 }
 for(let i=0;i<n;i++){
   const a=at(i,0),b=at(i+1,0)
   tops.quad(a,[a[0],lintel,a[2]],[b[0],lintel,b[2]],b,rim,0,0)
   if(!far)tops.quad(a,b,at(i+1,.159),at(i,.159),'#ddcfb6',0,0)
 }
}
