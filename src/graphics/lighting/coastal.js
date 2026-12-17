import * as T from 'three'

// Compact, original environment for the display cars and metal/glass tests.
// A diffuse coastline, pale cornices and a broad blue sky. The sun is still
// a separate shadow-casting light supplied by sky.js.
export function coastalEnvironment(){
 const w=512,h=256,data=new Uint8Array(w*h*4)
 const sky=new T.Color('#649dd4'),haze=new T.Color('#d6e7ea'),sea=new T.Color('#439693')
 const road=new T.Color('#675f58'),sand=new T.Color('#ecdabc'),green=new T.Color('#41665b')
 const c=new T.Color()
 for(let x=0;x<w;x++){
   const a=x*2*Math.PI/w
   const island=.021+.096*Math.exp(-((a-2.8)**2)/.38)+.009*Math.sin(a*15)
   const ridge=.13+Math.floor(6*(.5+.5*Math.sin(Math.floor(x/16)*8.57)))*.026
   for(let y=0;y<h;y++){
     const v=y/h*2-1,i=(y*w+x)*4
     const elevation=Math.sin(v*Math.PI/2)
     if(elevation>0){
       c.copy(haze).lerp(sky,Math.min(1,elevation*1.65))
       if(elevation<island)c.copy(green).lerp(haze,.39)
       if(a>3.32&&a<6.12&&elevation<ridge){
         c.copy(sand)
         if(y%8<4&&x%9>1)c.copy(green).lerp(sky,.22)
         else if(y%8===7)c.multiplyScalar(.62)
       }
     }else{
       c.copy(road).lerp(sand,.47*(1+elevation))
       if(elevation>-.09&&a<3.32)c.copy(sea).lerp(haze,.32)
     }
     c.convertLinearToSRGB()
     data[i]=255*c.r;data[i+1]=255*c.g;data[i+2]=255*c.b;data[i+3]=255
   }
 }
 const map=new T.DataTexture(data,w,h)
 map.colorSpace=T.SRGBColorSpace;map.mapping=T.EquirectangularReflectionMapping
 map.magFilter=map.minFilter=T.LinearFilter;map.needsUpdate=true
 return map
}
