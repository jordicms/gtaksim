// Short pieces of domestic joinery shared by the terraces and stepped
// bays. The two mosaic bands use the existing ceramic rosette. Use a
// single pale strip in the skyline and keep the silhouette of the arch.
export function crown({quad,panel,repeat,slab},{point,at,height},f,near){
 if(f.stairLight){
   const [t,width,l,h,tint]=f.stairLight,x=at(t)
   panel('#f7f6ef',x,l,.069,width+.113,h-l+.071)
   panel(tint,x,l+.037,.091,width,h-l,'vidrio')
   if(near){
     const n=2
     for(let j=0;j<n;j++){
       const y=l+j*(h-l)/n+.16
       for(let k=0;k<4;k++)panel('#a8aaa4',x+width*((k+.5)/4-.5),y+.66+.155*k,.12,width/4,.342)
       for(const y0 of [y+.031,y+1.934])panel('#c8c8be',x,y0,.134,width,.056)
     }
   }
 }
 for(const [t,w,b,h,z=.036]of f.rosettes||[]){
   const u=at(t)
   if(near)repeat('#c4d2ff',u,b,z,w,h,'flor',.365,Math.max(1,Math.round(h/.359)))
   else panel('#bbc9e2',u,b,z,w,h)
 }
 for(const [t,w,b,h,c='#fff6e3',z=.043]of f.diamante||[]){
   const x=at(t)
   quad(c,point(x-w/2,b,z),point(x,b-h/2,z),point(x+w/2,b,z),point(x,b+h/2,z))
 }
 for(const [t,w,h,c,metal]of f.corona||[]){
   // Round-headed opening in a stepped, freestanding attic screen.
   const x=at(t),n=near?10:5,r=w*.313,d=.197,y=height+h-r-.47
   const ref=(u,v)=>point(x+u,v,-d)
   const arc=(k,r,z=0)=>point(x-r*Math.cos(Math.PI*k/n),y+r*Math.sin(Math.PI*k/n),z)
   const edge=w*.445
   for(let j=0;j<n;j++){
     const band=(l,m,tint,z)=>quad(tint,arc(j,l,z),arc(j+1,l,z),arc(j+1,m,z),arc(j,m,z))
     band(r,edge,c,0)
     band(r,edge,c,-d)
     quad(c,arc(j,r),arc(j+1,r),arc(j+1,r,-d),arc(j,r,-d))
     quad(c,arc(j,edge),arc(j+1,edge),arc(j+1,edge,-d),arc(j,edge,-d))
     if(near)band(r,r+.089,'#e1cba5',.014)
   }
   for(const s of [-1,1]){
     slab(c,x+s*(edge+r)*.5,height,edge-r,y-height,0,-d)
     slab(c,x+s*(edge+.057),height,.114,y-height-.118,-.025,-d)
   }
   slab(c,x,y+edge-.082,.21,.169,.028,-d-.036)
   if(near){
     panel(metal,x,height,-.088,2*r,y-height+.065,'forja')
     const rr=r*.72
     for(let j=0;j<7;j++){
       const t=Math.PI*(j+.5)/7
       const u=r*.98*Math.cos(t),v=r*.98*Math.sin(t)
       quad(metal,ref(-.013,y),ref(.013,y),ref(u+.021,y+v),ref(u-.021,y+v))
     }
     panel(metal,x,y-.038,-.135,2*rr+.185,.066)
   }
 }
}
