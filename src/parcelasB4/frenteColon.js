import {tile} from '../parcelasA/piezas.js'

const grey='#92989f',sand='#d5b9a2',white='#eeeee5',metal='#5e6062'
// Offsets along the three outside faces. In a loggia a negative
// projection indicates an enclosed aluminium bay on that floor.
const greySlots=[
 [0,2.447,[.187,.428,.121]],[3.14,5.219,'media'],[6.22,9.521,[-1,.193,.342]],
 [11.214,12.407,'media'],[13.769,14.921,'persiana'],[15.953,19.373,[.791,.327,.258]],
 [19.704,23.473,[.321,.192,.204]],[24.616,26.104,'media']]
const sandSlots=[
 [28.224,31.361,[.752,.073,.366]],[32.66,33.856,'media'],[35.42,36.73,'persiana'],
 [37.998,41.428,[.449,-2,.306]],[43.091,44.343,'persiana'],[46.992,49.691,'persiana']]
const west=[[1.031,2.279,'media'],[3.657,4.981,'persiana'],[6.394,7.672,'media']]
const east=[[0,4.601,[0,.423,.216]],[5.254,6.488,'persiana'],[8.014,9.199,'persiana']]

function awning({point},{quad},tiles,l,r,y,d,depth){
 if(!depth)return
 const rise=depth*.541+.063
 const p=(u,v,h)=>point(u,y-rise*v-h,d+depth*v)
 const face=[p(l,1,0),p(r,1,0),p(r,0,0),p(l,0,0)]
 quad('#db7a53',...face)
 if(!tiles)return
 // Reuse the vertical mask on the existing sheet, away from its rails.
 // The return shares the silhouette of the coloured fabric in the LOD.
 const stripe=(u,v)=>p(u,v,.014)
 tile(tiles,'barras',stripe(l,1),stripe(r,1),stripe(r,0),stripe(l,0),'#fff8e3',[0,.21,1,.781])
 quad('#d97b53',p(l,1,.087),p(r,1,.087),p(r,1,-.007),p(l,1,-.007))
 tile(tiles,'barras',p(l,1.014,.088),p(r,1.014,.088),p(r,1.014,-.01),p(l,1.014,-.01),'#fff9e6',[0,.21,1,.781])
}

function elevation(paint,a,tiles,begin,end,slots,band,datum,step,projection){
 const {point,at,height}=a,{panel,quad}=paint
 const start=at(0),d=projection
 const side=(u,y,v,w,top,c)=>quad(c,point(u,y,v),point(u,y,w),point(u,top,w),point(u,top,v))
 const line=(c,l,r,y,z,t)=>{if(r>l)panel(c,start+(l+r)*.5,y,z,r-l,t-y)}
 const slab=(l,r,y,v,w,c)=>quad(c,point(l,y,v),point(r,y,v),point(r,y,w),point(l,y,w))
 for(let i=0;i<3;i++){
   const sill=datum+step*i,head=sill+step-.239,spring=sill+.891
   const frame=band===grey?'#e7e7e3':'#f1e8d9'
   if(i)line(band,begin,end,sill,d,spring)
   line(band,begin,end,head,d,sill+step)
   if(!tiles){
     line(frame,begin,end,spring,d,head)
     for(const [l,r,kind] of slots){
       const balcony=Array.isArray(kind)&&kind[i]>=0
       line(balcony?'#6a5747':kind==='persiana'?'#d1c6b6':'#799094',l,r,spring,d+.044,head)
     }
     continue
   }
   let from=begin
   for(const [l,r,kind] of slots){
     const u=start+(l+r)*.5,w=r-l
     line(frame,from,l,spring,d,head)
     const depth=Array.isArray(kind)?kind[i]:-2
     if(depth<0){
       const name=depth===-1?'galeria':Array.isArray(kind)?'media':kind
       panel(white,u,spring,d-.077,w,head-spring,name==='persiana'?'lamas':name)
       {
         for(const x of [start+l,start+r])side(x,spring,d-.077,d,head,frame)
         slab(start+l,start+r,spring,d-.077,d+.053,'#b09a81')
         if(name==='galeria')for(let j=1;j<4;j++)panel(white,u+w*(j/4-.5),spring,d-.031,.055,head-spring)
         if(name==='media'&&w>1.732)panel(white,u,spring,d-.036,.072,head-spring)
       }
     }else{
       // A continuous strip and two returns read as a deep recess in
       // motion. No hidden panes, second railing or closed back boxes.
       const back=d-.998
       panel('#cdbfae',u,sill,back,w,head-sill)
       panel('#eef1ea',u,sill+.098,back+.037,w*.778,head-sill-.292,i===0?'galeria':'media')
       for(const x of [start+l,start+r])side(x,sill,back,d,head,frame)
       slab(start+l,start+r,head,back,d,'#b19e88')
       slab(start+l,start+r,spring,d-.169,d,frame)
       const rail=spring+.268
       panel(metal,u,rail,d+.044,w,.059)
       if(tiles){
         panel(metal,u,spring+.076,d+.032,w,.041)
         for(const x of [-.46,0,.46])panel(metal,u+w*x,spring,d+.044,.034,.268)
       }
       awning(a,paint,tiles,start+l+.056,start+r-.056,head-.03,d,depth)
       if(tiles&&i===0&&(l===0||l===19.704||l===28.224)){
         const x=u-w*.164
         panel('#955a3e',x,spring-.074,d+.136,.704,.259)
         panel('#67723f',x,spring+.175,d+.143,.738,.164)
         for(const j of [-1,0,1])panel('#69884b',x+.27*j,spring+.19,d+.159+j*.012,.299,.179-j*.073,'floron')
       }
     }
     from=r
   }
   line(frame,from,end,spring,d,head)
 }
 const lip=datum+3*step
 if(lip<height)line(band,begin,end,lip,d,height)
 if(tiles)line(metal,begin,end,height-.072,d+.019,height+.032)
}

// Both returns are measured at oblique angles. Join the projected
// fascia at the actual intersection, keeping the pavement below free.
function returnSlab({quad},{point,at,height},left,datum,step,tiles){
 const x=at(left?0:1),sgn=left?-1:1,band=left?grey:sand
 const dot=left?.05684:.11891,n=Math.sqrt(1-dot*dot)
 const a=[0,1.048],b=[sgn*(.993+1.048*dot)/n,1.048],c=[sgn*.993*n,-.993*dot]
 const v=([u,d],h)=>point(x+u,h,d)
 const floor=(y,colour)=>quad(colour,v([0,0],y),v(a,y),v(b,y),v(c,y))
 const edge=(p,q,y,t,paint)=>quad(paint,v(p,y),v(q,y),v(q,t),v(p,t))
 const low=left?3.073:1.292
 floor(low,band)
 floor(height,'#b48471')
 for(let j=0;j<3;j++){
   const sill=datum+j*step,from=j?sill-.239:low,top=sill+.891,head=sill+step-.239
   for(const [p,q,open]of [[a,b,left],[b,c,!left]]){
     edge(p,q,from,top,band)
     if(!open)edge(p,q,top,head,'#f3eee4')
     else{
       edge(p,q,top+.267,top+.332,metal)
       if(tiles)edge(p,q,top+.097,top+.131,metal)
     }
     if(j===2)edge(p,q,head,height,band)
   }
   if(j)floor(sill,band)
 }
}

export function colonFace(paint,a,f,low,tiles){
 const {length,height,at,point}=a,{quad,panel}=paint
 const westSide=f.colon==='querol',main=f.colon==='colon',d=main?1.048:.993
 const step=3.188,base=height-step*3-.038,sStep=3.412,sBase=height-sStep*3-.038
 const joint=28.036
 const soffit=(l,r,y,k,top,plate,c)=>{
   const p=(u,h,z)=>point(at(0)+u,h,z)
   const face=(tone,u,v,m,n,z)=>quad(tone,p(l,u,z),p(r,v,z),p(r,n,z),p(l,m,z))
   face(f.tone,low,low,y,k,0)
   face(c,low,low,top[0],top[1],.015)
   const colour=westSide||main&&l<joint?grey:sand
   const spring=(colour===grey?base:sBase)+.891
   face(colour,y,k,spring,spring,d)
   // Where a BU is suspended its roof and soffit already exist.
   if(!plate){
     for(const [u,v,tone]of [[y,k,'#d3c4b0'],[height,height,'#bea690']])
       quad(tone,p(l,u,0),p(r,v,0),p(r,v,d),p(l,u,d))
   }
 }
 // Fill only the gaps between the six published cantilevers.
 const westPlinth='#908d8e',sandPlinth='#c6aa91'
 if(main){
   const spans=[[0,3.073],[1.807,3.073,true],[6.413,3.073],[10.716,2.822,true],[17.22,2.822],
     [26.027,2.241,true],[28.036,2.241,true],[29.739,2.241],[32.573,1.921,true],[39.886,1.921],
     [45.052,1.292,true],[length,1.292]]
   const z=u=>.764-2.188*u/length
   for(let j=1;j<spans.length;j++){
     const [l,h,p]=spans[j-1],[r,v]=spans[j],k=p?h:v
     soffit(l,r,h,k,[z(l),z(r)],p,l<joint?westPlinth:sandPlinth)
   }
   returnSlab(paint,a,true,base,step,tiles)
   returnSlab(paint,a,false,sBase,sStep,tiles)
   elevation(paint,a,tiles,0,joint,greySlots,grey,base,step,d)
   elevation(paint,a,tiles,joint,length,sandSlots,sand,sBase,sStep,d)
   if(tiles){
     for(const [l,r]of [[21.573,24.095],[29.208,31.109]]){
       const x=at(0)+(l+r)*.5,y=l<23?1.863:1.101
       panel('#3e3a35',x,y,.084,r-l,.291)
       panel(l<23?'#919ca3':'#946c4f',x,y,.097,r-l,.291,'barras')
     }
   }
 }else{
   if(westSide)soffit(0,length,3.073,3.073,[.384,.764],false,westPlinth)
   else{
     soffit(0,4.611,1.292,.779,[-1.424,-1.546],false,sandPlinth)
     soffit(4.611,length,.779,.779,[-1.546,-1.679],true,sandPlinth)
   }
   elevation(paint,a,tiles,0,length,westSide?west:east,westSide?grey:sand,westSide?base:sBase,westSide?step:sStep,d)
   const start=westSide?at(0):at(1)
   quad(f.tone,point(start,westSide?3.073:.779,0),point(start,westSide?3.073:.779,d),point(start,height,d),point(start,height,0))
 }
}
