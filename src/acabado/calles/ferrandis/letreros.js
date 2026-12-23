import * as T from 'three'
import {offset} from '../../../ratlla.js'
import {texture} from '../../../art.js'

// Rótulos propios de un tramo en una sola lámina y una sola malla. Son letras
// pintadas: ni logotipos ni fotos.
export class Letreros{
 lista=[]
 // Plano de w × h con centro en (x,z) del marco q; `giro` 0 mira a +z local.
 pon(q,x,z,y,w,h,giro,texto,{fondo='#f6f2e8',tinta='#1f2224',letra='bold 1em Georgia',alto=.68,borde}={}){this.lista.push({q,x,z,y,w,h,giro,texto,fondo,tinta,letra,alto,borde});return this}
 malla(height,nombre){
   if(!this.lista.length)return null
   const A=1024;let y=0,x=0,fila=0
   for(const l of this.lista){
     const e=Math.min(200/Math.max(.2,l.h)*Math.min(1,l.h/.5),1000/l.w);l.pw=Math.min(1000,Math.round(l.w*Math.min(150,e)));l.ph=Math.round(l.h*Math.min(150,e))
     if(x+l.pw+4>A){x=0;y+=fila+4;fila=0}
     l.px=x+2;l.py=y+2;x+=l.pw+4;fila=Math.max(fila,l.ph)
   }
   const B=y+fila<508?512:1024,lista=this.lista
   const mapa=texture(c=>{
     c.fillStyle='#fff';c.fillRect(0,0,A,B);c.textAlign='center';c.textBaseline='middle'
     for(const l of lista){
       c.fillStyle=l.fondo;c.fillRect(l.px-2,l.py-2,l.pw+4,l.ph+4)
       if(l.borde){c.strokeStyle=l.borde;c.lineWidth=3;c.strokeRect(l.px+4,l.py+4,l.pw-8,l.ph-8)}
       const filas=l.texto.split('\n');c.fillStyle=l.tinta
       filas.forEach((t,i)=>{const s=l.ph*l.alto/filas.length;c.font=l.letra.replace('1em',s.toFixed(0)+'px');c.fillText(t,l.px+l.pw/2,l.py+l.ph*(i+.53)/filas.length,l.pw*.93)})
     }
   },A,B)
   const p=[],n=[],uv=[],i=[]
   lista.forEach((l,j)=>{
     const [X,Z,a]=offset(l.q,l.x,l.z),g=a+l.giro,b=height(l.q[0],l.q[1])+l.y,ux=Math.cos(g)*l.w/2,uz=-Math.sin(g)*l.w/2
     for(const [s,t] of [[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(X+ux*s,b+t*l.h/2,Z+uz*s);n.push(Math.sin(g),0,Math.cos(g));uv.push((l.px+l.pw*(s+1)/2)/A,1-(l.py+l.ph*(1-t)/2)/B)}
     i.push(j*4,j*4+1,j*4+2,j*4,j*4+2,j*4+3)
   })
   const g=new T.BufferGeometry();for(const [k,v,s] of [['position',p,3],['normal',n,3],['uv',uv,2]])g.setAttribute(k,new T.Float32BufferAttribute(v,s));g.setIndex(i)
   const m=new T.Mesh(g,new T.MeshStandardMaterial({map:mapa,roughness:.7,emissiveMap:mapa,emissive:'#ffffff',emissiveIntensity:0}))
   m.name=nombre;m.receiveShadow=true
   return m
 }
}
