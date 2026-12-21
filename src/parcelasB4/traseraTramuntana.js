const start=[-572.1,131.51],end=[-546.6,133.3]
const white='#fbfaf3'
export const traseraTramuntana=[
 {id:'tramuntana-20-testero',plot:5883,source:'42cs',a:[-576.9,131.3],b:start,
   wall:[1.698,.195,'#c89e84','ladrillo'],bands:[[0,4.804,1.663,.127,white]],
   shoots:[[.101,1.073,.896,1.427]]},
 // From the brick return to the garage. BU 21083 already closes the
 // final 7.1 m and returns all the way to tramuntana-20-costado.
 {id:'tramuntana-20-lamas',plot:5883,source:'42cu',a:start,b:end,wall:[.881,.242,'#d4cbbd','viejo'],
   top:[.883,'lamasBlancas',white,1.96],noRim:true,scallops:13,
   trees:[[1.484,2.143,4.376,'scrub',.617]]}
]

// At the footbridge the pale panels are visible in silhouette against
// the brick. A continuous two-sided cutout carries both ranks of waves.
export function scalloped(row,{at,grade,face}){
 const n=row.scallops,w=row.length/n,y=row.wall[0]+row.top[0]
 for(let j=0;j<n;j++){
   const u=j*w,a=grade(u),b=grade(u+w)
   const v=(t,h,d=.113)=>at(u+t*w,a+(b-a)*t+y+h,d)
   for(let i=0;i<6;i++){
     const l=i/6,r=(i+1)/6,t=p=>.469+.126*Math.sin(2*Math.PI*p)
     face(white,null,v(l,-.017),v(r,-.017),v(r,t(r)),v(l,t(l)))
     face('#d2cdc2',null,v(l,t(l)-.039,.089),v(r,t(r)-.039,.089),v(r,t(r),.089),v(l,t(l),.089))
   }
   face(white,null,v(0,-.934,.062),v(.038,-.934,.062),v(.038,.568,.062),v(0,.568,.062))
 }
}
