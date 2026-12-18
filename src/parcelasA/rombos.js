// The corner of Mossén Elíes opposite the hedge. Shallow arches,
// roll-up blinds, a narrow iron slip and a perforated parapet that
// reads in silhouette, including through its five slots from above.
export function lozenges({panel,slab,quad,repeat},a,f,far){
 const {at,height:y,length:w,point,level:h}=a
 const {tone,trim}=f,ochre='#d2a467',shade='#825f49',sill='#ccac80'
 function crown(x,top,width,rise,c,t){
   const edge=(i,b,d=.082)=>point(x+(i/16-.5)*(width+.31*b),top+rise*(1-(i/8-1)**2)+t*b,d)
   for(let j=0;j<16;j++){
     quad(tone,edge(j,0),edge(j+1,0),edge(j+1,2.1),edge(j,2.1))
     quad(c,edge(j,0,.112),edge(j+1,0,.112),edge(j+1,1,.112),edge(j,1,.112))
     quad(shade,edge(j,0,.049),edge(j+1,0,.049),edge(j+1,0,.112),edge(j,0,.112))
   }
 }
 const [main,width]=f.ground[2],mx=at(main)
 crown(mx,f.ground[2][4]-.148,width,.174,ochre,.11)
 const doors=f.upper
 for(const [j,[t,width,,lo,hi]] of doors.entries()){
   const x=at(t)
   for(const s of [-1,1])slab(ochre,x+(width/2+.083)*s,h+.031,.147,hi-.197,.099)
   panel(ochre,x,h+.013,.032,width,.708)
   panel('#564638',x,h+.041,.055,width,lo+.021)
   crown(x,h+hi-.141,width,.158,ochre,.136)
   if(!far){
     panel('#f7e5c4',x,h+hi-.377,.116,width,.327,'feston')
     panel('#f4dec6',x,h+.158,.075,width,lo-.11,'mallorquin')
     if(j!==2)repeat('#3a3835',x,h+.534,.133,width,.351,'barras',1.332)
   }
 }
 slab(ochre,0,y-.582,w+.02,.057,.091)
 slab(sill,0,y-.14,w+.17,.085,.173)
 slab(trim,0,y-.063,w+.29,.079,.253)
 if(!far)repeat('#fffefa',0,y-.497,.029,w,.346,'talla',1.81)
 const unit=w/9
 for(let j=0;j<9;j++){
   const x=at((j+.5)/9)
   if(j%2){
     const u=unit*.359
     for(const s of [-1,1])slab(tone,x+(unit/2+u)*.5*s,y,unit/2-u,.613,.033,-.18)
     slab(tone,x,y,2*u,.213,.033,-.18)
     slab(tone,x,y+.407,2*u,.206,.033,-.18)
     slab(shade,x,y+.395,2*u,.026,.043,-.208)
   }else{
     slab(tone,x,y,unit,.613,.033,-.18)
     quad(ochre,point(x-unit*.389,y+.31,.051),point(x,y+.107,.051),point(x+unit*.389,y+.31,.051),point(x,y+.512,.051))
     if(!far&&j<8){
       const p=x+unit*.498
       panel(trim,p,y-.50,.132,.376,.337)
       panel('#aa8765',p,y-.489,.145,.372,.315,'ojo')
     }
   }
 }
 slab(ochre,0,y+.61,w+.117,.082,.065,-.208)
}
