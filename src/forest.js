import * as T from 'three'
import {Surface} from './art.js'
import {siluetas} from './flora/follaje.js'
import {cana,mapaCana} from './flora/cana.js'
import {pairInstances} from './instances.js'
import {random} from './geo.js'

// Una lámina con las cuatro siluetas. Los planos cruzados se ven desde cualquier lado.
export const treeAtlas=siluetas
export function silhouettes(kind){
 if(kind==='cana')return siluetaCana()
 const s=new Surface(),shrub=kind==='scrub'||kind==='naranjo'||kind==='buganvilla',orchard=kind==='orchard',spire=kind==='cypress'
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

// La caña trae su propio dibujo, entero en cada plano.
function siluetaCana(){
 const s=new Surface(),R=.37
 for(let j=0;j<2;j++){
  const a=j*Math.PI/2+.3,p=(u,y)=>[Math.cos(a)*u*R,y,Math.sin(a)*u*R]
  s.tri(p(-1,-.03),p(1,-.03),p(1,.97),0xffffff,[[0,0],[1,0],[1,1]])
  s.tri(p(-1,-.03),p(1,.97),p(-1,.97),0xffffff,[[0,0],[1,1],[0,1]])
 }
 return s.geometry()
}
// All dimensions are relative to the intended height in metres. The low
// mesh and its replacement use the same yaw, crown width and root position.
export const species={
 pine:{model:'Pino',scale:1/1.125,radius:.66,range:.47},
 orchard:{model:'Olivo',scale:1/3.73,radius:.82,range:.33},
 cypress:{model:'Cipres',scale:1/6.04,radius:.246,range:.43},
 scrub:{model:'Seto',scale:.94,radius:1.13,range:.265},
 // Frutal de copa redonda y baja, casi hasta el suelo.
 naranjo:{model:'Seto',scale:.94,radius:1.13,range:.3},
 buganvilla:{model:'Flor',scale:.94,radius:1.13,range:.4},
 cana:{forma:cana,scale:1,radius:.33,range:.14}
}

export function woodland(onCompile,props){
 const distanceLimit={value:450}
 const lejana=map=>{
  const mat=new T.MeshLambertMaterial({map,color:0xbfbfbf,alphaTest:.32,side:T.DoubleSide})
  mat.userData.sharedBlock=true;mat.onBeforeCompile=alejate
  return mat
 }
 const mat=lejana(treeAtlas())
 let matCana
 function alejate(shader){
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
  // Lo transparente de un lienzo es negro: se quita de los bordes al alejarse.
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   diffuseColor.rgb/=max(.25,diffuseColor.a);
   vec2 pasoS=vMapUv*1024.;
   diffuseColor.a*=1.+.22*max(0.,.5*log2(max(dot(dFdx(pasoS),dFdx(pasoS)),dot(dFdy(pasoS),dFdy(pasoS)))));
  `).replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
 }
 const bark=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
 bark.userData.sharedBlock=true
 const shapes=Object.fromEntries(Object.keys(species).map(name=>[name,silhouettes(name)]))
 return root=>{
  const lists=new Map()
  function add(x,y,z,h,kind,width=1,cerca=1){
   if(!lists.has(kind))lists.set(kind,[])
   lists.get(kind).push({x,y,z,h,width,cerca})
  }
  function flush(){
   const groups=[]
   for(const [kind,trees] of lists){
    const type=species[kind],shape=type.forma?type.forma():props[type.model],n=trees.length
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
    const low=create(shapes[kind],kind==='cana'?matCana??=lejana(mapaCana()):mat,false)
    const near=[model]
    trees.forEach((tree,i)=>{
     const {x,y,z,h,width}=tree
     const r=random((Math.round(x*19)*257+Math.round(z*43))>>>0)
     tree.detail=type.range*tree.cerca*(.91+r()*.18)
     tmp.position.set(x,y,z);tmp.rotation.y=r()*Math.PI*2
     const shade=.77+r()*.31
     const tint=new T.Color(shade*(.91+r()*.20),shade,.92*shade)
     // El matorral es más seco que un jardín.
     if(kind==='scrub'){tint.r*=.86;tint.g*=.74;tint.b*=.78}
     if(kind==='cana'){tint.r*=.84;tint.g*=.86}
     tmp.scale.set(h*width,h,h*width);tmp.updateMatrix()
     low.setMatrixAt(n-1-i,tmp.matrix)
     // De lejos usa la silueta de la mata, teñida del color de la flor.
     low.setColorAt(n-1-i,kind==='buganvilla'?new T.Color(2.1*shade,.5*shade,1.7*shade):tint)
     if(type.model==='Seto'||type.model==='Flor')tmp.position.y+=h*.47
     tmp.scale.multiplyScalar(type.scale);tmp.updateMatrix()
     model.setMatrixAt(i,tmp.matrix);model.setColorAt(i,tint)
    })
    if(shape.userData.crown){
      const leaves=shape.userData.crown,crown=create(leaves,leaves.userData.finishMaterial,true)
      crown.instanceMatrix=model.instanceMatrix; crown.instanceColor=model.instanceColor
      near.push(crown)
    }
    groups.push(pairInstances(trees,near,low))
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
