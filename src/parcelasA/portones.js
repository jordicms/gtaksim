// Private masonry and joinery on the curved frontage at the end of
// Joaquín Ibáñez García. The narrow piers, mesh and brick arch have
// actual reveals. The collision line stays solid through the grilles.
export function segmental(row,{solid,grade,face,at,plane}){
 const {length:w,wall:[h,t,c]}=row
 const [margin,sill,spring,rise,brick]=row.segmental
 const l=margin,r=w-l,y=grade(w/2),bottom=y+sill
 solid(c,null,0,l,y-.58,y+h,0,t)
 solid(c,null,r,w,y-.58,y+h,0,t)
 solid(c,null,l,r,y-.58,bottom,0,t)
 for(const x of [l-.119,r]){
   solid(brick,'ladrillo',x,x+.119,bottom-.083,y+spring+.101,-.027,t+.038)
 }
 solid('#eed6be',null,l-.132,r+.132,bottom-.098,bottom,-.041,t+.086)
 for(let j=0;j<12;j++){
   const k=i=>l+(r-l)*i/12
   const x=k(j),u=k(j+1)
   const top=i=>y+spring+rise*(1-(i/6-1)**2)
   const a=top(j),b=top(j+1)
   const p=(s,d,v=0)=>at(k(s),top(s)+v,d)
   face(c,null,p(j,0),p(j+1,0),at(u,y+h,0),at(x,y+h,0))
   face(c,null,p(j+1,t),p(j,t),at(x,y+h,t),at(u,y+h,t))
   face('#f7eee3',null,at(x,y+h,0),at(u,y+h,0),at(u,y+h,t),at(x,y+h,t))
   face('#c1907f',null,p(j,t),p(j+1,t),p(j+1,0),p(j,0))
   const shade=['#be6c4a','#c97c59','#c07353','#d0805c'][j%4]
   solid(shade,null,x,u-.007,a-.013,a+.131,-.027,t+.046,b-a)
   if(j===0)continue
   const mid=top(j)
   solid('#fffefa',null,x-.012,x+.012,bottom,mid,.096,.027)
 }
 plane('#eeeeda','alambre',l,r,bottom,y+spring,.145)
 solid('#fffff8',null,l,r,bottom+.108,bottom+.136,.087,.033)
 solid('#fffef3',null,l,r,y+spring-.105,y+spring-.069,.085,.035)
}

export function pierLamp({at,block,face},u,y,d,dark='#342d27'){
 block(dark,u,y+.034,d,.143,.089,.144)
 block(dark,u,y+.081,d,.217,.024,.218)
 block('#f1e4c4',u,y+.208,d,.156,.236,.153)
 for(const i of [-1,1])for(const j of [-1,1])block(dark,u+i*.081,y+.213,d+j*.081,.016,.249,.016,true)
 block(dark,u,y+.338,d,.249,.036,.248)
 for(let i=0;i<4;i++){
   const p=(i,t)=>at(u+.183*Math.cos(Math.PI*.5*(i+.5))*(1-t),y+.355+.127*t,
     d+.183*Math.sin(Math.PI*.5*(i+.5))*(1-t))
   face(dark,null,p(i,0),p(i+1,0),p(i+1,.92),p(i,.92))
 }
 block(dark,u,y+.493,d,.036,.071,.036,true)
}

export function hardware(gate,{block,grade,face,at}){
 const {u,w,h,recess:d=0}=gate
 const y=grade(u,d)
 if(gate.pull){
   const [x,tint,start=.532,rise=1.011]=gate.pull
   const a=u+w*x
   for(const z of [start+.066,start+rise-.066])block(tint,a,y+z,d-.043,.039,.037,.087)
   block(tint,a,y+start+rise/2,d-.092,.041,rise,.039)
 }
 if(gate.hinge){
   for(const x of [u-w*.5,u+w*.5])
     for(const z of [.286,.882,h-.211])block(gate.hinge,x,y+z,d-.044,.078,.152,.048,true)
 }
 if(gate.carport){
   const [top,depth,tint]=gate.carport
   for(const x of [u-w*.5-.103,u+w*.5+.103]){
     block(tint,x,y+top/2,.27,.12,top,.109)
     block(tint,x,y+top/2,depth-.061,.119,top,.119)
     block(tint,x,y+top,depth*.5,.135,.167,depth)
   }
   for(let j=0;j<=5;j++)block(tint,u,y+top,depth*j/5+.037,w+.286,.141,.074)
   block('#c8c8bc',u,y+top+.087,depth*.5,w+.142,.043,depth)
 }
 if(gate.lattice){
   const n=Math.max(2,Math.round(w/.295))
   const pt=(x,v)=>at(u-w/2+x,y+v,d-.035)
   for(let j=0;j<n;j++){
     const x=w*j/n,r=w*(j+1)/n,m=(x+r)/2
     for(const b of [h*.32,h*.67]){
       for(const s of [-1,1]){
         const k=b+s*.137
         face('#f7f5eb',null,pt(x,b),pt(m,k),pt(m,k+.022),pt(x,b+.022))
         face('#f7f5eb',null,pt(m,k),pt(r,b),pt(r,b+.022),pt(m,k+.022))
       }
     }
   }
 }
}

export function louvres(row,l,r,{at,grade,face,solid}){
 const [bottom,h,n,tint,shade,maxSpan=2.173]=row.louvres
 const depth=row.wall[1]*.5,y=grade(l)+bottom,step=h/n,rise=grade(r)-grade(l)
 for(let i=0;i<n;i++){
   const top=y+(i+1)*step
   const p=(x,z)=>at(x,top+(x-l)*rise/(r-l)-z*step*.916,depth+.045-z*.085)
   face(tint,null,p(l,1),p(r,1),p(r,0),p(l,0))
   solid(shade,null,l,r,top-.026,top,depth+.036,.031,rise)
 }
 const count=Math.ceil((r-l)/maxSpan)
 for(let i=0;i<count;i++){
   const x=l+(r-l)*i/count,b=grade(x)+bottom
   solid(shade,null,x,x+.047,b,b+h,depth+.045,.071)
 }
}

