import {terrace} from './shopTerrace.js'
import {profileTrim} from './profileTrim.js'
import {signTile,paneTile,atlasSize,display,elevationTile,gallerySize} from './shopStyle.js'
import {clamp} from './geo.js'

// Keep the glass plane behind the projecting piers and fascia. Assign
// each piece its own UV rectangle including a gutter for the mip chain.
function plane(surface,positions,rect,size,gutter){
 const [x,y,w,h,page=0]=rect,[W,H]=page?gallerySize:size
 const m=gutter??(page?2:h<100?2.4:3.6),k=surface.uv.length
 surface.quad(...positions,'#ffffff')
 for(let j=k;j<surface.uv.length;j+=2){
   surface.uv[j]=page+(x+m+(w-m*2)*surface.uv[j])/W
   surface.uv[j+1]=1-(y+h-m-(h-m*2)*surface.uv[j+1])/H
 }
}
function layout(front,store,length,base,level){
 const {left,right,trade,seed}=store
 const width=right-left
 const x=(left+right)*.5
 // Leave the lighting slot and the overhanging slab clear of the letters.
 const bottom=store.ground??base,top=base+level,headroom=Math.max(store.headroom||0,top-bottom-(store.ceiling??Infinity))
 const h=top-bottom-headroom
 const cols=Math.max(2,Math.round((width-.25)/2.19))
 const bay=(width-.24)/cols
 const door=store.corner?-1:cols===2?seed%2:Math.floor(cols/2)
 const bevel=front.plate!=null?.045:0
 const height=clamp(.758*h,1.97,2.76)
 const signLo=height+.075
 const signHi=Math.min(h-.06,signLo+Math.min(.73,.225*h))
 const signH=Math.max(.31,signHi-signLo-bevel)
 const signW=Math.min(width-.19,signH*(width<4.2?6.2:8.6))
 const shade=store.awning!=='none'&&store.reach>.54
 const depth=Math.min(1.58,store.reach)
 const valance=Math.max(1.98,height-.37*depth)
 const bar=['cafe','bar','restaurante','pizza','vino','panaderia','helados'].includes(trade)
 return {width,x,bottom,headroom,cols,bay,door,height,signLo,signH,signW,shade,depth,valance,bar,h}
}
export function upperPanel(surface,point,i,y,top,count,depth=.041){
 const rect=elevationTile(i),size=atlasSize(count)
 plane(surface,[point(0,y,depth),point(1,y,depth),point(1,top,depth),point(0,top,depth)],rect,size)
 if(depth>.1){
   const [x,z,w,h]=rect
   for(const u of [0,1])plane(surface,[point(u,y,.02),point(u,y,depth),point(u,top,depth),point(u,top,.02)],
     [x+u*(w-17),z,17,h,1],size)
 }
}
// Fold the printed canvas at the valance, keeping both UV rectangles
// inside the original store's tile at either resolution. Values are
// left, width, top, fold and hem in panel pixels, then reach in metres.
const awnings={
 'siomara-carrer-de-sant-a':[[21,470,11,45,71,.812]],
 solet:[[245,253,9,24,44,.925]],
 'cristaleria-paolo-paterno':[[10,429,35,57,77,.94]],
 decomadera:[[22,148,10,37,62,1.04]],
 'cris-ela':[[47,390,12,35,59,.91]],
 'els-llauradors':[[24,152,19,40,64,.81],[195,147,19,40,64,.81],[380,123,19,40,64,.81]],
 'peluqueria-xaro':[[14,484,20,43,70,.93]],
 'barbacoa-cafe':[[4,504,13,39,68,1.48]],
 'fruteria-tarrega':[[6,500,18,40,65,.77]],
 benivet:[[252,251,48,53,79,1.17]],
 'el-mercado':[[7,154,33,39,65,1.28],[175,154,33,39,65,.66],[343,154,33,39,65,1.28]],
 pizarro:[[6,217,12,43,66,1.32],[237,173,12,43,66,1.32]]
}
function canvasFolds(surface,point,length,store,v,tile,size){
 const [x,y,w,h]=tile
 for(const [left,span,top,fold,hem,reach] of awnings[store.id]){
   const depth=Math.min(reach,store.reach)
   if(depth<.37)continue
   const dy=Math.min(hem-24,top+depth*18)
   const pos=(u,height,d)=>point((store.left+v.width*u/512)/length,v.bottom+(1-height/256)*v.h,d)
   const edge=(from,to,start,end,d,f)=>{
     const rect=[x+left*w/512,y+from*h/256,span*w/512,(to-from)*h/256,1]
     plane(surface,[pos(left,end,f),pos(left+span,end,f),pos(left+span,start,d),pos(left,start,d)],rect,size,.47)
   }
   edge(top,fold,top,dy,.084,depth)
   edge(fold,hem,dy,hem,depth,depth)
 }
}
// A projecting sign repeats a small part of the same painted panel.
// Draw both sides in reading order, with a thin edge, so approaching
// along the street works in Eco without adding a separate texture.
export const flags={
 'lavamac-benicassim':[24,2.618,.543,.543,403,4,103,54],
 'asador-placa':[208,2.52,.68,.68,103,89,306,41],
 'siomara-carrer-de-sant-a':[479,2.35,.416,.416,422,92,75,43],
 'santa-pola':[466,2.52,.76,.76,424,3,78,78],
 'papeleria-vallejo':[484,2.52,.403,.72,475,3,33,51],
 'cristaleria-el-canario':[19,2.54,.728,.503,5,8,66,42],
 'azahar-1991':[478,2.42,.639,.614,205,20,50,73],
 'oliveres-21':[298,2.38,.68,.59,244,12,65,58],
 decomadera:[180,2.557,.816,.387,182,5,75,27],
 'butterfly-nails':[35,2.31,.545,.473,4,58,56,48],
 'hotel-eco-avenida':[36,4.46,.916,3.54,5,6,26,137],
 'clinica-dental-zaldivar':[263,2.48,.65,.621,241,5,63,59],
 'fisioterapia-y-osteopatia-maria-silvestre':[14,2.43,.68,.68,4,2,63,61],
 'acm-nails':[485,2.4,.62,.62,5,4,62,62],
 'hs-fincas':[374,2.47,.62,.43,345,46,87,46],
 'inter-disseny':[311,2.37,.56,.47,298,46,73,49],
 'hello-nails':[485,2.26,.62,.56,115,3,288,62],
 'clinica-del-pie':[27,2.41,.7,.52,107,5,300,61],
 benivet:[351,2.47,.74,.57,320,4,50,42],
 'energy-bike':[461,2.44,.55,.69,211,4,55,245],
 'hotel-bulevard':[163,5.51,.81,4.2,145,3,37,249]
}
// The beauty salon hangs a round light box from the lintel. Its two
// faces use the same inset in the painted elevation, mirrored in depth.
function roundSign(surface,point,length,x,y,z,width,height,[u,v,w,h]){
 const [W,H]=gallerySize,n=20
 const center=z+width*.5
 const pos=(k,a,r=1)=>point((x+k*.041)/length,y+Math.sin(a)*height*.5*r,center-k*Math.cos(a)*width*.5*r)
 const uv=(a,r=1)=>[1+(u+w*(.5+.476*r*Math.cos(a)))/W,1-(v+h*(.5-.476*r*Math.sin(a)))/H]
 for(let j=0;j<n;j++){
   const a=j*2*Math.PI/n,b=(j+1)*2*Math.PI/n
   for(const k of [-1,1])surface.tri(pos(k,0,0),pos(k,a),pos(k,b),'#ffffff',[uv(0,0),uv(a),uv(b)])
   const rim=[u+w*.47,v,1.3,1.48,1]
   plane(surface,[pos(-1,a),pos(-1,b),pos(1,Math.PI-b),pos(1,Math.PI-a)],rim,gallerySize,.12)
 }
}
function projectingSign(surface,point,length,store,v,tile,size){
 const [u,h,width,height,left,top,w,d]=flags[store.panel||store.id]
 const reach=Math.min(store.reach,width+.16)
 if(reach<.42)return
 const x=store.left+v.width*u/512,y=v.bottom+h,z=reach-width
 const [a,b,W,H]=tile
 const rect=[a+left*W/512,b+top*H/256,w*W/512,d*H/256,1]
 if(store.panel==='asador-placa'||store.id==='siomara-carrer-de-sant-a'||store.id==='acm-nails'||store.id==='santa-pola')return roundSign(surface,point,length,x,y,z,width,height,rect)
 const pos=(k,t,outer)=>point((x+k*.041)/length,y+t*height*.5,outer?reach:Math.max(.092,z))
 for(const k of [-1,1]){
   const outer=k>0
   plane(surface,[pos(k,-1,outer),pos(k,-1,!outer),pos(k,1,!outer),pos(k,1,outer)],rect,size,.55)
 }
 const edge=[rect[0],rect[1],1.7,rect[3],1]
 plane(surface,[pos(-1,-1,true),pos(1,-1,true),pos(1,1,true),pos(-1,1,true)],edge,size,.14)
}
export function storefront(surface,front,length,point,base,level){
 for(const store of front.stores){
   const v=layout(front,store,length,base,level)
   const {width,x,bottom,cols,bay,door,height,signLo,signH,signW}=v
   const size=atlasSize(store.count)
   const draw=(u,y,w,h,depth,tile)=>{
     const p=(a,b)=>point((u+a*w)/length,bottom+y+b*h,depth)
     plane(surface,[p(-.5,0),p(.5,0),p(.5,1),p(-.5,1)],tile,size)
   }
   if(store.elevation>=0){
     const tile=elevationTile(store.elevation)
     // For a recessed entrance the measured cut defines both collision
     // and the back plane of the shop tile. Leave the two jambs clear.
     const recess=front.elevation?.loggias?.find(r=>r.shop===store.id&&r.from===0)
     if(recess){
       draw(recess.t*length,.014,recess.w-.056,base+level-bottom-recess.soffit-.029,.04-recess.d,tile)
       continue
     }
     draw(x,0,width,v.h,.056,tile)
     if(store.id==='puente-de-hierro'&&!store.corner){
       // The sign sits on a deep box over a recessed door. Crop from
       // the elevation so its letters line up in both texture layouts.
       const [tx,ty,tw,th]=tile
       const low=bottom+v.h*(1-82/256),high=bottom+v.h*(1-6/256)
       draw(x,low-bottom,width*.961,high-low,.393,
         [tx+tw*10/512,ty+th*6/256,tw*492/512,th*76/256,1])
     }
     if(Object.hasOwn(flags,store.panel||(store.corner?'':store.id)))projectingSign(surface,point,length,store,v,tile,size)
     if(!store.corner&&Object.hasOwn(awnings,store.id))canvasFolds(surface,point,length,store,v,tile,size)
     continue
   }
   for(let j=0;j<cols;j++){
     const sash=store.left+.12+bay*(j+.5)
     const low=door===j?.04:v.bar?.21:.27
     draw(sash,low,bay-.053,height-low,.054,paneTile(display(store,j,door)))
   }
   if(!store.corner||width>3.1)
     draw(x,signLo,signW,signH,.224,signTile(store.slot))
   if(v.shade&&v.depth>.96&&width>4.6&&!store.corner&&['linen','teal'].includes(store.awning)){
     draw(x,v.valance-.171,Math.min(width-.34,1.55),.199,v.depth+.057,signTile(store.slot))
   }
 }
}
export function shopTrim(front,slab,length,base,level){
 for(const store of front.stores){
   const {seed,palette,trade}=store
   const [back,ink,accent,stone]=palette
   const {width,x,bottom,headroom,cols,bay,door,height,signLo,signH,shade,depth,valance,bar,h}=layout(front,store,length,base,level)
   const block=(c,u,y,z,w,t,d,a=0,roll=0,turn=0)=>slab(c,x-length*.5+u,bottom-base+y,z,w,t,d,a,roll,turn)
   if(store.elevation>=0){
     profileTrim(store,block,width,h,front.elevation?.loggias?.some(r=>r.shop===store.id&&r.from===0))
     if(headroom)block('#f5eee2',0,h+headroom*.5,.051,width,headroom+.008,.079)
     if(store.tables?.length)terrace(store,block,{width,h,height})
     continue
   }
   const metal=seed%2?'#3a4244':'#c6c6bf',dark='#293035',cream='#f8edd6'
   block(stone,0,h*.5,.014,width-.01,h,.056)
   block(back,0,signLo+signH*.5,.125,width-.045,signH+.085,.17)
   block(dark,0,signLo-.075,.149,width-.08,.066,.148)
   block(accent,0,signLo+signH+.043,.156,width-.08,.033,.162)
   for(let j=0;j<=cols;j++){
     const edge=j===0||j===cols,u=(j-cols*.5)*bay
     block(edge?stone:metal,u,height*.5,.112,edge?.221:.075,height,.164)
     if(!edge)block(ink,u,height*.5,.201,.015,height,.013)
   }
   for(let j=0;j<cols;j++){
     const u=(j+.5-cols*.5)*bay
     if(j===door){
       block(dark,u,.04,.109,bay-.057,.08,.173)
       block(metal,u+bay*.29,1.105,.157,.04,.56,.056)
       for(const y of [.91,1.31])block(metal,u+bay*.29,y,.115,.041,.046,.09)
       if(bay>1.65)block(metal,u-bay*.082,height*.5,.099,.042,height,.066)
     }else{
       const y=bar?.215:.274
       block(stone,u,y*.5,.089,bay-.034,y,.145)
       block(accent,u,y,.14,bay-.035,.039,.169)
       if(bay>1.42)block(metal,u,height*.85,.084,bay-.074,.042,.063)
     }
   }
   if(shade){
     const fabric=store.awning==='linen'?'#f0e2c6':store.awning==='teal'?'#4b8987':back
     const w=width-.149
     const rise=height-valance,span=Math.hypot(depth,rise),slope=Math.atan2(rise,depth)
     const count=store.awning==='stripe'?Math.min(31,Math.ceil(w/.31)):1
     for(let i=0;i<count;i++){
       const u=(i+.5-count*.5)*w/count,c=i%2?cream:fabric
       block(c,u,valance+rise*.5,depth*.5,w/count+.002,.058,span,slope)
       block(c,u,valance-.071,depth,w/count+.002,.229,.064)
     }
     block(accent,0,valance-.193,depth,w+.025,.031,.083)
     for(const k of [-1,1]){
       block(metal,k*w*.49,valance+rise*.5-.059,depth*.5,.039,.037,span,slope)
       block(metal,k*w*.49,height-.09,.147,.079,.26,.179)
     }
   }else if(!store.corner&&width>4){
     for(const k of [-1,1]){
       block(dark,k*width*.36,signLo+signH+.017,.273,.036,.047,.269)
       block(dark,k*width*.36,signLo+signH-.012,.414,.139,.11,.14)
       block('#ffe7ad',k*width*.36,signLo+signH-.071,.414,.11,.025,.11)
     }
   }
   terrace(store,block,{width,h,height})
   if(trade==='farmacia'&&store.reach>.87){
     const u=width*.5-.24,y=height+.11
     block(metal,u,y,.43,.062,.1,.76)
     block('#128955',u,y,.65,.13,.62,.207)
     block('#128955',u,y,.65,.13,.207,.62)
     block('#5fedad',u,y,.65,.142,.54,.127)
     block('#5fedad',u,y,.65,.142,.127,.54)
   }
 }
}
