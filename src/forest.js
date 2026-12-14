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
   const shrub=cell===3,fruit=cell===2,spire=cell===1
   const wood=(x,y,X,Y,w)=>{
    ctx.strokeStyle='#594637'
    ctx.lineWidth=w
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()
    ctx.strokeStyle='#856849';ctx.lineWidth=w*.26
    ctx.beginPath();ctx.moveTo(x-2,y);ctx.lineTo(X-2,Y);ctx.stroke()
   }
   const fork=shrub?464:spire?452:fruit?366:300
   const clusters=[]
   for(let j=0;j<(shrub?17:spire?25:13);j++){
    const u=j/6-1
    const x=shrub?72+368*r():spire?256+(r()-.5)*(199-j*7):256+u*164
    const y=shrub?122+r()*245:spire?376-13*j:fruit?110+r()*153+u*u*45:91+r()*75+u*u*46
    const joint=256+(x-256)*.52+r()*24-12
    wood(258,fork,joint,(fork+y)*.54,shrub?5:9)
    wood(joint,(fork+y)*.54,x,y,5)
    clusters.push([x,y])
    if(shrub)clusters.push([x,y+55])
   }
   if(!shrub){wood(256,512,250,404,17);wood(250,406,258,fork,14)}
   clusters.sort((a,b)=>b[1]-a[1])
   for(const [x,y] of clusters){
    const hue=fruit?89:shrub?69:spire?104:91
    for(let j=0;j<68;j++){
     const a=r()*Math.PI*2,d=Math.sqrt(r()),u=x+Math.sin(a)*d*(spire?28+y*.19:58),v=y+Math.cos(a)*d*(fruit?69:52)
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
 const s=new Surface(),shrub=kind==='scrub',orchard=kind==='orchard',spire=kind==='cypress'
 const radius=shrub?.81:orchard?.756:spire?.25:.565
 for(let j=0;j<3;j++){
  const a=j*Math.PI/3
  const p=(u,y)=>[Math.cos(a)*u*radius,y,Math.sin(a)*u*radius]
  const cell=shrub?3:orchard?2:spire?1:0
  const uv=(u,v)=>[(cell%2+.012+.976*u)*.5,1-(Math.floor(cell/2)+.012+.976*(1-v))*.5]
  const bottom=shrub?-.22:-.071
  s.tri(p(-1,bottom),p(1,bottom),p(1,1.04),0xffffff,[uv(0,0),uv(1,0),uv(1,1)])
  s.tri(p(-1,bottom),p(1,1.04),p(-1,1.04),0xffffff,[uv(0,0),uv(1,1),uv(0,1)])
 }
 return s.geometry()
}

// All dimensions are relative to the intended height in metres. The low
// mesh and its replacement use the same yaw, crown width and root position.
export const species={
 pine:{model:'Pino',scale:1/1.125,radius:.66,range:.47},
 orchard:{model:'Olivo',scale:1/3.73,radius:.82,range:.33},
 cypress:{model:'Cipres',scale:1/6.04,radius:.246,range:.43},
 scrub:{model:'Seto',scale:.94,radius:1.13,range:.265}
}

// Store detailed instances from the front and their low-cost twins from
// the back. A crossing swaps only two records instead of rebuilding a cell.
// The two visible prefixes always cover the original tree list exactly once.
export function pairTrees(records,near,far){
 const size=records.length
 let count=0
 const swap=(attribute,i,j)=>{
   const a=attribute.array,n=attribute.itemSize
   for(let k=0;k<n;k++){
     const x=i*n+k,y=j*n+k,tmp=a[x]
     a[x]=a[y];a[y]=tmp
   }
   attribute.needsUpdate=true
 }
 function move(i,j){
   if(i===j)return
   const tmp=records[i];records[i]=records[j];records[j]=tmp
   for(const attribute of [near[0].instanceMatrix,near[0].instanceColor])swap(attribute,i,j)
   for(const attribute of [far.instanceMatrix,far.instanceColor])swap(attribute,size-1-i,size-1-j)
 }
 return (x,z,range)=>{
   for(let i=count-1;i>=0;i--){
     const tree=records[i]
     if((x-tree.x)**2+(z-tree.z)**2>(tree.detail*range+7)**2)move(i,--count)
   }
   for(let i=count;i<size;i++){
     const tree=records[i]
     if((x-tree.x)**2+(z-tree.z)**2<(tree.detail*range)**2)move(i,count++)
   }
   for(const m of near)m.count=count
   far.count=size-count
 }
}

export function woodland(onCompile,props){
 const mat=new T.MeshLambertMaterial({map:treeAtlas(),alphaTest:.32,side:T.DoubleSide})
 const distanceLimit={value:450}
 mat.userData.sharedBlock=true
 mat.onBeforeCompile=shader=>{
  onCompile(shader)
  shader.uniforms.treeDistance=distanceLimit
  shader.vertexShader='uniform float treeDistance;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float d=distance(instanceMatrix[3].xz,cameraPosition.xz);
   float dissolve=smoothstep(treeDistance*.54,treeDistance,d);
   transformed.y-=dissolve*(.21+.87*max(0.,position.y));
   transformed.xz*=1.-.39*dissolve;
  `)
  shader.vertexShader=shader.vertexShader.replace('#include <beginnormal_vertex>',`
   #include <beginnormal_vertex>
   objectNormal=normalize(vec3(position.x*.35,1.,position.z*.35));
  `)
 }
 const bark=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
 bark.userData.sharedBlock=true
 const shapes=Object.fromEntries(Object.keys(species).map(name=>[name,silhouettes(name)]))
 return root=>{
  const lists=new Map()
  function add(x,y,z,h,kind,width=1){
   if(!lists.has(kind))lists.set(kind,[])
   lists.get(kind).push({x,y,z,h,width})
  }
  function flush(){
   const groups=[]
   for(const [kind,trees] of lists){
    const type=species[kind],shape=props[type.model],n=trees.length
    const tmp=new T.Object3D()
    function create(g,m,shadow){
      const mesh=new T.InstancedMesh(g,m,n)
      mesh.userData.vegetation='managed'
      mesh.castShadow=shadow;mesh.receiveShadow=true
      mesh.name='Flora · '+kind+(shadow?' · cerca':' · lejos')
      root.add(mesh)
      return mesh
    }
    const model=create(shape,shape.userData.finishMaterial||bark,true)
    const low=create(shapes[kind],mat,false)
    const near=[model]
    trees.forEach((tree,i)=>{
     const {x,y,z,h,width}=tree
     const r=random((Math.round(x*19)*257+Math.round(z*43))>>>0)
     tree.detail=type.range*(.91+r()*.18)
     tmp.position.set(x,y,z);tmp.rotation.y=r()*Math.PI*2
     const shade=.77+r()*.31
     const tint=new T.Color(shade*(.91+r()*.20),shade,.92*shade)
     tmp.scale.set(h*width,h,h*width);tmp.updateMatrix()
     low.setMatrixAt(n-1-i,tmp.matrix)
     low.setColorAt(n-1-i,tint)
     if(kind==='scrub')tmp.position.y+=h*.47
     tmp.scale.multiplyScalar(type.scale);tmp.updateMatrix()
     model.setMatrixAt(i,tmp.matrix);model.setColorAt(i,tint)
    })
    if(shape.userData.crown){
      const leaves=shape.userData.crown,crown=create(leaves,leaves.userData.finishMaterial,true)
      crown.instanceMatrix=model.instanceMatrix; crown.instanceColor=model.instanceColor
      near.push(crown)
    }
    groups.push(pairTrees(trees,near,low))
   }
   let lastX=Infinity,lastZ=Infinity,lastRange=0
   root.userData.updateTrees=(x,z,range,limit)=>{
     distanceLimit.value=limit
     if(lastRange===range&&(x-lastX)**2+(z-lastZ)**2<2.25)return
     lastX=x;lastZ=z;lastRange=range
     for(const update of groups)update(x,z,range)
   }
  }
  return {add,flush}
 }
}
