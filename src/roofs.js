import {slopes,parapet} from './slopes.js'
import {serviceRoof} from './shedRoofs.js'
import {Color,ShapeUtils,Vector2} from 'three'
import {dist} from './geo.js'
import {floorPoint,worldPoint,roofFrame,roofPalette,roofSheet,sampleStep} from './roofPlan.js'

// Both worker levels share the measured colour and the silhouette.
// The integer parts identify material and direction. Their fractional
// parts are the roof photo UV, inset by the offline atlas packer.
// The unit square is reserved for ordinary walls and soffits.
const zero=[[0,0],[0,0],[0,0]]
const vectors=ring=>ring.map(p=>new Vector2(...p))
const at=([x,z],h)=>[x,h,z]
function photo(frame,record,shade,hip){
 const angle=Math.round((Math.atan2(frame.z,frame.x)+Math.PI)*64/Math.PI)
 const tone=new Color(shade)
 const layer=hip?4:tone.r>tone.b*1.6?3:5
 const a=record>>5&2047,b=record>>16&2047
 return ([x,,z])=>{
   const [u,v]=floorPoint(frame,x,z)
   return a?[layer+1+(a+u/sampleStep)/roofSheet,angle+(b+v/sampleStep)/roofSheet]:[layer+1,angle]
 }
}
function access(surface,frame,top,key,far){
 const u=frame.w*(.5+((key-1)%3-1)*.25),v=frame.d*(.5+(Math.floor((key-1)/3)-1)*.25)
 const pt=(x,z,h)=>at(worldPoint(frame,u+x,v+z),top+h)
 const rectangle=(w,d,h)=>[pt(-w,-d,h),pt(w,-d,h),pt(w,d,h),pt(-w,d,h)]
 const bottom=rectangle(1.74,1.34,0),cap=rectangle(1.74,1.34,2.38)
 for(let i=0;i<4;i++){
   const j=(i+1)%4
   surface.quad(bottom[i],bottom[j],cap[j],cap[i],i%2?'#e1d3bc':'#f9efd8',0,0)
 }
 surface.quad(...rectangle(1.93,1.53,2.38).reverse(),'#ede1c6',0,0)
 if(far)return
 surface.quad(pt(-1.28,1.35,0),pt(-.32,1.35,0),pt(-.32,1.35,2.06),pt(-1.28,1.35,2.06),'#675e57')
 surface.quad(pt(.52,1.35,1.28),pt(1.4,1.35,1.28),pt(1.4,1.35,1.75),pt(.52,1.35,1.75),'#867f75')
 const a=rectangle(1.93,1.53,2.16),b=rectangle(1.93,1.53,2.38)
 for(let i=0;i<4;i++){
   const j=(i+1)%4
   surface.quad(a[i],a[j],b[j],b[i],'#fff4dd')
 }
}
// Use the four actual corners, including on cadastral volumes whose
// eaves have been split into multiple edges. Coarse and near meshes
// keep the same ridge. Only the near mesh carries the narrow fascia.
// Lay framed panels directly on one pitch between its eaves and
// ridge. The smaller worker mesh retains the same rows as dark strips.
function solarPitch(surface,left,right,peakA,peakB,[,columns,rows],far){
 const mix=(p,q,u)=>p.map((x,i)=>x+(q[i]-x)*u)
 function at(u,v,h){
   const p=mix(mix(left,right,u),mix(peakA,peakB,u),v)
   p[1]+=h
   return p
 }
 function sheet(x,z,w,d,h,col){
   const a=at(x,z,h),b=at(x+w,z,h),c=at(x+w,z+d,h),e=at(x,z+d,h)
   surface.quad(a,b,c,e,col,0,0)
 }
 const w=.842/columns,d=.802/rows
 for(let j=0;j<rows;j++){
   const z=.104+j*d
   if(far){
     sheet(.079,z,.842,d*.94,.118,'#33405a')
     continue
   }
   sheet(.079,z,.842,d*.971,.074,'#acb8c2')
   for(let i=0;i<columns;i++){
     const x=.079+w*(i+.022)
     sheet(x,z+d*.036,w*.957,d*.899,.102,i%4?'#263c57':'#324563')
     sheet(x,z+d*.472,w*.957,d*.019,.119,'#6e8192')
   }
 }
}
function gabled(surface,p,top,tri,{gable,body,roof},far){
 const [a,b,c,d,lift]=gable
 const peak=(i,j)=>[(p[i][0]+p[j][0])/2,top+lift,(p[i][1]+p[j][1])/2]
 const u=peak(a,b),v=peak(c,d)
 const e=at(p[a],top),f=at(p[b],top),g=at(p[c],top),h=at(p[d],top)
 tri(e,u,v);tri(e,v,h);tri(f,g,v);tri(f,v,u)
 const panels=gable[5]
 if(panels){
   const left=panels[0]===1
   solarPitch(surface,left?e:f,left?h:g,u,v,panels,far)
 }
 for(const [x,y,t] of [[e,f,u],[g,h,v]]){
   surface.tri(x,t,y,body,zero)
   if(far)continue
   const angle=Math.atan2(y[2]-x[2],y[0]-x[0])
   const trim=q=>[q[0]+Math.sin(angle)*.04,q[1],q[2]-Math.cos(angle)*.04]
   const below=q=>[q[0],q[1]-.14,q[2]]
   const end=trim(t)
   for(const pt of [trim(x),trim(y)])surface.quad(below(pt),pt,end,below(end),roof,0,0)
 }
}
function pitched(p,frame,top,tri){
 const {w,d}=frame
 const lift=Math.min(2,d*.164),run=Math.min(w*.41,d*.46)
 const ridge=[run,w-run].map(u=>at(worldPoint(frame,u,d/2),top+lift))
 const end=pt=>+(floorPoint(frame,...pt)[0]>w/2)
 for(let i=0;i<4;i++){
   const a=p[i],b=p[(i+1)%4],m=end(a),n=end(b)
   tri(at(a,top),at(b,top),ridge[n])
   if(m!==n)tri(at(a,top),ridge[n],ridge[m])
 }
}
// Low parapets frame the upper floor and separate adjoining roof terraces.
// Keep the geometry in the same mesh as the cap and omit the extra band
// on small wedges and overhangs.
function ledge(surface,p,top,far){
 for(let i=0;i<p.length;i++){
   const a=p[i],b=p[(i+1)%p.length]
   if(dist(a,b)<.31)continue
   const middle=far?top:top+.29
   if(!far)surface.quad(at(a,top),at(b,top),at(b,middle),at(a,middle),'#c4b29e')
   surface.quad(at(a,middle),at(b,middle),at(b,top+.41),at(a,top+.41),'#f4ecde',0,0)
 }
}
export function covering(surface,block,preferred,fallback,far,body='#ede2d1'){
 const {p,holes=[],h,base,overhang,roofRecord=0}=block
 const top=h+base,frame=roofFrame(p),rings=[p,...holes]
 const key=overhang?0:roofRecord
 const design=block.cover||block.hotel
 const profile=block.painter?.frame?{kind:'gable',axis:0,lift:1.18,grey:true}:!design&&!overhang&&!holes.length&&key&&!(key>>>27)?block.profile:null
 const sloped=profile&&profile.kind!=='terrace'
 const {gable,ridges,hip:corners}=design||{}
 const hip=!ridges&&!corners&&!!(key&134217728)&&p.length===4&&!holes.length
 const shade=profile?.grey?'#98948d':block.cover?.roof??preferred??roofPalette[key&31]??block.losa??fallback
 const uv=far?null:photo(frame,key,shade,sloped||hip||!!gable||!!ridges||!!corners)
 // Earcut returns CCW in XZ. That normal points down in the 3D world,
 // which pushes the shadow query inside the roof even with DoubleSide.
 const tri=(a,b,c)=>{
   const turn=(b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0])
   if(Math.abs(turn)<1e-7)return
   if(turn>0)[b,c]=[c,b]
   surface.tri(a,b,c,shade,far?zero:[uv(a),uv(b),uv(c)])
 }
 if(gable)return gabled(surface,p,top,tri,block.hotel,far)
 if(hip){
   pitched(p,frame,top,tri)
   return
 }
 const verts=rings.flat().map(q=>at(q,top))
 const soffit=overhang&&!far&&rings.flat().map(q=>at(q,base))
 const faces=ShapeUtils.triangulateShape(vectors(p),holes.map(vectors))
 if(sloped)return slopes(surface,p,faces,block.painter?.frame??frame,top,profile,body,tri,far)
 if(profile)parapet(surface,p,top,profile,body,far,frame)
 for(const [i,j,k] of faces){
   tri(verts[i],verts[j],verts[k])
   if(soffit)surface.tri(soffit[i],soffit[j],soffit[k],'#efe3cf')
 }
 // Four measured corners may cover only the main part of a stepped
 // footprint. Keep its continuous slab underneath the short hip.
 if(corners){
   const outline=corners.map(i=>p[i])
   pitched(outline,roofFrame(outline),top,tri)
 }
 if(ridges)for(const ridge of ridges)gabled(surface,p,top,tri,{...design,gable:ridge},far)
 if(block.hotel?.serviceRoof)serviceRoof(surface,block.hotel.serviceRoof,top,far)
 if(key&&h>11&&frame.d>4.5&&frame.w*frame.d>=78)ledge(surface,p,top,far)
 const stair=key>>>28
 if(stair)access(surface,frame,top,stair,far)
}
