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
