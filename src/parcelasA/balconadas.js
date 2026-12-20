import {tile} from './piezas.js'

// Projected terrace runs. A cross section gives the depth of the slab
// at each fraction of a bay. Neighbouring bays share the short return.
// The far surface keeps the actual profile, parapet and extended awnings.
export function terraceRun({quad,slab},{point,length,level,levels,at},tiles,runs){
 for(const run of runs){
   const {count=1,span=[0,1],shape,edge,rail,first=1,last=levels-1,
     walls,shades,canopy,ceiling='#f8f3e7',grille='barras',lip=.205,
     height=.974,cover,fabric='lona',cap=true,base=0,stagger,soffit}=run
   const left=at(span[0]),width=length*(span[1]-span[0])/count
   const atHeight=n=>base+n*level
   const surface=(c,pattern,a,b,d,e)=>{
     if(tiles&&pattern)tile(tiles,pattern,a,b,d,e,c)
     else quad(c,a,b,d,e)
   }
   function curtain(a,b,y,z,l,r,c){
     const n=tiles?Math.ceil(Math.abs(b-a)/.911):1
     const p=(j,top)=>point(a+(b-a)*j/n,top?y:z,top?l:r)
     for(let j=0;j<n;j++){
       if(run.colour)quad(run.colour,p(j,0),p(j+1,0),p(j+1,1),p(j,1))
       else if(tiles)tile(tiles,fabric,p(j,0),p(j+1,0),p(j+1,1),p(j,1),c)
       else quad('#746e6a',p(j,0),p(j+1,0),p(j+1,1),p(j,1))
     }
   }
   // The ground awnings cover a different part of the frontage from
   // the raised terraces. Keep the door to each dwelling clear.
   for(const [l,r,n,fall,d,top=level-.237] of canopy||[]){
     const start=left+width*l,step=(r-l)*width/n
     for(let j=0;j<n;j++){
       const a=start+step*j+.035,b=a+step-.07,y=top-fall
       curtain(a,b,top,y,.084,d,'#fffefa')
       curtain(a,b,y,y-.226,d,d,'#fffefa')
       if(tiles)for(const u of [a,b])quad('#aaa398',point(u,top,.079),point(u,top-.058,.079),point(u,y-.065,d),point(u,y,d))
     }
   }
   for(let j=0;j<count;j++){
     const l=left+width*j,r=l+width
     const section=shape.map(([t,d])=>[l+width*t,d])
     const lastLip=cap?last+1:last
     // The first slab can have a straight edge even when the upper
     // floors zigzag. A grille and the floor always follow the same line.
     for(let floor=first;floor<=lastLip;floor++){
       const y=atHeight(floor),top=floor>last,lo=y-lip
       const points=floor===first&&stagger?stagger.map(([t,d])=>[l+width*t,d]):section
       const glass=cover?.[j]?.[floor]
       const from=(x,d,h)=>point(x,h,d)
       function fascia([x,a],[u,b],end=false){
         const strip=(h,k,c,g=0,pattern)=>{
           const n=tiles&&pattern?Math.max(1,Math.round(Math.hypot(u-x,b-a)/1.884)):1
           const pos=(i,v)=>from(x+(u-x)*i/n,a+(b-a)*i/n+g,v)
           for(let i=0;i<n;i++)surface(c,pattern,pos(i,h),pos(i+1,h),pos(i+1,k),pos(i,k))
         }
         strip(lo,y,edge)
         if(tiles)strip(lo+.018,lo+.053,ceiling,.006)
         if(top)return
         const sill=y+height
         if(run.parapet){
           const [rise,tint=edge,parts=1]=run.parapet
           const foot=y+rise
           strip(y,foot,tint)
           if(tiles){
             strip(foot-.045,foot+.01,ceiling,.018)
             strip((foot+sill)/2,(foot+sill)/2+.023,rail)
             for(let k=0;k<=parts;k++){
               const f=k/parts,U=x+(u-x)*f,Z=a+(b-a)*f-.015
               const p=(s,v)=>from(U+(end?0:s),Z+(end?s:0),v)
               quad(rail,p(-.016,foot),p(.016,foot),p(.016,sill),p(-.016,sill))
             }
           }
         }else if(tiles)strip(y,sill,rail,-.016,grille)
         strip(sill-.008,sill+.047,rail)
         if(glass){
           if(run.sill)strip(y,y+run.sill,edge,.035)
           if(Array.isArray(glass)){
             // A sliding enclosure sometimes stops before the last room.
             const [a,b,name,tint='#f7f8f6']=glass
             const side=x===u
             const visible=!side||x===l&&a===0||x===r&&b===1
             if(visible){
               const low=side?0:a,high=side?1:b
               const q=(t,v)=>from(x+(u-x)*t,side?points[0][1]*t-.056:points[0][1]-.106,v)
               surface(tiles?tint:'#78858a',name,q(low,y+.037),q(high,y+.037),q(high,y+level-lip),q(low,y+level-lip))
             }
           }else strip(y+.034,y+level-lip,tiles?'#f7f8f6':'#79949e',end?0:-.106,glass)
         }
         if(end)return
         if(tiles){
           if(!run.parapet)strip(y+.089,y+.119,rail)
           // Folded fabric is attached to the next soffit.
           const next=atHeight(floor+1)-lip
           const c=(X,d,h)=>from(X,d-.069,h)
           if(run.colour)quad(run.colour,c(x,a,next-.118),c(u,b,next-.118),c(u,b,next),c(x,a,next))
           else tile(tiles,'lona',c(x,a,next-.118),c(u,b,next-.118),c(u,b,next),c(x,a,next))
         }
       }
       for(let k=1;k<points.length;k++){
         const a=points[k-1],b=points[k]
         const side=(p,v,w)=>from(p[0],p[1]*w,v)
         quad(soffit??ceiling,side(a,lo,0),side(b,lo,0),side(b,lo,1),side(a,lo,1))
         quad(top?ceiling:'#c9b9a6',side(a,y,1),side(b,y,1),side(b,y,0),side(a,y,0))
         fascia(a,b)
       }
       if(!j)fascia([l,0],points[0],true)
       if(j===count-1)fascia(points.at(-1),[r,0],true)
       if(top)continue
       if(walls&&(j||walls[3])){
         const [depth,tint,pattern,bevel]=walls,h=y+level-lip
         if(bevel){
           // A short divider finishes with a downward chamfer. Truncate
           // it at handrail height at the front of the cantilever.
           const [back,front,w=.19,drop=.239]=bevel
           const rib=u=>{
             slab(tint,u,y-lip-drop,w,lip+drop+front,depth+.071,depth-.022)
             const kink=depth-(back-front)
             const A=(d,v)=>from(u,d,y+v)
             quad(tint,A(0,0),A(depth,0),A(depth,front),A(0,front))
             quad(tint,A(0,front),A(depth,front),A(kink,back),A(0,back))
           }
           rib(j?l:l+w/2)
           if(j===count-1)rib(r-w/2)
         }else{
           surface(tint,pattern,from(l,.012,y),from(l,depth,y),from(l,depth,h),from(l,.012,h))
           if(tiles)slab(tint,l,y,.126,h-y,depth+.045,depth-.011)
         }
       }
       for(const [bay,n,lower,endDepth,l0=.012,r0=.988] of shades||[]){
         if(bay!==j||floor!==n)continue
         const a=l+width*l0,b=l+width*r0,high=y+level-lip-.022
         curtain(a,b,high,high-lower,.092,endDepth,'#fffdf9')
         curtain(a,b,high-lower,high-lower-.158,endDepth,endDepth,'#fdfaf2')
       }
     }
   }
 }
}
