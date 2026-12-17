import {ExtrudeGeometry,LatheGeometry,Path,Shape,Vector2} from 'three'
import {box,ball,tube,Surface} from './art.js'
import {brickwork} from './brickwork.js'

const white='#fbf6e8',lime='#ebe2d0',sand='#d8bea1',brown='#805033',iron='#363b3e',slate='#6d7476'
const shrubs=['#718046','#587237','#4c622e','#627b3b']
const screens=new Map()

// Each opening goes right through the masonry, including in shadows.
// Share a single unit across all lots, turning alternate tiles in place.
export function gardenScreen(site){
 if(screens.has(site))return screens.get(site)
 let shape
 if(site==='delibes'){
   const points=[[.26,-.5],[.26,-.445],[.192,-.387],[.116,-.298],[.17,-.16],
     [.197,-.049],[.176,.059],[.112,.31],[.187,.407],[.263,.451],[.263,.5]]
   shape=new LatheGeometry(points.map(([x,y])=>new Vector2(x,y)),8)
 }else{
   const tile=new Shape()
   tile.moveTo(-.5,-.5);tile.lineTo(.5,-.5);tile.lineTo(.5,.5);tile.lineTo(-.5,.5);tile.closePath()
   function cut(points){
     const path=new Path(points.map(([x,y])=>new Vector2(x,y)))
     path.closePath()
     tile.holes.push(path)
   }
   if(site==='sant-roc'){
     // Slender hexagons alternate with the short upper and lower vents.
     cut([[-.161,-.253],[-.317,0],[-.161,.253],[.161,.253],[.317,0],[.161,-.253]])
     for(const side of [-1,1])cut([[-.421,.348],[0,.307],[.421,.348],[.421,.414],[0,.451],[-.421,.414]].map(([x,y])=>[x,side*y]))
   }else if(site==='cremaller'){
     cut([[-.408,-.26],[-.408,-.406],[-.25,-.406],[.408,.254],[.408,.413],[.264,.413]])
     cut([[-.41,.039],[-.41,.263],[-.259,.412],[-.034,.412]])
     cut([[.41,-.039],[.41,-.263],[.259,-.412],[.034,-.412]])
   }else if(site==='cruz'||site==='roseta'){
     const cross=site==='cruz'
     for(let i=0;i<4;i++){
       const angle=i*Math.PI/2
       const p=cross?[[.074,.074],[.399,.074],[.399,.384],[.237,.287],[.074,.384]]:
         [[.081,.081],[.232,.057],[.403,.222],[.421,.39],[.232,.398],[.063,.235]]
       cut(p.map(([x,y])=>[x*Math.cos(angle)-y*Math.sin(angle),x*Math.sin(angle)+y*Math.cos(angle)]))
     }
     if(!cross)cut([[0,.054],[.054,0],[0,-.054],[-.054,0]])
   }else{
     for(const sign of [-1,1]){
       const rim=d=>Array.from({length:7},(_,i)=>{
         const x=i/6-.5
         return [x*.844,sign*(.081+.15*Math.cos(x*Math.PI)+d)]
       })
       cut([...rim(0),...rim(.123).reverse()])
     }
   }
   shape=new ExtrudeGeometry(tile,{depth:1,bevelEnabled:false,steps:1}).translate(0,0,-.5)
 }
 shape.userData.screen=site
 screens.set(site,shape)
 return shape
}

function frontWall(t,view){
 const {height,b,detail,wall,brick}=view
 const {point,w,gate,width,order,site,p}=t
 const cream=site==='cremaller',terra=site==='delibes',block=!terra&&!cream
 const base=height(p[0],p[1]),angle=p[2]
 const at=(u,v=0)=>height(...point(u,v))-base
 const place=(shape,c,u,y,v,a,h,d,turn=0,roll=0)=>{
   const [x,z]=point(u,v)
   detail.add(shape,c,x,base+y,z,a,h,d,angle+turn,0,roll)
 }
 const slab=(...args)=>place(box,...args)
 const bricks=brick.at({p,y0:base})
 const hue=cream?order===6?'#c3a78c':lime:block?'#c8bfb0':'#b96d50'
 const masonry=terra||block&&(order===11||order===12||order===3)
 const course=width>1.91
 const count=cream?(order%4===2?3:2):1
 const low=terra?.612:block?1.19:count===3?.597:.689
 const rise=terra?.788:block?.414:.397*count,top=low+rise
 const post=cream?.314:terra?.331:.305
 const gateTone=cream?(order%3===0?iron:white):terra?[brown,iron,'#825336'][order%3]:
   order===10?'#b87a4a':order%4===0?brown:slate
 const mid=at(gate)
 // Keep large opaque areas on the same streaming tile even after
 // small fittings disappear. This also silhouettes gates from the air.
 const backing=(u,v,y,c)=>{
   const pt=(x,h)=>{const [a,b]=point(x,0);return [a,base+at(x)+h,b]}
   wall.quad(pt(u,-.277),pt(v,-.277),pt(v,y),pt(u,y),c)
 }
 const unit=gardenScreen(site)
 for(const s of [-1,1]){
   const end=s*w*.5,start=gate+s*width*.5,l=Math.abs(end-start),u=(end+start)*.5
   const bottom=at(u),length=l-post*.5
   const center=u+s*post*.25
   const brick=(x,y,w,h,d)=>bricks(x,0,y,w,h,d)
   backing(start,end,low-.054,hue)
   if(masonry)brick(u,bottom+low*.5-.115,l,low+.23,.211)
   else{
     slab(hue,u,bottom+low*.5-.103,0,l,low+.206,.211)
     if(block){
       for(let j=1;j<=5;j++){
         const y=bottom+j*.2
         slab('#aa9f90',u,y,.11,l,.014,.014)
       }
       for(let j=0;j<6;j++)for(let q=.477-(j%2)*.238;q<l;q+=.477)
         slab('#afa692',start+s*q,bottom+.1+j*.2,.11,.015,.19,.012)
     }
   }
   slab(white,u,bottom+low+.025,.003,l+.008,.063,.234)
   slab(white,u,bottom+top+.044,.003,l+.005,.081,.235)
   const n=Math.max(1,Math.round(length/(terra?.24:block?.526:.398)))
   for(let j=0;j<count;j++)for(let i=0;i<n;i++){
     const x=center+length*((i+.5)/n-.5)
     const color=(i+j)%3===1?'#e7deca':white
     const roll=terra?0:cream?(i+j)%2*Math.PI/2:j%2*Math.PI
     const scale=length/n
     const pitch=rise/count,turn=cream&&roll
     place(unit,color,x,bottom+low+.027+(j+.5)*pitch,0,turn?pitch:scale,turn?scale:pitch,terra?scale:.122,0,roll)
   }
   const y=at(start),high=top+(terra?.321:.196)
   if(masonry)brick(start,y+high*.5-.135,post,high+.27,.302)
   else slab(cream?white:hue,start,y+high*.5-.12,0,post,high+.24,.302)
   slab(white,start,y+high+.035,0,post+.069,.08,.381)
   if(terra||cream&&order%4===3){
     place(tube,white,start,y+high+.11,0,.097,.097,.097)
     place(ball,white,start,y+high+.213,0,.113,.121,.113)
   }else if(cream&&order%3===0&&s===1){
     place(tube,iron,start,y+high+.113,0,.034,.146,.034)
     place(tube,'#f3d9a8',start,y+high+.264,0,.113,.23,.113)
     place(tube,white,start,y+high+.391,0,.14,.047,.14)
     place(ball,white,start,y+high+.468,0,.044,.061,.044)
   }
   if(s===1){
     slab(cream?'#9d968a':white,start,y+1.06,.166,post*.676,.217,.061)
     slab(iron,start,y+1.096,.205,post*.496,.023,.02)
     slab(slate,start,y+.88,.171,.067,.111,.041)
   }
 }
 const h=top-.068,clear=width-post
 const wood=terra||block&&order===10
 const open=cream&&!course||terra&&order%2===1
 const metal=wood?'#583929':iron
 if(!open)backing(gate-clear/2,gate+clear/2,h-.014,gateTone)
 for(const y of [.274,h-.243])slab(metal,gate,mid+y,-.047,clear,.065,.065)
 if(block&&order===10){
   slab(gateTone,gate,mid+h*.5,0,clear,h,.077)
   for(const s of [-1,1]){
     const x=gate+s*clear*.25
     for(const side of [-1,1])slab(brown,x+side*clear*.234,mid+h*.5,.051,.041,h,.039)
     for(let j=0;j<=10;j++)slab(j%2?'#aa7348':'#ae774c',x,mid+h*(j+.5)/11,.049,clear*.45,h*.97/11,.025)
   }
 }else if(wood||open||block&&order%2===1){
   const n=Math.max(8,Math.round(clear/(open?.102:.145)))
   for(let j=0;j<n;j++){
     const f=(j+.5)/n-.5,top=h+(terra?.127:open?.092:.034)*Math.cos(f*Math.PI)
     slab(gateTone,gate+clear*f,mid+top*.5,0,clear/n*(open?.583:.894),top,.077)
   }
 }else{
   slab(gateTone,gate,mid+h*.5,0,clear,h,.077)
   const n=Math.ceil(h/.158)
   for(let j=1;j<n;j++)slab(gateTone,gate,mid+j*h/n,.048,clear,.028,.032)
 }
 if(course)slab(metal,gate,mid+h*.5,.051,.035,h,.032)
 const handle=gate+(course?.129:-clear*.336)
 slab(metal,handle,mid+.94,.069,.041,.203,.044)
 slab('#c8b496',handle+.049,mid+.967,.103,.155,.029,.048)
 // A short drive slopes with the lot. The foot of the wall stays
 // below the sidewalk on the downhill side of the street.
 // Buff concrete at the entrance. Sarasate has a gravel verge between
 // the driveways, not a continuous tiled pavement.
 function apron(u,v,c){
   const spot=(x,z)=>{const [a,b]=point(x,z);return [a,height(a,b)-.051,b]}
   wall.quad(spot(u,0),spot(u,1.79),spot(v,1.79),spot(v,0),c)
 }
 const kerb=block?'#b8ab92':terra?'#d8c6a9':'#cdbfa5'
 const l=gate-width*.5,r=gate+width*.5
 apron(-w*.5,l,kerb)
 apron(l,r,block?'#c9bba2':'#dfd1bd')
 apron(r,w*.5,kerb)
 for(let i=0;i<Math.floor(w/.68);i++){
   const x=-w*.5+.34+.68*i
   const [px,pz]=point(x,1.679)
   const low=x>l&&x<r||block
   slab(low?'#afa48f':'#cabca5',x,height(px,pz)-base-(low?.098:.073),1.679,.673,.136,.105)
 }
 const run=t.drive
 const size=width*.81,len=Math.ceil(run/2.04)
 for(let j=0;j<len;j++){
   const v=-run*(j+.5)/len
   const dy=at(gate,v-run/(2*len))-at(gate,v+run/(2*len))
   const [x,z]=point(gate,v)
   b.block(j%2?'#ccb79c':'#d7c1a8',x,height(x,z)-.149,z,size,.228,run/len+.025,angle,Math.atan2(dy,run/len))
 }
}

function planting(t,view){
 const {height,solid,b,detail,forest,props,pool,wall}=view
 const {depth,gate,width,site,point,w,order,seed,dividers}=t
 const side=gate>0?-1:1,angle=t.p[2]
 const free=(x,z,r)=>!pool(x,z,r)&&!solid(x,z,r)
 const plant=(color,u,v,y,a,h,d,shape=props.Seto)=>{
   const [x,z]=point(u,v)
   if(!free(x,z,Math.min(.86,a*.51)))return
   detail.add(shape,color,x,height(x,z)+y,z,a,h,d,angle)
 }
 for(const {u,d} of dividers){
   const n=Math.ceil(d/2.55),l=d/n
   for(let j=0;j<n;j++){
     const a=point(u,-j*l),c=point(u,-(j+1)*l)
     const pt=([x,z],h)=>[x,height(x,z)+h,z]
     const h=site==='delibes'?1.21:1.04
     wall.quad(pt(a,-.267),pt(a,h),pt(c,h),pt(c,-.267),white)
     const [x,z]=point(u,-(j+.5)*l)
     const tilt=Math.atan2(height(...c)-height(...a),l)
     b.block(lime,x,height(x,z)+h*.5-.146,z,.149,h+.292,l+.026,angle,tilt)
     b.block(white,x,height(x,z)+h+.034,z,.201,.081,l+.026,angle,tilt)
     if((order+j)%4!==2){
       for(let k=0;k<3;k++){
         const v=-l*(j+.262+k*.273)
         plant(shrubs[(seed+k)%4],u,v,h+.146,.626,.679,l*.468)
       }
     }
   }
 }
 const left=gate+side*width*.55,right=side*(w*.5-.38),length=Math.abs(right-left)
 const center=(left+right)*.5
 if(order%3!==0||site==='cremaller'&&order===6){
   const n=Math.ceil(length/.526)
   for(let j=0;j<n;j++){
     const u=left+(right-left)*(j+.5)/n,y=1.558+.376*Math.cos(j*.583+order*.39)
     plant(shrubs[(order+j)%4],u,-.846,y-.511,.843,1.19,.695)
     if((order+2)%5<2||site==='cremaller'&&order===7){
       for(let k=0;k<10;k++){
         const v=-.572+.344*Math.sin(k*1.624)
         plant(order%2?'#8f5c99':'#c94d5e',u+.299*Math.cos(k*2.412),v,y+.146*Math.cos(k*.826),.061,.052,.059,ball)
       }
     }
   }
 }
 if(site==='cremaller'&&order===7||site==='sarasate'&&[8,9,10,12].includes(order)){
   // A flowering climber over the party wall. Give each plant a
   // slightly different outline, keeping every branch behind the gate.
   const violet=site==='cremaller',x=side*(w/2-.667),z=violet?-1.127:-depth*.635
   for(let j=0;j<12;j++){
     const a=j*2.39,y=1.664+Math.cos(j*.81)*.42+j*.041
     const u=x-side*(.42+.369*Math.sin(a)),v=z+.633*Math.cos(a)
     plant(shrubs[(order+j)%4],u,v,y,.763,.653,.685)
     for(let k=0;k<6;k++)plant(violet?k%2?'#783d87':'#975eaa':k%2?'#b53351':'#d55268',
       u+.28*Math.cos(a+k),v+.231,y+.255*Math.sin(a+k),.061,.043,.058,ball)
   }
 }
 if(length>1.87&&t.index!==8602){
   const u=center,v=-depth*(.357+(order%4)*.078),[x,z]=point(u,v)
   const spire=site==='sarasate'?order%3===0:length<3.32||order%5===3
   const size=spire?4.63:3.88+(seed%4)*.373
   if(free(x,z,spire?.836:1.641))forest.add(x,height(x,z)-.132,z,size,spire?'cypress':'orchard',spire?.793:.678)
 }
 for(const k of [-1,1]){
   const u=gate+k*width*.511,v=-.919,shade=shrubs[(order+k+4)%4]
   plant('#b86646',u,v,.199,.196,.488,.196,tube)
   plant(shade,u,v,.583,.491,.397,.525)
 }
}

export function patioView(plots,root,scene,b,detail,props,height,pool,solid,forest){
 if(!plots.length)return
 const wall=new Surface()
 const brick=brickwork({height,scene},plots[0].p,'#b67754')
 const view={height,b,detail,props,pool,solid,forest,wall,brick}
 for(const t of plots){
   frontWall(t,view)
   planting(t,view)
 }
 brick.finish(root)
 const mesh=wall.flush(root,null,true)
 if(mesh)mesh.name='Patios · cierres'
}
