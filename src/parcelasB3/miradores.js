import {dist} from '../geo.js'
import {tile} from '../parcelasA/piezas.js'

const white='#fbf7ed',dark='#a08972'
// Keep the short survey chords around the glazed bay. One narrow
// curved rail, not a row of balconies (or doors) on 30 cm walls.
export function curvedTerrace({quad},block,[start,end,glazed],tone,tiles){
 const {base,p,h}=block
 const point=(i,y)=>[p[i][0],base+y,p[i][1]]
 const lo=(block.foot??base-3)-base
 for(let j=0;j<p.length;j++){
   const k=(j+1)%p.length
   const outer=start<end?j>=start&&j<end:j>=start||j<end
   const w=dist(p[j],p[k])
   const strip=(y,z,c,pattern,unit)=>{
     const n=tiles&&pattern?Math.ceil(w/unit):1
     for(let q=0;q<n;q++){
       const at=(u,v)=>[p[j][0]+(p[k][0]-p[j][0])*u/n,base+v,p[j][1]+(p[k][1]-p[j][1])*u/n]
       const pts=[at(q,y),at(q+1,y),at(q+1,z),at(q,z)]
       if(pattern&&tiles)tile(tiles,pattern,...pts,c)
       else quad(c,...pts)
     }
   }
   if(!outer){quad(tone,point(j,lo),point(k,lo),point(k,h),point(j,h));continue}
   strip(lo,.532,tone)
   strip(.532,h-.354,glazed?(tiles?'#b9ccce':'#798786'):tone,glazed?'galeria':null,1.311)
   strip(h-.354,h+.095,white)
   if(tiles)strip(h+.094,h+.837,white,'balaustre',.881)
   else strip(h+.096,h+.835,'#d7c7af')
   strip(h+.835,h+.954,white)
 }
}

// Semicircular mould above the shutter at the centre of the gable.
// Preserve the shade and curved silhouette in the simple mesh.
export function archMould({quad},{at,point},[t,w,y,c=white],far){
 const mid=at(t),r=w/2,n=far?5:12
 const p=(j,r,d)=>point(mid-r*Math.cos(Math.PI*j/n),y+r*Math.sin(Math.PI*j/n),d)
 for(let j=0;j<n;j++){
   quad(dark,p(j,r,.071),p(j+1,r,.071),p(j+1,r,.236),p(j,r,.236))
   quad(c,p(j,r,.236),p(j+1,r,.236),p(j+1,r+.078,.236),p(j,r+.078,.236))
   if(!far)quad(c,p(j,r+.078,.236),p(j+1,r+.078,.236),p(j+1,r+.078,.023),p(j,r+.078,.023))
 }
}
