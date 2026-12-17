// The corner of each yard steps back from the kerb. Preserve the angle
// of the repeated garden entrances and a continuous margin along the road.
import {ball,cone,tube,box} from './art.js'
import {stripedCanopy} from './rowHomes.js'
import {gardenScreen} from './patioView.js'
import {masonry} from './porchGarden.js'
import {dist,random} from './geo.js'

export function rocFronts(map){
 const frames=[],obstacles=[]
 const r=map.roads?.find(t=>t.id===24884197)
 if(!r||r.p[0].join(',')!=='-298.2,1700.4'||r.p[1].join(',')!=='-387,1683.2')return {frames,obstacles}
 const [q,p]=r.p,w=dist(p,q),dx=(q[0]-p[0])/w,dz=(q[1]-p[1])/w
 const point=(u,v)=>[p[0]+u*dx+(v+r.w*.5)*dz,p[1]+u*dz-(v+r.w*.5)*dx]
 const project=([x,z])=>[(x-p[0])*dx+(z-p[1])*dz,(x-p[0])*dz-(z-p[1])*dx-r.w*.5]
 for(let j=0;j<5;j++){
   const yard=2229-j
   const ring=map.yards?.[yard]?.[1]
   if(!ring)continue
   const coords=ring.map(project)
   const edges=[]
   for(const [i,[x,z]]of coords.entries()){
     const [a,b]=coords[(i+1)%coords.length]
     if((z<=1.91)!==(b<=1.91))edges.push(x+(a-x)*(1.91-z)/(b-z))
   }
   if(edges.length!==2)continue
   const [left,right]=edges.sort((u,v)=>u-v),width=right-left
   if(width<11||width>13.5)continue
   const way=(u,v)=>point(j?left+u:right-u,v)
   const arr=[]
   function part(kind,a,b,width){
     const u=way(...a),v=way(...b),w=dist(u,v),dx=(v[0]-u[0])/w,dz=(v[1]-u[1])/w
     const at=(s,t=0)=>[u[0]+s*dx-t*dz,u[1]+s*dz+t*dx]
     const angle=-Math.atan2(dz,dx),r=width/2
     const p=[at(0,-r),at(w,-r),at(w,r),at(0,r)]
     arr.push({kind,w,at,angle,p})
     obstacles.push({p,roc:yard})
   }
   const gate=1.63
   const offset=u=>[u,1.91-.146*u]
   part('short',offset(.045),offset(.74),.23)
   part('entry',offset(2.52),offset(3.41),.23)
   part('panel',offset(3.41),[5.06,1.42],.166)
   const bend=yard===2226?[1.567,1.804]:[1.93,1.853]
   part('fence',[5.06,1.42],[width-bend[0],1.431],.216)
   part('return',[width-bend[0],1.431],[width-.073,bend[1]],.24)
   const porch=[[3.37,20.04],[3.64,20.28],[2.43,15.77],[3.45,20.44],[2.38,17.56]][j]
   const walk=[way(gate,1.68),way(gate+.58,13.89),way(...porch)]
   const road=way(gate,.08)
   const shade=[]
   if(j===1){
     const u=[.655,4.846],v=[4.27,10.44]
     for(const x of u)for(const z of v){
       const p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,k])=>way(x+i*.067,z+k*.067))
       obstacles.push({p,roc:yard,shade:true})
     }
     shade.push([u,v])
   }
   const wing=map.buildings?.[15768-j*2]
   const porchBlock=wing?.levels===1&&dist(wing.p[0],walk[2])<11?wing:null
   frames.push({j,yard,walk,road,way,parts:arr,shade,porch:porchBlock})
 }
 return {frames,obstacles}
}


// The lower annexes share the width of the inner half-gables. Model
// them on the actual garden edge, even where an owner shortened a bay.
function gardenPorch({j,porch},b,trim,height){
 if(!porch)return
 const {p,h}=porch,index=j%2?0:1
 const a=p[(index+1)%p.length],d=p[index],w=dist(a,d)
 const dx=(d[0]-a[0])/w,dz=(d[1]-a[1])/w,y0=height(...p[0])
 const block=(batch,c,u,y,v,width,rise,deep,pitch=0)=>{
   const x=a[0]+(w/2+u)*dx-v*dz,z=a[1]+(w/2+u)*dz+v*dx
   batch.add(box,c,x,y0+y,z,width,rise,deep,-Math.atan2(dz,dx),pitch)
 }
 const shade=(...args)=>block(trim,...args)
 const ivory='#fcf1d9',clay='#a4533e',oak='#744531'
 block(b,ivory,0,h-.107,.111,w+.087,.171,.382)
 block(b,clay,0,h-.021,.152,w+.102,.094,.405)
 for(let k=0;k<21;k++)shade('#bd6243',w*((k+.5)/21-.5),h+.009,.283,.148,.086,.173)
 const open=j===3||j===4
 for(const sign of [-1,1])block(b,ivory,sign*(w/2-.121),h*.5,.089,.256,h,.298)
 if(open){
   // A shadowed loggia, with a central pier and two rounded corners.
   block(b,'#654c3e',0,h*.444,.128,w-.491,h*.83,.066)
   block(b,ivory,0,h*.48,.194,.218,h*.952,.196)
   for(const sign of [-1,1]){
     shade('#344143',w*sign*.235,1.203,.163,1.553,2.273,.041)
     shade('#9e8766',w*sign*.235,1.203,.199,.065,2.278,.036)
     for(const edge of [-1,1])for(let i=0;i<5;i++){
       const t=(i+.5)/5
       const x=sign*(w*.25-.009)+edge*(w/4-.225-.404*t)
       const rise=.445*(1-Math.sqrt(1-(1-t)**2))
       shade(ivory,x,h-.439-rise*.5,.205,.083,rise+.048,.197)
     }
   }
   block(b,ivory,0,h-.311,.171,w-.129,.281,.245)
 }else{
   const colour=j===1?'#a95b46':'#dcb480'
   stripedCanopy(shade,0,w-.349,h-.372,colour,j===1?1.48:.685)
   for(const sign of [-1,1])shade(oak,(w*.5-.289)*sign,1.851,.223,.099,2.37,.112)
   for(let k=1;k<11;k++)shade('#efe8d9',w*(k/11-.5),1.457,.216,.031,2.511,.062)
 }
}

// The five entrances turn with the old garden walls. Keep a visible,
// passable gap between the gate leaves and all piers on their own plot.
export function rocFront(frame,b,trim,props,height,brick,stonework){
 gardenPorch(frame,b,trim,height)
 const {parts,j,shade,way}=frame
 const ivory='#fff9ea',cap='#ebdbc4',dark='#292e31',clay='#b76542'
 const light=j===4||j===1,metal=light?'#e7e9e3':dark
 const stone=j===2?'#b4a58c':'#d6b79e'
 for(const {at,angle,w,kind}of parts){
   const grade=Math.atan2(height(...at(w))-height(...at(0)),w)
   const solid=kind==='short'||kind==='entry'
   const short=kind==='short',side=j?1:-1
   const rear=kind==='return',gate=short?w-.185:.178
   const put=(batch,shape,c,u,y,v,length,h,d,roll=0,pitch=0)=>{
     const [x,z]=at(u,v)
     batch.add(shape,c,x,height(x,z)+y,z,length,h,d,angle,pitch,roll)
   }
   const band=(batch,c,y,h,d)=>put(batch,box,c,w/2,y,0,w/Math.cos(grade)+.014,h,d,grade)
   const post=(u,h,d=.241)=>{
     const x=at(u),top=height(...x)
     if(j===1)brick.at({p:[...x,angle],y0:top})(0,0,h*.5-.122,d,h+.244,.27)
     else{
       put(b,box,j===2?stone:ivory,u,h*.5-.153,0,d,h+.306,.227)
       if(j===2||j===0)masonry({t:{point:(u,v)=>at(u,side*v),seed:j},stonework,height},u-d*.5,u+d*.5,h,.108,stone)
     }
     put(b,box,j>=2?clay:ivory,u,h+.023,0,d+.038,.068,.299)
   }
   if(solid){
     const h=j===0?1.64:j===1?1.412:1.174
     const shaft=j<=2?1.712:1.42
     post(gate,shaft,.285)
     const end=short?.022:w-.013,toward=short?-1:1
     const size=Math.abs(end-gate)-.123
     const centre=end-toward*size/2
     if(j===0){
       put(b,box,'#703e2d',centre,h*.5+.064,0,size,h,.13)
       for(let i=0;i<10;i++)put(trim,box,i%3?'#915438':'#844729',centre,h*(i+.5)/10+.059,side*.074,size-.021,h*.093,.027)
       put(b,box,'#aba392',end,h*.5+.055,0,.048,h+.059,.148)
     }else{
       for(const y of [.12,h])put(b,box,metal,centre,y,0,size,.047,.063)
       put(b,box,metal,end,h*.5+.03,0,.048,h+.062,.073)
       if(j===1){
         for(let k=0;k<14;k++)put(trim,box,ivory,centre,.14+k*.096,0,size,.102,.049,0,.26)
       }else{
         const n=Math.max(2,Math.round(size/.15))
         for(let k=0;k<n;k++){
           const u=centre+size*((k+.5)/n-.5)
           put(trim,box,metal,u,h*.51+.026,0,.027,h+.094,.034)
           if(!light)put(trim,cone,metal,u,h+.143,0,.043,.151,.044)
         }
         put(trim,box,metal,centre,h-.211,0,size,.033,.049)
       }
     }
     if(short||j===2||j===1){
       const shell=j===2?dark:ivory
       put(trim,tube,shell,gate,shaft+.127,0,.052,.167,.052)
       put(trim,ball,'#fff3cf',gate,shaft+.278,0,.091,.156,.091)
       put(trim,cone,shell,gate,shaft+.434,0,.164,.125,.164)
     }
     if(!short){
       put(trim,box,j===4?'#5e8a73':'#c3c0ae',gate,1.121,side*.151,.196,.262,.064)
       put(trim,box,dark,gate,1.18,side*.186,.146,.039,.026)
     }
     continue
   }
   const base=j===0?1.14:j===1?.801:.351
   const top=j===0?1.73:j===1?1.56:1.144
   const n=Math.max(1,Math.ceil(w/4.15)),span=w/n
   if(j===1){
     const x=at(w*.5)
     brick.at({p:[...x,angle],y0:height(...x)})(0,0,base*.5-.129,w+.011,base+.258,.218)
   }else band(b,j===0?stone:ivory,base*.5-.125,base+.25,.197)
   if(!j)masonry({t:{point:(u,v)=>at(u,-v),seed:4},stonework,height},0,w,base,.094,stone)
   band(b,j>=2?ivory:cap,base+.009,.067,.232)
   band(b,j>=2?clay:ivory,top+.028,.056,.235)
   for(let k=0;k<n;k++){
     const l=k*span
     if(k||kind==='panel'||rear)post(l,top+.096,.179)
     if(j<2){
       const pieces=Math.ceil((top-base)/.083)
       for(let a=0;a<pieces;a++)put(trim,box,'#f3f5ef',l+span/2,base+(top-base)*(a+.5)/pieces,0,span,.079,.047,grade,.288)
       for(let a=0;a<=2;a++)put(b,box,ivory,l+span*a/2,(top+base)/2,0,.056,top-base,.105)
     }else{
       const count=Math.max(2,Math.round((span-.065)/.367))
       for(let i=0;i<count;i++){
         const width=span/count
         put(trim,gardenScreen('sant-roc'),ivory,l+width*(i+.5),.752,0,width+.004,.77,.125,grade)
       }
       bandHedge(l,span,k)
     }
   }
   function bandHedge(l,span,seed){
     const high=j===4?1.782:1.654,green=['#5f7c37','#536f36','#547b45']
     // Let the openings stay transparent at eye level. Set the foliage
     // back into the plot and crown it with a slightly uneven cut.
     const y=high-.199
     put(b,box,green[j-2],l+span/2,y,-.066,span+.036,high-.889,.224,grade)
     const n=Math.ceil(span/.811)
     for(let q=0;q<n;q++){
       const u=l+span*(q+.5)/n
       put(trim,props.Seto,green[(seed+q)%3],u,high+.11,-.081,span/n+.128,.387,.316,grade)
       if(j===4&&kind==='fence'&&(q+1)/n+seed>.945){
         const rng=random(seed*93+q+102)
         const stem=Math.sin((l+u)*2.5)*.216
         put(trim,props.Seto,'#4e652d',u,high+.169+stem,.042,.85,.58,.385,grade)
         for(let k=0;k<11;k++){
           const v=rng()*.773-.382,y=stem+(rng()-.5)*.458
           const size=.034+.063*rng()
           put(trim,ball,['#9b2954','#c33868','#ae3971','#d55b8e'][k%4],u+v,high+.131+y,.151+rng()*.157,size,.787*size,.795*size)
         }
       }
     }
   }
   if(rear)post(w-.091,top+.113,.173)
 }
 for(const [u,v]of shade){
   const a=way(0,0),r=way(1,0),yaw=-Math.atan2(r[1]-a[1],r[0]-a[0])
   const y0=height(...way(u[0],v[0]))
   const beam=(x,z,y,l,h,d,c=ivory)=>{
     const [p,q]=way(x,z)
     b.block(c,p,y0+y,q,l,h,d,yaw)
   }
   const middle=(u[0]+u[1])*.5,z=(v[0]+v[1])*.5
   for(const x of u)for(const z of v)beam(x,z,1.14,.134,2.77,.134)
   for(const x of u)beam(x,z,2.538,.153,.143,v[1]-v[0]+.36)
   beam(middle,z,2.644,u[1]-u[0]+.39,.101,v[1]-v[0]+.52,'#d7cdb5')
   for(let k=0;k<=7;k++)beam(middle,v[0]+k*(v[1]-v[0])/7,2.692,u[1]-u[0]+.407,.049,.068)
 }
}
