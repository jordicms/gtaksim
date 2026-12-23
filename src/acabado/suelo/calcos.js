import * as T from 'three'
import {random} from '../../geo.js'
import {texture} from '../../art.js'

// Tapas, sumideros y hojas caídas: una sola llamada con un atlas de 4 × 2.
const {PI,cos,sin}=Math,W=256
export const celda={redonda:0,agua:1,sumidero:2,arqueta:3,hoja:4}
// El mismo dibujo sirve para el color y para la altura.
function dibujo(c,w,h,relieve){
 const r=random(8214),k=w/1024,gris=v=>`rgb(${v},${v},${v})`
 const tono=(color,alto)=>relieve?gris(alto):color
 c.scale(k,k);c.fillStyle=relieve?gris(128):'#00000000';if(relieve)c.fillRect(0,0,1024,512)
 const en=(n,f)=>{c.save();c.translate(n%4*W+W/2,Math.floor(n/4)*W+W/2);f();c.restore()}
 const disco=(x,y,s,t)=>{c.fillStyle=t;c.beginPath();c.arc(x,y,s,0,2*PI);c.fill()}
 const caja=(x,y,a,b,t)=>{c.fillStyle=t;c.fillRect(x-a/2,y-b/2,a,b)}
 const sucio=(n,a)=>{if(relieve)return;for(let i=0;i<n;i++){const s=3+r()*26,x=(r()-.5)*W,y=(r()-.5)*W,g=c.createRadialGradient(x,y,0,x,y,s);g.addColorStop(0,r()<.6?`rgba(18,14,10,${a})`:`rgba(150,112,74,${a})`);g.addColorStop(1,'rgba(0,0,0,0)');c.globalCompositeOperation='source-atop';c.fillStyle=g;c.fillRect(x-s,y-s,2*s,2*s)}c.globalCompositeOperation='source-over'}
 const letrero=(t,y,s)=>{c.fillStyle=tono('#5d5b57',215);c.font=`700 ${s}px Arial`;c.textAlign='center';c.textBaseline='middle';c.fillText(t,0,y)}
 en(0,()=>{
   disco(0,0,122,tono('#5c5852',118));disco(0,0,113,tono('#4a4743',160));disco(0,0,102,tono('#181716',40));disco(0,0,99,tono('#474541',140))
   for(let a=0;a<32;a++)for(let q=0;q<5;q++){const s=36+q*13,g=(a+q%2*.5)*PI/16;c.save();c.translate(cos(g)*s,sin(g)*s);c.rotate(g);caja(0,0,7,s*.11,tono('#66635d',212));c.restore()}
   disco(0,0,29,tono('#4b4945',150));letrero('SANEJAMENT',0,8.4)
   for(const s of [-1,1])caja(s*88,0,9,15,tono('#0f0e0d',20));sucio(46,.2)
 })
 en(1,()=>{
   caja(0,0,240,240,tono('#5f5b54',122));caja(0,0,214,214,tono('#15140f',30));caja(0,0,206,206,tono('#4c4a46',150))
   for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++)if(Math.abs(j)>1){c.save();c.translate(i*17,j*17);c.rotate((i+j)%2?PI/4:-PI/4);caja(0,0,14,4.4,tono('#67645e',215));c.restore()}
   caja(0,0,190,40,tono('#454340',140));letrero('AIGUA',1,30);sucio(40,.2)
 })
 en(2,()=>{
   caja(0,0,250,250,tono('#4e4c48',150));caja(0,0,222,214,tono('#0b0a09',10))
   for(let i=-6;i<=6;i++)caja(i*17.2,0,8,216,tono('#55534e',190))
   for(const y of [-54,54])caja(0,y,222,11,tono('#514f4a',180));sucio(40,.26)
 })
 en(3,()=>{
   caja(0,0,250,250,tono('#6a655c',120))
   for(const x of [-60,60]){caja(x,0,112,226,tono('#161512',25));caja(x,0,107,221,tono('#514f4a',145))
     for(let i=-3;i<=3;i++)for(let j=-8;j<=8;j++){c.save();c.translate(x+i*14.5,j*13);c.rotate((i+j)%2?.78:-.78);caja(0,0,11,3.6,tono('#6b6861',212));c.restore()}
     for(const y of [-98,98])disco(x,y,5,tono('#0f0e0c',20))}
   sucio(50,.2)
 })
 for(let n=4;n<8;n++)en(n,()=>{
   // Hoja ovalada, seca o aún verdosa, con su nervio y un borde mordido.
   const seca=['#8f6a34','#a98442','#77592f','#7d7a3a'][n-4],l=112,g=[46,40,52,43][n-4]
   c.rotate(-.12+r()*.24);c.beginPath();c.moveTo(-l,0)
   const m=16;for(let i=1;i<=2*m;i++){const s=i<=m?1:-1,t=i<=m?i/m:(2*m-i)/m;c.lineTo(-l+2*l*t,s*g*sin(PI*t**.85)*(.93+.12*r()))}
   c.closePath();c.fillStyle=tono(seca,150);c.fill();sucio(26,.24)
   c.strokeStyle=tono('#5c4322',205);c.lineWidth=5;c.beginPath();c.moveTo(-l-8,2);c.lineTo(l*.94,0);c.stroke()
   c.lineWidth=2.2;for(let i=1;i<7;i++)for(const s of [-1,1]){const x=-l+i*30;c.beginPath();c.moveTo(x,0);c.lineTo(x+25,s*g*.72*sin(PI*Math.min(1,(x+l+20)/(2*l))));c.stroke()}
 })
}
function normales(){
 const w=384,h=192,c=document.createElement('canvas');c.width=w;c.height=h
 const g=c.getContext('2d',{willReadFrequently:true});dibujo(g,w,h,true)
 const a=g.getImageData(0,0,w,h).data,d=new Uint8Array(w*h*4),v=(x,y)=>a[4*(Math.min(h-1,Math.max(0,y))*w+Math.min(w-1,Math.max(0,x)))]
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const k=4*((h-1-y)*w+x),dx=(v(x-1,y)-v(x+1,y))/255*1.5,dy=(v(x,y+1)-v(x,y-1))/255*1.5,l=1/Math.hypot(dx,dy,1)
   d[k]=127.5*(1+dx*l);d[k+1]=127.5*(1+dy*l);d[k+2]=127.5*(1+l);d[k+3]=255
 }
 const t=new T.DataTexture(d,w,h);t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true
 return t
}
// Una lámina y un material para todas las calles.
let comun
function material(small){
 if(comun)return comun
 const mapa=texture((c,w,h)=>dibujo(c,w,h),small?512:640,small?256:320)
 mapa.wrapS=mapa.wrapT=T.ClampToEdgeWrapping;mapa.anisotropy=small?2:8
 const mat=new T.MeshStandardMaterial({map:mapa,normalMap:small?null:normales(),alphaTest:.5,roughness:.68,metalness:0,side:T.DoubleSide,
   polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
 mat.customProgramCacheKey=()=>'suelo-calcos'
 mat.onBeforeCompile=shader=>{
   shader.vertexShader='attribute vec2 celda;\n'+shader.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
     vMapUv=(uv+celda)*vec2(.25,.5);
     #ifdef USE_NORMALMAP
       vNormalMapUv=vMapUv;
     #endif`)
 }
 return comun=mat
}
// filas: {celda, p:[x,y,z], giro, w, d, vuelco, tono}
export function calcos(filas,small){
 const mat=material(small)
 const g=new T.PlaneGeometry(1,1).rotateX(-PI/2),m=new T.InstancedMesh(g,mat,filas.length),o=new T.Object3D(),c=new T.Color()
 const q=new Float32Array(filas.length*2)
 filas.forEach((f,i)=>{
   o.position.set(...f.p);o.rotation.set(f.vuelco||0,f.giro,(f.vuelco||0)*.6,'YXZ');o.scale.set(f.w,1,f.d);o.updateMatrix()
   m.setMatrixAt(i,o.matrix);m.setColorAt(i,c.setScalar(f.tono||1))
   q[2*i]=f.celda%4;q[2*i+1]=1-Math.floor(f.celda/4)
 })
 g.setAttribute('celda',new T.InstancedBufferAttribute(q,2))
 m.name='Tapas y hojas';m.receiveShadow=true;m.computeBoundingSphere()
 return m
}
