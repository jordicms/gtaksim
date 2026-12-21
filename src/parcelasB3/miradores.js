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

// BU 1015 is the low ring outside BU 1018. The glass follows its
// splayed front, with a round return at each end. Use the same
// outline from a distance and keep the upper rooms set well back.
export function aqua({quad},{base,h,p},close){
 const [x,z]=p[2],[u,v]=p[13],rim=[]
 const curve=(a,b,c)=>{
   const n=close?6:3
   for(let j=0;j<=n;j++){
     const t=j/n,r=1-t
     rim.push(a.map((x,k)=>x*r*r+2*r*t*b[k]+c[k]*t*t))
   }
 }
 curve([x+.068,z-1.42],[x-.424,z+.812],[x+2.552,z+.526])
 curve([u+2.784,v-.759],[u+4.083,v-1.296],[u+4.016,v-2.932])
 const back=[[x+1.67,z-1.496],[u-.376,v-.935]]
 for(let j=1;j<rim.length;j++){
   const a=rim[j-1],b=rim[j]
   const at=([x,z],y)=>[x,base+h+y,z]
   const band=(l,r,c)=>quad(c,at(a,l),at(b,l),at(b,r),at(a,r))
   const centre=back[j<rim.length/2?0:1]
   const side=j===rim.length/2?back[0]:centre
   quad('#ded5c4',at(b,-.231),at(a,-.231),at(side,-.231),at(centre,-.231))
   quad(white,at(a,.084),at(b,.084),at(centre,.084),at(side,.084))
   band(-.231,.084,white)
   band(.084,1.049,'#83cbd7')
   band(1.049,1.088,'#608c93')
   if(close){
     const n=Math.max(1,Math.ceil(dist(a,b)/1.392))
     for(let k=0;k<n;k++){
       const q=t=>a.map((x,i)=>x+t*(b[i]-x)+.014*(i?b[0]-a[0]:a[1]-b[1])/dist(a,b))
       const u=k/n,v=u+.017/dist(a,b)
       quad('#598d99',at(q(u),.085),at(q(v),.085),at(q(v),1.049),at(q(u),1.049))
     }
   }
 }
}
