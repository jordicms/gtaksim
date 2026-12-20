import {random} from '../geo.js'

// Irregular rusty vine observed in November on the wire, kept on the
// inside of the parcel. The taper near the corner exposes more of the mesh.
const leaves=['#ff6367','#ed8764','#ff8631','#f28057','#e96557','#fb9959','#dc6742','#b4c366']
export function vine(row,{at,grade,face}){
 const rng=random(Math.round(row.length*1721))
 for(const [a,b,base,limit,density] of row.vine){
   for(let j=0;j<(b-a)*density;j++){
     const x=a+(b-a)*rng(),w=.173+rng()*.387,h=.267+rng()*.359,d=.014+.03*rng()
     const y=grade(x)+base+rng()*(limit-base)+Math.sin(x*3.47)*.088
     const p=(u,v)=>at(Math.max(a,Math.min(b,x+u*w)),y+h*v,d+.009*v)
     face(leaves[Math.floor(rng()*leaves.length)],'brotes',p(-.817,-.68),p(.778,-.73),p(1,.79),p(-1,1))
   }
 }
}

// Short-lived advertising at the corner of the vacant plot, 31ac.
// Suggest the colours of the poster without mounting a bitmap or lettering.
export function cornerBoard({at,grade,face},u){
 const y=grade(u)+3.649
 const point=(x,v)=>at(u+x,y+v,1.31)
 const strip=(c,x,v,w,h)=>face(c,null,point(x,v),point(x+w,v),point(x+w,v+h),point(x,v+h))
 strip('#ae4942',-2.773,.133,1.93,.246)
 strip('#ccbaac',-2.951,-.26,2.38,.084)
 strip('#857568',-2.349,-.471,1.337,.047)
 for(const [mid,radius,h,c] of [[-.547,.994,.209,'#c68244'],[-.283,1.081,.167,'#733929'],
   [-.095,1.038,.106,'#d7a564'],[.076,1.097,.123,'#8e5637'],[.239,1.163,.095,'#718349'],[.511,1.043,.283,'#d99955']]){
   const p=(j,sign)=>point(1.41+radius*Math.cos(j*Math.PI/6),mid+sign*h*Math.sin(j*Math.PI/6))
   for(let j=0;j<6;j++)face(c,null,p(j,-1),p(j+1,-1),p(j+1,1),p(j,1))
 }
}
