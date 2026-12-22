// Ciudad ligera de la llegada. Un único archivo binario comprimido:
// cabecera JSON, alturas, edificios y árboles en columnas de bytes e imágenes.
export const version=1
export const columns=10,leaves=6
export function pack(header,heights,boxes,trees,images){
 const {count}=header
 const head=new TextEncoder().encode(JSON.stringify({...header,version,images:images.map(b=>b.length)}))
 const bytes=new Uint8Array(4+head.length+heights.length*2+count*columns+trees.length+images.reduce((n,b)=>n+b.length,0))
 new DataView(bytes.buffer).setUint32(0,head.length,true)
 bytes.set(head,4)
 let at=4+head.length
 // Las diferencias entre vecinos comprimen mejor que las alturas.
 for(const shift of [0,8])for(let i=0,last=0;i<heights.length;i++){bytes[at++]=(heights[i]-last&0xffff)>>shift;last=heights[i]}
 bytes.set(boxes,at);at+=boxes.length
 bytes.set(trees,at);at+=trees.length
 for(const image of images){bytes.set(image,at);at+=image.length}
 return bytes
}
export function unpack(buffer){
 const bytes=new Uint8Array(buffer),size=new DataView(buffer).getUint32(0,true)
 const header=JSON.parse(new TextDecoder().decode(bytes.subarray(4,4+size)))
 if(header.version!==version)throw Error('Llegada de otra versión')
 let at=4+size
 const n=header.nx*header.nz,heights=new Int16Array(n)
 for(let i=0,last=0;i<n;i++){last=last+(bytes[at+i]|bytes[at+n+i]<<8)<<16>>16;heights[i]=last}
 at+=n*2
 const boxes=bytes.subarray(at,at+=header.count*columns)
 const trees=bytes.subarray(at,at+=header.grove*leaves)
 const images=header.images.map(length=>bytes.subarray(at,at+=length))
 return {...header,heights,boxes,trees,images}
}
