import {tile} from './piezas.js'

const red='#b56442',flashing='#9b7962',white='#fffbec'
// Coordinates are local to the eave. Build an actual ridge and a
// secondary roof, not a triangle stuck to the edge of a flat slab.
export function roofline({slab,quad,repeat,panel},a,f,tiles){
 const {height,point,at}=a
 const {tone,trim=white,pitch,solar,flues,tribune}=f
 const roof=(l,r,y,z,d,tint=red)=>{
   const h=u=>height+y+(z-y)*(u-l)/(r-l)
   const p=(u,v,t=0)=>point(u,h(u)+t,v)
   const rim=t=>quad(tint,p(l,.245,t),p(r,.245,t),p(r,.245,t+.114),p(l,.245,t+.114))
   const slope=(l,r,u,v)=>{
     const pts=[p(l,u,.106),p(r,u,.106),p(r,v,.106),p(l,v,.106)]
     if(tiles)tile(tiles,'tejas',...pts,tint)
     else quad(tint,...pts)
   }
   for(const v of [.001,-d])quad(tone,point(l,height-.052,v),point(r,height-.052,v),p(r,v),p(l,v))
   for(const x of [l,r]){
     const lo=height-.043
     quad(tone,point(x,lo,.002),p(x,.002),p(x,-d),point(x,lo,-d))
     quad(flashing,p(x,.245),p(x,.245,.11),p(x,-d-.18,.11),p(x,-d-.18))
   }
   quad(flashing,p(l,.245),p(r,.245),p(r,-d-.18),p(l,-d-.18))
   rim(0)
   const n=tiles?Math.ceil((r-l)/1.44):1,m=tiles?Math.ceil(d/2.66):1
   for(let i=0;i<n;i++)for(let j=0;j<m;j++)slope(l+(r-l)*i/n,l+(r-l)*(i+1)/n,.245-(d+.425)*j/m,.245-(d+.425)*(j+1)/m)
 }
 // Ridge parallel to the street, as at the villa opposite the 6.
 // The solar modules use the roof slope, also at the lowest LOD.
 if(f.ridge){
   const [d,rise,apex=d*.5,eave=.455,tint='#f2d5b5',array,left=0,right=0,cubre='tejas']=f.ridge
   const half=(a.length+left+right)/2,edge=half+eave*.476,centre=(right-left)/2
   const roof=(x,z,h=0)=>point(x+centre,height+.074+h+rise*(z<apex?(z+eave)/(apex+eave):(d+eave-z)/(d+eave-apex)),-z)
   const profile=(x,z)=>point(x+centre,height-.045,-z)
   const ends=[-eave,apex,d+eave]
   for(let v=0;v<2;v++){
     const l=ends[v],r=ends[v+1],n=tiles?Math.ceil(edge*2/1.94):1,m=tiles?Math.ceil((r-l)/1.964):1
     for(let j=0;j<n;j++)for(let k=0;k<m;k++){
       const p=(u,w)=>roof((u/n-.5)*edge*2,l+(r-l)*w/m,.075)
       const pts=[p(j,k),p(j+1,k),p(j+1,k+1),p(j,k+1)]
       if(tiles)tile(tiles,cubre,...pts,tint)
       else quad(cubre==='tejas'?red:tint,...pts)
     }
     for(const side of [-1,1]){
       const u=side*edge,x=side*half,p=Math.max(l,0),q=Math.min(r,d)
       quad(tone,profile(x,p),profile(x,q),roof(x,q),roof(x,p))
       quad(flashing,roof(u,l),roof(u,r),roof(u,r,.073),roof(u,l,.073))
     }
     quad(trim,roof(-edge,r),roof(edge,r),roof(edge,l),roof(-edge,l))
   }
   for(const z of [-eave,d+eave])quad(flashing,roof(-edge,z,-.022),roof(edge,z,-.022),roof(edge,z,.075),roof(-edge,z,.075))
   for(const z of [0,d])quad(tone,profile(-half,z),profile(half,z),roof(half,z),roof(-half,z))
   slab(trim,centre,height-.15,2*edge,.213,eave-.07,-.129)
   if(tiles&&eave>.272&&cubre==='tejas'){
     const n=Math.max(2,Math.round(2*half/.169))
     for(let j=0;j<n;j++)slab('#b17049',centre+half*((j+.5)*2/n-1),height+.056,.098,.106,eave+.041,eave-.132)
   }
   const arrays=array?(Array.isArray(array[0])?array:[array]):[]
   for(const [t,width,front,back,n,m] of arrays){
     const panel=(u,v,h)=>roof(at(t)+(u-.5)*width,front+v*(back-front),h)
     const piece=(c,l,r,p,q,h)=>quad(c,panel(l,p,h),panel(r,p,h),panel(r,q,h),panel(l,q,h))
     piece('#b79c87',-.005,1.005,-.011,1.011,.185)
     for(let i=0;i<n;i++)for(let j=0;j<m;j++){
       const l=i/n,r=(i+1)/n,p=j/m,q=(j+1)/m
       piece((i+j)%3?'#29354c':'#233044',l+.002,r-.002,p+.006,q-.006,.192)
       if(!tiles)continue
       for(let k=1;k<7;k++){
         const u=p+(q-p)*k/7
         piece('#556886',l+.002,r-.002,u,u+.002,.195)
       }
     }
     for(const z of [front+.17,back-.126])for(const x of [-.411,0,.411]){
       const u=at(t)+x*width,y=roof(u,z)[1]-a.bottom
       slab('#534f47',u+centre,y+.066,.067,.124,-z,-z-.069)
     }
   }
 }
 if(f.hip){
   const [depth,rise,eave=.534,left=0,right=0,panels,run=depth/2,tint,glaze='tejas']=f.hip
   const half=depth/2,w=(a.length+left+right)/2+eave,r=w-run,centre=(right-left)/2
   const low=height+.075
   const e=(s,t)=>point(centre+s*w,low,-half+t*(half+eave))
   const ridge=s=>point(centre+s*r,low+rise,-half)
   const tinted=tint??'#f3dfc5'
   for(const s of [-1,1]){
     for(const side of [true,false]){
       const count=tiles?Math.ceil((side?2*w:depth)/2.177):1
       function p(i,t){
         const u=(i/count-.5)*2
         const a=side?e(u,s):e(s,u),b=ridge(side?u:s)
         return a.map((v,k)=>v+(b[k]-v)*t)
       }
       const rows=tiles?4:1
       for(let i=0;i<count;i++)for(let j=0;j<rows;j++){
         const v=(l,n)=>p(l,n/rows)
         const pts=[v(i,j),v(i+1,j),v(i+1,j+1),v(i,j+1)]
         if(tiles)tile(tiles,glaze,...pts,tinted)
         else quad(tint??'#aa6044',...pts)
       }
       const g=(i,h)=>{const [x,v,z]=p(i,0);return [x,v+h,z]}
       quad(trim,g(0,-.17),g(count,-.17),g(count,0),g(0,0))
     }
   }
   quad('#bea789',e(-1,-1),e(-1,1),e(1,1),e(1,-1))
   slab(glaze==='tejas'?red:tint,centre,low+rise-.061,r*2,.124,-half+.087,-half-.087)
   // Each rank on the short hip is narrower than the preceding one.
   // Keep the frame parallel to the slope and clear of both arrises.
   if(panels){
     const [end,start,step,span,ranks]=panels
     const panel=(u,v,h)=>point(centre+end*(w-v),low+rise*v/run+h,-half+u)
     const strip=(c,x,y,l,g,b)=>quad(c,panel(x,l,b),panel(y,l,b),panel(y,g,b),panel(x,g,b))
     ranks.forEach((n,j)=>{
       const z=start+step*j
       for(let i=0;i<n;i++){
         const l=(i-n/2)*span,x=l+span
         strip('#babdb7',l,x,z,z+step,.126)
         strip('#242f42',l+.022,x-.022,z+.027,z+step-.027,.137)
         if(tiles)for(let k=1;k<6;k++){
           const p=z+.021+(step-.042)*k/6
           strip('#43546e',l+.022,x-.022,p,p+.01,.141)
         }
       }
     })
   }
 }
 if(f.lean){
   // `liso`: faldón sin tejas, de color `top`, con los costados y el remate de ese otro color.
   const [d,rise,finish,top,liso]=f.lean,canto=liso??tone
   const p=(u,v,h=0)=>point(at(u),height+rise*(1-v)+.104+h,-v*d)
   for(const v of [0,1])quad(canto,point(at(0),height-.06,-v*d),point(at(1),height-.06,-v*d),p(1,v),p(0,v))
   if(finish&&tiles)repeat(tone,0,height-.014,.019,a.length,rise+.103,finish,2.994)
   for(const u of [0,1])quad(canto,point(at(u),height-.06,0),p(u,0),p(u,1),point(at(u),height-.06,-d))
   const n=Math.ceil(a.length/1.683)
   for(let i=0;i<n;i++){
     const l=i/n,u=(i+1)/n
     const pts=[p(l,1),p(u,1),p(u,0),p(l,0)]
     if(tiles&&!liso)tile(tiles,'tejas',...pts,top??'#f1d9b2')
     else quad(liso?top:red,...pts)
   }
   slab(liso??flashing,0,height+rise+.064,a.length,.114,.057,-.211)
 }
 // Three concentric gables of unequal width on the ochre house. Their
 // projecting eaves have real rakes, underside, fascia and a tiled top.
 for(const [t,w,b,rise,d,c,shade='#f6d2a4']of f.frontons||[]){
   const u=at(t)
   for(const s of [-1,1]){
     const p=(v,y,z)=>point(u+s*v*w/2,b+rise*(1-v)+y,z)
     const k=d+.376
     quad(c,p(0,0,d),p(1,0,d),point(u+s*w/2,b-.312,d),point(u,b-.312,d))
     quad(c,point(u,b-.312,d),point(u+s*w/2,b-.312,d),point(u+s*w/2,b-.312,-.08),point(u,b-.312,-.08))
     quad(c,p(1,0,-.08),p(1,0,d),point(u+s*w/2,b-.312,d),point(u+s*w/2,b-.312,-.08))
     quad(c,p(0,0,k),p(1,0,k),p(1,.132,k),p(0,.132,k))
     quad(c,p(0,0,k),p(1,0,k),p(1,0,-.081),p(0,0,-.081))
     const n=tiles?Math.ceil(w/2.624):1
     for(let j=0;j<n;j++){
       const l=j/n,r=(j+1)/n
       const pts=[p(l,.133,k),p(r,.133,k),p(r,.133,-.136),p(l,.133,-.136)]
       if(tiles)tile(tiles,'tejas',...pts,shade)
       else quad('#966744',...pts)
     }
   }
 }
 if(pitch){
   const [rise,depth,ridge,tint,left=0,right=0]=pitch
   const l=at(0)-left,r=at(1)+right,centre=at(ridge)
   if(centre>l&&centre<r){
     roof(l,centre,.021,rise,depth,tint)
     roof(centre,r,rise,.021,depth,tint)
   }else roof(l,r,ridge===1?.021:rise,ridge===1?rise:.021,depth,tint)
   if(f.rafters){
     // The bargeboard and visible rafter tails follow the two pitches,
     // with an independent offset for a gable spanning a split BU.
     const [pitch,c,beam,over=.688]=f.rafters
     for(const [a,b,y,z]of [[l,centre,.021,rise],[centre,r,rise,.021]]){
       if(b<=a)continue
       const h=u=>height+y+(z-y)*(u-a)/(b-a)
       const p=(u,v,t=0)=>point(u,h(u)+t,v)
       quad(beam,p(a,over,-.132),p(b,over,-.132),p(b,over,.128),p(a,over,.128))
       quad(c,p(a,over,-.051),p(b,over,-.051),p(b,0,-.051),p(a,0,-.051))
       const n=Math.max(1,Math.round((b-a)/pitch))
       for(let j=0;j<n;j++){
         const x=a+(b-a)*j/n,X=a+(b-a)*(j+1)/n
         const roof=[p(x,over,.123),p(X,over,.123),p(X,0,.123),p(x,0,.123)]
         if(tiles)tile(tiles,'tejas',...roof,tint)
         else quad(red,...roof)
         if(tiles)slab(beam,x,h(x)-.159,.087,.112,over-.046,.012)
       }
     }
   }
 }
 for(const [t,d,h,width,c=trim,cap='curva']of flues||[]){
   const u=at(t),y=height+h
   const box=(c,y,w,h,depth=w,d0=d,x=u)=>{
     slab(c,x,y,w,h,depth/2-d0,-depth/2-d0)
   }
   if(cap==='metal'){
     // Slender extraction ducts, with no masonry finials or buried base.
     const n=tiles?7:4
     const rim=(i,y,s=.5)=>point(u+width*s*Math.cos(i*2*Math.PI/n),y,-d+width*s*Math.sin(i*2*Math.PI/n))
     for(let i=0;i<n;i++){
       quad(c,rim(i,height-.05),rim(i+1,height-.05),rim(i+1,y),rim(i,y))
       if(tiles)quad('#716f6b',rim(i,y-.09,.57),rim(i+1,y-.09,.57),rim(i+1,y,.57),rim(i,y,.57))
     }
     for(let j=1;j<n-1;j+=2)quad('#5a5855',rim(0,y),rim(j,y),rim(j+1,y),rim(Math.min(j+2,n-1),y))
     continue
   }
   const depth=width*.825
   box(c,height-.134,width,h+.141,depth)
   // A narrow chimney has a dark half-pipe, the wider white
   // stacks have a tile cap raised on four short brick uprights.
   if(cap==='huecos'||cap==='rejillas'){
     const dark='#323235'
     if(cap==='rejillas'){
       box(dark,y-.284,width+.099,.32,depth+.079)
       for(let j=0;j<6;j++)box('#5e5e5b',y-.28+.059*j,width+.122,.017,depth+.118)
     }else{
       for(let j=0;j<2;j++){
         const gap=width*.337*(j===0?1:-1)
         box(dark,y-.312,width*.105,.232,depth+.025,d,u+gap*.72)
         box(dark,y-.312,width+.023,.232,depth*.13,d+gap*.522)
       }
       box(c,y-.044,width+.052,.09,depth+.056)
     }
   }else if(cap==='curva'){
     for(let i=0;i<8;i++){
       const edge=(j,z)=>point(u+width*.936*Math.cos(.18+j*.348),y+.23-.245*Math.sin(.18+j*.348),-d+z*depth*.697)
       quad('#413b3f',edge(i,1),edge(i+1,1),edge(i+1,-1),edge(i,-1))
       if(tiles){
         const rim=i=>{const [x,v,z]=edge(i,1);return [x,v+.057,z]}
         quad('#635f59',edge(i,1),edge(i+1,1),rim(i+1),rim(i))
       }
     }
   }else{
     box(flashing,y,width+.063,.067,depth+.065)
     for(const i of [-1,1])for(const j of [-1,1])box(c,y+.054,.092,.271,.095,d+depth*.386*j,u+width*.39*i)
     box(c,y+.304,width+.044,.043,depth+.066)
     box(cap,y+.342,width+.171,.088,depth+.153)
     if(tiles)for(let k=0;k<4;k++)box(flashing,y+.411,.084,.047,depth+.216,d,u+(k-1.5)*width*.28)
   }
 }
 for(const [t,d,n,m,w=1.062,r=1.753,base=.136,pitch=.294] of solar||[]){
   for(let i=0;i<n;i++)for(let j=0;j<m;j++){
     const x=at(t)+(i-(n-1)/2)*(w+.081),z=-d-j*(r+.099)
     const p=(l,h)=>point(x+w*l,height+base+pitch*h,z-r*h)
     quad('#334555',p(-.5,0),p(.5,0),p(.5,1),p(-.5,1))
     slab('#d7d4be',x,height+base+pitch-.062,w,.068,z-r+.031,z-r-.036)
     if(tiles){
       slab('#838289',x,height,w*.634,base+pitch-.048,z-r*.94,z-r*.968)
       for(let k=1;k<7;k++)quad('#89939a',p(-.5,k/7),p(.5,k/7),p(.5,k/7+.013),p(-.5,k/7+.013))
     }
   }
 }
 if(tribune){
   const [t,width,depth,panes,c]=tribune,x=at(t),h=a.level,y=h+.539
   const l=x-width/2,r=x+width/2
   slab(tone,x,h-.178,width,.711,depth)
   slab(trim,x,h-.19,width+.141,.162,depth+.063)
   const screen=height-y-.468
   for(let j=0;j<panes;j++){
     const mid=l+width*(j+.5)/panes
     panel(c,mid,y,depth,width/panes,screen)
     panel(tiles?'#fcfcff':'#637074',mid,y+.084,depth+.015,width/panes-.196,screen-.159,tiles?'carbon':null)
   }
   for(const u of [l,r]){
     const pts=[point(u,y,0),point(u,y,depth),point(u,y+screen,depth),point(u,y+screen,0)]
     if(tiles)tile(tiles,'nogal',...pts)
     else quad('#6c777c',...pts)
   }
   slab(tone,x,y+screen,width,height-y-screen,depth)
   slab(trim,x,height-.17,width+.322,.167,depth+.243)
   slab(red,x,height-.047,width+.326,.08,depth+.269)
 }
}
