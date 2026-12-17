import * as T from 'three'
import {random} from '../../geo.js'
import {texture} from '../../art.js'

// Two patches in a single cutout. The left contains lanceolate leaves
// and the right a small inflorescence with five lobes per flower.
export function oleanderAtlas(){
 const rng=random(361)
 const map=texture(c=>{
   c.lineCap='round'
   c.strokeStyle='#5e642e';c.lineWidth=4
   c.beginPath();c.moveTo(128,251);c.lineTo(128,69);c.stroke()
   function leaf(x,y,angle,length,width,h){
     c.save()
     c.translate(x,y);c.rotate(angle)
     const grad=c.createLinearGradient(-width,0,width,-length*.2)
     grad.addColorStop(0,'hsl('+h+' 36% 24%)')
     grad.addColorStop(.51,'hsl('+h+' 37% 36%)')
     grad.addColorStop(.52,'hsl('+h+' 35% 48%)')
     grad.addColorStop(1,'hsl('+h+' 42% 34%)')
     c.fillStyle=grad;c.beginPath();c.moveTo(0,0)
     c.bezierCurveTo(-width*.8,-length*.22,-width*1.35,-length*.62,0,-length)
     c.bezierCurveTo(width*1.23,-length*.63,width*.69,-length*.24,0,0)
     c.fill()
     c.lineWidth=1.6;c.strokeStyle='#d9db82ad'
     c.beginPath();c.moveTo(0,0);c.lineTo(0,-length*.88);c.stroke()
     c.restore()
   }
   for(let j=0;j<5;j++)for(const side of [-1,1]){
     leaf(128,227-j*31,side*(1.07-.14*j+rng()*.31),84+rng()*39,13+4*rng(),89+36*rng())
   }
   leaf(128,130,.03,120,14,95)
   function flower(x,y,s,angle){
     c.save()
     c.translate(x,y);c.scale(s,s);c.rotate(angle)
     for(let i=0;i<5;i++){
       c.rotate(Math.PI*.4)
       const g=c.createLinearGradient(0,-5,4,-68)
       g.addColorStop(0,'#a11d45');g.addColorStop(.18,'#ffb8af')
       g.addColorStop(.4,'#ea597c');g.addColorStop(1,'#ffb3c9')
       c.fillStyle=g
       c.beginPath();c.moveTo(-2,1);c.bezierCurveTo(-17,-18,-52,-45,-21,-68)
       c.bezierCurveTo(-6,-76,24,-62,26,-43)
       c.bezierCurveTo(25,-28,12,-16,2,0);c.closePath();c.fill()
       c.strokeStyle='#fef4ef9c';c.lineWidth=2.3
       c.beginPath();c.moveTo(0,0);c.lineTo(-4,-43);c.stroke()
     }
     c.fillStyle='#ffe2a8'
     for(let i=0;i<5;i++){
       c.rotate(Math.PI*.4)
       c.beginPath();c.ellipse(6,0,8,2.7,.3,0,Math.PI*2);c.fill()
     }
     c.restore()
   }
   flower(323,98,.77,.1);flower(420,85,1,.84);flower(393,168,1.05,.42)
 },512,256)
 map.name='Adelfa · ramas y corolas'
 map.wrapS=map.wrapT=T.ClampToEdgeWrapping
 return map
}

// The v2 high-detail oleander contains eleven closed masses of leaves
// and 105 little pink icosahedra. Use each source centre as a socket.
// Meshopt can reorder vertices, so recover components via their triangles.
export function sockets({geometry:g,local}){
 const {position,color,_brisa}=g.attributes
 const ids=new Map()
 const root=i=>{
   let n=i
   while(ids.has(n)&&ids.get(n)!==n)n=ids.get(n)
   ids.set(i,n)
   return n
 }
 for(let i=0;i<g.index.count;i+=3){
   const a=g.index.getX(i)
   if(_brisa.getX(a)<.49)continue // independent triangular leaves
   const first=root(a)
   ids.set(root(g.index.getX(i+1)),first)
   ids.set(root(g.index.getX(i+2)),first)
 }
 const blocks=new Map()
 for(const i of ids.keys()){
   const k=root(i)
   if(!blocks.has(k))blocks.set(k,{pink:color.getX(i)>.7,box:new T.Box3(),points:[]})
   const block=blocks.get(k),point=new T.Vector3().fromBufferAttribute(position,i).applyMatrix4(local)
   block.points.push(point)
   block.box.expandByPoint(point)
 }
 return [...blocks.values()].map(({pink,box,points})=>({
   pink,points,center:box.getCenter(new T.Vector3()),radius:box.getSize(new T.Vector3()).multiplyScalar(.5)
 }))
}

// A curved spray with shaded roots. All sprays, petals and interior foliage
// share one material. No billboarding, alpha blending or per-plant draw.
export function oleander(part,makeMap=oleanderAtlas){
 const groups=sockets(part)
 if(!groups.some(g=>g.pink)||!groups.some(g=>!g.pink))return null
 const rng=random(8427),p=[],n=[],uv=[],color=[],ids=[]
 const right=new T.Vector3(),v=new T.Vector3(),t=new T.Vector3(),normal=new T.Vector3()
 const up=new T.Vector3(0,1,0),dir=new T.Vector3()
 function point(pos,face,u,w,light,red=1,blue=1){
   p.push(pos.x,pos.y,pos.z);n.push(face.x,face.y,face.z)
   uv.push(u,w)
   color.push(light*red,light,light*blue)
 }
 function spray(pos,axis,height,rot,pink){
   right.crossVectors(axis,Math.abs(axis.y)>.96?dir.set(1,0,0):up).normalize().applyAxisAngle(axis,rot)
   normal.crossVectors(right,axis).normalize()
   const light=(pink?1:.66)+rng()*.23
   const red=pink?1.18:.85+.2*rng(),blue=pink?.94+.24*rng():.92
   for(let j=0;j<=2;j++){
     const a=j*.5
     v.copy(pos).addScaledVector(axis,(a-(pink?.5:.23))*height)
     v.addScaledVector(normal,-Math.abs(a-.5)*height*.22)
     for(const side of [-1,1]){
       t.copy(v).addScaledVector(right,height*side*.48)
       const id=p.length/3
       point(t,normal,(pink?.5:0)+(side===-1?.004:.496),.006+.988*a,
         light*(pink?1:.54+.66*a),red,blue)
       if(j&&side===1)ids.push(id-3,id-2,id,id-3,id,id-1)
     }
   }
 }
 const axis=new T.Vector3()
 for(const {pink,center,points,radius} of groups){
   if(pink){
     // A pair of crossed flower clusters at each original centre.
     axis.set(rng()-.5,.93,rng()-.5).normalize()
     const rot=rng()*3.14
     const height=.18+rng()*.063
     spray(center,axis,height,rot,true)
     spray(center,axis,height*.89,rot+1.57,true)
     continue
   }
   // Fill holes visible from within a planter without an opaque core.
   for(let i=0;i<20;i++){
     const a=2.39996*i,b=(i-9.5)/10,d=Math.sqrt(1-b*b)
     axis.set(d*Math.cos(a),b,d*Math.sin(a))
     const base=axis.clone().multiply(radius).multiplyScalar(.23).add(center)
     spray(base,axis,.428,a,false)
   }
   for(let i=0;i<points.length;i+=2){
     const x=points[i]
     axis.subVectors(x,center).normalize()
     v.copy(x).lerp(center,.175+rng()*.108)
     const origin=v.clone()
     axis.y+=.49
     axis.normalize()
     spray(origin,axis,.303+rng()*.15,rng()*Math.PI,false)
   }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(p,3))
 geometry.setAttribute('normal',new T.Int8BufferAttribute(Int8Array.from(n,k=>Math.round(127*k)),3,true))
 geometry.setAttribute('color',new T.Uint8BufferAttribute(Uint8Array.from(color,k=>Math.min(255,Math.round(k*255))),3,true))
 geometry.setAttribute('uv',new T.Uint16BufferAttribute(Uint16Array.from(uv,k=>Math.round(k*65535)),2,true))
 geometry.setIndex(ids)
 const map=makeMap()
 const material=new T.MeshStandardMaterial({name:'oleander-mask',map,alphaTest:.39,roughness:.65,
   vertexColors:true,side:T.DoubleSide})
 return {name:'Ramas y flores',material,geometry,local:new T.Matrix4(),
   dispose(){map.dispose();material.dispose();geometry.dispose()}}
}
