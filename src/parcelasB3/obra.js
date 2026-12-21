// Pérez Bayer 13, November 2024. The shadow plane is deliberately
// inside the concrete grid. The blockwork, not the posts, stops walkers.
// All colours are vertex colours in the existing masonry batch.
export function unfinished(paint,axis,low,far){
 const {panel,slab,quad,repeat}=paint
 const {point,at,length:w,level:h,levels}=axis
 const concrete='#afa99d',edge='#c7bfb1',steel='#888784'
 const half=w*.5,depth=2.31,fence=2.19
 const uprights=[.014,.186,.39,.584,.791,.986]
 panel('#28272a',0,low,-depth,w,h*levels-low)
 for(const x of [-half,half])
   quad('#685c52',point(x,low,0),point(x,low,-depth),point(x,h*levels,-depth),point(x,h*levels,0))
 for(let i=1;i<=levels;i++){
   const y=i*h
   slab(concrete,0,y-.229,w,.229,.052,-depth)
   // Cantilevers on either side of the recess, below the top slab.
   if(i<levels)for(const t of [.29,.702])slab(edge,at(t),y-.218,w*.314,.197,.91,.024)
   if(i<levels)for(const rise of far?[1]:[.5,1])
     panel(steel,0,y+rise,.119,w,.044)
 }
 for(const t of uprights)slab(edge,at(t),fence,.348,h*levels-fence-.151,.023,-.355)
 if(!far){
   for(const t of [.119,.332,.549,.753,.938])
     slab('#645e57',at(t),fence,.25,h*levels-fence-.199,-1.85,-2.16)
   for(let i=1;i<levels;i++)for(const t of [.138,.444,.552,.858])
     slab(steel,at(t),i*h,.036,1.04,.138,.093)
 }
 repeat('#b5aca2',0,low,0,w,fence-low,'sillar',2.4,3)
 slab('#83817b',at(.712),-.15,1.103,fence+.087,.034)
 panel('#e2e0d9',at(.712),-.11,.048,.952,fence-.127)
 // Read the painted portion by its extent, colour breaks and large
 // diagonals. Do not copy the typography or artwork in the photograph.
 const left=at(.017),width=.436*w
 panel('#31475c',left+width/2,.196,.038,width,1.914)
 const colours=['#db5343','#eba24f','#288d9e','#b74e6d','#eeac44','#36729d','#cf6a41','#429386']
 const n=far?8:16
 for(let j=0;j<n;j++){
   const x=left+j*width/n,p=x+width/n
   quad(colours[j%8],point(x,.244,.045),point(p,.244,.045),point(p,2.079,.045),point(p-.005,2.079,.045))
   if(!far){
     const y=j%2?.54:1.75,sign=j%2?1:-1
     quad('#eee0c5',point(x,y,.052),point(x+.18,y,.052),point(p,y+sign*.992,.052),point(p-.18,y+sign*.992,.052))
   }
 }
}
