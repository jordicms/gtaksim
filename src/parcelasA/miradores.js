// The footprint includes each stacked terrace, including the end returns.
// The outer parapets therefore go ON the measured line, the windows inside.
// The numbered list of glazed levels belongs to that stack, not the block.
export function cornerGallery({slab,panel,repeat},a,f,low,far){
 const {length,height,level,levels}=a
 const {extra=0,glazing,side=0,depth=1.068,grille,shade}=f.wrap
 const w=length+extra,u=-extra/2
 const {tone,trim}=f,iron='#6e4a35',back='#a48e74'
 panel('#ba4c3a',u,low,0,w,level-low)
 // Ends meet at the back of the terrace. Keep the corner genuinely open.
 const inset=side?Math.min(depth,w):0,span=w-inset-(side?0:depth*2)
 const mid=u+inset*side/2
 for(let n=1;n<levels;n++){
   const y=n*level,glass=glazing[n],H=level-.17
   slab(trim,u,y-.152,w+.023,.171,.039,-depth-.067)
   if(span>.06){
     panel(back,mid,y,-depth,span+.022,level)
     if(span>1.396&&!glass)repeat('#dfdad1',mid,y+.084,-depth+.063,span*.827,2.38,n===grille?'cerrada':'vidrio',2.45)
   }
   if(glass){
     repeat(glass[1]??'#ffffff',u,y+.624,-.057,w-.014,H-.605,glass[0],2.326)
     if(!far){
       for(const s of [-1,1])panel('#fbf6ed',u+s*(w*.5-.045),y+.651,-.014,.085,H-.651)
       panel(trim,u,y+H-.124,-.006,w,.121)
     }
   }else if(grille===n&&!far)repeat('#e7e5d7',u,y+.135,-.188,w-.016,H-.127,'tijera',1.374)
   repeat(tone,u,y+.014,.013,w,.638,'ladrillo',2.159)
   panel('#e3c697',u,y+.627,.018,w,.057)
   repeat(iron,u,y+.682,.018,w,.36,'barras',1.48)
   panel(iron,u,y+1.037,.028,w,.046)
   if(shade?.includes(n)){
     panel('#ded5c1',u,y+1.885,.091,w,.992)
     if(!far){
       const m=Math.ceil(w/.281)
       for(let j=0;j<m;j++)panel('#ddd0ab',u+w*((j+.5)/m-.5),y+1.886,.098,w*.31/m,.991)
     }
   }
 }
 slab(trim,u,height-.164,w+.032,.186,.078,-depth-.071)
}
