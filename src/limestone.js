import {DataTexture,MeshStandardMaterial,DoubleSide,RepeatWrapping,LinearFilter,LinearMipmapLinearFilter,Mesh,SRGBColorSpace} from 'three'
import {random,clamp} from './geo.js'
import {relief} from './pbr.js'

// A repeating panel of irregular limestone. Project onto the two closest
// centres, rounding the shoulders of the mortar joint. The height field
// is independent of the colour, so a light stone is not a raised one.
export function limestonePixels(size=256){
 const diffuse=new Uint8ClampedArray(size*size*4),height=new Uint8ClampedArray(diffuse.length)
 const rng=random(24911),cols=6,rows=9
 const stone=Array.from({length:cols*rows},()=>({
   x:.152+rng()*.696,y:.123+rng()*.754,shade:.71+.34*rng(),ochre:rng()
 }))
 const at=(x,y)=>stone[(x+cols)%cols+(y+rows)%rows*cols]
 const wave=a=>Math.sin(a*Math.PI*2/size)
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const k=4*(y*size+x)
   const u=cols*x/size+.021*wave(x*3+y*17)+.009*wave(x*29-y*7)
   const v=rows*y/size+.025*wave(x*21-y*13)+.043*wave(x*6+y*11)
   const l=Math.floor(u),b=Math.floor(v)
   let first=Infinity,second=Infinity,rock
   for(let j=b-1;j<=b+1;j++)for(let i=l-1;i<=l+1;i++){
     const q=at(i,j)
     const d=(i+q.x-u)**2+(j+q.y-v)**2
     if(d<first){second=first;first=d;rock=q}
     else if(d<second)second=d
   }
   const edge=Math.sqrt(second)-Math.sqrt(first)
   const bevel=clamp((edge-.031)*8.72,0,1)
   const mask=clamp((edge-.037)*30,0,1)
   const grain=(rng()+rng()-1)*17+wave(x*4+y*7)*4
   const value=rock.shade*(.91+.09*bevel)
   diffuse[k]=177+mask*(229*value-177)+grain
   diffuse[k+1]=163+mask*((179+27*rock.ochre)*value-163)+grain
   diffuse[k+2]=139+mask*((132+36*rock.ochre)*value-139)+grain
   height[k+1]=38+bevel*(139+28*wave(4*x-2*y)+18*rock.ochre)+.73*grain
   diffuse[k+3]=255
 }
 return {diffuse:new Uint8Array(diffuse.buffer),normal:relief(height,size,size,.0054)}
}

let shared
export function limestone(surface,root){
 if(!surface?.p.length)return
 if(!shared){
   const {diffuse,normal}=limestonePixels()
   const tile=pixels=>{
     const image=new DataTexture(pixels,256,256)
     image.wrapS=image.wrapT=RepeatWrapping
     image.generateMipmaps=true
     image.minFilter=LinearMipmapLinearFilter;image.magFilter=LinearFilter
     image.anisotropy=4;image.flipY=true;image.needsUpdate=true
     return image
   }
   const map=tile(diffuse)
   map.colorSpace=SRGBColorSpace
   shared=new MeshStandardMaterial({map,normalMap:tile(normal),vertexColors:true,roughness:.944,side:DoubleSide})
   shared.userData.sharedBlock=true
 }
 const mesh=new Mesh(surface.geometry(),shared)
 mesh.receiveShadow=mesh.castShadow=true
 mesh.name='Patios · piedra'
 root.add(mesh)
}
