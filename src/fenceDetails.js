import {Color,DoubleSide,InstancedMesh,Matrix4,MeshLambertMaterial,PlaneGeometry} from 'three'
import {Batch,box,texture} from './art.js'
import {pairInstances} from './instances.js'

const plane=new PlaneGeometry(1,1)
const reliefs=new WeakMap()

// Draw the openings from the same profile that was extruded or turned.
// The distant twin needs only two triangles, including the perforations.
function relief(shape){
 if(reliefs.has(shape))return reliefs.get(shape)
 const map=texture((c,w,h)=>{
   c.translate(w/2,h/2)
   c.scale(w,-h)
   c.beginPath()
   const trace=p=>{
     for(const [i,t] of p.entries())i?c.lineTo(t.x,t.y):c.moveTo(t.x,t.y)
     c.closePath()
   }
   if(shape.parameters.points){
     const p=shape.parameters.points
     trace([...p,...p.slice().reverse().map(t=>({x:-t.x,y:t.y}))])
     const light=c.createLinearGradient(-.22,0,.24,0)
     light.addColorStop(0,'#93918b')
     light.addColorStop(.54,'#ffffff')
     light.addColorStop(1,'#b3aea8')
     c.fillStyle=light
   }else{
     const tile=shape.parameters.shapes
     trace(tile.getPoints())
     for(const hole of tile.holes)trace(hole.getPoints())
     c.fillStyle='#fffcf8'
   }
   c.fill('evenodd')
 },128,128)
 const material=new MeshLambertMaterial({map,alphaTest:.37,side:DoubleSide})
 material.userData.sharedBlock=true
 reliefs.set(shape,material)
 return material
}

function pair(root,m){
 const {geometry:g,count:n}=m
 const entries=[],matrix=new Matrix4(),tint=new Color()
 const far=g.userData.screen?new InstancedMesh(plane,relief(g),n):null
 if(far){
   far.name='Celosía · '+g.userData.screen
   far.receiveShadow=true
   root.add(far)
 }
 // Flower heads and letter boxes become subpixel much sooner than
 // a full-height iron gate. Preserve the solid wall in the main batch.
 for(let i=0;i<n;i++){
   m.getMatrixAt(i,matrix)
   const p=matrix.elements
   const detail=far?.282:g.type==='IcosahedronGeometry'?.25:
     g===box?Math.hypot(p[4],p[5],p[6])>.38?.77:.38:.56
   entries.push({x:p[12],z:p[14],detail})
   if(far){
     m.getColorAt(i,tint)
     far.setMatrixAt(n-1-i,matrix)
     far.setColorAt(n-1-i,tint)
   }
 }
 return pairInstances(entries,[m],far)
}

// One group per shape within each streaming sector, even when a row
// crosses the boundary of the smaller foliage batches.
export function fenceDetails(root){
 const batch=new Batch(root,Infinity)
 return {
   add:batch.add.bind(batch),
   flush(){
     if(!batch.list.size)return
     const start=root.children.length
     batch.flush()
     const updates=root.children.slice(start).map(m=>pair(root,m))
     let u=Infinity,v=Infinity,r=0
     root.userData.updateFences=(x,z,range)=>{
       if(range===r&&(x-u)**2+(z-v)**2<2.25)return
       u=x;v=z;r=range
       for(const update of updates)update(x,z,range)
     }
   }
 }
}
