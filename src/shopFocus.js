import * as T from 'three'
import {artwork,centreSides,centreStoreys,avenueSides,bayerSides,tomasSides,thumbnailColumns,thumbnailRows} from './shopStyle.js'
import {elevationArt} from './elevationArt.js'

export const slots=12
const additional={...centreSides,...centreStoreys,...avenueSides,...bayerSides,...tomasSides,'dental-side':'clinica-dental','vicente-side':'casa-vicente','neutral-side':'neutral'}

export function shopPositions(catalog){
 const centres=new Map(catalog.map(row=>[row.id,row.p]))
 return artwork.map(id=>centres.get(additional[id]||id.replace(/-upper$/,'')))
}

// Hold onto a panel for another three metres at the boundary, to prevent
// frequent uploads when the player walks between closely spaced stores.
export function nearby(centres,ids,x,z){
 const candidates=[]
 for(let i=0;i<centres.length;i++){
   const p=centres[i]
   if(!p||Math.abs(x-p[0])>66||Math.abs(z-p[1])>66)continue
   const d=Math.hypot(x-p[0],z-p[1])-(ids.includes(i)?3:0)
   if(d<62)candidates.push({i,d})
 }
 return candidates.sort((a,b)=>a.d-b.d||a.i-b.i).slice(0,ids.length).map(e=>e.i)
}

export function paintQueue(wanted,ids){
 const missing=wanted.filter(i=>!ids.includes(i))
 const free=[]
 for(let i=0;i<ids.length;i++)if(!wanted.includes(ids[i]))free.push(i)
 return missing.map((id,i)=>[id,free[i]])
}

// A small moving set of independent full-size elevations. The permanent
// atlas provides an immediate fallback while the nearest signs are drawn.
// Each update replaces one layer without uploading the rest of the city.
export function closeShops(catalog,mobile){
 const width=mobile?512:768,height=width/2,stride=width*height*4
 const data=new Uint8Array(slots*stride)
 const layers=new T.DataArrayTexture(data,width,height,slots)
 layers.name='Escaparates cercanos'
 layers.colorSpace=T.SRGBColorSpace
 layers.magFilter=T.LinearFilter;layers.minFilter=T.LinearMipmapLinearFilter
 layers.generateMipmaps=true;layers.anisotropy=mobile?2:4;layers.needsUpdate=true
 const ids=new Float32Array(slots).fill(-1),centres=shopPositions(catalog)
 const canvas=document.createElement('canvas')
 canvas.width=width;canvas.height=height
 const g=canvas.getContext('2d',{willReadFrequently:true})
 g.scale(width/512,height/256)
 let oldX=Infinity,oldZ=Infinity,queue=[]
 function update(x,z){
   const delta=(oldX-x)**2+(oldZ-z)**2
   if(delta>=2.25){
     oldX=x;oldZ=z
     queue=paintQueue(nearby(centres,ids,x,z),ids)
   }
   if(!queue.length)return
   const count=delta>3600?3:1
   for(let j=0;j<count&&queue.length;j++){
     const [id,slot]=queue.shift()
     g.clearRect(0,0,512,256)
     g.save()
     elevationArt(g,artwork[id])
     g.restore()
     data.set(g.getImageData(0,0,width,height).data,slot*stride)
     ids[slot]=id
     layers.addLayerUpdate(slot)
   }
   layers.needsUpdate=true
 }
 function bind(shader){
   shader.uniforms.nearPages={value:layers}
   shader.uniforms.pageId={value:ids}
   shader.vertexShader='uniform float pageId['+slots+']; varying vec3 closePage;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     closePage=vec3(0.,0.,-1.);
     if(uv.x>=1.){
       vec2 grid=vec2(uv.x-1.,1.-uv.y)*vec2(${thumbnailColumns}.,${thumbnailRows}.);
       float id=floor(grid.x)+floor(grid.y)*${thumbnailColumns}.;
       closePage.xy=fract(grid);
       for(int i=0;i<${slots};i++)if(pageId[i]==id)closePage.z=float(i);
     }
   `)
   shader.fragmentShader='uniform highp sampler2DArray nearPages; varying vec3 closePage;\n'+shader.fragmentShader
 }
 return {update,bind,restore(){layers.clearLayerUpdates();layers.needsUpdate=true}}
}
