import {special,summitBlock} from './visits.js'
import {cladding,joinery} from './fronts.js'
import {ShapeUtils,Vector2,Color} from 'three'
import {random,dist,buildingIndex} from './geo.js'
import {Surface,box} from './art.js'
import {avenue} from './avenue.js'

const wall=['#fff5dc','#f9e3bb','#ffd4b0','#fffbf6','#efb496','#faf6ed','#eddbb8']
const roof=['#e4d6c6','#d78c64','#d2beb1','#ece4d3']
const vectors=ring=>ring.map(a=>new Vector2(...a))
function pack(surface){
 if(!surface.p.length)return null
 const {attributes}=surface.geometry()
 return Object.fromEntries(Object.entries(attributes).map(([k,a])=>[k,a.array]))
}

// Both the synchronous fallback and the worker generate the same watertight roof outlines.
export function shell({group,seed}){
 const r=random(seed),skin=new Surface(),tops=new Surface(),town=new Surface()
 for(const {p,h,base,holes=[],fronts} of group){
   const tint=wall[Math.floor(r()*wall.length)],top=base+h,rings=[p,...holes]
   for(const ring of rings)for(let i=0;i<ring.length;i++){
     const a=ring[i],b=ring[(i+1)%ring.length],len=dist(a,b)
     if(len<.02)continue
     const at=(pt,y)=>[pt[0],y,pt[1]]
     const front=ring===p&&fronts?.[i],bottom=front?.bottom??base
     if(front)cladding(town,front,a,b,bottom,front.lintel??top)
     else if(len>1.8)skin.quad(at(a,base),at(b,base),at(b,top),at(a,top),tint,Math.max(.5,Math.round(len/3.3)/2),Math.round(h/3.1))
     else tops.quad(at(a,base),at(b,base),at(b,top),at(a,top),tint)
     tops.quad(at(a,base-3),at(b,base-3),at(b,bottom),at(a,bottom),tint)
   }
   const shade=roof[Math.floor(r()*roof.length)]
   const verts=rings.flat().map(([x,z])=>[x,top,z])
   for(const [i,j,k] of ShapeUtils.triangulateShape(vectors(p),holes.map(vectors)))tops.tri(verts[i],verts[j],verts[k],shade)
 }
 return {skin:pack(skin),tops:pack(tops),town:pack(town)}
}

// Instance records: primitive, packed colour, centre, scale and three Euler angles.
// One shared representation for web assets, worker and standalone HTML.
export const STRIDE=11
export function details({group,seed}){
 const result=[],color=new Color(),hit=buildingIndex(group)
 const writer={
   add(shape,c,x,y,z,w,h,d,ry=0,rx=0,rz=0){
     result.push(shape===box?0:1,color.set(c).getHex(),x,y,z,w,h,d,ry,rx,rz)
   },
   block(...args){this.add(box,...args)}
 }
 const front=avenue(null,null,{Balcon:true},random(seed),writer)
 for(const {p,h,base,coastal,fronts} of group){
   let cornice=0
   for(let i=0;i<p.length;i++){
     const a=p[i],b=p[(i+1)%p.length],len=dist(a,b)
     const face=fronts?.[i]
     if(face){
       joinery(writer,face,a,b,face.bottom,(face.lintel??base+h)-face.bottom)
       continue
     }
     if(a[1]>398&&a[1]<1060&&Math.abs(a[0]+156)<66){
       front.facade(a,b,len,base,h,hit)
       continue
     }
     if(len<5||len>55||h<3)continue
     const dx=(b[0]-a[0])/len,dz=(b[1]-a[1])/len,mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2
     const dir=hit(mx+dz*.7,mz-dx*.7,.1)?-1:1
     if(hit(mx+dz*dir,mz-dx*dir,.17))continue
     const rot=-Math.atan2(dz,dx)
     // Entrances and shade are restricted to long, exposed walls. The same
     // seed drives both precomputed assets and the local worker.
     const town=mx< -685&&mx> -1430&&mz> -730&&mz<265
     const phase=Math.abs(Math.floor(mx*37+mz*79))
     const trim=['#367374','#a9533c','#365567','#4a634f','#c38943'][phase%5]
     const panel=(c,t,offset,y,w,h,d,tilt=0)=>writer.block(c,mx+dx*t+dir*dz*offset,base+y,mz+dz*t-dir*dx*offset,w,h,d,rot,tilt*-dir)
     if(len>5.7&&len<34&&cornice<2){
       const x=-(len*.5)+1.85
       panel('#f6e5c4',x,.04,1.37,2.4,2.74,.17)
       panel(trim,x,.159,1.31,1.64,2.58,.11)
       panel('#253f48',x,.233,1.56,1.37,1.89,.06)
       panel('#d6b780',x,.285,1.26,.051,2.53,.042)
       panel('#f7ecd5',x,.37,2.76,2.5,.123,.81)
       if(town&&len>7.5&&phase%4!==0){
         const w=len-4.1
         panel('#e6d7bf',1.72,.079,1.47,w+.26,2.97,.23)
         panel('#304d52',1.72,.22,1.35,w,2.24,.099)
         for(let q=1;q<w;q+=1.36)panel('#b6a681',1.72-w/2+q,.29,1.35,.065,2.3,.077)
         panel(trim,1.72,.75,2.72,w+.19,.097,1.54,.29)
         panel(trim,1.72,1.46,2.43,w+.19,.23,.06)
         panel('#f4ddbb',1.72,1.51,2.36,w+.2,.042,.034)
       }else if(len>8&&h<10&&phase%3===0){
         panel('#8c8f89',1.77,.16,1.25,3.54,2.52,.13)
         for(let q=1;q<9;q++)panel('#a8aba5',1.77,.24,q*.27,3.51,.036,.036)
       }
       if(town&&h>5&&len<19){
          for(let q=3.12;q<h-1;q+=3.1){
            panel('#e6d7bf',0,.33,q,len*.83,.143,.79)
            panel('#294a49',0,.72,q+.55,len*.82,.79,.055)
            panel('#e4d8c5',0,.72,q+.99,len*.84,.062,.083)
            if(phase%2)panel(trim,0,.56,q+2.35,len*.78,.07,1.15,.42)
          }
       }
     }
     if(coastal&&h>12&&dir*dz>.38){
       const x=mx+dir*dz*.47,z=mz-dir*dx*.47
       for(let y=3.1;y<h-.1;y+=3.1){
         writer.block('#fffaeb',x,base+y,z,len,.18,1.13,rot)
         writer.block('#85a7ac',x+dir*dz*.52,base+y+.5,z-dir*dx*.52,len,.78,.055,rot)
         if((phase+Math.round(y/3.1))%3===0)panel(trim,len*.19,.73,y+2.27,len*.42,.08,1.6,.33)
       }
     }else if(cornice++<2){
       if(h>6&&len>8){
         writer.block('#d4bda2',mx,base+h+.21,mz,len,.39,.19,rot)
         writer.block('#fff1de',mx,base+h+.44,mz,len+.03,.075,.256,rot)
       }
       writer.block('#fff1dd',mx,base+h,mz,len+.12,.19,.52,rot)
       writer.block('#ccae8c',mx,base+.27,mz,len,.54,.22,rot)
     }
   }
 }
 return new Float32Array(result)
}
export function recipe(group,cx,cz,height,edge,survey){
 const buildings=group.filter(b=>!special(b)&&!summitBlock(b)).map(b=>{
   const {p,h,holes}=b,base=height(...p[0])
   const block={p,h,holes,base,coastal:p[0][0]>edge(p[0][1])-250}
   const fronts=survey?.get(b)
   if(fronts){
     block.fronts={}
     for(const [i,face] of Object.entries(fronts)){
       const a=p[i],end=p[(Number(i)+1)%p.length]
       const floor=height((a[0]+end[0])*.5,(a[1]+end[1])*.5)-.08
       const school=face.style==='school'
       const bottom=school?floor:Math.min(floor,base+h-2.7)
       const lintel=school?Math.max(base+h,bottom+(a[0]===-1443.5?6.35:3.3)):undefined
       block.fronts[i]={...face,bottom,lintel,levels:b.levels}
     }
   }
   return block
 })
 return {seed:(cx*13841+cz*9427+517)>>>0,group:buildings}
}

// A single, untextured mesh for the skyline. Keep the true plan and courtyards.
// Merge the foundation with the elevation to save a quad per edge.
export function skyline({group,seed}){
 const r=random(seed),far=new Surface()
 for(const {p,h,base,holes=[]} of group){
   const tint=wall[Math.floor(r()*wall.length)],top=base+h,rings=[p,...holes]
   for(const ring of rings)for(let i=0;i<ring.length;i++){
     const [a,b]=ring[i],[c,d]=ring[(i+1)%ring.length]
     far.quad([a,base-3,b],[c,base-3,d],[c,top,d],[a,top,b],tint)
   }
   const shade=roof[Math.floor(r()*roof.length)],verts=rings.flat().map(([x,z])=>[x,top,z])
   for(const [i,j,k] of ShapeUtils.triangulateShape(vectors(p),holes.map(vectors)))far.tri(verts[i],verts[j],verts[k],shade)
 }
 const tops=pack(far)
 if(tops)delete tops.uv
 return {tops}
}
