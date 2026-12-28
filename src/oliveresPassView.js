import {Batch,Surface,box} from './art.js'
import {combaBridge} from './combaView.js'
import {random} from './geo.js'
import {deck,portal,spring,arch,bore,foot} from './oliveresPass.js'

const sides=[-1,1],white='#fffcf0',sand='#b69570'

// The bridge shares the road material, lane widths, gradients and
// approach points with the traffic. The path has its own ground surface.
export function embankment(pass,terrain,{asphalt,paint},batch,rock,props,plants,lining,north){
 const {road,roadHeight,raised,stations,left,right}=pass
 const point=(t,d,h=0)=>{
   const [x,z]=road(t,d)
   return [x,roadHeight(x,z)+h,z]
 }
 const base=(t,d,h=0)=>{
   const [x,z]=road(t,d)
   return [x,terrain(x,z)+h,z]
 }
 const strip=(target,a,b,offset,width,y,tint)=>{
   const x=offset-width/2,z=offset+width/2
   target.quad(point(a,x,y),point(b,x,y),point(b,z,y),point(a,z,y),tint,(b-a)/6,1)
 }
 function beam(a,b,w,h,color){
   const dx=b[0]-a[0],dz=b[2]-a[2],dy=b[1]-a[1],l=Math.hypot(dx,dz)
   batch.add(box,color,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,
     Math.hypot(l,dy)+.015,h,w,-Math.atan2(dz,dx),0,Math.atan2(dy,l))
 }
 const spans=[left,...stations,right]
 for(let j=1;j<spans.length;j++){
   const a=spans[j-1],b=spans[j],span=b-a
   const cliff=north&&b<=-84?north.rock:rock
   const concrete=north&&b<=-84?north.shell:lining
   strip(asphalt,a,b,0,6.6,0,white)
   strip(paint,a,b,0,.136,.024,white)
   for(const k of sides){
     strip(paint,a,b,k*3.13,.114,.021,white)
     if(j===1||j===spans.length-1)continue
     strip(asphalt,a,b,k*(deck+3.3)/2,deck-3.3,.001,'#d7cdb9')
     // Jointed concrete parapet, with a battered foot and low reflectors.
     const rail=(t,d,y)=>point(t,d*k,y)
     const section=[[4.04,-.03],[4.07,.15],[4.22,.28],[4.28,1.14],[4.49,1.14],[4.52,-.09]]
     const weather=['#9c9488','#b6ab98',j%3?'#c7bdad':'#beb5a7','#ddd3c1','#b2a898']
     for(let i=0;i<5;i++){
       const p=section[i],q=section[i+1]
       concrete.quad(rail(a,...p),rail(b,...p),rail(b,...q),rail(a,...q),weather[i])
     }
     if(span>1){
       beam(rail(a,4.207,.235),rail(a+.027,4.207,.235),.056,.078,'#877a65')
       batch.add(box,'#8e867c',...rail(a,4.354,.702),.028,.882,.248,pass.angle)
       const t=(a+b)*.5
       beam(rail(t-.079,4.21,.559),rail(t+.079,4.21,.559),.074,.095,'#514f45')
       beam(rail(t-.043,4.16,.562),rail(t+.043,4.16,.562),.035,.059,'#ffb545')
     }
     if(Math.abs((a+b)*.5)<4||pass.comba.open((a+b)*.5))continue
     // The low stone retaining wall follows the verge. The planted
     // slope starts just behind the cap and reaches the deck beam.
     const edge=(t,y)=>base(t,k*foot(t),y)
     const top=t=>Math.min(.78,raised(t)*.5)
     cliff.quad(edge(a,-.28),edge(b,-.28),edge(b,top(b)),edge(a,top(a)),sand,span/4,.24)
     beam(edge(a,top(a)),edge(b,top(b)),.26,.092,'#c7af8b')
     cliff.quad(edge(a,top(a)),edge(b,top(b)),point(b,k*deck),point(a,k*deck),
       '#96835b',span/4,Math.max(.15,(foot(a)+foot(b)-2*deck)/7))
   }
 }
 // Trees and shrubs use the same local stock as the rest of the town.
 // Seed them separately so new planting does not move the trees outside.
 const rng=random(644)
 for(const k of sides){
   // Del lado de les Oliveres son olivos viejos, de cuatro a seis metros; en la foto no hay pinos. El modelo del
   // olivo mide 3,7 m y trae su tronco.
   const olivos=k<0,arbol=(s,ancho,q,y,giro)=>olivos?
     batch.add(props.Olivo,0xffffff,...base(...q,y),s*.2,s*.17,s*.206,giro):
     batch.add(props.Pino,0xffffff,...base(...q,y),s*ancho,s,s*.94,giro)
   for(let t=-69;t<72;t+=5.82+rng()*2.08){
     if(Math.abs(t)<6.1)continue
     const edge=foot(t),d=deck+(edge-deck)*(.73+.154*rng())
     const q=(edge-d)/(edge-deck),h=Math.min(.78,raised(t)*.5)
     const y=h+q*(raised(t)-h)
     const size=6.55+rng()*3.24
     arbol(size,.91,[t,k*d],y-.37,rng()*Math.PI*2)
   }
   for(let t=-237;t< -70;t+=6.13+rng()*2.68){
     if(Math.abs(t-pass.comba.t)<10.3)continue
     const edge=foot(t),q=.16+rng()*.27,d=edge-(edge-deck)*q
     const h=Math.min(.78,raised(t)*.5),y=h+q*(raised(t)-h)
     const size=5.41+rng()*4.27
     arbol(size,.91,[t,k*d],y-.26,rng()*Math.PI*2)
   }
   for(const j of sides){
     const t=pass.comba.t+j*11.52,d=k*(foot(t)-.45)
     batch.add(props.Olivo,0xffffff,...base(t,d,.6),1.23,1.31,1.23,t)
   }
   // A screen of smaller pines breaks up the uniform row as seen from
   // above. Keep the two exits and their sightlines clear.
   for(const t of [-35.8,-19.6,-7.4,8.3,18.3,31.7]){
     const d=deck+(foot(t)-deck)*.33,y=raised(t)*.67+.12
     const size=5.1+1.4*Math.cos(2*t+k)
     if(olivos)arbol(size,1,[t,k*d],y,t)
     else batch.add(props.Pino,0xc3ca9c,...base(t,k*d,y),size*.97,size,size,t)
   }
   for(let t=-231;t<73;t+=1.04+rng()*.94){
     if(Math.abs(t)<4.59||pass.comba.open(t))continue
     const edge=foot(t),q=.1+rng()*.52,d=edge-(edge-deck)*q
     const h=Math.min(.78,raised(t)*.5),y=h+q*(raised(t)-h)
     const tono=rng()>.5?'#788656':'#8c9852',alto=1.08+rng()*.66
     // Al sur del paso, bajo los olivos solo hay tierra.
     if(olivos&&t>4)continue
     batch.add(plants.Seto,tono,...base(t,k*d,y+.13),1.56,alto,1.67,t)
   }
 }
}

// Continuous barrel vault. Cut each spandrel to the opening so the
// pedestrian sees the opposite pavement through the arch.
export function vault(pass,terrain,batch,cliff,shell,lamps){
 const {walk,half,heading,sideEdge,road,roadHeight,width}=pass
 const pos=(u,d,y=0)=>{
   const [x,z]=walk(u,d)
   return [x,terrain(x,z)+y,z]
 }
 const boxAt=(u,d,y,w,h,l,col,turn=0)=>batch.add(box,col,...pos(u,d,y),w,h,l,-heading-turn)
 const arc=(u,a,g=0)=>pos(u,portal*Math.cos(a),spring+arch*Math.sin(a)+g)
 const n=24,high=3.24,steps=16
 // Fade from the lit mouths to the interior along the walls and paving.
 const start=shell.p.length/3
 for(let j=0;j<steps;j++){
   const a=bore*(2*j/steps-1),b=bore*(2*(j+1)/steps-1)
   shell.quad(pos(a,-portal,.035),pos(b,-portal,.035),pos(b,portal,.035),pos(a,portal,.035),'#b2a68e')
   for(const k of sides){
     const x=k*portal
     shell.quad(pos(a,x,-.16),pos(b,x,-.16),pos(b,x,spring),pos(a,x,spring),'#e9dfcd')
     boxAt((a+b)/2,x-k*.026,.109,.089,.224,b-a,'#695443')
     boxAt((a+b)/2,x-k*.176,.046,.054,.012,b-a,'#bd9c56')
   }
   for(let i=0;i<n;i++){
     const a0=i*Math.PI/n,a1=(i+1)*Math.PI/n
     shell.quad(arc(a,a0),arc(b,a0),arc(b,a1),arc(a,a1),'#f4f0e2')
   }
 }
 for(let j=3*start;j<shell.p.length;j+=3){
   const x=shell.p[j],z=shell.p[j+2]
   const light=.37+.63*(Math.abs(pass.along(x,z))/bore)**2.1
   const occlusion=1-.29*(Math.abs(pass.lateral(x,z))/portal)**4
   for(let c=0;c<3;c++)shell.colors[j+c]*=light*occlusion
 }
 for(const u of [-4.62,0,4.62]){
   const y=spring+arch-.106
   boxAt(u,0,y+.056,.273,.113,1.31,'#454341')
   lamps.quad(pos(u-.57,-.113,y-.006),pos(u+.57,-.113,y-.006),
     pos(u+.57,.113,y-.006),pos(u-.57,.113,y-.006),'#fff4c4')
 }
 boxAt(0,0,spring+arch-.026,.055,.071,bore*2,'#848379')
 for(const k of sides){
   const u=k*bore,end=k*half
   const crest=t=>{const [x,z]=road(t,k*deck);return [x,roadHeight(x,z),z]}
   const lo=sideEdge(-4,k,bore),hi=sideEdge(4,k,bore)
   cliff.quad(pos(u,lo,high),pos(u,hi,high),crest(4),crest(-4),'#897859')
   // The two flared returns descend towards the pavement. Join each
   // directly to the surveyed abutment and to the outer planted slope.
   for(const t of [-4,4]){
     const d=sideEdge(t,k,bore),side=Math.sign(d)
     const [px,pz]=road(t,k*foot(t))
     const low=[px,terrain(px,pz)-.31,pz],rim=[px,terrain(px,pz)+.78,pz]
     const a=portal*side,b=width(end)*side
     const heel=pos(u,a,high),shoulder=pos(u,d,high),toe=pos(end,b,.69)
     cliff.tri(shoulder,rim,crest(t),'#8f865f')
     cliff.quad(heel,shoulder,rim,toe,'#9b8e63')
     cliff.quad(pos(end,b,-.31),low,rim,toe,sand)
     cliff.quad(pos(u,a,-.31),pos(end,b,-.31),toe,heel,k<0?sand:'#9e856d')
     const edge=(x,y)=>pos(x,side*(width(x)+y),high-(high-.69)*(Math.abs(x)-bore)/(half-bore)+.025)
     shell.quad(edge(u,-.049),edge(end,-.049),edge(end,.217),edge(u,.217),'#c3af92')
     if(k<0){
       // The two low stone benches face one another on the Oliveres side.
       const tilt=-side*Math.atan(.266),seat=t=>side*(width(t)-.28)
       for(const t of [-11.49,-10.39,-9.29])boxAt(t,seat(t),.215,.39,.39,.122,'#796850',tilt)
       boxAt(-10.39,seat(-10.39),.447,.53,.134,2.77,'#c7af86',tilt)
     }
   }
   for(let i=0;i<n;i++){
     const a=i*Math.PI/n,b=(i+1)*Math.PI/n
     const top=t=>pos(u,portal*Math.cos(t),high)
     const rim=t=>arc(u,t,.26+.36*Math.abs(Math.cos(t))**4)
     cliff.quad(rim(a),rim(b),top(b),top(a),sand)
     shell.quad(arc(u,a),arc(u,b),rim(b),rim(a),'#f6efe3')
   }
   boxAt(u,0,high,.58+portal*2,.128,.294,'#b29975')
   boxAt(u+.095*k,0,high-.194,.144,.186,.126,'#5e594f')
   boxAt(u+.161*k,0,high-.181,.093,.094,.035,'#fff3d4')
   shell.quad(pos(u,-portal,.037),pos(end,-width(end),.012),pos(end,width(end),.012),pos(u,portal,.037),'#baa78e')
   // Recessed drain just in front of the arch.
   boxAt(u+k*.52,0,.043,2.12,.02,.326,'#383d37')
   for(let j=-11;j<=11;j++)boxAt(u+k*.52,.092*j,.054,.034,.014,.327,'#767268')
 }
}

export function approach(pass,terrain,batch,paint){
 const {walk,heading,half}=pass
 const pos=(u,d,y)=>{
   const [x,z]=walk(u,d)
   return [x,terrain(x,z)+y,z]
 }
 const block=(u,d,y,w,h,l,color)=>batch.add(box,color,...pos(u,d,y),w,h,l,-heading)
 const mark=(a,b,c,d)=>paint.quad(pos(a,c,.052),pos(b,c,.052),pos(b,d,.052),pos(a,d,.052),'#efd277')
 for(let j=0;j<5;j++)mark(-17.19+j*1.29,-17.1+j*1.29,-3.79,3.79)
 for(let j=-2;j<=2;j++)mark(-17.19,-half-.16,1.874*j-.045,1.874*j+.045)
 for(const {u,d} of pass.posts){
   block(u,d,.402,.11,.831,.11,'#313b40')
   block(u,d,.688,.12,.038,.12,'#dadcd7')
   block(u,d,.807,.118,.032,.118,'#879093')
 }
 // Keep the crossing signs and litter bin out of the clear strip.
 for(const {u,d} of pass.signs){
   const k=Math.sign(u),x=u+k*.068
   block(u,d,1.19,.058,2.38,.058,'#bfc4bf')
   block(u,d,2.1,.628,.67,.074,'#d7d2c3')
   block(x,d,2.1,.57,.621,.024,'#264f85')
   block(x-k*.121,d,2.1,.502,.507,.035,'#adb1ac')
   const front=(v,y)=>pos(x+k*.024,d+v,y)
   const warning=k>0&&d<0
   paint.tri(front(-.233,1.89),front(.233,1.89),front(0,2.355),warning?'#f6c553':white)
   for(let i=-1;i<=1;i++)block(x+k*.046,d+.09*i,1.944,.057,.019,.016,'#222e31')
   block(x+k*.046,d,2.064,.083,.167,.016,'#293337')
   block(x+k*.046,d,2.181,.065,.065,.016,'#293337')
 }
 const bin=-half-.846
 block(bin,-4.06,.398,.136,.86,.12,'#364446')
 block(bin,-4.06,.651,.406,.657,.365,'#535b57')
 block(bin,-4.06,.899,.429,.073,.399,'#222f32')
 block(bin,-4.06,1.006,.442,.097,.41,'#48524f')
}

// Colour on the outer face of the parapet. The letters are a new
// drawing for the game. Short strips conform to each change of grade.
function parapet(pass,lining){
 const line=(path,w,shade,offset)=>{
   const at=([u,h],x,y)=>{
     const [a,b]=pass.road(-u-x,-4.53-offset)
     return [a,pass.roadHeight(a,b)+h+y,b]
   }
   for(let j=1;j<path.length;j++){
     const a=path[j-1],b=path[j],dx=b[0]-a[0],dy=b[1]-a[1]
     const r=w*.5/Math.hypot(dx,dy),x=r*dy,y=-r*dx
     lining.quad(at(a,x,y),at(b,x,y),at(b,-x,-y),at(a,-x,-y),shade)
   }
 }
 const letters=[
   [[0,0],[0,1],[.77,1],[1,.77],[.76,.53],[0,.53],[.81,.53],[1,.28],[.8,0],[0,0]],
   [[0,0],[0,1],[.72,1],[1,.79],[.86,.55],[0,.5],[.45,.5],[1,0]],
   [[.36,0],[.36,1]],
   [[1,.97],[.19,1],[0,.76],[.21,.54],[.84,.49],[1,.26],[.81,.04],[0,.04]],
   [[0,0],[.41,1],[.65,1],[1,0],[.87,.36],[.14,.36]]
 ]
 for(const [w,tint,layer] of [[.217,'#3f3842',.01],[.136,'#5787ad',.033],[.04,'#8dcad2',.046]]){
   for(const [i,points] of letters.entries()){
     const x=-2.84+i*.75-(i>2?.26:0)
     line(points.map(([u,v])=>[x+u*.536+v*.108,.27+v*(.65+.062*Math.sin(i))]),w,tint,layer)
   }
 }
 // A breaking wave and a low sun carry the chalk line to the right.
 const crest=[[.51,.36],[.88,.43],[1.22,.65],[1.6,.89],[2,.94],[2.28,.77],[1.95,.71],[1.81,.49],[1.99,.29],[2.45,.23],[3.58,.27]]
 const curl=[[.74,.19],[1.15,.22],[1.43,.34],[1.59,.48]]
 const sun=Array.from({length:13},(_,j)=>{
   const a=Math.PI*j/12
   return [3.18+.45*Math.cos(a),.44+.42*Math.sin(a)]
 })
 for(const [w,col,z] of [[.155,'#434447',.012],[.089,'#e1dbcb',.039]]){
   line(crest,w,col,z)
   line(curl,w*.67,col,z)
   line(sun,w,col==='#434447'?col:'#f1a355',z)
   line([[2.44,.43],[3.89,.43]],w*.68,col,z)
 }
}

export function buildPass(scene,pass,terrain,surfaces,props,plants,buildings,passage){
 const batch=new Batch(scene,148),cliff=new Surface(),shell=new Surface(),lamps=new Surface()
 const north={rock:new Surface(),shell:new Surface()}
 embankment(pass,terrain,surfaces,batch,cliff,props,plants,shell,north)
 combaBridge(pass,terrain,surfaces,batch,north.rock,north.shell)
 const barrier=shell.p.length/3
 vault(pass,terrain,batch,cliff,shell,lamps)
 approach(pass,terrain,batch,surfaces.paint)
 parapet(pass,shell)
 const rock=cliff.flush(scene,null,true),lining=shell.flush(scene,null,true)
 const rockN=north.rock.flush(scene,null,true),liningN=north.shell.flush(scene,null,true)
 for(const mesh of [rock,lining,rockN,liningN]){
   // The two UV components identify the texture layer and its strength.
   const {uv,normal}=mesh.geometry.attributes
   for(let i=0;i<uv.count;i++){
     if(mesh===rock||mesh===rockN){
       const soil=Math.abs(normal.getY(i))>.42
       uv.setXY(i,soil?5:2,soil?.84:1)
     }else{
       const slab=mesh===liningN||i<barrier||Math.abs(normal.getY(i))>.98&&shell.p[i*3+1]-terrain(shell.p[i*3],shell.p[i*3+2])<.1
       uv.setXY(i,slab?5:0,slab?.91:.58)
     }
   }
   if(passage)mesh.material.onBeforeCompile=passage
 }
 lining.material.emissive.setHex(0x302a1f)
 liningN.material.emissive.setHex(0x29251d)
 for(const mesh of [rock,lining,lamps.flush(scene,null,false,true),rockN,liningN]){
   mesh.geometry.computeBoundingSphere()
   buildings.push(mesh)
 }
 batch.flush()
}
