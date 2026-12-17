import * as T from 'three'
import {skyDome} from '../../sky.js'
import {sailboat,shoreGeometry} from '../../water.js'
import {Surface,contactPatch} from '../../art.js'
import {random} from '../../geo.js'
import {shore} from './layout.js'
import {extend,inject} from '../materials/shader.js'

function ridges(scene){
 const rng=random(84201),layers=[]
 for(let j=0;j<4;j++){
   const sheet=new Surface()
   const radius=428-j*64,offset=-.052*j
   const colour=new T.Color(['#8096aa','#6c8899','#608284','#4b726d'][j])
   let prior
   for(let i=0;i<=420;i++){
     const a=-3.94+4.49*i/420
     const x=radius*Math.sin(a),z=-radius*Math.cos(a)
     const end=1-T.MathUtils.smoothstep(a,.055+offset,.492+offset)
     const peak=.33+.60*Math.sin(a*4.4+j*.27)**2
     const h=Math.max(0,.239*peak+.027*Math.sin(a*23.1)+.013*Math.sin(a*48.+j)+rng()*.015)*radius
     const crest=[x,(.95-.177*j)*h*end-.61,z],bottom=[x,-3.1,z]
     if(prior)sheet.quad(prior.bottom,bottom,crest,prior.crest,colour)
     prior={crest,bottom}
   }
   const layer=sheet.flush(scene,null,false,true)
   layer.material.fog=false
   layers.push(layer)
 }
 return sky=>{
   for(const [j,m] of layers.entries()){
     m.material.color.copy(sky.skyEdge.value).multiplyScalar(.69+.72*sky.day.value)
       .lerp(sky.sunTint.value,.22*sky.day.value)
     m.material.color.multiplyScalar(1.13-.053*j)
   }
 }
}

// Reuse the game's wave field, sky and water shader. Only the shoreline is
// artificial. Never sample the live map's distance to the real groynes.
export function bay(scene,world,b){
 const noise=world.dome.material.uniforms.vapour.value
 const dome=skyDome(noise),sky=dome.material.uniforms
 dome.renderOrder=-10;scene.add(dome)
 const {sea,beach}=shoreGeometry(()=>shore)
 const water=world.ocean.material
 const seaMaterial=new T.ShaderMaterial({
   vertexShader:water.vertexShader,fragmentShader:water.fragmentShader,side:water.side,
   uniforms:{...water.uniforms,...sky,extent:{value:new T.Vector4(-21000,-21000,500,500)}}
 })
 const ocean=new T.Mesh(sea.geometry(),seaMaterial)
 scene.add(ocean)
 const shoreMat=new T.MeshStandardMaterial({color:'#e4c28a',side:T.DoubleSide,roughness:.98})
 extend(shoreMat,'arena-paseo',shader=>{
   shader.uniforms.viento=sky.time;shader.uniforms.duna=sky.vapour
   shader.vertexShader='varying vec3 playa;\n'+inject(shader.vertexShader,'#include <begin_vertex>',
     'playa=vec3(position.x,position.z,23.-uv.x);')
   shader.fragmentShader='varying vec3 playa;uniform sampler2D duna;uniform float viento;\n'+
     inject(shader.fragmentShader,'#include <color_fragment>',`
       float wet=1.-smoothstep(2.,4.75,playa.z+.43*sin(playa.y*.61+viento*.47));
       vec3 coarse=texture2D(duna,playa.xy*.067).rgb;
       vec3 fine=texture2D(duna,playa.xy*.73).rgb;
       float ripples=sin(dot(playa.xy,vec2(24.,7.))+18.*coarse.g);
       ripples*=1.-smoothstep(.04,.31,fwidth(playa.x));
       diffuseColor.rgb*=.79+.2*coarse.r+.09*coarse.g+.06*fine.r+.149*fine.b+.033*ripples;
       diffuseColor.rgb*=mix(vec3(1.),vec3(.62,.62,.65),wet);
     `)
 })
 const sand=new T.Mesh(beach.geometry(),shoreMat)
 sand.receiveShadow=true;scene.add(sand)
 const hull=sailboat(sky.time),wake=contactPatch()
 for(const [x,z,a,size] of [[85,-49,2.52,.88],[142,28,.65,.95],[132,-108,.23,1.08],
                            [218,-49,1.57,.82],[165,92,.96,1.12],[108,-211,3.83,.81]]){
   b.add(hull,0xffffff,x,-.071,z,size,size,size,a)
   b.add(wake,0xffffff,x,-.053,z,4.9*size,1,11*size,a)
 }
 const rng=random(14945)
 const rock=new T.DodecahedronGeometry(1,0)
 for(let i=0;i<78;i++){
   const x=23+i*.63,z=-70-Math.sin(i*.065)*2.8
   for(const side of [-1,0,1]){
     const size=.66+rng()*.39
     b.add(rock,side?'#746d60':'#8c8677',x,-.4+rng()*.69,z+side*1.1,size,size*.8,size,rng()*4,rng()*2,rng()*1.7)
   }
 }
 for(const sign of [-1,1]){
   for(let i=0;i<30;i++){
     const x=-25-rng()*12,z=sign*(77+i*3.96),h=6+rng()**2*15
     b.cube(i%3?'#e4d3b6':'#dbbd9b',x,h/2-.2,z,12,h,6.6)
     for(let j=0;j<Math.floor(h/3)-1;j++){
       b.cube('#627d80',x+6,3+j*3,z,.05,1.75,5.78)
       b.cube('#e1d5bd',x+6.46,2+j*3,z,1.2,.37,6.74)
     }
   }
 }
 const distant=ridges(scene)
 return {sky,dome,update(camera){
   distant(sky)
   dome.position.copy(camera.position)
 }}
}
