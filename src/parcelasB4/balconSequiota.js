// The corner of the ground floor is square. The open terrace above
// has three edges, bounded by the flights of BU 19854 and 19855.
const tint='#c48967',steel='#3e3937',glass='#c8d0d1'
export function returnRail({quad},block,i,{level,bottom},tiles,tile){
 const [a,m,b]=block.p.slice(i,i+3)
 const outside=[[-870,74.3],[-870.206,75.782],[-871.699,76.591],[-872.6,76.1]]
 const at=([x,z],h)=>[x,bottom+h,z]
 const strip=(p,q,y,h,c,name)=>{
   const face=[at(p,y),at(q,y),at(q,y+h),at(p,y+h)]
   if(tiles&&name)tile(tiles,name,...face,c)
   else quad(c,...face)
 }
 const slab=y=>{
   const [l,u,v,r]=outside
   quad(tint,at(a,y),at(l,y),at(u,y),at(m,y))
   quad(tint,at(m,y),at(u,y),at(v,y),at(b,y))
   quad(tint,at(b,y),at(v,y),at(r,y),at(r,y))
 }
 for(let n=1;n<=4;n++){
   const y=level*n
   slab(y-.118)
   if(n<4)slab(y+.063)
   for(let j=0;j<3;j++){
     const a=outside[j],b=outside[j+1]
     strip(a,b,y-.118,.181,tint)
     if(n===4)continue
     if(tiles)strip(a,b,y+.063,.912,steel,'barras')
     strip(a,b,y+.975,tiles?.047:.171,steel)
   }
 }
}
// The first and third terraces are enclosed by full-height glazing.
// Keep only one thin guard per storey. The green awning and the side
// returns on the open middle floor are readable from the junction.
export function openGlazing({panel,slab,quad},{point,length,level},tiles,tile){
 const half=length/2
 for(let n=1;n<=4;n++){
   const y=level*n
   slab(tint,0,y-.113,length,.171,1.04)
   if(n===4)continue
   if(n===2){
     panel('#f8ece0',0,y+.142,0,1.627,2.257,'media')
     quad('#3e7458',point(-half,y+level-.444,1.4),point(half,y+level-.444,1.4),
       point(half,y+level-.242,.864),point(-half,y+level-.242,.864))
     panel('#316048',0,y+level-.561,1.398,length,.122)
   }else if(tiles){
     for(let j=0;j<4;j++)panel(glass,length*((j+.5)/4-.5),y+.061,.952,length/4-.028,level-.171,'vidrio')
   }else panel('#8b9b9c',0,y+.061,.952,length,level-.171)
   if(tiles){
     panel(steel,0,y+.058,1.052,length,.911,'barras')
     if(n===2)for(const x of [-half,half])tile(tiles,'barras',point(x,y+.059,0),point(x,y+.059,1.052),
       point(x,y+.969,1.052),point(x,y+.969,0),steel)
   }
   panel(steel,0,y+.969,1.053,length,tiles?.049:.14)
 }
}
