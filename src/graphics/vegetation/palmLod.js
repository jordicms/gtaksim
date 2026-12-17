import * as T from 'three'
import {random} from '../../geo.js'

// One small cut-out for every folded leaflet strip in the middle distance.
// It is generated locally. A broad central spine survives in the mip chain.
function pinnate(avenue=false){
 const w=256,h=64,pixels=new Uint8Array(w*h*4)
 const pairs=avenue?36:22
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const u=(x+.5)/w,v=(y+.5)/h*2-1,d=Math.abs(v)
   const phase=pairs*(u-.118*d)+Math.sin(7*u+v)*.37+.19*Math.sin(u*19.-2*d)
     +(avenue?d*.53*Math.sin(16*u+v*1.6)+.37*v:0)
   const blade=Math.round(phase)
   const gap=Math.abs(phase-blade)
   const variation=Math.sin(blade*72.17+(v>0?7:0))
   const length=.91+.105*variation+.06*Math.sin(9*blade)
   const shade=191+22*variation+16*Math.cos(23*u)+13*v+(avenue?14-30*gap+24*d:0)
   const i=(y*w+x)*4
   pixels[i]=d<.056?237:shade*.98;pixels[i+1]=d<.056?201:shade;pixels[i+2]=shade*.9
   // Open spaces between the pinnae even in the middle of the blade.
   // Vary the tip length without breaking the continuous midrib.
   const extent=avenue?length-.044+.069*Math.sin(blade*17+v):length
   const width=avenue?.381+.047*variation-.204*d*d:.466+.026*variation-.235*d*d
   pixels[i+3]=d<(avenue?.046:.066)||d<extent&&gap<width?255:0
 }
 const map=new T.DataTexture(pixels,w,h)
 map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter
 map.generateMipmaps=true;map.anisotropy=4;map.needsUpdate=true
 return map
}

// Keep the twenty independently posed rachises in avenue.palm. Their
// length, tint and tilt are already part of the source instance matrix.
export function avenueLeaf(){
 const positions=[],colors=[],uv=[],index=[],steps=12
 for(let i=0;i<=steps;i++){
   const u=i/steps
   const width=(.175+.46*Math.sin(u*Math.PI))*(1-u**6)+.012
   for(const side of [-1,0,1]){
     const id=positions.length/3,slant=width*side
     positions.push(u*3.55,u*3.8-u*u*4.85-Math.abs(slant)*.68,slant+.034*Math.sin(5.15*u))
     uv.push(u,(side+1)*.5)
     const light=(.66+.34*Math.sin(2.4*u))*(side>0?.88:1)
     colors.push(light,light,.89*light)
     if(i&&side!==-1)index.push(id-4,id-1,id,id-4,id,id-3)
   }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geometry.setAttribute('color',new T.Uint8BufferAttribute(Uint8Array.from(colors,k=>Math.round(255*k)),3,true))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometry.setIndex(index);geometry.computeVertexNormals()
 const material=new T.MeshStandardMaterial({name:'frond',map:pinnate(true),alphaTest:.47,
   vertexColors:true,side:T.DoubleSide,roughness:.72})
 const mesh=new T.Mesh(geometry,material)
 mesh.name='Hoja'
 return mesh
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
