import test from 'node:test'
import assert from 'node:assert/strict'
import {astc,bloques} from '../src/astc.js'

// Lee los bloques como la gráfica, solo las dos formas que escribe astc.js.
function abre(datos,w,h){
 const px=new Uint8Array(w*h*4),bw=Math.ceil(w/4)
 for(let b=0;b<datos.length/16;b++){
   const d=datos.subarray(b*16,b*16+16),bit=i=>d[i>>3]>>(i&7)&1,lee=(en,n)=>{let v=0;for(let i=0;i<n;i++)v|=bit(en+i)<<i;return v}
   const modo=lee(0,11),forma=lee(13,4),opaco=modo===0x53
   assert.ok(opaco&&forma===8||modo===0x42&&forma===12);assert.equal(lee(11,2),0)
   const n=opaco?3:4,e=Array.from({length:n*2},(_,i)=>lee(17+i*8,8))
   assert.ok(e[1]+e[3]+e[5]>=e[0]+e[2]+e[4],'los colores van del oscuro al claro')
   for(let i=0;i<16;i++){
     const q=opaco?3:2;let w6=0;for(let k=0;k<q;k++)w6|=bit(127-i*q-k)<<k
     w6=opaco?w6<<3|w6:w6*21;if(w6>32)w6++
     const x=b%bw*4+i%4,y=(b/bw|0)*4+(i>>2)
     if(x<w&&y<h)for(let c=0;c<4;c++)px[(y*w+x)*4+c]=c<n?(((e[c*2]<<8|128)*(64-w6)+(e[c*2+1]<<8|128)*w6+32)>>6)>>8:255
   }
 }
 return px
}
const parecido=(a,b)=>{let s=0;for(let i=0;i<a.length;i++)s+=(a[i]-b[i])**2;return 10*Math.log10(255**2/(s/a.length||1e-9))}
const pinta=(w,h,f)=>{const px=new Uint8Array(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++)px.set(f(x,y),(y*w+x)*4);return px}

test('una lámina apretada se lee casi igual que la entera',()=>{
 const w=70,h=33,liso=pinta(w,h,()=>[31,140,200,255])
 assert.equal(astc({px:liso,w,h}).length,bloques(w,h))
 assert.deepEqual(abre(astc({px:liso,w,h}),w,h),liso)
 // Un degradado con grano, un rótulo de dos colores y una reja recortada.
 const muro=pinta(w,h,(x,y)=>{const g=(x*7919+y*104729)%13;return [120+x+g,100+y+g,90+g,255]})
 assert.ok(parecido(muro,abre(astc({px:muro,w,h}),w,h))>40)
 const rotulo=pinta(w,h,(x,y)=>(x>>1)+(y>>2)&1?[250,240,220,255]:[21,71,74,255])
 assert.deepEqual(abre(astc({px:rotulo,w,h}),w,h),rotulo)
 const reja=pinta(w,h,(x,y)=>x%5&&y%7?[0,0,0,0]:[60,62,66,255])
 assert.deepEqual(abre(astc({px:reja,w,h}),w,h),reja)
})
