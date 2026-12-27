import * as T from 'three'
import {materials,resolution} from './surfaceTypes.js'

// The WebP is four monochrome panels per row to avoid chroma subsampling
// of the normal components. Canvas reads from the top left. WebGL samples
// from the bottom left, so invert rows within each layer, never the stack.
export function unpackMaps(pixels,size,layers=materials.length){
 if(!Number.isInteger(size)||size<=0||pixels.length!==size*size*16*layers)throw Error('Atlas de materiales incompleto')
 const data=new Uint8Array(size*size*4*layers),step=4*size
 for(let layer=0;layer<layers;layer++)for(let y=0;y<size;y++){
   let src=(layer*size+y)*4*step,dst=(layer*size+size-1-y)*step
   for(let x=0;x<size;x++,src+=4){
     data[dst++]=pixels[src]
     data[dst++]=pixels[src+step]
     data[dst++]=pixels[src+step*2]
     data[dst++]=pixels[src+step*3]
   }
 }
 return data
}

export function arrayMap(data,size){
 const t=new T.DataArrayTexture(data,size,size,materials.length)
 t.name='Enlucido, ladrillo, piedra, baldosa, teja y hormigón'
 t.wrapS=t.wrapT=T.RepeatWrapping
 t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter
 t.generateMipmaps=true;t.anisotropy=size>=resolution?4:2
 t.colorSpace=T.NoColorSpace;t.needsUpdate=true
 return t
}

export function neutralSurfaces(){
 const data=new Uint8Array(materials.length*4)
 for(let i=0;i<materials.length;i++)data.set([128,128,128,210],i*4)
 return {value:arrayMap(data,1)}
}

// Never stall the first frame or a trip for optional surface detail.
// Both levels share a uniform, including meshes already resident at decode.
export function prepareSurfaces(canvas,small,source){
 const maps=neutralSurfaces()
 canvas.dataset.materials='loading'
 const image=new Image()
 image.decoding='async'
 image.src=source
 image.decode().then(()=>{
   // El móvil baja la de la mitad de lado; el archivo suelto lleva siempre la grande.
   const lado=image.naturalWidth/4
   if(lado!==resolution&&!(small&&lado===resolution/2)||image.naturalHeight!==materials.length*lado)throw Error('Dimensiones inesperadas')
   const c=document.createElement('canvas'),size=small?resolution/2:resolution
   c.width=size*4;c.height=size*materials.length
   const ctx=c.getContext('2d',{alpha:false,willReadFrequently:true})
   ctx.drawImage(image,0,0,c.width,c.height)
   const data=unpackMaps(ctx.getImageData(0,0,c.width,c.height).data,size)
   c.width=c.height=1
   const previous=maps.value
   maps.value=arrayMap(data,size)
   previous.dispose()
   canvas.dataset.materials=String(size)
 }).catch(()=>{canvas.dataset.materials='fallback'})
 return maps
}
