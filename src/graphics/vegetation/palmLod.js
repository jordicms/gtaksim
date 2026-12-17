import * as T from 'three'
import {random} from '../../geo.js'

// One small cut-out for every folded leaflet strip in the middle distance.
// It is generated locally. A broad central spine survives in the mip chain.
function pinnate(){
 const w=256,h=64,pixels=new Uint8Array(w*h*4)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const u=(x+.5)/w,v=(y+.5)/h*2-1,d=Math.abs(v)
   const phase=22*(u-.115*d)+Math.sin(7*u+v)*.37
   const gap=Math.abs(phase-Math.round(phase))
   const shade=187+27*Math.sin(phase*5.8)+18*Math.cos(23*u)+19*v
   const i=(y*w+x)*4
   pixels[i]=shade*.98;pixels[i+1]=shade;pixels[i+2]=shade*.94
   pixels[i+3]=d<.08||gap<.47-.288*d*d?255:0
 }
 const map=new T.DataTexture(pixels,w,h)
 map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter
 map.generateMipmaps=true;map.anisotropy=4;map.needsUpdate=true
 return map
}

// Match the v2 crown base and curve. The whole tree still rests at its
// imported pivot. Only the sparse foliage of the low model is substituted.
export function palmCrown(){
 const rng=random(12925)
 const p=[],t=[],uv=[],index=[],n=24,parts=7
 for(let j=0;j<n;j++){
   const azimuth=j*2.39996+rng()*.16,elevation=(70-82*j/n)*Math.PI/180
   const dry=j>=21,length=(2.65+rng()*.42)*(dry?.88:1)
   const x=Math.cos(azimuth),z=Math.sin(azimuth)
   const color=new T.Color(dry?'#a7854e':['#658c39','#557837','#668238','#7b963f'][j%4])
   for(let i=0;i<=parts;i++){
     const u=i/parts,d=u*length,reach=Math.cos(elevation)*d
     const width=.395*Math.pow(Math.sin(Math.PI*u),.69)+.022
     const y=7.55+Math.sin(elevation)*d-(dry?.429:.131)*d*d
     for(const side of [-1,0,1]){
       const id=p.length/3,slant=width*side
       p.push(.283+reach*x-slant*z,y-Math.abs(slant)*.43,-.005+reach*z+slant*x)
       uv.push(u,(side+1)/2)
       const light=(.63+.59*Math.sqrt(u))*(side>0?.85:1)
       t.push(color.r*light,color.g*light,color.b*light)
       if(i&&side!==-1)index.push(id-4,id-1,id,id-4,id,id-3)
     }
   }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(p,3))
 geometry.setAttribute('color',new T.Uint8BufferAttribute(Uint8Array.from(t,v=>Math.round(v*255)),3,true))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometry.setIndex(index);geometry.computeVertexNormals()
 const map=pinnate()
 const material=new T.MeshStandardMaterial({name:'frond-mask',map,alphaTest:.47,
   vertexColors:true,side:T.DoubleSide,roughness:.72})
 return {name:'Copa ligera',material,geometry,local:new T.Matrix4(),
   dispose(){map.dispose();material.dispose();geometry.dispose()}}
}
