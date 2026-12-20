import {porchDetails} from './solanas.js'

// The loggias are really open on the front. Keep the floor, recess and
// parapet when seen from afar. The ground-floor shop can still own the
// whole strip under them. Neither the street line nor the BU ring moves.
export function loggias(brush,a,f,low,far){
 const {level,levels,height,length,point,at}=a
 const {slab,panel,repeat,quad}=brush
 const {tone,trim='#f1e6d4',finish}=f
 const coat=(l,r,b,t)=>{
   if(r-l<.002||t-b<.002)return
   repeat(tone,(l+r)/2,b,0,r-l,t-b,finish,2.77,Math.max(1,Math.round((t-b)/level)))
 }
 const through=f.loggias.some(t=>t.from===0&&t.walkIn)
 if(low<0&&!through)panel(tone,0,low,0,length,-low)
 for(let n=0;n<levels;n++){
   const y=level*n,end=n===levels-1?height:y+level
   if(end<=low+.001)continue
   const fromGround=through&&!n?low:y
   let edge=-length/2
   for(const box of f.loggias){
     const {from=1,to=levels-1,t,w,d,wall=.13,soffit=.195,guard=1.02,kind='barras',
       rail='#353837',inside='#957662',lining='#b29480',blind='media',bay=1}=box
     if(n<from||n>to)continue
     const x=at(t),l=x-w/2,r=x+w/2
     coat(edge,l,fromGround,end)
     const walkIn=box.walkIn&&!n,b=walkIn?low:y+wall,k=end-soffit
     coat(l,r,fromGround,b)
     coat(l,r,k,end)
     edge=r
     const surface=(c,x1,y1,x2,y2)=>{
       quad(c,point(x1,y1,0),point(x2,y2,0),point(x2,y2,-d),point(x1,y1,-d))
     }
     if(!walkIn)surface(trim,l,b,r,b)
     surface('#a79781',r,k,l,k)
     surface(lining,l,k,l,b)
     surface(lining,r,b,r,k)
     // Solid sloped sill over the masonry base of a recessed dormer.
     // The walkable facade line is unchanged, including in the low LOD.
     if(box.incline){
       const [up,c]=box.incline
       quad(c,point(l,b,0),point(r,b,0),point(r,b+up,-d),point(l,b+up,-d))
     }
     panel(inside,x,b,-d,w,k-b)
     // A round corner post covers the solid end of the opening. Its
     // centre sits in the end pier, outside the traversable span.
     // One continuous setback between the walls at the ends. Only
     // the pillars split the walking space under the common beam.
     for(const [t,p,back=.04,corbel] of box.posts||[]){
       const mid=l+w*t
       slab(trim,mid,b,p,k-b,-back,-back-p)
       if(!far)slab(trim,mid,k-.221,p*.758,.223,.126,-d+.031)
       if(corbel){
         for(const side of [-1,1]){
           const steps=far?3:8
           for(let j=0;j<steps;j++){
             const u=Math.PI*.5*(j+.5)/steps
             const tail=corbel*(1-Math.cos(u))
             const hi=corbel*(1-Math.sin(j/steps*Math.PI/2))
             slab(trim,mid+side*(p+tail)/2,k-hi,tail+.014,hi+.014,-back-.012,-back-p+.012)
           }
         }
       }
     }
     if(box.plates&&!far)porchDetails(brush,point,l,w,d,box.plates)
     if(box.column){
       const [side,diameter,c=trim]=box.column
       const m=far?6:14
       const p=(j,y)=>point((side<0?l:r)+diameter*.5*(side+Math.cos(2*Math.PI*j/m)),y,
         .018+diameter*.5*(Math.sin(2*Math.PI*j/m)-.38))
       for(let j=0;j<m;j++)quad(c,p(j,b),p(j+1,b),p(j+1,k),p(j,k))
     }
     if(box.arc){
       const [drop,tint=trim,rim=.099,depth=.224]=box.arc
       const steps=far?6:14
       const v=(j,h=0,z=.009)=>point(l+j*w/steps,k-drop*(j*2/steps-1)**2+h,z)
       const up=j=>point(l+j*w/steps,k+.004,.009)
       for(let j=0;j<steps;j++){
         quad(box.face??tone,v(j),v(j+1),up(j+1),up(j))
         quad(lining,v(j,0,-depth),v(j+1,0,-depth),v(j+1),v(j))
         if(!far)quad(tint,v(j,0,.03),v(j+1,0,.03),v(j+1,rim,.03),v(j,rim,.03))
       }
     }
     if(box.slots)for(const [t,w,bottom,h,pattern,paint='#ffffff',rail] of box.slots){
       const u=l+box.w*t,b=bottom+(box.relative?y:0)
       if(box.timber&&pattern==='lacado'){
         panel('#483326',u,b-.03,-d+.018,w+.078,h+.064)
         panel(paint,u,b,-d+.026,w,h)
         if(!far){
           for(let j=1;j<10;j++)panel('#664635',u,b+h*j/10,-d+.031,w,.01)
           slab('#a6a39c',u-w*.407,b+h*.417,.047,.186,-d+.103,-d+.043)
           panel('#dcc9a2',u-w*.407,b+h*.569,-d+.072,.059,.046)
         }
       }else panel(paint,u,b,-d+.023,w,h,pattern)
       if(!far&&rail)repeat(rail,u,b,-d+.104,w,h,'barras',1.117)
     }
     if(!far){
       for(let j=0;j<(box.slots?0:bay);j++){
         const width=w/bay,u=x+((j+.5)/bay-.5)*w
         panel('#ffffff',u,b+.054,-d+.018,width*.685,k-b-.317,box.blinds?.[n-from]?.[j]??blind)
         if(j&&box.partition)slab(box.partition,u-width*.5,b,.079,k-b,-.036,-d)
       }
       if(box.beams){
         for(const pos of box.beams)slab(trim,l+pos*w,k-.234,.184,.236,.062,-d)
       }
       if(box.fabric?.includes(n)){
         const h=k-.16
         slab('#b77877',x,h-.114,w-.19,.139,-.043,-.283)
         panel('#f8ebdd',x,h-.072,-.037,w-.19,.017)
       }
       if(box.unit?.includes(n)){
         const pos=l+.44
         slab('#d7d2bd',pos,k-.766,.673,.452,-.271,-d)
         for(let j=0;j<5;j++)panel('#6a665b',pos-.081,k-.699+j*.061,-.249,.409,.022)
       }
     }
     if(box.glass?.includes(n)){
       repeat('#e1e9e9',x,b,-.143,w,k-b,'mate',1.247)
       if(!far)for(let j=0;j<=4;j++)slab(trim,l+w*j/4,b,.029,k-b,-.109,-.167)
     }
     // The dark stair flights seen through the tall west opening of
     // Las Vegas sit behind the landing, alternating with its guard.
     if(box.flight){
       const tint=box.flight
       const step=(j,h,z)=>point(l+w*(.06+j*.088),b+(k-b)*j/10+h,z)
       const rail=(j,h)=>step(j,h,-.482)
       quad(tint,rail(0,.069),rail(10,.069),rail(10,.236),rail(0,.236))
       quad(tint,rail(0,.865),rail(10,.865),rail(10,.921),rail(0,.921))
       if(!far)for(let j=0;j<10;j++){
         const y=b+(k-b)*j/10
         slab(tint,l+w*(.104+j*.088),y,w*.093,.087,-.462,-d+.075)
         const u=l+w*(.06+j*.088)
         slab(tint,u,y+.162,.027,.742,-.458,-.49)
       }
     }
     if(guard>wall){
       if(!far){
         repeat(rail,x,b,-.064,w,guard-wall,kind,1.71)
         for(const s of [-1,1])slab(rail,x+s*(w/2-.063),b,.041,guard-wall,-.028,-.132)
       }
       slab(rail,x,y+guard-.048,w,.058,-.014,-.122)
     }
   }
   coat(edge,length/2,fromGround,end)
 }
}

