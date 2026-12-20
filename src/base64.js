export function decodeBase64(text){
 if(Uint8Array.fromBase64)return Uint8Array.fromBase64(text)
 const binary=atob(text),out=new Uint8Array(binary.length)
 for(let i=0;i<out.length;i++)out[i]=binary.charCodeAt(i)
 return out
}
