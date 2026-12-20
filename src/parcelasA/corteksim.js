import {span,depth,deck,lobby,piers,xy} from './plataforma.js'
import {tile} from './piezas.js'

const white='#fbfaf7',soffit='#dcdad4',dark='#343334',frame='#17171b',iron='#28272a'
const half=span*.5
// Three deep, open terraces. The outside two courses meet at a right
// angle. Only the two intermediate ones turn on a radius. The inside
// of the C on each end has a different extent from the main return.
export function corteksim(quad,tiles,base){
 const at=(u,v,y)=>{
   const [x,z]=xy(u,v)
   return [x,base+deck+y,z]
 }
 const cap=(u,v,x,z,y,c)=>quad(c,at(u,v,y),at(u,z,y),at(x,z,y),at(x,v,y))
 function wall(u,v,x,z,y,t,c,name){
   const a=at(u,v,y),b=at(x,z,y),d=at(x,z,t),e=at(u,v,t)
   if(tiles&&name)tile(tiles,name,a,b,d,e,c)
   else quad(name?'#556168':c,a,b,d,e)
 }
 function box([u,x,v,z],y,t,c,hat=false){
   wall(u,z,x,z,y,t,c);wall(x,z,x,v,y,t,c);wall(x,v,u,v,y,t,c);wall(u,v,u,z,y,t,c)
   if(hat)cap(u,v,x,z,t,c)
 }
 function window(u,v,x,z,y,t,n,shade='#dbe0de'){
   const dx=(x-u)/n,dz=(z-v)/n,width=Math.hypot(x-u,z-v),a=.046*(x-u)/width,b=.046*(z-v)/width
   if(tiles)for(let j=0;j<n;j++){
     const l=u+dx*j,r=v+dz*j
     wall(l+b*.3,r-a*.3,l+dx+b*.3,r+dz-a*.3,y,t,shade,'luna')
     wall(l-a,r-b,l+a,r+b,y,t,frame)
   }
   else wall(u,v,x,z,y,t,'#627178')
   wall(u,v,x,z,y-.046,y+.037,frame)
   wall(u,v,x,z,t-.047,t+.055,frame)
   wall(x-a,z-b,x+a,z+b,y,t,frame)
 }
 for(const p of piers)box(p,-.156,2.964,frame)
 box(lobby,-.105,2.992,dark)
 window(8.271,11.991,12.41,11.991,.019,2.574,4)
 window(12.789,11.369,12.789,7.084,.019,2.574,4,'#afbdb5')
 window(7.936,7.084,7.936,11.369,.019,2.574,4)
 if(tiles){
   wall(12.803,6.682,12.803,5.379,.843,1.551,'#bebbb2','chapa')
   wall(8.231,12.009,9.546,12.009,.76,1.621,'#ddd8c9','rejilla')
 }
 function belt(y,rise,round,roof){
   const radius=round?1.347:0
   const outline=[[0,0],[span,0],[span,depth-radius]]
   const segs=tiles?9:4
   if(radius)for(let j=1;j<=segs;j++){
     const a=j*Math.PI/(segs*2)
     outline.push([span-radius+radius*Math.cos(a),depth-radius+radius*Math.sin(a)])
   }
   outline.push([radius,depth])
   if(radius)for(let j=1;j<=segs;j++){
     const a=Math.PI*(1+j/segs)*.5
     outline.push([radius+radius*Math.cos(a),depth-radius+radius*Math.sin(a)])
   }
   // The top and soffit close the whole slab, including the arcs at
   // either end. The parapet returns on the inside of each opening.
   const middle=at(half,8,y),walk=at(half,8,y+.422)
   for(const [j,[u,v]] of outline.entries()){
     const [x,z]=outline[(j+1)%outline.length]
     const a=at(u,v,y),b=at(x,z,y),p=at(u,v,y+.422),q=at(x,z,y+.422)
     wall(u,v,x,z,y,y+rise,white)
     quad(soffit,middle,a,b,middle)
     quad('#d2cfc7',walk,q,p,walk)
     const trim=(u,v)=>[u<radius+.01?u+.162:u>span-radius-.01?u-.162:u,v<.01?v+.162:v>depth-radius-.01?v-.162:v]
     const [l,h]=trim(u,v),[r,k]=trim(x,z)
     wall(l,h,r,k,y+.416,y+rise,'#e1dfd7')
     quad(white,at(u,v,y+rise),at(x,z,y+rise),at(r,k,y+rise),at(l,h,y+rise))
     const high=roof?.278:.222
     const rail=(j,x,t)=>at(j,x,y+rise+t)
     const a1=(l+u)*.5,b1=(h+v)*.5,a2=(r+x)*.5,b2=(k+z)*.5
     for(const h0 of tiles?[.022,high*.5,high]:[high])
       quad(iron,rail(a1,b1,h0),rail(a2,b2,h0),rail(a2,b2,h0+.031),rail(a1,b1,h0+.031))
     const count=Math.ceil(Math.hypot(x-u,z-v)/2.46)
     if(tiles)for(let m=0;m<count;m++){
       const t=m/count,du=(a2-a1)/count,dv=(b2-b1)/count
       const i=a1+t*(a2-a1),j=b1+t*(b2-b1)
       wall(i,j,i+du*.023,j+dv*.023,y+rise,y+rise+high,iron)
     }
   }
 }
 const first=2.943,pitch=3.168,terrace=first+pitch*3
 for(let j=0;j<4;j++)belt(first+j*pitch,j===3?1.073:1.489,j===1||j===2,j===3)
 // The dark facade and the white return occupy the same vertical
 // section without overlapping the slab edges.
 for(let j=0;j<3;j++){
   const y=first+j*pitch,b=y+1.489,t=y+pitch
   for(const s of [-1,1]){
     const u=s<0?0:span
     const face=(v,z,lo,hi,c,x=0)=>wall(u-s*x,v,u-s*x,z,lo,hi,c)
     // Three pairs of bronze windows, a short strip at the back
     // and the full-height white return towards the tennis court.
     face(0,1.335,b,t,white)
     face(1.335,12.902,b,t,dark,.094)
     face(12.902,15.683,y+.412,t,'#37363b',3.301)
     wall(u-s*.094,12.909,u-s*3.301,12.909,y+.412,t,'#28282d')
     if(j===1)face(4.397,5.9,b,t,white)
     for(const [v,z,n] of [[1.663,3.073,2],[6.104,8.589,3],[9.496,11.97,3]]){
       window(u-s*.058,v,u-s*.058,z,b+.067,t-.111,n)
     }
     if(j!==1)face(4.391,5.935,b,t,dark,.075)
     if(tiles)for(const h of [.407,.824,1.236])face(1.351,4.379,b+h,b+h+.013,'#222225',.08)
     if(j<2){
       const lo=t+.002
       // Dark ashlar below the slit window, seen through the break
       // in the white rim on the short side.
       face(1.335,4.392,lo,lo+1.486,dark,-.009)
       if(tiles)for(let k=1;k<4;k++)face(1.352,4.39,lo+k*.364,lo+k*.364+.016,'#242327',-.018)
     }
   }
   // Long garden elevation. A deeper bay and a short one frame the
   // central windows. The third floor has a single corner terrace.
   const l=j===2?7.913:6.752,r=j===2?23.156:19.399
   wall(l,16.198,r,16.198,b,t,dark)
   for(const [u,w,n] of [[.692,2.36,3],[4.148,1.727,2],[7.122,1.515,2],[9.756,1.774,2]]){
     window(l+u,16.216,l+u+w,16.216,b+.049,t-.093,n)
   }
   if(j===2)window(20.994,16.216,22.498,16.216,b+.049,t-.093,2)
   for(const [a,d] of [[3.276,l],[r,span-3.277]]){
     wall(a,13.418,d,13.418,y+.368,t,dark)
     window(a+.118,13.447,d-.125,13.447,y+.439,t-.226,Math.max(3,Math.round((d-a)/1.045)),'#929ca2')
     const x=a===r?r:l
     wall(x,13.416,x,16.207,y+.404,t,'#22252a')
   }
   if(j<2)box([22.379,23.784,13.387,16.173],b,t,'#39383d')
   // Far side. Its openings are less visible from La Corte.
   wall(0,.084,span,.084,b,t,dark)
   for(const x of [1.209,5.381,12.245,17.334,21.126,25.893])
     window(x,.042,x+2.118,.042,b+.061,t-.093,2)
   wall(0,0,1.323,0,b,t,white)
   wall(span-1.323,0,span,0,b,t,white)
   wall(8.302,0,10.513,0,b,t,white)
   if(tiles&&!j)for(const u of [1.43,6.51,13.178,20.208,28.561]){
     cap(u,8.296,u+.279,8.632,2.929,'#eee4c9')
   }
 }
 penthouse(terrace+.422,{at,cap,wall,window,box,quad},tiles)
}

function penthouse(y,{at,cap,wall,window,box,quad},near){
 // Divided according to BU 491 and 492. The small gable advances
 // over the deep terrace. A white hip runs back behind the gable.
 const tip=y+2.837,ridge=tip+1.218
 box([3.474,26.687,5.609,13.837],y,tip,white)
 box([7.98,26.687,4.019,5.671],y,tip,white)
 box([7.99,10.731,4.053,7.862],tip,ridge+.478,iron,true)
 for(const [l,r,n] of [[3.874,6.164,3],[6.44,8.712,2],[13.17,16.924,4],[17.643,21.071,4],[22.034,24.172,2],[24.969,26.412,2]])
   window(l,13.87,r,13.87,y+.041,tip-.08,n)
 for(const u of [3.441,26.723])for(const [a,b,n] of [[6.156,7.698,2],[8.576,10.61,2],[11.051,13.541,3]]){
   window(u,a,u,b,y+.046,tip-.099,n)
 }
 for(const u of [11.539,15.34,19.732,23.793])window(u,3.979,u+2.203,3.979,y+.431,tip-.342,2)
 const l=3.111,r=26.943,f=14.092,b=3.824,k=8.926
 const a=at(l,b,tip),d=at(l,f,tip),w=at(r,f,tip),e=at(r,b,tip)
 const m=at(7.681,k,ridge),n=at(22.401,k,ridge)
 quad('#e8e8e6',a,d,m,m);quad(white,d,w,n,m)
 quad('#efeeee',e,n,w,e);quad('#c7c8c9',a,m,n,e)
 for(const [u,v] of [[l,f],[l,b]]){
   wall(u,v,r,v,tip-.123,tip,white)
 }
 cap(l,b,r,f,tip-.017,soffit)
 for(const u of [l,r])wall(u,b,u,f,tip-.121,tip,white)
 box([8.938,12.665,13.837,16.186],y,tip,white)
 window(9.137,16.213,12.49,16.213,y+.017,tip-.143,3)
 for(const s of [-1,1]){
   const edge=10.805+s*2.087,p=at(10.805,16.243,ridge),v=at(edge,16.243,tip-.013)
   quad(white,v,p,at(10.805,9.123,ridge),at(edge,10.955,tip-.013))
   quad(soffit,p,v,at(edge,16.243,tip-.187),at(10.805,16.243,ridge-.179))
   quad('#39383b',at(edge,16.194,tip-.154),at(10.805,16.194,ridge-.152),
     at(10.805,16.194,tip-.141),at(edge,16.194,tip-.14))
 }
 for(const [u,v] of [[3.556,8.097],[8.357,12.476],[15.755,6.134],[20.226,12.434],[26.353,9.156]]){
   box([u-.388,u+.388,v-.374,v+.374],y,ridge+.278,white,true)
   box([u-.459,u+.459,v-.439,v+.439],ridge+.269,ridge+.493,iron,true)
   if(near)box([u-.527,u+.527,v-.5,v+.5],ridge+.492,ridge+.588,dark,true)
 }
}
