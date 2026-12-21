// The footprint of BU 21084 is a full-height front porch. The position
// of each shaft also goes into porticoPlan, used by pedestrian collisions.
// A lower-detail silhouette needs only the base, shafts and one rake.
const cream='#f9f2d9',white='#fffcf5',gold='#e2cca5',shade='#d5c7b1'
export function temple({quad,panel},{point,at,height,length},profile,near){
 const e=height,w=length/2,y=e-.872,rise=1.986
 const {centres,width,depth}=profile
 const p=(u,v,d=0)=>point(u,v,d)
 const strip=(a,b,c)=>quad(c,...a,...b.slice().reverse())
 const edge=(z,v,u=w)=>[p(-u,z,v),p(u,z,v)]
 for(const t of centres){
   const u=at(t),r=width*.5
   const n=near?10:6,d=depth*.5
   const ring=(j,z,k)=>p(u+r*k*Math.cos(j*2*Math.PI/n),z,d*(k*Math.sin(j*2*Math.PI/n)-1))
   const section=(z,h,a,b,c)=>{
     for(let j=0;j<n;j++)quad(c,ring(j,z,a),ring(j+1,z,a),ring(j+1,h,b),ring(j,h,b))
   }
   section(-1.144,y-.127,1,.858,white)
   section(y-.127,y+.015,.93,1.281,cream)
   if(near){
     section(y-.234,y-.171,.908,.933,gold)
     section(y-.171,y-.138,1.029,1.009,white)
     section(-.31,.506,1.196,1.196,cream)
     section(.506,.595,1.196,1,white)
   }
 }
 // The soffit spans the entire depth. Keep the centre under the
 // tympanum open right through to the brick wall, including in Eco.
 strip(edge(y,-3.212),edge(y,.143),shade)
 strip(edge(y,.143),edge(e,.143),cream)
 for(const dir of [-1,1]){
   const flank=(t,d,x=0)=>p((w+x)*dir,t,d)
   quad(cream,flank(y,-3.212),flank(y,.143),flank(e,.143),flank(e,-3.212))
 }
 if(near){
   for(const v of [y+.12,e-.116]){
     strip(edge(v,.143),edge(v,.248,w+.142),gold)
     strip(edge(v,.248,w+.142),edge(v+.081,.248,w+.142),white)
     strip(edge(v+.081,.248,w+.142),edge(v+.081,.143),cream)
   }
   for(let j=-6;j<=6;j++){
     const x=j*.963
     panel(white,x,y+.216,.177,.359,.541)
     for(const i of [-1,0,1])panel('#e1d4b8',x+i*.117,y+.243,.188,.031,.489)
   }
 }
 const z=e+rise
 // Rake, fascia, and roof have a common edge. No fictitious ceiling
 // behind the fan and no buried rectangular block below the ridgeline.
 for(const s of [-1,1]){
   const slope=(d,u=0,k=0)=>[p(0,z+u,d),p(s*(w+.283),e-.082+u-k,d)]
   strip(slope(-3.199),slope(.402),'#b69166')
   strip(slope(.402),slope(.402,-.132),gold)
   strip(slope(.402,-.132),slope(.17,-.132),shade)
   const toe=(d,h=0)=>p(s*(w+.283),e+h,d)
   quad(white,p(0,e-.197,.164),toe(.164,-.197),toe(.164,-.082),p(0,z,.164))
   quad(cream,p(0,e-.197,-3.197),toe(-3.197,-.197),toe(-3.197,-.082),p(0,z,-3.197))
   quad(gold,toe(.402,-.212),toe(-3.199,-.212),toe(-3.199,-.082),toe(.402,-.082))
 }
 strip(edge(e-.211,.352,w+.26),edge(e-.082,.352,w+.26),gold)
 strip(edge(e-.211,.147,w+.26),edge(e-.211,.352,w+.26),cream)
 strip(edge(e-.082,.147,w+.26),edge(e-.082,.352,w+.26),white)
 const n=near?14:8,base=e+.187
 const radial=(i,r,v=.196)=>p(r*1.173*Math.cos(i*Math.PI/n),base+r*Math.sin(i*Math.PI/n),v)
 for(let j=0;j<n;j++){
   quad('#563732',radial(j,0),radial(j,.979),radial(j+1,.979),radial(j+1,0))
   quad('#b68f65',radial(j,.979),radial(j,1.07),radial(j+1,1.07),radial(j+1,.979))
 }
 if(near)for(let j=2;j<n;j+=2){
   const a=j-.065,b=j+.065
   quad('#dab68b',radial(a,.045,.211),radial(a,.962,.211),radial(b,.962,.211),radial(b,.045,.211))
 }
 panel('#9b7656',0,base-.067,.218,2.52,.092)
}
