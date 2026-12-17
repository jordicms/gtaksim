import {paintPoint} from './painterRows.js'

const lime='#fffbee',ivory='#efe9da',cream='#e3d4b8',terracotta='#bc6e47'
const slate='#415157',oak='#74422c',shade='#594a43',glass='#35505a',iron='#3a3b37'
const rails=['#30648c','#58504a',lime,'#342b29',lime,iron,ivory,'#534338',iron]
const stairs={n:17,tread:.266,landing:1.79,top:3.565}

// Align the ground floor with its own narrow cadastral projection.
// On Ribera the right-hand door stands ahead of the garage. On Murillo
// the same projection is a long sill under a raised front door.
function fittings(p){
 const {w,x,z,a,external,order,depth,frame}=p
 const side=(u,v)=>[u*x+v*z-frame.left,v*x-u*z-frame.top]
 const back=side(...a)[1]
 const centre=external?w-1.11:w-1.17
 const garage=p.id===8002?[3.48,4.282,3.546]:external?[1.834,depth+.029,2.788]:
   [1.626,.059,Math.min(2.747,w-2.502)]
 return {centre,garage,back,door:external?.059:depth+.043,rail:rails[order],small:w*.248}
}

export function steppedFront(surface,{base,painter:p,h},far){
 const {w,frame,external,order,tint,solar}=p
 const {centre,garage,back,door,small,rail}=fittings(p)
 const at=(u,y,v)=>{
   const [x,z]=paintPoint(p,u,v)
   return [x,base+y,z]
 }
 const quad=(c,l,r,s,t)=>surface.quad(l,r,s,t,c,0,0)
 const panel=(c,u,y,z,b,d)=>quad(c,at(u-b/2,y-d/2,z),at(u+b/2,y-d/2,z),
   at(u+b/2,y+d/2,z),at(u-b/2,y+d/2,z))
 function window(u,y,length,height,v,closed,door=false){
   panel(door?ivory:lime,u,y,v,length+.174,height+.187)
   panel(shade,u,y,v+.021,length+.036,height+.041)
   const blind=external?ivory:order%3?cream:'#e8e4d8'
   panel(closed?blind:door?oak:glass,u,y,v+.042,length-.059,height-.06)
   if(far)return
   if(!closed){
     panel(ivory,u,y,v+.054,.049,height-.032)
     if(!door)panel(blind,u,y+.343*height,v+.069,length-.041,.224*height)
   }else{
     const n=Math.floor(height/.121)
     for(let i=1;i<n;i++)panel('#c5bfae',u,y+height*(i/n-.5),v+.054,length-.091,.012)
   }
 }
 if(garage){
   const [x,z,b]=garage,c=external?order%3===2?'#547565':ivory:order%4===2?'#aaa49a':'#d7cdb5'
   panel(lime,x,1.203,z,b+.19,2.826)
   panel(shade,x,1.186,z+.018,b+.042,2.661)
   panel(c,x,1.159,z+.034,b-.099,2.55)
   if(!far){
     for(let k=1;k<=12;k++)panel('#8c897e',x,k*.184+.106,z+.046,b-.166,.012)
     panel(iron,x,1.05,z+.053,.287,.056)
   }
 }
 if(p.id!==8002)window(centre,external?4.649:1.174,1.058,2.221,door,false,true)
 window(small,external?5.148:4.892,external?.776:1.094,external?.82:.533,.079,external&&order===3)
 window(w-1.525,7.99,1.482,1.234,.09,order%4!==1)
 if(external)window(small,8.059,.846,.88,.096,order%3===0)
 else window(centre,4.804,1.089,1.184,door,order%3===0)
 // A single square attic light breaks the big white end wall.
 const mid=frame.d*.5-back
 const end=(c,x,v,y,l,d)=>quad(c,at(x,y-d/2,v-l/2),at(x,y-d/2,v+l/2),
   at(x,y+d/2,v+l/2),at(x,y+d/2,v-l/2))
 if(!external){
   end('#dfd7c8',-.126,mid+.327,h-.32,.857,.814)
   end(iron,-.144,mid+.327,h-.32,.694,.639)
   if(!far){
     end(glass,-.161,mid+.327,h-.32,.598,.545)
     for(let k=0;k<3;k++){
       const d=mid-.78-.331*k
       end('#95745b',-.151,d,h+.424-k*.103,.193,.112)
     }
   }
 }
 if(external){
   if(p.id===7745||p.id===7751){
     const x=p.id===7745?-.118:-.027
     end(lime,x,mid,9.633,.848,.584)
     end(iron,x-.013,mid,9.633,.677,.449)
     if(!far)for(let k=-2;k<=2;k++)end(cream,x-.022,mid,9.633+k*.078,.661,.031)
   }
   const {landing,n,tread,top}=stairs,u=centre-.634,v=centre+.634
   // The sloping stringers stay in the distant mesh along with the
   // landing and the pitched canopy. Only the individual treads drop.
   const run=n*tread,z=landing+run
   quad(lime,at(u,top,0),at(u,top,landing),at(v,top,landing),at(v,top,0))
   quad(ivory,at(u,top,landing),at(u,-.055,z),at(v,-.055,z),at(v,top,landing))
   for(const x of [u,v]){
     quad(tint,at(x,top-.252,0),at(x,top-.252,landing),at(x,top,landing),at(x,top,0))
     quad(lime,at(x,top-.252,landing),at(x,-.307,z),at(x,-.055,z),at(x,top,landing))
     quad(rail,at(x,top+.956,landing),at(x,.901,z),at(x,.973,z),at(x,top+1.028,landing))
   }
   const roof=(x,z)=>at(centre+x,6.32-.276*z,z)
   quad(terracotta,roof(-.95,0),roof(-.95,1.35),roof(.95,1.35),roof(.95,0))
 }
 if(solar){
   // The one dark array visible on the second roof of the longer run.
   const slope=2*1.18/frame.d
   const pt=(x,v)=>at(x,h+(v+back)*slope+.06,v)
   const panel=(start,end,near,deep,c)=>quad(c,pt(start,near),pt(start,deep),pt(end,deep),pt(end,near))
   for(let j=0;j<4;j++)for(let k=0;k<2;k++){
     const x=.39+j*1.207,z=.284-back+k*1.645
     panel(x,x+1.172,z,z+1.606,(k+j)%2?'#2e455e':'#334863')
   }
 }
}

export function steppedDetail(writer,{base,h,painter:p}){
 const {w,x,z,external,order,depth,frame}=p
 const yaw=-Math.atan2(z,x)
 const {centre,garage,small,door,rail,back}=fittings(p)
 function block(c,u,y,v,l,q,d,rx=0,rz=0){
   const [a,b]=paintPoint(p,u,v)
   writer.block(c,a,base+y,b,l,q,d,yaw,rx,rz)
 }
 block(lime,w/2,h-.06,.083,w+.106,.174,.26)
 block('#c8bca7',w/2,h-.232,.038,w-.019,.062,.157)
 block(lime,w-1.525,7.303,.139,1.738,.099,.196)
 const barred=(x,y,d,b,v)=>{
   block(lime,x,y-d*.5-.098,v+.036,b+.205,.108,.174)
   for(let j=0;j<6;j++)block(external?rail:ivory,x+b*(j/5-.5),y,v+.118,.029,d+.139,.04)
   for(const s of [-1,1])block(external?rail:ivory,x,y+s*d*.39,v+.122,b+.137,.038,.036)
 }
 if(garage){
   const [u,v,b]=garage
   block(lime,u,2.658,v+.012,b+.332,.18,.362)
   block(terracotta,u,2.744,v+.066,b+.36,.068,.359,.24)
   for(const j of [-1,1])block(ivory,u+j*(b/2+.065),1.231,v,b*.053,2.844,.164)
 }
 if(external){
   if(p.id===7745||p.id===7751){
     block(lime,-.089,h*.5,-.455,.1,h+.093,.122)
     for(const y of [1.328,4.569,7.791])block('#ac9d82',-.117,y,-.455,.117,.077,.148)
     block(cream,-.056,9.323,frame.d*.5-back,.235,.065,.887)
   }
   barred(small,5.148,.82,.776,.079)
   block(lime,small,7.561,.164,1.029,.109,.137)
   for(let i=0;i<8;i++)block(rail,centre+(i/7-.5)*1.01,4.68,.176,.027,2.172,.03)
   for(const dy of [4.08,5.41])block(rail,centre,dy,.18,1.076,.042,.04)
   block(ivory,centre,5.91,1.297,1.923,.156,.17)
   for(let i=-5;i<=5;i++)block(terracotta,centre+i*.17,6.158,.652,.086,.092,1.43,.269)
   const {landing,n,tread,top}=stairs,rise=(top+.055)/n
   const slope=Math.atan2(rise,tread)
   for(let i=0;i<n;i++){
     const v=landing+(i+.5)*tread,y=top-i*rise
     block(cream,centre,y-rise*.5,v,1.193,rise+.016,tread+.008)
     block(lime,centre,y,v+tread*.395,1.249,.055,.086)
   }
   for(const factor of [-1,1]){
     const x=centre+factor*.632
     for(const y of [.137,1.045]){
       block(rail,x,top+y,.5*landing,.047,.046,landing)
       block(rail,x,top+y-.5*n*rise,landing+.5*n*tread,.042,.048,n*Math.hypot(tread,rise),slope)
     }
     for(let k=0;k<8;k++)block(rail,x,top+.513,landing*(k+.5)/8,.027,1.041,.027)
     for(let k=0;k<=n;k++)block(rail,x,top+.513-k*rise,landing+k*tread,.032,1.06,.032)
   }
   block('#dbbe99',centre,top/2-.157,landing*.796,.212,top+.21,.258)
 }else{
   barred(small,4.892,.533,1.094,.079)
   block(lime,centre,4.141,door+.038,1.281,.118,.185)
   block(lime,centre,6.482,depth/2,w*.484,.152,depth+.194)
   block(lime,w*.248,9.083,.165,w*.478,.2,.39)
   const mid=frame.d*.5-back+.327
   block(lime,-.033,h-.724,mid,.316,.082,.92)
   for(const s of [-1,1])block(lime,-.019,h-.316,mid+s*.399,.278,.819,.087)
   if(order%3!==0){
     block(ivory,-.075,4.816,-.714,.104,9.72,.121)
     for(const y of [1.32,4.39,7.562])block('#aa9f8c',-.104,y,-.714,.109,.068,.149)
   }
 }
}
