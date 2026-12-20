import {ball} from '../art.js'

// A short private ramp with a flat landing and steps at the dining
// room. Derive the walking surface, rail solids and mesh from one profile.
// The channel-side public path is outside this coordinate range.
export function privateLanding(row){
 const [x,w,a,b,c,rise,n,tread]=row.walkway
 const end=c+n*tread,origin=row.point(x,a),length=end-a
 const half=w*.5,dir=row.point(x+1,a),dx=dir[0]-origin[0],dz=dir[1]-origin[1]
 const top=(d,k)=>k===undefined?(d<=b?rise*(d-a)/(b-a):
  d<=c?rise:rise*Math.max(0,1-Math.floor((d-c)/tread+1e-8)/n)):rise*(1-k/n)
 function elevation(X,Z){
   const u=X-origin[0],v=Z-origin[1],t=u*dx+v*dz,d=a+u*dz-v*dx
   if(Math.abs(t)>half||d<a||d>end)return
   return .035+top(d)
 }
 const sides=[x-half,x+half]
 return {origin,length,run:w,elevation,top,sides,end}
}

function ramp(row,{at,grade,face,block}){
 const {sides:[l,r],top,end}=privateLanding(row)
 const [x,w,a,b,c,rise,n,tread]=row.walkway
 const rail='#f7f6ec',edge='#c7bca9',step='#585659',y=grade(x,a)+.035
 for(const [d,e]of [[a,b],[b,c]]){
   const u=y+top(d),v=y+top(e)
   face(edge,null,at(l,u,d),at(r,u,d),at(r,v,e),at(l,v,e))
   for(const z of [l,r])face(edge,null,at(z,u-.47,d),at(z,u,d),at(z,v,e),at(z,v-.47,e))
 }
 for(let i=0;i<n;i++){
   const h=top(c,i)
   block(step,x,y+(h-.534)*.5,c+(i+.5)*tread,w,h+.534,tread)
   block('#c1b6a8',x,y+h-.022,c+(i+1)*tread-.018,w,.044,.043)
 }
 const post=(u,v,h)=>block(rail,u,h+.467,v,.054,1.065,.054)
 for(const u of [l,r]){
   // Two opposed diagonals distinguish this handrail from the timber
   // panels around the entrance. Both chords follow the slope.
   for(const [s,t,k]of [[a,b,4],[b,c,2],[c,end,1]]){
     const point=(j,h,o=0)=>{
       const v=s+(t-s)*j/k,H=j/k*(top(t)-top(s))+top(s)
       return at(u+o,y+H+h,v)
     }
     post(u,s,y+top(s))
     for(let j=0;j<k;j++){
       if(j)post(u,s+(t-s)*j/k,point(j,0)[1])
       for(const [g,h]of [[.961,.961],[.067,.067],[.067,.961],[.961,.067]]){
         face(rail,null,point(j,g),point(j+1,h),point(j+1,h+.042),point(j,g+.042))
         if(h===g)face(rail,null,point(j,h+.042,-.027),point(j+1,h+.042,-.027),point(j+1,h+.042,.027),point(j,h+.042,.027))
       }
     }
   }
   post(u,end,y)
 }
}

export function clubhouse(row,painter,{trim}){
 const {at,grade,face,block}=painter
 if(row.walkway)ramp(row,painter)
 const dark='#574438',cream='#ecdebf',reed='#c18b59'
 // A narrow carrier below the slats connects the pendant hooks. Keep
 // the decorative bulbs in the close batch shared by garden lights.
 for(const [l,r,z,h,sag,n]of row.festoons||[]){
   const left=grade(l,z),slope=grade(r,z)-left
   const c=(i,v=0)=>at(l+(r-l)*i/n,left+slope*i/n+h+v-4*sag*(i/n)*(1-i/n),z)
   for(let j=0;j<n;j++){
     face(dark,null,c(j),c(j+1),c(j+1,.023),c(j,.023))
     trim.add(ball,'#fff3c9',...c(j+.5,-.043),.047,.062,.047)
   }
 }
 for(const [x,z,height,drop=.704]of row.baskets||[]){
   const ceiling=grade(x,z)+height,y=ceiling-drop
   block(dark,x,ceiling-.023,z,.092,.091,.524)
   block('#383234',x,ceiling-drop*.5,z,.021,drop,.021,true)
   const profile=[[.054,0],[.234,.091],[.334,.301],[.309,.373],[.187,.511]]
   const p=(j,k)=>at(x+Math.sin(j*Math.PI/6)*profile[k][0],y-profile[k][1],z+Math.cos(j*Math.PI/6)*profile[k][0])
   for(let j=0;j<12;j++)for(let k=0;k<4;k++){
     face(j%2?reed:'#dbac70',null,p(j,k),p(j+1,k),p(j+1,k+1),p(j,k+1))
   }
   trim.add(ball,'#fff0c1',...at(x,y-.427,z),.132,.119,.132)
 }
 for(const [x,z,tint]of row.dining||[]){
   const y=grade(x,z)
   block(dark,x,y+.347,z,.117,.834,.108)
   block(cream,x,y+.789,z,.908,.063,.732)
   for(const side of [-1,1]){
     const u=x+.641*side
     block(tint,u,y+.449,z,.434,.059,.472)
     block(tint,u+.204*side,y+.652,z,.05,.391,.455)
     for(const a of [-1,1])for(const b of [-1,1])block(dark,u+a*.173,y+.216,z+b*.179,.033,.504,.031,true)
   }
 }
}
