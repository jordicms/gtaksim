import {ShapeUtils,Vector2} from 'three'
import {dist} from '../geo.js'
import {tile} from './piezas.js'

const ivory='#fffcf4',brown='#ba8168',floor='#d1ad91'
const mix=(a,b,t)=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]

// Villa Magna. Each round gallery follows the BU line rather than a
// cylinder stuck onto the facade. The top has a full masonry parapet.
// The first two solids enclose the stairs. The others are the actual
// obstacles on the garden level, shared with privateGround.
export function curvedLoggias(walls,tiles,block,profile){
 const {ground,bays,windows,pilasters,salmon,cream,glazed}=profile
 const {base,p,h,levels}=block,step=h/levels
 const at=(v,y)=>[v[0],base+y,v[1]]
 const quad=(c,a,b,d,e)=>walls.quad(a,b,d,e,c,0,0)
 const band=(a,b,y,z,c,texture)=>{
   const q=[at(a,y),at(b,y),at(b,z),at(a,z)]
   if(tiles&&texture)tile(tiles,texture,...q,c)
   else if(texture!=='barras')quad(texture&&texture!=='ladrillo'?'#cac9bd':c,...q)
 }
 const frame=(a,b)=>{
   const w=dist(a,b),u=(b[0]-a[0])/w,v=(b[1]-a[1])/w
   return {w,xy:(x,d=0)=>[a[0]+x*u+v*d,a[1]+x*v-u*d]}
 }
 const brick=(a,b,y,z,c=salmon)=>{
   const n=tiles?Math.ceil(dist(a,b)/1.826):1,m=tiles?Math.ceil((z-y)/1.574):1
   for(let j=0;j<n;j++)for(let i=0;i<m;i++)band(mix(a,b,j/n),mix(a,b,(j+1)/n),y+(z-y)*i/m,y+(z-y)*(i+1)/m,c,'ladrillo')
 }
 for(const [j,ring]of ground.entries()){
   for(const [k,a]of ring.entries()){
     const b=ring[(k+1)%4]
     if(j<2)brick(a,b,-2.631,step,brown)
     else band(a,b,-2.631,step,brown)
     if(j>=2||k%2)continue
     const {w,xy}=frame(a,b),y=block.entrances[j][k/2]-base-.054
     const x=w*.5,left=x-.946,right=x+.946
     band(xy(left,.018),xy(right,.018),y,y+2.598,ivory,'arco')
     if(tiles)for(let s=0;s<12;s++){
       const q=m=>[x-.946*Math.cos(m*Math.PI/12),y+1.653+.945*Math.sin(m*Math.PI/12)]
       const [u,v]=q(s),[r,t]=q(s+1)
       quad(cream,at(xy(u,.044),v),at(xy(r,.044),t),at(xy(r,.044),t+.084),at(xy(u,.044),v+.084))
     }
   }
 }
 // The soffit runs uninterrupted between the actual outline and both cores.
 const triangles=ShapeUtils.triangulateShape(p.map(v=>new Vector2(...v)),[])
 for(const [i,j,k]of triangles)walls.tri(at(p[i],step-.213),at(p[j],step-.213),at(p[k],step-.213),cream)
 const skip=new Set()
 for(const [start,end,closed=[]]of bays){
   const {w,xy}=frame(p[start],p[end]),depth=Math.min(1.412,w*.269)
   const left=xy(0,-depth),right=xy(w,-depth)
   // Continue both jambs back from the shoulder to the glazed doors.
   band(left,right,step-.213,h,salmon)
   for(const [inside,outside]of [[left,p[start]],[right,p[end]]])band(inside,outside,step-.213,h,cream)
   for(let n=1;n<levels;n++){
     const y=step*n
     band(xy(.287,-depth+.025),xy(w-.292,-depth+.025),y,y+step-.311,glazed,'media')
   }
   for(let i=start;i<end;i++){
     skip.add(i)
     const a=p[i],b=p[i+1],cheek=i===start||i===end-1
     const {xy:edge,w:len}=frame(a,b)
     const back=q=>mix(left,right,((q[0]-p[start][0])*(p[end][0]-p[start][0])+(q[1]-p[start][1])*(p[end][1]-p[start][1]))/(w*w))
     const x=back(a),z=back(b)
     const atFloor=(v,c)=>quad(c,at(a,v),at(b,v),at(z,v),at(x,v))
     for(let n=1;n<=levels;n++){
       const y=step*n,top=n===levels
       band(a,b,y-.215,y,salmon)
       if(n>1)atFloor(y-.215,cream)
       if(!top)atFloor(y,floor)
       if(top||cheek)band(a,b,y,y+(top?1.123:.923),top?salmon:cream)
       else if(tiles){
         // Narrow strips on the curve, without 15 copies of the entire
         // railing texture on a single circular bay.
         const count=Math.max(1,Math.round(len/.117))
         for(let j=0;j<count;j++){
           const u=len*(j+.5)/count
           const point=(d,h)=>at(edge(u+d,.012+h*(1-h)*.223),y+h)
           quad(ivory,point(-.013,.052),point(.013,.052),point(.013,.439),point(-.013,.439))
           quad(ivory,point(-.013,.439),point(.013,.439),point(.013,.925),point(-.013,.925))
         }
         band(a,b,y+.032,y+.077,ivory)
       }
       if(!top&&closed.includes(n)){
         const glass=(u,y)=>at(edge(u,-.054),y)
         const sill=y+(cheek?.91:.094)
         quad('#8b9b9f',glass(0,sill),glass(len,sill),glass(len,y+step-.22),glass(0,y+step-.22))
         if(tiles&&(i-start)%3===0)band(edge(.005,-.037),edge(.054,-.037),sill,y+step-.219,ivory)
       }
       const lip=y+(top?1.122:.923)
       band(a,b,lip,lip+.067,top?brown:ivory)
       if(tiles)quad(top?brown:ivory,at(a,lip+.067),at(b,lip+.067),at(edge(len,-.093),lip+.067),at(edge(0,-.093),lip+.067))
     }
   }
 }
 for(const [i,a]of p.entries()){
   if(skip.has(i))continue
   const b=p[(i+1)%p.length],{w,xy}=frame(a,b)
   brick(a,b,step-.213,h+.452)
   band(a,b,h+.452,h+.528,brown)
   for(const {u,w:span,b:type,open} of windows[i]||[]){
     const x=w*u,l=x-span/2,r=x+span/2
     if(tiles&&pilasters.includes(i))for(const t of [l-.131,r+.131])band(xy(t-.026,.017),xy(t+.026,.017),step,h+.395,'#b17f6b')
     for(let j=1;j<levels;j++){
       const y=j*step+(type==='persiana'?.41:.835)
       const high=(j+1)*step-.395
       band(xy(l,.038),xy(r,.038),y,high,glazed,open.includes(j)?'media':type)
       if(tiles){
         band(xy(l-.064,.071),xy(r+.064,.071),y-.066,y,cream)
         if(type!=='persiana')band(xy(l-.059,.055),xy(r+.059,.055),high,high+.075,cream)
       }
     }
   }
 }
}
