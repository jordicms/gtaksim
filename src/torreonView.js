import {Batch,box,ball,tube,label,contactPatch} from './art.js'
import {dist,random,lineX} from './geo.js'
import {plazaEnd} from './torreon.js'
import {beachStrip} from './ratlla.js'

const white='#fbfaf0',steel='#9da6a6',warm='#e6e1d3'
const around=([x,z],a,u,v)=>[x+Math.cos(a)*u+Math.sin(a)*v,z-Math.sin(a)*u+Math.cos(a)*v]

export function towerBeach(surface,map,height){
 const back=[[8,-85],[12,-50],[27,-26],[26,5],[29,19],[15,39],[9,60],[11,85],[8,109],[7,135],[1,145]]
 const row=[]
 for(let z=-85;z<=145;z+=2)row.push([lineX(back,z),z])
 beachStrip(surface,row,map,height)
}

// Join consecutive ribbons on a bisector so the planks stay edge to
// edge, even where the promenade turns away from the sand.
function ribbon(points,width,step,emit){
 const normals=points.slice(1).map(([x,z],i)=>{
   const a=points[i],d=dist(a,[x,z])
   return [(a[1]-z)/d,(x-a[0])/d]
 })
 const joins=points.map((_,i)=>{
   const a=normals[i-1]||normals[0],b=normals[i]||normals.at(-1)
   const m=1+a[0]*b[0]+a[1]*b[1]
   return a.map((v,k)=>(v+b[k])*width/(2*Math.max(1.13,m)))
 })
 let index=0
 for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i],u=joins[i-1],v=joins[i]
   const n=Math.ceil(dist(a,b)/step)
   const p=(j,s)=>a.map((x,k)=>x+u[k]*s+(b[k]-x+(v[k]-u[k])*s)*j/n)
   for(let j=0;j<n;j++)emit((t,s)=>p(j+t,s),index++)
 }
}
function ground({plan,height,paving,gravel,batch,plants}){
 const {at,paths,bank}=plan
 const rng=random(537),pt=([x,z],y)=>[x,height(x,z)+y,z]
 const quad=(mesh,points,y,c)=>mesh.quad(...points.map(p=>pt(p,y)),c)
 // Shoreward end of the seasonal channel. The elevated crossing has a
 // different paving pattern from the pedestrian way up to the villas.
 if(bank&&gravel){
   const south=bank.filter(([x,z])=>z>115&&x>=-274).reverse()
   const wet=south.findIndex(p=>p[0]===45.3)
   const edge=south.slice(0,wet).reverse(),upper=south.slice(wet).reverse()
   const swap=path=>path.map(([x,z])=>[z,x]).sort((a,b)=>a[1]-b[1])
   const left=swap(upper),right=swap(edge)
   const side=(x,u)=>[x,lineX(left,x)*(1-u)+lineX(right,x)*u]
   for(let x=-144;x<14;x+=2){
     const shade=['#baab8d','#beaf8e','#bead8b','#bfae8a'][Math.floor(rng()*4)]
     quad(gravel,[side(x,0),side(x+2,0),side(x+2,1),side(x,1)],-.129,shade)
     for(const i of [0,1]){
       const p=side(x,i?.965:.035)
       if(!plan.nearPath(p,1.3)&&rng()<.54){
         const [u,y,v]=pt(p,-.12)
         batch.add(plants.Seto,'#929b66',u,y,v,1.4+rng(),.39+rng()*.52,1.1,rng()*Math.PI)
       }
     }
     if(x>-103)for(let k=0;k<2;k++){
       const p=side(x+rng()*1.7,rng())
       if(!plan.nearPath(p,1.2)){
         const [u,y,v]=pt(p,-.128),r=.13+.33*rng()
         batch.add(ball,k?'#a69982':'#968977',u,y,v,r,.58*r,r*.87,rng()*5)
       }
     }
   }
 }
 // A series of low lawns under the pines and along the timber deck.
 // The paved links remain above them, keeping the whole network visible.
 for(let z=32;z<119;z+=2){
   const u=plan.road(z)+4.69,v=plan.road(z+2)+4.69
   const edge=t=>Math.min(11,2.4+.12*(119-t)+3.6*Math.sin(t*.13))
   quad(gravel,[[u,z],[edge(z),z],[edge(z+2),z+2],[v,z+2]],-.092,'#8eaa60')
 }
 function island(x,z,w,d,a){
   const pt=(t,r)=>around([x,z],a,w*Math.cos(t)*r,d*Math.sin(t)*r)
   for(let j=0;j<28;j++){
     const u=j*Math.PI/14,v=(j+1)*Math.PI/14
     const points=(s,t)=>[pt(u,s),pt(v,s),pt(v,t),pt(u,t)]
     if(j%2===0)quad(gravel,[[x,z],pt(u,.95),pt(v,.95),pt(v+Math.PI/14,.95)],-.037,'#91af68')
     quad(gravel,points(.95,1),-.033,'#b3a78a')
   }
 }
 for(const args of [[-2.7,-23,8,11,.48],[-4,-61,5,11,-.62],[23.6,-14,4.7,14,.185],
     [24,10.5,4.1,10.6,.02],[15.2,29,3.4,8,-.52],[4.42,42.4,4.8,11.3,-.56]])island(...args)
 for(const [i,{id,p,w}] of paths.entries()){
   if(!i)continue
   const wood=id==='tarima'||id==='cala'||id==='arena'
   const rise=wood?.006:id==='enlace'?.018:-.041+.002*i
   const tones=['#b8885d','#b98d68','#b18963','#b4875f','#ad825d','#ae8669']
   ribbon(p,w,wood?.31:1.55,(q,j)=>{
     const color=wood?tones[Math.floor(rng()*tones.length)]:j%5?'#e4d9c6':'#d7c6af'
     const end=wood?.968:1
     quad(paving,[q(0,-1),q(0,1),q(end,1),q(end,-1)],rise,color)
     if(wood)quad(paving,[q(end,-1),q(end,1),q(1,1),q(1,-1)],rise,'#7d604e')
   })
 }
 for(let z=plazaEnd;z<148;z+=1){
   const unit=(s,t,u,v,color,y=.035)=>quad(paving,[at(z+s,u),at(z+s,v),at(z+t,v),at(z+t,u)],y,color)
   const i=z-plazaEnd,bridge=z>=120
   const grey=bridge&&i%3===0||!bridge&&i%7===0
   const palette=['#d9d4c7','#dad6cb','#d2d3cd','#d8d5cf']
   unit(0,1,-4.78,4.78,grey?'#989998':palette[i%4])
   for(const side of [-1,1])unit(0,1,4.78*side,5.22*side,grey?'#aba99f':'#e5e2d9')
   if(z>0&&i%6===2)unit(0,.29,-2.16,-1.62,'#939694',.046)
 }
}

function furnishings({plan,scene,batch,props,plants,height,lights,palm,shadow}){
 const rng=random(995),posts=new Set()
 const cast=(p,w,d,a=0,y=.054)=>put(shadow,0xffffff,p,y,w,1,d,a)
 const put=(shape,c,[x,z],h,w,y,d,a=0,rx=0,rz=0)=>batch.add(shape,c,x,height(x,z)+h,z,w,y,d,a,rx,rz)
 const slab=(...args)=>put(box,...args)
 for(const {a,b,kind,width,h} of plan.barriers){
   const angle=Math.atan2(b[0]-a[0],b[1]-a[1]),length=dist(a,b)
   const p=[(a[0]+b[0])/2,(a[1]+b[1])/2]
   const slope=-Math.atan2(height(...b)-height(...a),length)
   const beam=(c,y,w,r)=>slab(c,p,y,w,r,length+.007,angle,slope)
   if(kind==='rail'){
     beam('#d2c8bc',-.116,.279,.41)
     for(const y of [.24,.49,.73,1.067])beam(y===1.067?white:steel,y,y===1.067?.084:.052,y===1.067?.072:.049)
     for(const t of [0,.5,1]){
       const q=a.map((x,k)=>x+(b[k]-x)*t)
       const key=q.join(',')
       if(posts.has(key))continue
       posts.add(key)
       slab('#838e91',q,.56,.091,1.07,.084,angle)
       slab('#90999b',q,.084,.162,.065,.187,angle)
     }
   }else if(kind==='seat'){
     beam('#87877d',.127,width-.22,.35)
     beam(warm,.295,width,h-.11)
     beam(white,h,.639,.081)
     cast(p,1.8,length*1.72,angle)
   }else{
     for(let i=0;i<5;i++){
       const q=around(p,angle,.326-.128*i,0)
       slab(i<4?'#eee8d7':white,q,.403+(i>2?(i-2)*.14:0),.14,.122,length,angle,i===0?slope:0,i>2?-.67:0)
     }
     for(const sign of [-1,1])slab('#b1aaa0',around(p,angle,0,.81*sign),.078,.67,.694,.17,angle)
     cast(p,1.62,3.8,angle)
   }
 }
 for(const {kind,p,a,size} of plan.props){
   const local=(u=0,v=0)=>around(p,a,u,v)
   const [x,z]=p,y=height(x,z)
   if(kind==='lamp'){
     put(tube,'#60696c',p,2.788,.064,5.64,.064)
     put(tube,'#7f8583',p,.248,.096,.54,.096)
     slab('#808888',local(.627),5.541,1.42,.133,.206,a)
     slab('#fff1cd',local(.863),5.465,.899,.027,.169,a)
     const [u,v]=local(.86)
     lights.push([u,y+5.454,v])
   }else if(kind==='bollard'){
     put(tube,'#8a9495',p,.37,.104,.72,.104)
     put(tube,white,p,.644,.113,.087,.113)
     cast(p,.54,.66)
   }else if(kind==='sign'){
     put(tube,steel,local(0,-.077),1.53,.042,3.06,.042)
     put(tube,'#d72e25',p,2.199,.329,.062,.329,a,Math.PI*.5)
     slab(white,local(0,.039),2.198,.452,.096,.017,a)
     put(tube,'#e1e4dc',p,2.96,.333,.062,.333,a,Math.PI*.5)
     put(tube,'#2c6794',local(0,.017),2.96,.294,.041,.294,a,Math.PI*.5)
     for(const i of [-1,1]){
       put(tube,white,local(.077*i,.048),2.996,.054,.021,.054,a,Math.PI*.5)
       slab(white,local(.076*i,.05),2.86,.086,.152,.025,a)
     }
     if(typeof document!=='undefined'){
       const [u,v]=local(.035,.123)
       label(scene,'TORREÓ',u,y+1.487,v,a,1.034,.292,'#226875')
     }
   }else if(kind==='mosaic'){
     put(tube,'#6d7978',p,1.32,.161,2.75,.161)
     const tiles=['#7b9da7','#d7ded1','#3d728b','#dde9e4','#4d90a3']
     for(let i=0;i<=28;i++){
       const r=.137+.49*Math.exp(-((i-5)**2)/23)+.14*Math.exp(-((i-24)**2)/9)
       put(tube,tiles[i%5],p,2.14+i*.091,r,.114,r,.31*i)
     }
     cast(p,1.65,1.72)
   }else{
     if(kind==='palm')palm(x,z,size)
     else put(props.Pino,0xffffff,p,-.021,size*(.85+rng()*.27),size,size,a)
     cast(p,kind==='palm'?4.5:7.8,kind==='palm'?5.2:8.6,a,.035)
     if(kind==='palm'&&z<69){
       const r=.99+rng()*.45
       for(let j=0;j<4;j++){
         const q=local(Math.sin(j*1.571)*r,Math.cos(j*1.571)*r)
         if(!plan.nearPath(q,.45))put(plants.Seto,'#91a366',q,.022,.94,.46,.88,a+j)
       }
     }
   }
 }
}
export function torreonView(view){
 const {map,scene}=view,plan=(map.street||map.inland)?.torreon
 if(!plan)return
 const batch=new Batch(scene,112)
 ground({...view,batch,plan})
 furnishings({...view,batch,plan,shadow:contactPatch()})
 batch.flush()
}
