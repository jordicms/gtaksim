import {ribaltaSites} from './ribalta.js'
import {kit,ivory,white,ink,wood,green,light} from './hotelGardens.js'
import {offset} from './ratlla.js'

const brick='#c37e4b',buff='#e4c28e',yellow='#f1d8a8',dusk='#aba58d'
const dark='#323230',chrome='#b2b4a9',steel='#858680',plum='#b21d60'
const panes=['#54696c','#344950','#779095','#516567','#435e61','#344144']

// Thin metal spindles and two rails catch highlights on the sunny side.
function balustrade(b,x,z,h,len,col,step=.244){
 const n=Math.ceil(len/step)
 for(const y of [.147,.991])b(col,x,z,h+y,len+.045,.051,.056)
 for(let i=0;i<=n;i++)b(col,x+len*(i/n-.5),z,h+.51,i%6?.022:.046,.963,.031)
}
function top(view,p,x,z,y,w,d){
 const {b}=kit(view,p)
 b('#d5b697',x,z,y,w,.231,d)
 for(const k of [-1,1]){
   b(ivory,x,z+k*(d/2-.078),y+.242,w,.464,.154)
   b(ivory,x+k*(w/2-.078),z,y+.242,.155,.464,d)
 }
 for(const u of [-.21,.16]){
   b('#aaa795',x+u*w,z,y+.565,1.574,.899,1.456)
   b('#dedbd0',x+u*w,z,y+1.062,1.61,.12,1.486)
   for(let j=0;j<5;j++)b(steel,x+u*w,z-.508+j*.256,y+1.138,1.333,.036,.145)
 }
}

// Each span follows an edge of the bent hotel block. The radius at the
// turn is represented by a short third span between the two main runs.
// Blanco con barandas blancas, como en la vista pública de mayo de 2017.
function trinimar(view){
 const p=ribaltaSites.trinimar,{b,q,sign}=kit(view,p)
 function rooms(x0,z0,x1,z1,n,depth,end=false){
   const dx=x1-x0,dz=z1-z0,len=Math.hypot(dx,dz),step=len/n
   const r=q((x0+x1)/2,(z0+z1)/2,-Math.atan2(dz,dx))
   const {b}=kit(view,r)
   b('#f1eee6',0,.103,11.203,len,15.803,.286)
   for(let j=0;j<5;j++){
     const y=3.357+j*3.125
     b('#f2efe7',0,depth/2,y,len+.17,.164,depth+.344)
     b(white,0,depth+.109,y+.025,len+.163,.186,.096)
     for(let i=0;i<n;i++){
       const x=step*(i+.5-n/2),tag=(j*7+i*19)%31
       const side=i%2?-1:1,glass=panes[tag%6]
       const u=x+side*.151*step
       b(ivory,u,.285,y+1.181,.419*step,2.211,.106)
       b(glass,u,.352,y+1.183,.36*step,2.113,.058)
       b(white,u,.393,y+1.203,.049,2.083,.034)
       const t=x-side*.238*step
       b(white,t,.284,y+1.566,.268*step,1.472,.119)
       b(panes[(tag+2)%6],t,.359,y+1.564,.236*step,1.357,.05)
       if(tag<11)b('#dfd4ba',u+.075*step,.384,y+1.185,.161*step,2.081,.059)
       else if(tag>25)b('#e9dfc4',t,.401,y+1.878,.24*step,.716,.044)
       if(i!==0)b('#ece9e0',x-step/2,depth*.586,y+1.22,.075,2.227,depth*.879)
       b(ink,x,depth*.69,y+2.982,.328,.068,.186)
       b('#ffe7ae',x,depth*.69,y+2.953,.241,.052,.134)
       if(tag%3!==0){
         b(white,t,depth*.627,y+.471,.433,.076,.492)
         b(white,t,depth*.447,y+.679,.433,.471,.064)
       }
     }
     balustrade(b,0,depth+.078,y,len,white,.182)
   }
   b(white,0,depth*.5,19.038,len+.371,.323,depth+.587)
   b('#e8e4d9',0,depth+.086,19.294,len+.288,.268,.147)
   if(!end){
     b('#294752',0,.043,1.625,len,3.257,.174)
     for(let j=0;j<2*n;j++)b(j%2?white:chrome,step*(j-n)*.5,.15,1.62,j%2?.269:.063,3.26,.224)
     for(const y of [.11,1.131,2.796])b(white,0,.184,y,len,.061,.099)
   }
 }
 rooms(-7.614,.047,7.608,.047,5,1.433,true)
 rooms(-9.45,-28.76,-9.173,.078,9,1.238)
 rooms(-11.49,-34.378,-9.45,-28.76,2,1.251)
 rooms(-20.209,-59.311,-11.49,-34.378,8,1.253)
 rooms(9.351,-4.786,9.103,-19.701,5,1.254)
 const name=(x,z,a,y,w,s,h)=>{
   const r=q(x,z,a),face=kit(view,r)
   face.b('#f9f2da',0,0,y,w,h,.235)
   const f=offset(r,0,.121)
   view.letter(s,f,y,w,h,0,'#fff8e9',plum)
   for(const k of [-1,1])face.b(steel,w*k*.337,-.165,y-.52,.107,1.48,.093)
 }
 name(0,.944,0,20.391,12.254,'T R I N I M A R',1.665)
 name(-9.835,-12.293,-1.557,20.457,16.829,'HOTEL   SERVIGROUP',1.592)
 name(-14.475,-43.874,-1.235,20.27,13.933,'TRINIMAR',1.655)
 // Corner piers and angular stone coping between the two parts.
 for(const x of [-7.584,7.58]){
   b(ivory,x,.324,10.81,.273,16.774,.982)
   b(white,x,1.358,1.672,.34,3.343,.334)
 }
 b('#f1eee6',-8.302,-.336,11.224,1.454,15.764,1.158)
 top(view,p,-.78,-10.117,19.123,13.468,15.162)
 const r=q(-6.19,-47.149,.34)
 top(view,r,0,0,22.367,5.208,20.022)
 sign('184',6.82,1.53,2.56,.503,.261,ivory,ink)
}

// The open balconies of the four towers align with the individual
// street entrances. An enclosed winter garden replaces selected railings.
function apartments(view,name,w,gap,projection,center){
 const p=ribaltaSites[name],{b,o}=kit(view,p)
 const mont=name==='montemar',azul=name==='azulmar',tel=name==='tele'
 const side=(w-gap)*.5
 const body=mont?buff:azul?yellow:tel?'#e1cfb1':brick
 const offset=mont?2.379:.209
 b(body,center,azul?-.14:mont?-.854:-2.287,18.866,w-.12,30.982,.168)
 if(!azul)b(mont?'#ddbb85':tel?'#e4d7b8':'#b96b4a',center,mont?.024:-1.77,18.884,gap,31.101,.193)
 for(let j=0;j<10;j++){
   const h=3.429+j*3.082
   if(azul){
     b(white,center,.968,h,w+.14,.175,2.098)
     balustrade(b,center,1.949,h,w-.042,white,.24)
   }
   for(const k of [-1,1]){
     const tag=(j*31+17*k+39)%17,glass=panes[(j*27+16+k)%panes.length]
     const x=center+k*(gap+side)*.5
     const z=offset-(k>0&&!mont&&!azul?.064:0)
     const shutter=tag<5
     if(!azul){
       b(white,x,z+projection*.459,h,side+.077,.18,projection+.448)
       b(white,x-k*(side*.5-.043),z+.462,h+1.489,.154,3.126,projection+.201)
     }
     b(mont?'#e0c18c':white,x,z-.047,h+1.521,side,2.971,.216)
     b(steel,x,z+.116,h+1.306,side-.495,2.362,.094)
     b(glass,x,z+.181,h+1.298,side-.596,2.226,.064)
     for(const a of [-1,1])b(white,x+side*.146*a,z+.226,h+1.28,.071,2.285,.058)
     if(shutter)b(ivory,x+k*side*.155,z+.269,h+1.731,side*.438,1.462,.061)
     if(!azul){
       const screen=mont&&tag%4<2
       if(screen){
         b(panes[(tag+2)%6],x,z+projection-.034,h+1.531,side-.051,2.853,.066)
         for(let l=0;l<=4;l++)b(white,x+side*(l/4-.5),z+projection+.041,h+1.549,.085,3.027,.149)
         b(white,x,z+projection+.071,h+1.071,side,.072,.16)
       }else{
         balustrade(b,x,z+projection,h,side,mont?steel:white)
         for(const a of [-1,1])for(const u of [.175,.996])b(white,x+a*side/2,z+projection*.5,h+u,.051,.056,projection)
       }
     }
     if(!mont&&tag%4!==1){
       const col=azul?ivory:tel?'#d9b677':k<0?'#eadfc1':'#e1883e'
       const d=tag%5===0?.37:projection*.92
       b(col,x,z+.251+d*.456,h+2.538,side-.16,.091,d,0,.309)
       b(col,x,z+.213+d*.94,h+2.443-.124*d,side-.18,.202,.048)
       if(!azul&&k>0)for(let u=0;u<8;u++)b(white,x+(u-3.5)*side*.118,z+.251+d*.456,h+2.592,.066,.044,d,0,.309)
     }
     if(!shutter&&tag%5===1){
       b(wood,x,z+projection-.164,h+.496,side*.471,.327,.276)
       for(let j=-1;j<2;j++)o(j?green:light,x+j*side*.155,z+projection-.15,h+.728,.346,.285,.248)
     }
     const mid=center+k*gap*.21,at=mont||azul?.182:-1.643
     b(white,mid,at,h+1.564,gap*.316,1.642,.161)
     b(azul?dusk:shutter?ivory:glass,mid,at+.096,h+1.584,gap*.278,1.461,.064)
     if(shutter)for(let j=0;j<5;j++)b(dusk,mid,at+.139,h+.971+j*.249,gap*.275,.021,.022)
   }
   if(!azul){
     b(ivory,center,mont?.105:-1.754,h+.201,gap,.113,.243)
     if(!mont)for(const y of [.663,1.071])b('#848b81',center,-.868,h+y,gap,.035,.038)
   }
 }
 b(white,center,.052,34.371,w+.218,.393,mont?6.531:4.439)
 top(view,p,center,-4.88,34.633,w-.28,8.07)
 if(mont){
   for(const k of [-1,1]){
     const x=center+k*(gap+side)*.5
     b('#e9c58f',x,2.27,1.682,side,3.31,.157)
     b(white,x,2.397,1.593,side-.696,2.367,.121)
     for(let j=0;j<13;j++)b('#ccc9b9',x,2.464,.556+j*.161,side-.847,.025,.053)
   }
 }
}
export function ribaltaBlocks(view){
 trinimar(view)
 apartments(view,'montemar',14.86,6.83,.785,-.022)
 apartments(view,'lucuma',14.22,3.021,1.329,4.369)
 apartments(view,'azulmar',12.23,1.935,1.709,.085)
 apartments(view,'tele',15.412,2.816,1.364,4.725)
}
