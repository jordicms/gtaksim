// The glass runs along the street. Both shop doors are perpendicular
// to it. Do not mix the high orange fascia with the low glazed vestibule.
const grey='#cdcac4',dark='#4c5654',white='#fffcf6'
export function curtainWall({slab,panel},a,f,low,far){
 const {length,height,at}=a
 panel(grey,0,low,0,length,height-low)
 for(const h of [height-1.024,height-2.073,height-.063]){
   panel('#989793',0,h,.024,length,.021)
 }
 for(const [k,[t,w]]of f.ground.entries()){
   const u=at(t)
   const y=f.floors[k]-a.bottom+.286,head=height-2.066
   panel(dark,u,y,.043,w+.121,head-y)
   panel(far?'#6c7776':white,u,y+.022,.057,w,head-y-.132,'luna')
   slab('#aaa9a4',u,y-.106,w+.125,.109,.256)
   if(!far){
     for(const s of [-1,1]){
       slab(grey,u+s*(w/2+.189),low,.289,head-low,.247)
       panel('#aaa8a1',u+s*(w/2+.351),low,.015,.021,height-low)
     }
     // The opposite fence is broken up by the metal reveals.
     if(k===1||k===3||k===4){
       panel('#b5b4a1',u,y+.675,.064,w,.289)
       panel('#b6bca9',u,y+.928,.066,w,.516,'barras')
     }
     if(k===3){
       panel('#c5814b',u+.133,y+1.853,.071,.872,.571)
       panel('#ebd6b0',u+.133,y+1.912,.072,.862,.422)
       for(let j=0;j<3;j++)panel('#62594f',u+.133,y+2.016+.091*j,.073,.384+.11*j,.039)
     }
   }
 }
 slab(grey,0,height-2.057,length,2.046,.249)
 for(const h of [height-1.031,height-.054])panel('#adaca7',0,h,.254,length,.021)
 slab('#ebebe1',0,height-.004,length,.042,.29)
 slab('#a6a6a1',at(.081),height-2.339,.397,.253,.267)
 panel('#bc392b',at(.082),height-2.318,.275,.208,.214)
}

export function warehouse({slab,panel,repeat},a,f,far){
 const {at,height,length:w}=a
 const band=height-1.821
 for(const y of (f.warehouse===1?[1.321,2.557,band-.88]:[-.118,1.321,2.557,band-.88]))panel('#a8a8a4',0,y,.031,w,.035)
 const count=Math.ceil(w/4.928)
 for(let j=1;j<count;j++)if(f.warehouse!==1||j/count>.337)panel('#b6b5b2',at(j/count),-.654,.034,.023,band+.654)
 if(f.warehouse!==3){
   slab('#e38348',0,band,w+.056,1.822,.151)
   panel('#935b3b',0,band-.081,.087,w,.082)
   if(f.vents)for(const [x,width]of f.vents){
     repeat(far?'#b0b3b1':white,at(x),band-.841,.048,width,.811,'lamas',1.883)
   }
 }
}

 // A folded glazed return, e.g. the three offset walls of the Casino.
 // Reflection bands use the existing glass atlas so no cubemap or extra pass.
export function glassReturn({quad,panel,slab},{point,length,height},[columns,base,upstand,entrance]){
 const frame='#303537',edge='#717778',sill='#44513b',w=length/columns
 const low=entrance?2.989:upstand
 panel(sill,0,base,0,length,low-base)
 if(entrance){
   const span=length-.423
   panel('#262f29',0,.044,.024,span,2.875)
   panel('#d4dfd9',0,.082,.046,span-.075,2.648,'vitrinas')
   slab(edge,0,2.827,span+.269,.133,.326)
   for(const s of [-1,1])slab(frame,s*span/2,.016,.096,2.842,.111)
 }
 const top=height+.525,step=(top-low)/Math.round((top-low)/1.712)
 for(let y=low;y<top-.031;y+=step){
   const hue=y<2.8?'#455352':y<5.4?'#6a7471':y<8.5?'#859898':'#abb9c5'
   for(let i=0;i<columns;i++){
     const x=-length*.5+(i+.5)*w
     panel(hue,x,y,.022,w,step)
     panel(i%2?'#aaa89c':'#b8bab6',x,y+.026,.041,w-.036,step-.048,'luna')
   }
   slab(frame,0,y-.023,length,.052,.082)
 }
 for(let i=0;i<=columns;i++)slab(frame,(i-columns/2)*w,low,.039,top-low,.078)
 slab(edge,0,low-.083,length,.084,.173)
 slab(frame,0,top-.041,length,.067,.088,-.106)
 quad('#718ea0',point(length*.5,height,-.091),point(-length*.5,height,-.091),
    point(-length*.5,top,-.091),point(length*.5,top,-.091))
}

// Keep the colour and proportions of the posters behind shop glass
// without reproducing product photographs or making up text.
export function shopDisplays({panel},axes,f,opening){
 for(const [index,paper,accent] of f.displays){
   const {x,y,h,w}=opening(f.ground[index],axes,0,f)
   const left=x-w*.217,u=w*.365
   panel(paper,left,y+h*.138,.071,u,h*.642)
   panel(accent,left,y+h*.137,.078,u,h*.144)
   panel('#ece5dd',left,y+h*.646,.078,u*.795,h*.084)
   for(let j=0;j<3;j++){
     const r=x+w*(.126+j*.124)
     panel(j===1?paper:'#ebead0',r,y+h*.174,.073,w*.111,h*(j===1?.488:.322))
     panel(accent,r,y+h*.294,.079,w*.101,h*.097)
   }
 }
}
