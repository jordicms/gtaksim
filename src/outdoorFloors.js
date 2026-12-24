// The survey is only a guide to colours. Keep the outlines of the land
// and the water on their cadastral coordinates, even in a steep street.
import {roofFrame,planSignature,floorPoint} from './roofPlan.js'

export const finishes=['#8caa5b','#ceba95','#c88664','#e0d1b3','#9e9c92']
export function gardenKey(map){
 const rings=[]
 for(const [kind,p]of map.yards)rings.push({p,h:kind==='patio'?1:0})
 for(const p of map.pools)rings.push({p,h:2})
 return planSignature(rings)
}
export function outdoorFloors(map,sheet){
 const floor=new Map(),edges=new Map()
 if(!map.yards||!map.pools||!sheet||gardenKey(map)!==sheet.signature)return {floor,edges}
 for(const [index,base,n,m,panels,basins]of sheet.rows){
   const p=map.yards[index][1]
   const pools=basins.map(([id,width,colour,deck])=>{
     const p=map.pools[id]
     const outer=deck?terraceOutline(p,width/10):null
     return {p,width:width/10,colour,outer}
   })
   const plan={frame:roofFrame(p),base,n,m,panels,pools}
   floor.set(p,plan)
   for(const pool of pools)edges.set(pool.p,pool)
 }
 return {floor,edges}
}

// Called with the parcel path selected and its original colour underneath.
// A shared world transform keeps garden corners continuous across sectors.
export function paintCourt(ctx,{frame,base,n,m,panels,pools}){
 ctx.save()
 ctx.fillStyle=finishes[base]
 ctx.fill()
 ctx.clip()
 if(panels.length){
   ctx.save()
   const {x,z,left,top,w,d}=frame
   ctx.transform(x,z,-z,x,x*left-z*top,z*left+x*top)
   for(let j=0;j<panels.length;j+=5){
     const u=panels[j+1]*w/n,v=panels[j+2]*d/m
     ctx.fillStyle=finishes[panels[j]]
     ctx.fillRect(u-.08,v-.08,panels[j+3]*w/n+.16,panels[j+4]*d/m+.16)
   }
   ctx.restore()
 }
 ctx.lineJoin='round'
 for(const {p,width,colour}of pools){
   ctx.beginPath()
   for(const a of p)ctx.lineTo(...a)
   ctx.closePath()
   ctx.lineWidth=width*2+.4
   ctx.strokeStyle='#776c536e';ctx.stroke()
   ctx.strokeStyle=finishes[colour];ctx.lineWidth=width*2;ctx.stroke()
 }
 ctx.restore()
}

// Extend the coping of a regular basin to make a continuous terrace.
// Keep concave ends and sharp bends on the flat, clipped ground layer.
export function terraceOutline(ring,width){
 const n=ring.length
 if(n<3||n>18||width<.12)return
 const normal=[]
 let sense=0
 for(let i=0;i<n;i++){
   const a=ring[i],b=ring[(i+1)%n],c=ring[(i+2)%n]
   const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)
   if(len<.32)return
   const turn=dx*(c[1]-b[1])-dz*(c[0]-b[0])
   if(Math.abs(turn)>.018){
     if(sense&&turn*sense<0)return
     sense=Math.sign(turn)
   }
   normal.push([dz/len,-dx/len])
 }
 if(!sense)return
 const points=[]
 for(let i=0;i<n;i++){
   const a=normal[i],b=normal[(i+n-1)%n]
   const scale=1+a[0]*b[0]+a[1]*b[1]
   if(scale<.69)return
   points.push(ring[i].map((x,k)=>x+width*sense*(a[k]+b[k])/scale))
 }
 return points
}

// Cara vertical de un vaso en cuesta. La alta va de mampostería, como los bancales.
export function faldon(piedra,surface,a,b,pie,liso){
 const c=[b[0],pie,b[2]],d=[a[0],pie,a[2]],alto=a[1]-pie
 if(!piedra||alto<.7){surface.quad(a,b,c,d,liso);return}
 const w=Math.hypot(b[0]-a[0],b[2]-a[2])*.475,h=alto*.475,o=(a[0]+a[2])*.13
 piedra.tri(a,b,c,'#f1ebe0',[[o,h],[o+w,h],[o+w,0]]);piedra.tri(a,c,d,'#f1ebe0',[[o,h],[o+w,0],[o,0]])
}

// UV.x greater than 2 selects the tile finish in the existing basin
// shader. Ground and submerged walls keep their original UV range.
export function pavingMesh(surface,ring,rim,terrace,top,bed,piedra){
 const {outer,colour}=terrace
 const frame=roofFrame(ring)
 const coord=([x,,z])=>{
   const [u,v]=floorPoint(frame,x,z)
   return [8+u/.49,v/.49]
 }
 const y=top-.026
 const at=(a,h=y)=>[a[0],h,a[1]]
 const shade=finishes[colour]
 const face=(a,b,c)=>surface.tri(a,b,c,shade,[coord(a),coord(b),coord(c)])
 for(let i=0;i<rim.length;i++){
   const j=(i+1)%rim.length
   const a=at(rim[i]),b=at(rim[j]),c=at(outer[j]),d=at(outer[i])
   face(a,b,c);face(a,c,d)
   faldon(piedra,surface,d,c,bed-.1,'#b6a086')
 }
 return y
}
