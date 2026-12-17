// The front door of La Masia has an open balcony on a surveyed arc.
// Reuse that cross-section on the two neighbouring bays. The glazing
// remains on the recessed facade, visible through the gaps at all LODs.
const cream='#f2d89d',light='#ffeebc',green='#26483e',slate='#505458'
const glass=['#5f8184','#41626a','#759299','#516c6c']
function parapet(surface,a,b,centre,base,h,levels,far,roof=false){
 const point=(p,y,out=0)=>[p[0]+(p[0]-centre[0])*out,base+y,p[1]+(p[1]-centre[1])*out]
 const ledge=(y,out,col)=>surface.quad(point(a,y),point(a,y,out),point(b,y,out),point(b,y),col)
 const band=(y,t,col,out=0)=>surface.quad(point(a,y,out),point(a,t,out),point(b,t,out),point(b,y,out),col)
 const fill=(y,c)=>surface.tri(point(centre,y),point(b,y),point(a,y),c)
 const level=h/levels
 for(let j=0;j<levels;j++){
   const y=j*level
   band(y,y+.234,slate)
   band(y+.234,y+1.092,cream)
   band(y+1.092,y+1.174,light,.041)
   if(far)continue
   if(roof||j)fill(y,'#b19e80')
   fill(y+.234,'#d9b794')
   ledge(y+1.092,.041,'#ab9266')
   ledge(y+1.174,.041,light)
   ledge(y+1.174,-.11,cream)
   band(y+.23,y+1.174,'#d2b077',-.11)
   if(!j)for(let k=0;k<3;k++){
     const v=y+.006+k*.104,out=.095-.02*k
     band(v,v+.079,k===1?'#6c7377':slate,out)
     ledge(v+.079,out,'#908e82')
     ledge(v,out,slate)
   }
 }
 band(h-.195,h,light)
 if(roof)fill(h,'#ae5837')
 if(!far)fill(h-.195,'#c8af81')
}

// The short green shutter has its own balcony. The same curved end
// returns over the vents and cupboard to the left of the entrance.
export function openBays(surface,{p,fronts},far){
 for(const i of [27,29]){
   const face=fronts?.[i]
   if(!face)continue
   const a=p[i],b=p[(i+1)%p.length],length=Math.hypot(b[0]-a[0],b[1]-a[1])
   const dx=(b[0]-a[0])/length,dz=(b[1]-a[1])/length
   const centre=i===27?length*.5:2.63,span=i===27?1.71:1.885
   const at=(x,z)=>[a[0]+x*dx+z*dz,a[1]+x*dz-z*dx]
   const c=at(centre,0),n=far?5:11
   const level=(face.lintel-face.bottom)/face.levels
   let last=at(centre+span,0)
   for(let j=1;j<=n;j++){
     const t=Math.PI*j/n,q=at(centre+span*Math.cos(t),.947*Math.sin(t))
     parapet(surface,q,last,c,face.bottom+level,level*(face.levels-1),face.levels-1,far,true)
     last=q
   }
 }
}

export function oriel(surface,{p,base,h,levels},i,far){
 const a=p[i],b=p[(i+1)%p.length],length=Math.hypot(b[0]-a[0],b[1]-a[1])
 if(p.length===12){
   if(i)parapet(surface,a,b,p[0].map((v,j)=>(v+p[1][j])*.5),base,h,levels,far)
   return
 }
 const corner=p.length===18,round=p.length>4
 const hidden=corner?i>=13:round?i===0:i===3
 const at=(s,v)=>[a[0]+s*(b[0]-a[0]),base+v,a[1]+s*(b[1]-a[1])]
 const band=(y,t,col,l=0,r=1,out=0)=>{
   const q=(s,v)=>{const pt=at(s,v);pt[0]+=out*(b[1]-a[1])/length;pt[2]-=out*(b[0]-a[0])/length;return pt}
   surface.quad(q(l,y),q(l,t),q(r,t),q(r,y),col)
 }
 if(hidden){band(0,h,cream);return}
 const level=h/levels,n=Math.max(1,Math.round(length/.83))
 const phase=Math.abs(Math.round(p[0][0]*10))
 for(let floor=0;floor<levels;floor++){
   const y=floor*level,top=y+level,sill=y+(round?.978:.759),head=top-.298
   if(far){
     band(y,sill,cream);band(sill,head,glass[(floor+phase)%4]);band(head,top,slate)
     continue
   }
   band(y,y+.097,slate)
   band(y+.097,sill-.184,cream)
   band(sill-.184,sill-.091,light)
   band(sill-.091,sill,green)
   for(let j=0;j<n;j++){
     const l=j/n,r=(j+1)/n,u=l+Math.min(.25/n,.047/length)
     const count=phase+j+floor+(round?Math.floor(i/3):i)
     const blind=count%8===0?.97:count%7===0?.63:count%3===0?.26:0
     const edge=head-blind*(head-sill-.024)
     band(sill,head,green,l,u)
     band(sill,edge,glass[count%4],u,r)
     if(blind){
       band(edge,head,'#dfd9bc',u,r)
       for(let v=edge;v<head-.02;v+=.129)band(v,v+.017,'#9b9b8b',u,r,.009)
     }
     if(edge>sill+1.52){
       const x=u+(r-u)*.3
       const shine=(s,v)=>{const pt=at(s,v);pt[0]+=.009*(b[1]-a[1])/length;pt[2]-=.009*(b[0]-a[0])/length;return pt}
       surface.quad(shine(u,edge-.506),shine(x,edge-.01),shine(x+(r-u)*.34,edge-.01),shine(u+(r-u)*.34,edge-.506),'#98b5b4')
     }
   }
   band(head-.584,head-.539,green,0,1,.021)
   band(head,head+.11,green)
   band(head+.11,top-.091,slate)
   band(top-.091,top,light)
 }
}
