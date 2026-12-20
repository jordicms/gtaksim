// Free-standing structures behind the boundary. All dimensions in the
// local frame of that wall, with a level datum between the corner posts.
export function gardenStructures(row,{block,face,grade,at}){
 const iron='#585554'
 for(const [u,d,w] of row.seats||[]){
   const y=grade(u,d)
   for(const s of [-1,1])block(iron,u+w*.36*s,y+.177,d,.063,.723,.412)
   for(const z of [-.16,0,.16])block('#ac6b45',u,y+.534,d+z,w,.056,.139)
   for(const rise of [.698,.868])block('#b7744d',u,y+rise,d+.236,w,.132,.047)
   for(const s of [-1,1])block(iron,u+w*.36*s,y+.708,d+.212,.044,.391,.052,true)
 }
 // Diagonal markings within a private parking court. Follow terrain at
 // each end of the stripe. The manoeuvring aisle stays completely open.
 for(const [x,w,d,length,n,skew=0,c='#f4f1de',chain]of row.parking||[]){
   const p=(u,v)=>at(u,grade(u,v)+.028,v)
   for(let j=0;j<=n;j++){
     const a=x+w*j/n,b=a+skew
     face(c,null,p(a-.048,d),p(a+.048,d),p(b+.048,d+length),p(b-.048,d+length))
     if(!chain)continue
     const [rise,gaps,colour=iron]=chain
     block(c,a,grade(a,d)+rise/2,d,.072,rise,.072)
     if(j===n)continue
     const end=a+w/n+skew,riseEnd=d+length
     face(c,null,p(b,riseEnd-.045),p(end,riseEnd-.045),p(end,riseEnd+.045),p(b,riseEnd+.045))
     if(gaps.includes(j))continue
     const q=(i,add=0)=>{
       const f=i/8,u=a+f*w/n
       return at(u,grade(u,d)+rise-.084+add-1.153*f*(1-f),d)
     }
     for(let k=0;k<8;k++)face(colour,null,q(k),q(k+1),q(k+1,.023),q(k,.023))
   }
 }
 for(const [u,d,tilt,colour] of row.springs||[]){
   const y=grade(u,d)
   block(iron,u,y+.123,d,.133,.573,.138)
   for(let i=0;i<5;i++)block('#e7c253',u,y+.083+i*.06,d,.178,.028,.185,true,tilt)
   block('#4b6578',u,y+.418,d,.492,.069,.358)
   for(const s of [-1,1]){
     const z=d+s*.148
     block(colour,u+.032,y+.397,z,.823,.183,.047,false,tilt)
     block(colour,u+.279,y+.569,z,.164,.437,.052,false,-.124)
     block(colour,u+.344,y+.756,z,.336,.199,.058,false,-.16)
     block('#313134',u+.362,y+.785,z,.04,.045,.072,true)
     block(colour,u-.283,y+.488,z,.238,.243,.047,false,.372)
   }
   for(const [x,z]of [[.226,.558],[.191,.247]])block(iron,u+x,y+z,d,.036,.038,.516)
 }
 if(row.swing){
   const [u,d,w,h,foot]=row.swing,y=grade(u,d),oak='#857554'
   block(iron,u,y+h,d,w+.099,.109,.106)
   for(const side of [-1,1]){
     const x=u+side*w*.5
     block('#ddb355',x,y+h-.083,d,.13,.265,.356)
     for(const s of [-1,1]){
       const end=y+h-.096,lo=grade(x,d+s*foot)-.391
       const corners=(k,b)=>[at(x-.051,b,d+k-.053),at(x+.051,b,d+k-.053),
         at(x+.051,b,d+k+.053),at(x-.051,b,d+k+.053)]
       const high=corners(s*.103,end),low=corners(s*foot,lo)
       for(let j=0;j<4;j++)face(oak,null,low[j],low[(j+1)%4],high[(j+1)%4],high[j])
       block(iron,u+w*.25*side+s*.263,y+(h+.481)/2,d,.018,h-.482,.018,true)
     }
     block(iron,u+w*.25*side,y+.462,d,.618,.061,.266)
   }
 }
 if(row.hippedGate){
   const [u,width,h,depth,rise]=row.hippedGate
   const y=grade(u)+h,e='#eedfcd',clay='#b8654a',rim='#c68256'
   block(e,u,y-.066,depth*.429,width,.137,depth)
   block(e,u,y-.176,depth*.429,width-.137,.087,depth-.068)
   const hip=(s,t)=>at(u+s*width*.528,y+.036,(.429+.537*t)*depth)
   const peak=(s)=>at(u+s*Math.max(.046,width-depth)*.5,y+.036+rise,.429*depth)
   for(const s of [-1,1]){
     for(const side of [true,false]){
       const count=Math.floor((side?width:depth)/.213)
       const sec=(t,k=0)=>{
         const a=side?hip(2*t-1,s):hip(s,2*t-1),b=peak(side?2*t-1:s)
         return a.map((v,i)=>v+(b[i]-v)*k)
       }
       for(let j=0;j<count;j++){
         const a=j/count,b=(j+1)/count
         face('#e3ab86','tejas',sec(a),sec(b),sec(b,1),sec(a,1))
         const v=(t,k,z)=>sec(t,k).map((w,i)=>w+(i===1?z:0))
         face(clay,null,v(a,0,-.05),v(b,0,-.05),sec(b),sec(a))
         for(let l=0;l<4;l++){
           const p=(j,k)=>v(a+(b-a)*j/4,k,.011+.045*Math.sin(j*Math.PI/4)*(1-k*.831))
           face(l<2?rim:clay,null,p(l,0),p(l+1,0),p(l+1,1),p(l,1))
           face(clay,null,p(l,0),p(l+1,0),v(a+(b-a)*(l+1)/4,0,-.016),v(a+(b-a)*l/4,0,-.016))
         }
       }
     }
   }
 }
 if(row.rusticHat){
   // A narrow saddle roof running over BOTH gates. The masonry pillars
   // below follow the grade, the necks and beam meet one shelf.
   const [l,r,h,w,posts]=row.rusticHat,top=grade((l+r)*.5)+h
   for(const [t,h] of posts){
     const y=grade(t)+h
     for(let j=-1;j<2;j++)block('#b16f51',t+.111*j,(top+y)/2,.308,.094,top-y,.242)
   }
   block('#c8ab88',(l+r)/2,top-.084,w*.5,r-l,.221,w)
   const n=Math.ceil((r-l)/.194)
   const pt=(j,q,v=0)=>at(l+(r-l)*j/n,top+.069+.519*(.5-Math.abs(q-.5))+v,q*w)
   for(let j=0;j<n;j++){
     for(let s=0;s<2;s++){
       const v=s*.5
       for(let i=0;i<4;i++){
         const a=(x,d)=>pt(j+x/4,d,.071*Math.sin(x*.785))
         face('#a17960',null,a(i,v),a(i+1,v),a(i+1,v+.5),a(i,v+.5))
         if(s===0)face('#73523c',null,a(i,0),a(i+1,0),pt(j+(i+1)/4,0,-.013),pt(j+i/4,0,-.013))
       }
     }
   }
   for(const j of [0,n])face('#ae825e',null,pt(j,0),pt(j,.5),pt(j,1),pt(j,0))
 }
 if(row.slide){
   // The blue pool slide rises above the white slats of 96. Its upper
   // rails, ladder, trough and lip belong to the same pool-side patch.
   const [u,d,h,blue='#89bcda',side='#6eb2da',hood]=row.slide,y=grade(u,d),steel='#ececec'
   if(hood){
     const peak=y+h+1.543
     for(const s of [-1,1]){
       for(const dx of [-.244,.644])block('#f0b547',u+dx,y+h+.702,d+.423*s,.082,1.437,.082)
       const g=(v,k)=>at(u+.189+v,peak-.415*k,d+s*.73*k)
       face(hood,null,g(-.72,0),g(.72,0),g(.72,1),g(-.72,1))
     }
   }
   for(let k=0;k<8;k++)block(steel,u-.522+.067*k,y+h*k/8,d,.058,.037,.66)
   for(const s of [-1,1]){
     for(let k=0;k<=8;k++)block(steel,u-.51+.063*k,y+h*(k+.5)/9,d+.319*s,.082,h/8,.045)
     for(const a of [-.061,.446])block(steel,u+a,y+h+.343,d+.319*s,.041,.729,.041)
     block(steel,u+.195,y+h+.707,d+.319*s,.529,.042,.041)
   }
   const p=(j,s,t=0)=>at(u+.432+2.626*j/14,y+.111+(h-.093)*(.5+.5*Math.cos(Math.PI*j/14))+t,d+s*.399)
   block(blue,u+.189,y+h-.039,d,.647,.131,.786)
   for(let i=0;i<14;i++){
     face(blue,null,p(i,-1),p(i,1),p(i+1,1),p(i+1,-1))
     for(const s of [-1,1])face(side,null,p(i,s,-.089),p(i,s,.229),p(i+1,s,.229),p(i+1,s,-.089))
   }
 }
 if(row.hearth){
   const [u,d,w,t,h,rise]=row.hearth,y=grade(u,d),e=y+h
   const warm='#fae1aa',soot='#574335',red='#985735'
   block(warm,u,y+h*.5-.19,d,w,h+.38,t)
   block(soot,u,e-.047,d,w+.273,.155,t+.217)
   const ridge=(x,z,v=0)=>at(u+x,e+.082+rise*(1-Math.abs(x)/(w*.5+.171))+v,d+z)
   const v=t*.5+.188
   for(const s of [-1,1]){
     const x=s*(w*.5+.171)
     face('#c79977','tejas',ridge(0,-v),ridge(0,v),ridge(x,v),ridge(x,-v))
     face(soot,null,ridge(x,-v),ridge(x,v),ridge(x,v,-.078),ridge(x,-v,-.078))
     for(const z of [-1,1]){
       const a=z*t*.5,p=ridge(s*w/2,a),q=ridge(0,a)
       face(warm,null,at(u,e,d+a),at(u+s*w/2,e,d+a),p,q)
     }
   }
   const end=e+rise+.939,x=u-.062,z=d-.244
   block(warm,x,e+.356,z,.582,1.411,.65)
   block(soot,x,end-.096,z,.557,.257,.577)
   for(const s of [-1,1])for(const k of [-1,1])block(warm,x+s*.249,end-.073,z+k*.286,.098,.294,.099)
   block('#d9985c',x,end+.072,z,.788,.125,.901)
   for(const s of [-1,1]){
     const p=(a,k)=>at(x+s*a*.481,end+.349-.218*a,z+k*.507)
     face('#e0b294','tejas',p(0,-1),p(0,1),p(1,1),p(1,-1))
     for(const k of [-1,1])face(red,null,p(1,k),p(0,k),at(x,end+.114,z+k*.507),p(1,k))
   }
 }
 for(const [u,d,w,t,h,rise,c,steel='#494946'] of row.shelters||[]){
   const y=grade(u,d),e=y+h
   const peak=at(u,e+rise,d)
   for(const s of [-1,1]){
     for(const k of [-1,1])block(steel,u+s*w*.476,y+h*.5-.136,d+k*t*.476,.051,h+.321,.054)
     block(steel,u+s*w*.474,e-.034,d,.057,.086,t)
     block(steel,u,e-.034,d+s*t*.474,w,.086,.057)
     for(const side of [0,1]){
       const edge=(x,r)=>at(u+(side?x:s)*w*.5,e+r,d+(side?s:x)*t*.5)
       face(c,null,edge(-1,0),edge(1,0),peak,peak)
       const n=Math.ceil((side?w:t)/.326)
       for(let j=0;j<n;j++){
         const a=2*j/n-1,b=a+2/n
         face(c,null,edge(a,0),edge(b,0),edge(b,-.136),edge(a,-.136))
         face(c,null,edge(a,-.133),edge(b,-.133),edge(b-.63/n,-.197),edge(a+.63/n,-.197))
       }
     }
   }
 }
 if(row.spikes){
   const [colour,rise]=row.spikes
   for(const [l,r] of row.spans){
     const n=Math.ceil((r-l)/.179)
     const origin=grade(l)+row.wall[0],change=grade(r)-grade(l)
     const p=(x,z)=>at(x,origin+change*(x-l)/(r-l)+z,row.wall[1]*.5)
     const ink=(l,r,b,t)=>face(colour,null,p(l,b),p(l,t),p(r,t),p(r,b))
     ink(l,r,rise-.149,rise-.133)
     for(let j=0;j<n;j++){
       const x=l+(r-l)*(j+.5)/n
       ink(x-.012,x+.012,-.019,rise-.046)
       face(colour,null,p(x-.046,rise-.096),p(x,rise),p(x+.046,rise-.096),p(x,rise-.126))
     }
   }
 }
}
