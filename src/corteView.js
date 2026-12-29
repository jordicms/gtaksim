import {Batch,box,tube,ball,contactPatch} from './art.js'
import {random,lineX,buildingIndex} from './geo.js'
import {beachStrip,offset} from './ratlla.js'
import {crossBike,split,curb,inlandCurb,cycle,verdeHasta,entrance,zebra} from './corte.js'
import {streetFrame,curvedLight} from './coastProps.js'
import {ribbon} from './ribbon.js'
import {lotPlan} from './parcelasA/parcelas.js'

// Isleta verde entre los dos sentidos de Ferrandis, de la vista aérea. La punta
// norte se queda corta para no pisar el ramal de La Corte.
export const verdes=[[[-196.8,364.2],[-196.9,361.2],[-195.8,356.7],[-193.2,351.8],[-192.3,350.6],[-191.5,351.5],[-192.4,354.6],[-194.2,359.2],[-195.7,363.7]],
 // El triángulo del otro lado del ramal.
 [[-200.2,354.5],[-203.1,347.6],[-197.4,347.9]]]
const ivory='#f9f4e3',metal='#475452',blue='#21639b',yellow='#f8c74a'

export function corteBeach(surface,map,height){
 // Connect the dry sand to the wooden promenade and both short spurs.
 const walk=map.roads.find(r=>r.id===34437785).p.filter(([,z])=>z>=177.6&&z<=405)
 const back=[[1,145],[-9,170],...walk.slice().reverse().map(([x,z])=>[x-2.44,z])]
 const row=[]
 for(let z=145;z<=405;z+=2)row.push([lineX(back,z),z])
 beachStrip(surface,row,map,height)
}

function avenue({plan,height,asphalt,paving,paint,strip,local}){
 const {at,cuts,marks,bays,paths}=plan
 const point=([x,z],h)=>[x,height(x,z)+h,z]
 const line=(a,b,w=.11,c=ivory,h=.034)=>strip(paint,a,b,w,0,h,c)
 for(let i=1;i<cuts.length;i++){
   const a=cuts[i-1],b=cuts[i],z=(a+b)/2
   const pt=(t,d,h)=>point(at(t,typeof d==='number'?d:d(t)),h)
   const band=(layer,l,r,h,c)=>layer.quad(pt(a,l,h),pt(b,l,h),pt(b,r,h),pt(a,r,h),c,(b-a)/6,1)
   const border=(d,k)=>t=>d(t)+k
   const near=zebra(z),mouth=entrance(z)
   const left=inlandCurb,right=curb
   const pavement=(d,k,h)=>{
     // Paños granates de cinco metros entre franjas crema (vista pública de noviembre de 2024).
     const tile=Math.floor((z-161.5)/1.51)%4===0?'#eadfd2':'#a8625c'
     band(paving,d,border(d,k*1.72),h,'#ede3d5')
     band(paving,border(d,k*.22),border(d,k*1.48),h+.006,near&&z<300?'#c8805e':tile)
     paving.quad(pt(a,d,-.08),pt(b,d,-.08),pt(b,d,h),pt(a,d,h),'#b2a898')
   }
   if(z<crossBike){
     // The road mesh is already in place. Extend the asphalt only into
     // the parking bands and keep the service roads flush with it.
     band(asphalt,2.52,right,.005,'#fdfcf9')
     band(asphalt,left,-2.36,.005,'#f8f6f2')
     if(z<336&&!mouth)pavement(left,-1,near?.033:.115)
     if(!near&&z>173&&z<335&&Math.floor(z/1.51)%3===1){
       band(paint,3.21,3.32,.022,ivory)
       if(!mouth)band(paint,-3.32,-3.21,.022,ivory)
     }
   }else{
     const edge=border(cycle,-1.15)
     band(asphalt,1.42,edge,.003,'#fdfcf9')
     // El carril bici sale verde del cruce y sigue en rojo hacia el sur.
     band(paint,edge,right,.014,z<verdeHasta?'#83997a':'#a65d54')
     for(const d of [.03,.28])band(paint,border(edge,d),border(edge,d+.105),.024,ivory)
     if(z>split){
       band(asphalt,left,-2.31,.003,'#f6f5f1')
       if(z>387)pavement(left,-1,.115)
       if(z>389)band(paint,-.061,.061,.025,ivory)
     }
   }
   pavement(right,1,near||Math.abs(z-370)<2?.033:.115)
 }
 for(const {z,d,p,a,last} of bays){
   const origin=[...p,-a]
   if(d>0){
     const x=1.81*Math.sin(.8)
     line(offset(origin,-x,-4.58),offset(origin,-x,1.91),.104)
     // Close the southern end of each run.
     if(last)line(offset(origin,x,-1.91),offset(origin,x,4.58))
   }else{
     for(const side of [-1,1])line(at(z+side*2.39,-3.3),at(z+side*2.39,-3.85),.093)
   }
 }
 const warning=at(285.03,5.63)
 for(const dz of [-1.6,1.6])line(offset(warning,-2.32,dz+2),offset(warning,2.32,dz-2),.132,yellow)
 line(offset(warning,-2.32,.4),offset(warning,-2.32,3.6),.132,yellow)
 for(const {p,a} of marks)for(let i=0;i<14;i++){
   const d=-4.89+i*.956
   line(offset([...p,-a],d-.244,0),offset([...p,-a],d+.244,0),3.12,ivory,.043)
 }
 const bike=at(crossBike)
 line(offset(bike,-4.7,0),offset(bike,4.91,0),2.13,'#b76d57',.027)
 for(const k of [-1,1])for(let i=-5;i<5;i++){
   line(offset(bike,i*.93,k*1.15),offset(bike,i*.93+.47,k*1.15),.19)
 }
 // Painted taper between the branch to La Corte and Ferrandis Salvador.
 const splitNose=[-199.26,380.2],left=[-198.23,368.15],right=[-196.91,369.25]
 for(const p of [left,right])line(splitNose,p,.155)
 for(let u=.33;u<1;u+=.16){
   const step=p=>p.map((x,j)=>x*u+splitNose[j]*(1-u))
   line(step(left),step(right),.32)
 }
 {
   // Firme entre los dos sentidos: por ahí asomaba el terreno.
   const hueco=[[-184.2,340],[-187.6,349],[-190.3,357],[-195.4,371],[-198.5,381],[-199.6,372],[-198.4,362],[-196.2,354],[-191.5,346.6]],m=[-192.6,360]
   hueco.forEach((a,i)=>{const b=hueco[(i+1)%hueco.length];asphalt.quad(point(a,-.004),point(b,-.004),point(m,-.004),point(m,-.004),'#fdfcf9',1,1);asphalt.quad(point(b,-.004),point(a,-.004),point(m,-.004),point(m,-.004),'#fdfcf9',1,1)})
   for(const verde of verdes){
   const c=verde.reduce(([x,z],[u,v])=>[x+u/verde.length,z+v/verde.length],[0,0]),dentro=verde.map(([x,z])=>{const l=Math.hypot(c[0]-x,c[1]-z);return [x+(c[0]-x)*.2/l,z+(c[1]-z)*.2/l]})
   verde.forEach((a,i)=>{
     const j=(i+1)%verde.length,b=verde[j]
     paving.quad(point(a,-.05),point(b,-.05),point(b,.13),point(a,.13),'#cfc6b2');paving.quad(point(b,-.05),point(a,-.05),point(a,.13),point(b,.13),'#cfc6b2')
     paving.quad(point(a,.13),point(b,.13),point(dentro[j],.13),point(dentro[i],.13),'#ddd5c2');paving.quad(point(dentro[i],.13),point(dentro[j],.13),point(b,.13),point(a,.13),'#ddd5c2')
     paint.tri(point(dentro[i],.12),point(dentro[j],.12),point(c,.15),'#7c9872');paint.tri(point(dentro[j],.12),point(dentro[i],.12),point(c,.15),'#7c9872')
   })
   }
 }
 for(const [z,d,turn] of [[391,1.51,0],[364,0,0],[326,1.51,0],[303,-1.51,Math.PI],[191,1.51,0]]){
   const origin=at(z,d)
   origin[2]+=turn
   const a=offset(origin,0,-1.48)
   line(a,offset(origin,0,1.48),.17)
   for(const k of [-1,1])line(a,offset(origin,.49*k,-.47),.213)
 }
 const tones=['#b9875a','#c39368','#ba8961','#b58458','#be9069']
 for(const {p,w,wood,id} of paths){
   const h=id===24842379?.003:wood?.008:.017
   ribbon(p,w,wood?.3:.82,(q,j)=>{
     const shade=wood?tones[(j*27)%tones.length]:j%6?'#eadfc9':'#c9baa5'
     const end=wood?.965:1
     paving.quad(...[q(0,-1),q(0,1),q(end,1),q(end,-1)].map(p=>point(p,h)),shade)
   })
 }
}

function gardens({plan,plants,pine,palm,local,map}){
 const solid=buildingIndex(map.buildings.filter(b=>b.p.some(([x,z])=>x>-235&&x< -43&&z>133&&z<430)))
 const walls=buildingIndex(lotPlan(map).obstacles)
 const rng=random(783)
 const plant=(i,{p,side,z})=>{
   if(i%4)return
   const [x,t]=offset(p,side*(3+rng()*1.7),0)
   if(!solid(x,t,1.9)&&!walls(x,t,.6)&&!entrance(z,5.4)&&!plan.nearPath([x,t],2.42)){
     const tree=side<0||rng()<.22?pine:palm
     tree(x,t,6.32+rng()*3.92)
   }
 }
 for(const [i,row] of plan.gardens.entries()){
   const {p,l,style,side,measured}=row
   if(measured){plant(i,row);continue}
   const stone=style==='stone',green=style==='green',slats=style==='slats'
   const cap=stone?.87:green?.48:slats?1.13:.77
   const c=stone?'#b57e63':slats?'#ae624e':'#f6ead6'
   const b=(...args)=>local(p,box,...args)
   b(c,0,0,(cap-.14)/2,.264,cap+.14,l+.016)
   b(ivory,0,0,cap,.307,.078,l+.025)
   if(stone){
     for(let j=0;j<7;j++)b(j%2?'#894a36':'#e0c799',0,l*(rng()-.5)*.8,
          .175+Math.floor(rng()*3)*.249,.272,.234,.23+rng()*.315)
   }
   if(green||stone||style==='white'){
     local(p,plants.Seto,green?'#618643':'#88a253',.355*side,0,cap+.296,1.04,1.42,l*1.04)
     if(i%5===1)local(p,plants.Flor,'#fff5ed',.15*side,0,cap+.66,.88,.69,1.19)
   }else if(slats){
     for(let j=0;j<4;j++)b('#844836',0,0,cap+.16+j*.166,.087,.134,l)
   }else{
     for(let j=0;j<10;j++)b(metal,0,l*((j+.5)/10-.5),1.29,.033,.987,.033)
     for(const y of [.89,1.71])b(metal,0,0,y,.077,.061,l)
   }
   if(i%2===0){
     b(c,0,-l/2,.84,.325,1.85,.325)
     b(ivory,0,-l/2,1.77,.4,.109,.389)
   }
   plant(i,row)
 }
}

function fixtures(view){
 const {plan,local,letter,shadow,pole}=view
 for(const {kind,z,d,p} of plan.fixtures){
   if(kind==='lamp'){
     curvedLight(view,z,d)
     continue
   }
   if(kind==='bin'){
     const dark='#404944',light=z>335?'#4c8f49':'#e0dec7'
     local(p,shadow,0xffffff,0,0,.033,2.4,1,1.8)
     if(z>335){
       local(p,tube,light,0,0,.533,.697,1.027,.69)
       local(p,ball,'#73a664',0,0,1.066,.695,.619,.694)
       local(p,tube,dark,.624,0,1.165,.146,.1,.132,0,0,Math.PI/2)
     }else{
       local(p,box,light,0,0,.731,1.49,1.295,1.288)
       local(p,box,z===333?yellow:blue,0,0,1.21,1.516,.257,1.303)
       local(p,box,dark,.758,0,1.229,.042,.149,.813)
     }
     continue
   }
   pole(z,d,2.98)
   const sign=kind==='back'?[p[0],p[1],p[2]+Math.PI]:p
   const boxAt=(c,...args)=>local(sign,box,c,...args)
   boxAt(ivory,0,0,2.746,.731,.73,.081)
   boxAt(blue,0,.051,2.746,.684,.689,.022)
   if(kind==='end'){
     boxAt(ivory,0,.071,2.661,.113,.405,.032)
     boxAt('#cc4239',0,.073,2.903,.435,.115,.033)
   }else{
     for(let j=0;j<10;j++)boxAt(ivory,0,.074,2.502+.052*j,.636-.061*j,.056,.022)
     local(sign,ball,metal,0,.088,2.859,.041,.046,.023)
     boxAt(metal,0,.098,2.75,.066,.136,.022)
     for(const s of [-1,1]){
       boxAt(metal,s*.048,.099,2.609,.034,.185,.021,0,0,s*.619)
       boxAt(metal,s*.076,.103,2.752,.034,.142,.023,0,0,s*1.062)
     }
   }
 }
 const {island}=plan
 for(const k of [-1,1])local(island,tube,metal,k*.92,0,1.38,.05,2.83,.05)
 for(const [y,c,word] of [[2.75,'#297059','BENICÀSSIM   ↑'],[2.19,blue,'TORREÓ   ↗']]){
   local(island,box,c,0,0,y,2.43,.524,.116)
   if(typeof document!=='undefined')letter(word,offset(island,0,.064),y,2.35,.482,0,c)
 }
}

export function corteView(view){
 const {scene,map,height}=view,plan=(map.street||map.inland)?.corte
 if(!plan)return
 const batch=new Batch(scene,112),{at}=plan
 function place(shape,c,z,d,y,w,h,l,rot=0,rx=0,rz=0){
   const [x,t,a]=at(z,d)
   batch.add(shape,c,x,height(x,t)+y,t,w,h,l,a+rot,rx,rz)
 }
 const pole=(z,d,h,r=.05,c=metal)=>place(tube,c,z,d,h/2,r,h,r)
 const frame=streetFrame({...view,batch,plan,at,place,pole,shadow:contactPatch()})
 avenue(frame)
 fixtures(frame)
 gardens(frame)
 batch.flush()
}
