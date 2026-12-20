// Shallow railings on short rendered balconies. All dimensions in the
// local elevation frame. Large silhouettes, stepped edges and reveals
// survive streaming. Close views add the forged knots and drain mouths.
import {tile} from './piezas.js'
import {plates} from './placas.js'

const iron='#39383b',ivory='#fff9ec',rust='#a45f42',shadow='#696365'
const mix=(l,r,f)=>l+(r-l)*f
export function locksmith(brush,a,f,tiles){
 const {at,point,level,length}=a,{slab,panel,quad}=brush
 // Square concrete screens with a smaller bar alternating direction
 // inside each of the cells. On the skyline keep just the opening.
 for(const [t,size,y,n,salt,colour=ivory,count=3]of f.squareGrids||[]){
   const x=at(t),w=size/count
   for(let j=0;j<n;j++){
     const top=y+j*salt,left=x-size/2
     panel('#4b4945',x,top,.048,size,size)
     if(!tiles)continue
     for(let k=0;k<=count;k++){
       slab(colour,left+k*w,top,.056,size,.119)
       slab(colour,x,top+k*w-.028,size,.056,.124)
     }
     for(let a=0;a<count;a++)for(let b=0;b<count;b++){
       const u=left+(a+.5)*w,v=top+(b+.5)*w
       if((a+b)%2)slab(colour,u,v-.026,w,.052,.11)
       else slab(colour,u,v-w/2,.052,w,.111)
     }
   }
 }
 for(const [t,w,y,h,d=.041,tint=iron,step=.156,knots=[.317,.733],frame] of f.rods||[]){
   const x=at(t)
   for(const v of [0,h])slab(tint,x,y+v-.021,w,.043,d+.026,d-.025)
   if(!tiles)continue
   const n=Math.max(2,Math.round(w/step))
   for(let j=0;j<=n;j++){
     const u=x+w*(j/n-.5)
     slab(tint,u,y,j===0||j===n?.032:.019,h,d+.013,d-.015)
     for(const k of knots){
       const v=y+h*k
       slab(tint,u,v-.039,.031,.078,d+.021,d-.022)
       for(const s of [-1,1])panel('#656265',u,v+s*.024,.026+d,.041,.013)
     }
   }
   for(const k of frame??[.327])slab(tint,x,y+k*h,w,.022,d+.023,d-.023)
 }
 for(const [t,w,depth,n=1,mouths=1,c=ivory,radius=.173,centre=false,guard='barras']of f.mouldings||[]){
   const x=at(t),y=n*level+.025
   const r=Math.min(w*.171,depth*.559,radius)
   const arc=tiles?6:2
   function path(inset){
     const result=[[x-w/2+inset,0]]
     for(const s of [-1,1])for(let i=0;i<=arc;i++){
       const angle=(s<0?i:arc-i)*Math.PI*.5/arc
       result.push([x+s*(w/2-r+(r-inset)*Math.cos(angle)),depth-r+(r-inset)*Math.sin(angle)])
     }
     result.push([x+w/2-inset,0])
     return result
   }
   const strip=(p,a,q,b,tint,pattern)=>{
     for(let j=1;j<p.length;j++){
       const k=j-1,span=Math.hypot(p[j][0]-p[k][0],p[j][1]-p[k][1])
       const rep=pattern?Math.max(1,Math.round(span/1.741)):1
       for(let m=0;m<rep;m++){
         const pt=(v,h,l)=>point(mix(v[k][0],v[j][0],l/rep),y+h,mix(v[k][1],v[j][1],l/rep))
         const corners=[pt(p,a,m),pt(p,a,m+1),pt(q,b,m+1),pt(q,b,m)]
         if(pattern&&tiles&&span>.33&&pattern!=='barras')tile(tiles,pattern,...corners,tint)
         else if(!pattern)quad(tint,...corners)
       }
     }
   }
   const p=path(0),inside=path(.07)
   for(let j=1;j<p.length;j++)for(const [v,c]of [[-.259,'#ebdfce'],[.076,ivory]]){
     const at=([u,d])=>point(u,y+v,d),m=point(x,y+v,.039)
     quad(c,m,at(p[j-1]),at(p[j]),m)
   }
   strip(p,-.263,p,.077,c)
   if(tiles)for(const [b,h,k]of [[-.233,.045,.052],[-.161,.04,.031],[.043,.044,.026]]){
     const q=path(-k)
     strip(p,b-.022,q,b,'#e1d6c4')
     strip(q,b,q,b+h,c)
     strip(q,b+h,p,b+h+.004,c)
   }
   strip(inside,.094,inside,.874,iron,guard)
   strip(inside,.859,inside,.924,iron)
   strip(inside,.076,inside,.124,iron)
   if(centre)slab(c,x,y+.069,.253,.541,depth,depth-.232)
   if(!tiles)continue
   for(const s of [-1,1]){
     slab(iron,x+s*(w/2-r),y+.066,.034,.84,depth-.05,depth-.094)
     slab(iron,x+s*(w/2-.068),y+.066,.036,.84,.092,.012)
     for(let j=1;j<Math.ceil((depth-r)/.14);j++){
       const d=(depth-r)*j/Math.ceil((depth-r)/.14)
       slab(iron,x+s*(w/2-.07),y+.066,.018,.84,d+.011,d-.011)
     }
   }
   if(guard==='barras'){
     const n=Math.ceil((w-r*2)/.146)
     for(let j=0;j<n;j++){
       const u=x+(w-2*r)*(j+.5)/n-(w-2*r)*.5
       slab(iron,u,y+.096,.018,.768,depth-.052,depth-.071)
       slab(iron,u,y+.452,.039,.096,depth-.042,depth-.084)
     }
   }
   for(let j=0;j<mouths;j++){
     const u=x+w*((j+.5)/mouths-.5)
     const V=(i,k,d)=>point(u+.113*k*Math.cos(i*Math.PI/3),y-.062+.079*k*Math.sin(i*Math.PI/3),depth+d)
     for(let i=0;i<6;i++){
       quad(rust,V(i,1,0),V(i,1,.057),V(i+1,1,.057),V(i+1,1,0))
       quad('#d38b57',V(i,1,.057),V(i,.817,.057),V(i+1,.817,.057),V(i+1,1,.057))
       quad('#49271c',V(i,.811,.054),V(i,0,.054),V(i,0,.054),V(i+1,.811,.054))
     }
     panel('#e3ab6f',u,y-.127,depth+.059,.013,.126)
   }
 }
 for(const [t,w,b,h,colour='#e9cf87',d=-.079] of f.diamonds||[]){
   const u=at(t)
   slab(ivory,u,b,w,.419,d,d-.033)
   if(!tiles)continue
   panel('#454242',u+w*.257,b+.246,d+.004,.221,.044)
   for(const s of [-1,1]){
     const x=u+w*s*.231
     for(const side of [-1,1])slab(iron,x+.131*side,b+.419,.021,h-.419,d+.009,d-.013)
     for(let j=0;j<7;j++)for(const r of [-1,1]){
       const p=(a,m)=>point(x+r*.108*Math.sin(m*Math.PI/2)+a,b+.416+(h-.416)*(j+.5*m)/7,d+.016)
       for(let m=0;m<2;m++)quad(colour,p(-.014,m),p(.014,m),p(.014,m+1),p(-.014,m+1))
     }
   }
 }
 if(f.blade){
   // A narrow shop sign projecting at right angles to the street.
   // The two directions can carry different lettering or colours.
   const [t,y,w,h,tints,lines,ink]=f.blade,u=at(t)
   slab(tints[0],u,y,.085,h,w+.123,.123)
   if(tiles)for(const side of [-1,1]){
     const at=(x,z,d)=>point(u+side*(.056-d),y+z,w/2+.123-side*x)
     quad(tints[(side+1)/2],at(-w/2,0,0),at(w/2,0,0),at(w/2,h,0),at(-w/2,h,0))
     plates({numbers:lines.map(([s,b,k])=>[0,b,s,k,ink])},
      {at,grade:()=>0,face:(c,k,...p)=>quad(c,...p)})
   }
 }
 if(!tiles)return
 if(f.numbers)plates({numbers:f.numbers.map(([t,...rest])=>[at(t),...rest])},{
   at:(u,y,d)=>point(u,y,-d),grade:()=>0,
   block:(c,u,y,d,w,h,t)=>slab(c,u,y-h/2,w,h,-d+t/2,-d-t/2),
   face:(c,k,...p)=>quad(c,...p)
 })
 for(const [start,end,y,sag=.072] of f.cords||[]){
   const n=Math.ceil(length/1.689)
   const p=(j,o)=>point(at(mix(start,end,j/n)),y+o-4*sag*(j/n)*(1-j/n),.118)
   for(let j=0;j<n;j++)quad(iron,p(j,0),p(j+1,0),p(j+1,.028),p(j,.028))
 }
}

// Where the street grille is the actual edge of the low building,
// the aperture sits in the BU facade. There is no second fence here.
export function streetScreen({slab,panel,repeat},a,f,low,tiles){
 const {length:w,height:h}=a
 const {n,door,base=.586,post='#f2ede1',blank=false,stone='#d8b99a'}=f.screenWall
 const span=(l,r,num)=>{
   const width=r-l,t=(l+r)/2
   if(width<.005)return
   panel('#dcd9d0',t,low,-.269,width,h-low)
   if(!blank){
     panel('#56534f',t,1.708,-.261,width,.549)
     if(tiles)repeat('#b1b2ac',t,1.716,-.239,width,.521,'barras',.837)
   }
   slab(stone,t,low,width,base-low,.002,-.27)
   repeat(stone,t,base-.896,.011,width,.896,'travertino',1.734)
   const top=h-.119
   slab(post,t,top,width,.119,.022,-.311)
   for(let j=0;j<num;j++){
     const a=l+width*j/num,b=l+width*(j+1)/num
     if(tiles)repeat(iron,(a+b)*.5,base,.019,b-a,top-base-.043,'lazada',1.414)
     slab(j%2?post:iron,a,base,.065,top-base,.041,-.279)
     slab(iron,(a+b)/2,base,b-a,.047,.049,-.025)
     slab(iron,(a+b)/2,top-.182,b-a,.042,.049,-.025)
   }
 }
 const l=-w/2,r=-l
 if(!door){span(l,r,n);return}
 const [x,width,count,inset=.21]=door,L=l+x-width/2,R=L+width
 span(l,L,n)
 span(R,r,count)
 panel('#e6dfce',l+x,low,-.384,width,h-low)
 slab(post,l+x,h-.149,width,.149,.019,-.398)
 for(const u of [L-.166,R+.166]){
   slab(stone,u,-.417,.333,2.236,.091,-.321)
   repeat(stone,u,-.049,.101,.333,1.867,'travertino',1,2)
   for(let j=0;j<4;j++)slab(stone,u,1.814+.044*j,.336-j*.068,.048,.095,-.316)
 }
 for(const s of [-1,1]){
   const u=l+x+s*width*.25
   slab(iron,u,-.174,width*.5,.663,-inset,-inset-.064)
   if(tiles)panel(iron,u,.477,-inset+.012,width*.495,h-.726,'lazada')
   for(const edge of [-1,1])slab(iron,u+edge*(width*.25-.03),-.037,.063,h-.188,-inset+.043,-inset-.048)
   for(const y of [.087,.388,h-.22])slab(shadow,u,y,width*.5-.045,.046,-inset+.036,-inset)
 }
}
