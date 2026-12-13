import {createDefaultContainer,write,VK_FORMAT_BC1_RGB_UNORM_BLOCK} from 'three/addons/libs/ktx-parse.module.js'
import {grainPixels} from '../src/finishes.js'

// Fit the detail map's independent channels to a line in RGB space for each 4x4 block.
function compress(pixels,w){
 const bytes=new Uint8Array(Math.ceil(w/4)**2*8),view=new DataView(bytes.buffer)
 let pos=0
 const rgb565=([r,g,b])=>((r>>3)<<11)|((g>>2)<<5)|(b>>3)
 const unpack=n=>[(n>>11)*255/31,((n>>5)&63)*255/63,(n&31)*255/31]
 const error=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2
 for(let y=0;y<w;y+=4)for(let x=0;x<w;x+=4){
   const block=[]
   for(let j=0;j<4;j++)for(let i=0;i<4;i++){
     const n=4*(Math.min(w-1,y+j)*w+Math.min(w-1,x+i))
     block.push([pixels[n],pixels[n+1],pixels[n+2]])
   }
   let lo=0,hi=0,max=-1
   for(let i=0;i<16;i++)for(let j=i+1;j<16;j++){
     const d=error(block[i],block[j])
     if(d>max){max=d;lo=rgb565(block[i]);hi=rgb565(block[j])}
   }
   if(lo>hi)[lo,hi]=[hi,lo]
   if(lo===hi){if(hi<65535)hi++;else lo--}
   const a=unpack(hi),b=unpack(lo)
   const colors=[a,b,a.map((v,k)=>(2*v+b[k])/3),b.map((v,k)=>(2*v+a[k])/3)]
   let bits=0
   for(let i=0;i<16;i++){
     let best=Infinity,idx=0
     for(let k=0;k<4;k++){
       const d=error(block[i],colors[k])
       if(d<best){best=d;idx=k}
     }
     bits|=idx<<(i*2)
   }
   view.setUint16(pos,hi,true);view.setUint16(pos+2,lo,true);view.setUint32(pos+4,bits,true)
   pos+=8
 }
 return bytes
}
export function generateKTX(){
 const k=createDefaultContainer()
 k.vkFormat=VK_FORMAT_BC1_RGB_UNORM_BLOCK
 k.pixelWidth=k.pixelHeight=512
 Object.assign(k.dataFormatDescriptor[0],{colorModel:128,colorPrimaries:0,transferFunction:1,
   texelBlockDimension:[3,3,0,0],bytesPlane:[8,0,0,0,0,0,0,0],
   samples:[{bitOffset:0,bitLength:63,channelType:0,samplePosition:[0,0,0,0],sampleLower:0,sampleUpper:0xffffffff}]})
 let pixels=grainPixels()
 for(let n=512;n>=1;n/=2){
   const levelData=compress(pixels,n)
   k.levels.push({levelData,uncompressedByteLength:levelData.length})
   if(n===1)break
   const dst=new Uint8ClampedArray(n*n)
   for(let j=0;j<n;j+=2)for(let i=0;i<n;i+=2)for(let c=0;c<3;c++){
     const offset=(j*n+i)*4+c
     dst[j*n+i*2+c]=(pixels[offset]+pixels[offset+4]+pixels[offset+4*n]+pixels[offset+4*n+4])/4
   }
   pixels=dst
 }
 k.levelCount=k.levels.length
 return write(k)
}
