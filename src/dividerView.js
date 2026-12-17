// Reuse the plaster, stone coping, hedge model and rail colours from
// the small front gardens. All pieces join the sector's existing batches.
const leaves=['#70914c','#5c833e','#789856','#6c9141']
const plaster=['#fbf6e8','#e6d8c3','#ecdcc6','#dbc5aa']
const slats=['#79563f','#527160','#464e50','#69372b']
export function gardenDivider({kind,yaw,point,seed},i,n,step,b,near,height,props){
 const hedge=kind==='hedge',bars=kind==='iron'||kind==='rail',blind=kind==='slats'
 const wall=kind==='clay'?'#bf825d':kind==='white'?plaster[0]:plaster[1+(seed%3)]
 const cover=kind==='white'?'#dfd3bd':'#f6edd9'
 const paint=bars?(kind==='iron'?'#394448':'#eee7dc'):slats[seed%4]
 const apron=hedge?.61:bars?.66:blind?.79:1.04+.067*(seed%4)
 const high=hedge?1.46+.085*(seed%4):1.314
 const along=step*(i+.5),[x,z]=point(along)
 const y0=height(...point(step*i)),y1=height(...point(step*(i+1)))
 const a=Math.atan2(y1-y0,step),span=step/Math.cos(a),ground=(y0+y1)/2
 const slope=u=>ground+(u-along)*Math.tan(a)
 const band=(batch,c,y,h,w)=>batch.block(c,x,ground+y,z,span+.009,h,w,yaw,0,a)
 band(b,wall,apron/2-.157,apron+.314,.18)
 band(b,cover,apron+.018,.062,.235)
 if(hedge){
   const h=high-apron
   band(b,leaves[seed%4],high-h*.5,h,.449)
   const m=Math.ceil(step/1.53)
   for(let j=0;j<m;j++){
     const v=step*(i+(j+.5)/m),p=point(v)
     near.add(props.Seto,leaves[(seed+i+j)%4],p[0],slope(v)+high-.055,p[1],step/m+.088,.447,.64,yaw,0,a)
   }
 }else{
   if(bars||blind){
     band(b,paint,high,.063,.078)
     if(blind){
       for(let j=0;j<3;j++)band(j===1?b:near,paint,apron+.11+j*.152,.12,.064)
     }else{
       const m=Math.ceil(step/(kind==='iron'?.178:.24))
       for(let j=0;j<m;j++){
         const v=step*(i+(j+.5)/m),p=point(v)
         near.block(paint,p[0],slope(v)+(apron+high)*.5,p[1],.047,high-apron,.057,yaw)
       }
     }
   }
   const posts=Math.ceil(step/4.61)
   for(let j=0;j<(i===n-1?posts+1:posts);j++){
     const u=step*(i+j/posts)
     const [a,d]=point(u)
     const h=bars||blind?high+.058:apron+.083
     near.block(wall,a,slope(u)+h/2-.145,d,.246,h+.29,.246,yaw)
     near.block(cover,a,slope(u)+h+.012,d,.278,.068,.278,yaw)
   }
 }
}
