// The last sample of every chord is the first of the next. All the
// points used here are at the OUTSIDE of the surveyed boundary.
export function bend(id,plot,source,points,spec){
 return points.slice(1).map((b,j)=>({id:id+'-'+j,plot,source,a:points[j],b,...spec}))
}
export const wire={wall:[.262,.133,'#d7c6ab','viejo'],top:[1.414,'tenis','#696451',1.72],stiles:[2.317,'#776d58',.037],noRim:true}
export const piers=(us,c,h=1.927,w=.326,cap=c)=>us.map(u=>[u,w,h,c,cap])
export const upright=(x,d,h,c,w=.106)=>[x,w,h/2-.121,h+.321,d,w,c]
export const postSolid=(u,d,w=.106)=>[u-w/2,u+w/2,d-w/2,d+w/2]

// Inset clipped screens between the gate jambs, with the same depth
// for collision and rendering. Leave every surveyed opening clear.
export function screen(spans,h,width=.652,d=.183,lo=.173,tint){
 return {rooted:true,plainHedge:true,clipped:spans.map(([l,r,y=h])=>[l,r,d,y,width,lo,tint]),
   solids:spans.map(([l,r])=>[l,r,d,d+width])}
}

// The stone posts of the double handrail taper at the top. The
// collision footprint remains the bottom square used by the survey.
export function tapered({at,face},u,w,y,h,c){
 const square=[[-1,-1],[1,-1],[1,1],[-1,1]]
 const p=(j,v)=>{
   const [x,z]=square[j%4],r=w*(v?.274:.5)
   return at(u+r*x,y+(v?h:-.329),w*.5+r*z)
 }
 for(let j=0;j<4;j++)face(c,'tosca',p(j,0),p(j+1,0),p(j+1,1),p(j,1))
 face(c,null,p(0,1),p(1,1),p(2,1),p(3,1))
}
