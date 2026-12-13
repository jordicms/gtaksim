import * as T from 'three'
import {Surface,texture} from './art.js'
import {random} from './geo.js'

// One shared atlas. Each cell is drawn at startup from seeded branch clusters.
// Crossed planes preserve a silhouette from any direction, including reflections.
export function treeAtlas(){
 const map=texture(ctx=>{
  const r=random(18231)
  for(let cell=0;cell<4;cell++){
   ctx.save()
   ctx.translate(512*(cell%2),512*Math.floor(cell/2))
   const shrub=cell===3,fruit=cell===2
   const wood=(x,y,X,Y,w)=>{
    ctx.strokeStyle='#594637'
    ctx.lineWidth=w
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()
    ctx.strokeStyle='#856849';ctx.lineWidth=w*.26
    ctx.beginPath();ctx.moveTo(x-2,y);ctx.lineTo(X-2,Y);ctx.stroke()
   }
   const fork=shrub?464:fruit?366:300
   const clusters=[]
   for(let j=0;j<(shrub?17:13);j++){
    const u=j/6-1
    const x=shrub?72+368*r():256+u*164
    const y=shrub?122+r()*245:fruit?110+r()*153+u*u*45:91+r()*75+u*u*46
    const joint=256+(x-256)*.52+r()*24-12
    wood(258,fork,joint,(fork+y)*.54,shrub?5:9)
    wood(joint,(fork+y)*.54,x,y,5)
    clusters.push([x,y])
    if(shrub)clusters.push([x,y+55])
   }
   if(!shrub){wood(256,512,250,404,17);wood(250,406,258,fork,14)}
   clusters.sort((a,b)=>b[1]-a[1])
   for(const [x,y] of clusters){
    const hue=fruit?94:shrub?72:cell===1?98:84
    for(let j=0;j<68;j++){
     const a=r()*Math.PI*2,d=Math.sqrt(r()),u=x+Math.sin(a)*d*58,v=y+Math.cos(a)*d*(fruit?69:52)
     const lum=19+(y-v)*.135+r()*14
     ctx.fillStyle='hsl('+hue+' 29% '+lum+'%)'
     ctx.beginPath();ctx.ellipse(u,v,13+r()*10,8+r()*9,r()-.5,0,Math.PI*2);ctx.fill()
     for(let k=0;k<8;k++){
      ctx.fillStyle='hsl('+(hue+r()*15-12)+' 35% '+(lum+6+r()*17)+'%)'
      ctx.beginPath();ctx.ellipse(u+r()*40-20,v-r()*19,2+r()*4,1+r()*3,r()*3,0,Math.PI*2);ctx.fill()
     }
    }
   }
   ctx.restore()
  }
 },1024)
 map.wrapS=map.wrapT=T.ClampToEdgeWrapping
 return map
}
export function silhouettes(kind){
 const s=new Surface(),shrub=kind==='scrub',orchard=kind==='orchard'
 const radius=shrub?.81:orchard?.55:.58
 for(let j=0;j<3;j++){
  const a=j*Math.PI/3
  const p=(u,y)=>[Math.cos(a)*u*radius,y,Math.sin(a)*u*radius]
  const cell=shrub?3:orchard?2:j%2
  const uv=(u,v)=>[(cell%2+.012+.976*u)*.5,1-(Math.floor(cell/2)+.012+.976*(1-v))*.5]
  const bottom=shrub?-.22:-.071
  s.tri(p(-1,bottom),p(1,bottom),p(1,1.04),0xffffff,[uv(0,0),uv(1,0),uv(1,1)])
  s.tri(p(-1,bottom),p(1,1.04),p(-1,1.04),0xffffff,[uv(0,0),uv(1,1),uv(0,1)])
 }
 return s.geometry()
}

export function woodland(onCompile){
 const mat=new T.MeshLambertMaterial({map:treeAtlas(),alphaTest:.32,side:T.DoubleSide})
 mat.userData.sharedBlock=true
 mat.onBeforeCompile=shader=>{
  onCompile(shader)
  // Soften the lighting discontinuity between the crossed canopy planes.
  shader.vertexShader=shader.vertexShader.replace('#include <beginnormal_vertex>',`
   #include <beginnormal_vertex>
   objectNormal=normalize(vec3(position.x*.35,1.,position.z*.35));
  `)
 }
 const shapes=['pine','orchard','scrub'].map(silhouettes)
 return root=>{
  const lists=new Map()
  function add(x,y,z,h,k,distantOnly){
   const species=k==='orchard'?1:k==='scrub'?2:0
   const key=species+(distantOnly?3:0)
   if(!lists.has(key))lists.set(key,[])
   lists.get(key).push([x,y,z,h])
  }
  function flush(){
   for(const [key,trees] of lists){
    const m=new T.InstancedMesh(shapes[key%3],mat,trees.length)
    const tmp=new T.Object3D()
    m.userData.vegetation=key>=3?'far':'all'
    m.castShadow=key<3;m.receiveShadow=true
    trees.forEach(([x,y,z,h],i)=>{
     const r=random((Math.round(x*19)*257+Math.round(z*43))>>>0)
     tmp.position.set(x,y,z);tmp.rotation.y=r()*Math.PI
     tmp.scale.set(h*(.84+r()*.34),h,h*(.87+r()*.27));tmp.updateMatrix()
     m.setMatrixAt(i,tmp.matrix)
     const shade=.64+r()*.47
     m.setColorAt(i,new T.Color(shade*(.91+r()*.17),shade,.92*shade))
    })
    root.add(m)
   }
  }
  return {add,flush}
 }
}
