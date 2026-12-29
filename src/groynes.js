import * as T from 'three'
import axes from '../data/espigones.json' with {type:'json'}
import {dist,move,random,segment,yaw} from './geo.js'
import {Batch} from './art.js'
import {tideLine} from './strand.js'
import {unaSubida} from './unaSubida.js'

// OSM splits the offshore arm opposite the Torreón into three connected ways.
// Keep the original references, joining the common ends only for drawing.
const points=id=>axes.find(([key])=>key===id)[1]
export const groynes=axes.slice(0,-2).map(([id,line])=>[id,id===552443321?
 [...points(586081087).slice(0,-1),...line,...points(586081086).slice(1)]:line])

const segments=groynes.flatMap(([,line])=>line.slice(1).map((b,j)=>[line[j],b]))
// Do not distribute seasonal parasols or boats on the armour stone.
export function nearStone(x,z,r=4){
 return segments.some(([a,b])=>z>Math.min(a[1],b[1])-r&&z<Math.max(a[1],b[1])+r&&
     x>Math.min(a[0],b[0])-r&&x<Math.max(a[0],b[0])+r&&segment(x,z,a,b).d<r)
}

// Approximate distance in metres to the beach and the rock heads. A long
// narrow groyne must not produce a stripe all the way out to sea. The two
// channels share the projection used by the fragment shader, 2 m per cell.
export const shelf=[-256,-2080,1536,6656]
export function shelfGrid(shore){
 const [x0,z0,w,h]=shelf,W=w/2,H=h/2
 const a=new Uint8Array(W*H*2).fill(255)
 function line(p,c){
   for(let i=1;i<p.length;i++){
     const [x,z]=p[i-1],[u,v]=p[i]
     const n=Math.max(1,Math.ceil(Math.hypot(u-x,v-z)))
     for(let j=0;j<=n;j++){
       const col=Math.floor((x+(u-x)*j/n-x0)*.5),row=Math.floor((z+(v-z)*j/n-z0)*.5)
       if(col<0||col>=W||row<0||row>=H)continue
       a[2*(row*W+col)+c]=0
     }
   }
 }
 line(tideLine(shore),0)
 for(const [,p] of groynes)line(p,1)
 // Two chamfer sweeps. Orthogonal distance is 3 units, diagonal 4.
 for(const d of [1,-1]){
   const dz=2*W*d,dx=2*d
   for(let z=d>0?1:H-2;z>=0&&z<H;z+=d){
     let i=2*(z*W+(d>0?1:W-2))
     for(let x=1;x<W-1;x++,i+=dx){
       for(let j=i;j<=i+1;j++){
         const k=j-dz
         a[j]=Math.min(a[j],a[j-dx]+3,a[k]+3,a[k-dx]+4,a[k+dx]+4)
       }
     }
   }
 }
 return {data:a,width:W,height:H}
}
// La rejilla cuenta por pasos y deja curvas de nivel en el agua. Se alisa y se
// guarda en raíz: mismo peso y mucho más fino junto a la orilla.
function alisada({data,width:w,height:h}){
 const out=new Uint8Array(data.length),fila=new Float32Array(w*2)
 const suma=new Float32Array(w*2),R=2,n=2*R+1
 for(let z=-R;z<R;z++)for(let i=0;i<w*2;i++)suma[i]+=data[Math.min(h-1,Math.max(0,z))*w*2+i]
 for(let z=0;z<h;z++){
   const entra=Math.min(h-1,z+R)*w*2,sale=Math.max(0,z-R)*w*2
   for(let i=0;i<w*2;i++){suma[i]+=data[entra+i];fila[i]=suma[i];suma[i]-=data[sale+i]}
   for(let c=0;c<2;c++){
     let s=0
     for(let x=-R;x<R;x++)s+=fila[Math.min(w-1,Math.max(0,x))*2+c]
     for(let x=0;x<w;x++){
       s+=fila[Math.min(w-1,x+R)*2+c]
       out[(z*w+x)*2+c]=Math.round(Math.sqrt(s/(n*n*255))*255)
       s-=fila[Math.max(0,x-R)*2+c]
     }
   }
 }
 return {data:out,width:w,height:h}
}
export function shelfTexture(shore){
 const carta=()=>alisada(shelfGrid(shore)),{data,width,height}=carta()
 const tex=unaSubida(new T.DataTexture(data,width,height,T.RGFormat),()=>carta().data)
 tex.magFilter=tex.minFilter=T.LinearFilter
 tex.needsUpdate=true
 return tex
}

export function riprap(scene,edge,stone){
 const b=new Batch(scene,332),rng=random(2604),formas=[stone].flat()
 let cuenta=0
 // A lower ring of wet, darker boulders frames an irregular dry crest.
 // The accessible beach ends just short of the water. Landward roots
 // buried under the sand do not put boulders across the promenade.
 const colour=['#aaa69c','#c9c2b4','#a9a498','#bab4a8','#c1bbae','#d3cab8']
 const wet=['#8d8d86','#a19d94','#98968d','#aca79d']
 for(const [a,end] of segments){
   const angle=yaw(a,end),length=dist(a,end)
   for(let i=0;i<length;i+=1.48+rng()*.73){
     const q=move(a,angle,i)
     if(q[0]<edge(q[1])-1.3)continue
     const sides=[0,-1,1]
     for(const side of sides){
       const [x,z]=move(q,angle,rng()-.5,1.87*side+(rng()-.5)*.84)
       const scale=(side?1:1.28)*(.92+rng()*.57)
       const palette=side?wet:colour
       // La forma sale de la cuenta, sin gastar azar: los bloques no se mueven.
       b.add(formas[cuenta++%formas.length],palette[Math.floor(rng()*palette.length)],x,(side?-.44:-.13)+rng()*.52,z,
         scale,scale*(.78+.38*rng()),1.19*scale,rng()*Math.PI,(rng()-.5)*.68,(rng()-.5)*.83)
     }
   }
 }
 b.flush()
}
