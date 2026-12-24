import {Mesh} from 'three'
import {Surface,texture} from './art.js'
import {random} from './geo.js'
import {stoneMaterial} from './pbr.js'

// A seamless grid with shared, displaced corners for the cut stones.
// Each floor gets its own metre-aligned UVs, not a texture per table.
// Use the same relief shader as the streets on the other side of town.
function flagstones(regular){
 const map=texture((c,w)=>{
   const rng=random(8471)
   const n=regular?9:7,span=w/n,r=(regular?0:.46)*span
   const pts=Array.from({length:n*n},()=>[(rng()-.5)*r,(rng()-.5)*r])
   const vertex=(x,y)=>{
     const [a,b]=pts[(x+n)%n+(y+n)%n*n]
     return [span*x+a,span*y+b]
   }
   c.fillStyle='#efe4d5'
   c.fillRect(0,0,w,w)
   c.strokeStyle=regular?'#92877d':'#fffaf1'
   c.lineWidth=regular?1.54:2.08
   for(let j=-1;j<=n;j++)for(let i=-1;i<=n;i++){
     const [u,v]=pts[(i+n)%n+n*((j+n)%n)]
     const grey=regular?219+Math.floor(9*Math.cos(i*6.283/n+j*12.566/n)):221+Math.floor((u+v)*.59)
     c.fillStyle='rgb('+grey+','+(grey-2)+','+(grey-5)+')'
     c.beginPath()
     c.moveTo(...vertex(i,j))
     c.lineTo(...vertex(i+1,j))
     c.lineTo(...vertex(i+1,j+1))
     c.lineTo(...vertex(i,j+1))
     c.closePath()
     c.fill()
     c.stroke()
   }
   for(let i=0;i<11062;i++){
     c.fillStyle=i%2?'#ffffff1d':'#63492c14'
     c.fillRect(w*rng(),w*rng(),1+rng()*2,1.4)
   }
 },384)
 return stoneMaterial(map,'inn')
}
export function floors(view,f,mat){
 const surface=new Surface()
 function slab(x1,z1,x2,z2,y,c){
   const q=(x,z)=>f.point(x,z,y,true)
   const uv=(x,z)=>[x*.284,z*.284]
   surface.tri(q(x1,z1),q(x1,z2),q(x2,z2),c,[uv(x1,z1),uv(x1,z2),uv(x2,z2)])
   surface.tri(q(x1,z1),q(x2,z2),q(x2,z1),c,[uv(x1,z1),uv(x2,z2),uv(x2,z1)])
 }
 function build(){
   const mesh=new Mesh(surface.geometry(),mat)
   mesh.receiveShadow=true
   view.scene.add(mesh)
 }
 return {slab,build}
}

// Lazily share both normal maps within this world. The standalone
// client can rebuild the scene without retaining a previous renderer.
export function patioMaterials(){
 let split,square
 return regular=>regular?(square??=flagstones(true)):(split??=flagstones(false))
}
