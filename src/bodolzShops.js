import {displayTrim} from './shopDraw.js'
const milk='#f4ecda',cream='#e7d9bb',slab='#baac94',rust='#955135',brown='#70422c',
 basalt='#544d4a',iron='#302c2c',white='#fffcf4',cap='#d1c2a8'
export const bodolzPanels={
 carmelitano:entry,'carmel-patio':wing,'carmel-ala':wing,'carmel-testero':factory,
 'carmel-nave':factory,'carmel-piso':wing,'carmel-balcones':entry,
 'carmel-arco':factory,'carmel-cornisa':factory
}
function arch(t,x,y,w,h,top,door){
 const {r,oval,framed,pane}=t
 const radius=w*.51
 framed(x-w*.5-7,y-7,w+14,h+14,radius+4,milk,()=>{
   framed(x-w*.5,y,w,h,radius,basalt,()=>{
     const u=x-w/2
     if(door){
       for(let j=0;j<20;j++)r(j%2?'#70412c':'#804832',u+j*w/20,y,w/20,h)
       r(brown,u,y,w,42)
       r(iron,x-2,y+42,4,h-42)
       for(const v of [75,211])r('#4b2e24',u,y+v,w,8)
       for(const d of [-1,1]){
         oval(iron,x+d*12,y+133,7,7)
         oval('#ceae6c',x+d*12,y+133,4,4)
       }
     }else{
       pane(u,y+13,w,h-12,brown,top?2:1)
       if(!top)for(let j=0;j<7;j++)r(iron,u+(j+.5)*w/7,y+16,2,h-16)
     }
     // Fanlight above the transom, with vertical glass left clear below.
     r(iron,u,y,w,radius+4)
     for(let j=0;j<7;j++){
       const v=(j-3)*w*.121,h=Math.sqrt(Math.max(0,radius*radius-v*v))
       r(door?'#4c3a30':top?'#874936':'#583c30',x+v-w*.055,y+radius-h,w*.11,h-1)
     }
     if(!door)r(brown,x-2,y+radius,w*.05,h-radius)
     r(iron,u,y+radius-1,w,5)
   })
 })
}
function entry(t,id){
 const {r,wall,write,frame}=t
 const top=id!=='carmelitano'
 wall('#c2b59b')
 t.tile(0,0,512,256,51.2,24.4,'#e1d7bc',true)
 r(milk,0,0,12,256);r(milk,500,0,12,256)
 for(const x of [78,434])arch(t,x,top?54:69,72,top?148:115,top,false)
 if(!top){
   arch(t,256,29,133,236,false,true)
   r(iron,251,8,9,25);r(iron,242,14,27,6)
   r('#957e57',143,114,34,41);frame(cream,143,114,34,41,2)
   write('12',160,133,30,18,white,'Georgia')
 }else{
   arch(t,256,48,92,155,true,false)
   for(const x of [78,256,434]){
     const w=x===256?139:109
     for(let j=0;j<9;j++)r(cream,x-w/2+6+j*(w-12)/8,151,5,51)
     r(milk,x-w/2,147,w,7);r(milk,x-w/2,201,w,7)
   }
 }
}
function wing(t,id){
 const {wall,pane,r}=t
 const high=id==='carmel-piso',n=id==='carmel-ala'?4:6,w=512/n*.413
 wall(cream)
 for(let j=0;j<n;j++){
   const x=(j+.5)*512/n-w/2
   r(milk,x-3,49,w+6,133)
   pane(x,54,w,124,basalt,high?2:1)
   if(!high)for(let i=1;i<6;i++)r(iron,x+i*w/6,55,1.3,122)
   r(white,x-4,178,w+8,5)
 }
 if(high)r(milk,0,243,512,13)
 else r('#caba9e',0,219,512,37)
}
function factory(t,id){
 const {r,wall,blind,pane}=t
 wall(cream)
 if(id==='carmel-cornisa'){
   r(rust,0,44,512,14);r(slab,0,57,512,11)
   for(const x of [357,462])r('#c2c8c8',x-24,146,48,110)
 }else if(id==='carmel-arco'){
   r(milk,0,10,512,15)
   r(slab,104,197,304,59);r('#c2c8c8',115,204,282,52)
 }else if(id==='carmel-nave'){
   for(const x of [32,103,174,257])pane(x,21,17,159,basalt)
   for(const x of [357,462])blind(x-24,0,48,249,'#c2c8c8',29)
 }else blind(115,0,282,249,'#c2c8c8',27)
}
export function bodolzTrim(id,b,depth){
 const {header,posts}=displayTrim(b,depth)
 if(id==='carmelitano'){
   for(const [x,w,y] of [[78,72,69],[256,133,29],[434,72,69]]){
     posts(milk,[x-w/2-3,x+w/2+3],y+w*.51,x===256?252:191,6)
     if(x!==256)header(cream,189,x,w+22,.164)
     for(let j=0;j<13;j++){
       const a=Math.PI*((j+.5)/13-.5)
       b(milk,x+Math.sin(a)*(w*.5+3),y+w*.51-Math.cos(a)*(w*.51+3),.084,w*.153,6,.099,-a)
     }
   }
 }else if(id==='carmel-ala'||id==='carmel-patio'){
   const n=id==='carmel-ala'?4:6
   for(let j=0;j<n;j++)header(white,182,(j+.5)*512/n,246/n,.129)
   header(cap,219)
 }else header(milk,245,256,512,.113)
}
export function bodolzBalcony({id,panel},put,length,level,floor){
 if(id!=='carmelitano')return false
 const y=floor*level
 put(milk,0,y+level-.069,.147,length,.152,.278)
 put(slab,0,y+level-.174,.12,length,.083,.234)
 if(panel==='carmel-nave')put(rust,0,y+level*.81,.162,length,.14,.371)
 if(panel)return true
 put(milk,0,y+.021,.143,length,.137,.234)
 for(const k of [-1,0,1]){
   const x=k*length*.0741,w=k?1.897:2.392
   put(cap,x,y+level*.182,.341,w,.17,.642)
   put(milk,x,y+level*.403,.586,w,.096,.134)
   for(let j=0;j<10;j++){
     const u=x+w*(j/10-.45)
     put(cream,u,y+level*.296,.588,.059,level*.214,.084)
     put(milk,u,y+level*.259,.588,.101,.161,.102)
   }
   for(const j of [-1,1]){
     put(cap,x+j*w*.49,y+level*.3,.584,.15,level*.238,.141)
     put(milk,x+j*w*.49,y+level*.403,.31,.12,.096,.596)
   }
 }
 return true
}
