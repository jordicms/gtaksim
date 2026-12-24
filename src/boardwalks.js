import {box,tube,texture,Surface} from './art.js'
import {dist,random,lineX} from './geo.js'
import {beachStrip,localPoint} from './ratlla.js'
import {lineOfAvenue,eurosolTower} from './terrers.js'
import {tarima} from './costa/playa.js'
import {watchtower} from './senillar.js'

// Sand fills the space between the beach walk and the wet part of the
// existing coast. Buildings and garden plots behind the walk stay inland.
export function terrersBeach(surface,map,height){
 const at=(map.street||map.inland)?.terrers?.at||lineOfAvenue(map)
 const outside=[[40.44,1045],[51,1100],[56,1164],[62,1217],[54,1390],[49,1500],[43,1518],[44,1534],[42,1572],
  [41,1622],[36,1695],[43,1778],[55,1858],[36,1880],[33,1901],[29,1958],[23,2029],
  [20,2079],[12,2138],[12,2805.5]]
 const outline=[]
 for(let z=1045;z<=2805;z+=2){
   const [x,t]=at(z,lineX(outside,z))
   // A changing normal around Eurosol can put two points on one latitude.
   if(!outline.length||t>outline.at(-1)[1]+.05)outline.push([x,t])
 }
 beachStrip(surface,outline,map,height)
}

export function deckTexture(){
 return texture((c,w,h)=>{
   const rng=random(273)
   c.fillStyle='#72503c'
   c.fillRect(0,0,w,h)
   for(let i=0;i<16;i++){
     c.fillStyle='hsl('+(29+rng()*6)+' 41% '+(58+rng()*9)+'%)'
     c.fillRect(32*i+1,0,30,h)
     c.fillStyle='#fae1ba'
     c.fillRect(32*i+1,0,1,h)
     for(let j=0;j<20;j++){
       c.fillStyle=j%3?'#7446311f':'#faf2be38'
       c.fillRect(32*i+1+rng()*28,rng()*h,1+rng(),8+64*rng())
     }
     c.fillStyle='#543c34'
     for(const x of [9,23])for(const y of [16,h-16])c.fillRect(32*i+x,y,3,3)
   }
 },512,512)
}
function beachGardens(view){
 const {at,plan,spot,place,plants,palm,props,shadow}=view
 const rng=random(1151)
 watchtower(view,at(...eurosolTower))
 // Dry beds frame the ramps. Keep the centre of each public path clear.
 for(const [z,d] of [[1524,28],[1542,27],[1520,39],[1544,37],[1556,31],[1577,35],[1606,29],
    [1627,28],[1634,35],[1878.3,17]]){
   for(let j=0;j<20;j++){
     const t=z+rng()*7.2-3.6,k=d+rng()*9.1-4.55,[x,v]=at(t,k)
     if(plan.nearPath(x,v,1.63)||plan.buildings(x,v,.96))continue
     const size=.28+rng()*.83
     place(shadow,0xffffff,t,k,.014,1.17*size,1,.92*size)
     place(plants.Seto,['#838442','#81974e','#85975c','#a1b76a'][j%4],t,k,-.09,size*.94,size*.77,size*.93,rng()*Math.PI)
   }
 }
 for(const [z,d] of [[1517,43],[1547,45],[1570,53],[1597,42],[1614,50],[1625,45],[1886,52],[1901,49],[1921,43],[1933,37]]){
   const [x,t]=at(z,d)
   if(plan.nearPath(x,t,1.25)||plan.buildings(x,t,1.4))continue
   spot(palm,z,d,6.51+rng()*1.37)
   place(shadow,0xffffff,z,d,-.033,4,1,4)
   if(!plan.nearPath(...at(z+2,d).slice(0,2),1.26))place(props.Banco,0xffffff,z+2,d,-.01,1,1,1,Math.PI/2)
 }
}
export function boardwalks(view){
 const {plan,scene,height,batch,paving}=view
 beachGardens(view)
 const planks=new Map(),texture=deckTexture()
 for(const [a,b,r,road] of plan.paths){
   const {id}=road,l=dist(a,b)
   if(l<.01)continue
   const wood=road.surface==='wood',mirador=id===61161217
   const broad=id===620383778||id===34439077||id===128382765
   const rail=mirador||id===128382765||id===34439077
   const radius=mirador?1.57:broad?1.98:id===917849623?.97:r
   const x=(b[0]-a[0])/l,z=(b[1]-a[1])/l
   const yaw=Math.atan2(x,z)
   const start=localPoint(plan.at,...a),end=localPoint(plan.at,...b)
   const overPavement=p=>p[1]<(p[0]>1518&&p[0]<1619?16.1:7.8)
   // Fit the deck to the actual gradient. The first end of a path
   // occasionally starts on the cycle track, before the raised kerb.
   const point=(s,d,y)=>{
     const u=a[0]+s*x+z*d,v=a[1]+s*z-x*d
     return [u,height(u,v)+y,v]
   }
   const dy=s=>wood?.074:
     Math.max(.041,overPavement(start)?.143-.009*s:0,overPavement(end)?.143-.009*(l-s):0)
   const n=Math.ceil(l/2.5)
   for(let j=0;j<n;j++){
     const u=l*j/n,v=l*(j+1)/n,key=Math.floor((a[1]+u*z)/145)
     if(wood&&!planks.has(key))planks.set(key,new Surface())
     const strip=(target,d,f,color,h=0)=>{
       const pt=(s,d)=>point(s,d,dy(s)+h)
       target.quad(pt(u,d),pt(v,d),pt(v,f),pt(u,f),color,(v-u)/2.75,1)
     }
     if(wood)strip(planks.get(key),-radius,radius,'#ffffff')
     else {
       strip(paving,-radius,radius,broad?'#e7d6bc':'#dbc6a7')
       if(broad)for(const d of [-radius+.14,radius-.32])strip(paving,d,d+.18,'#c18364',.009)
     }
   }
   if(!rail||l<3)continue
   // Leave the beach promenade and access across the cycleway unobstructed.
   const from=id===128382765?2:mirador?Math.min(l,3):1.6
   const to=l-(id===128382765?3.7:2)
   if(to<=from+.25)continue
   const count=Math.ceil((to-from)/1.9)
   for(const side of [-1,1]){
     const metal=mirador?'#98704a':'#d6dbd6'
     for(let k=0;k<=count;k++){
       const t=from+k*(to-from)/count,d=side*(radius-.05)
       const [u,h,v]=point(t,d,0)
       batch.add(mirador?box:tube,metal,u,h+.564,v,mirador?.124:.045,1.116,mirador?.124:.045,yaw)
       if(!k)continue
       const [p,g,q]=point(t-(to-from)/count,d,0)
       for(const y of [.61,1.081])batch.block(metal,(u+p)/2,(h+g)/2+y,(v+q)/2,
          mirador?.091:.062,.062,Math.hypot(u-p,h-g,v-q)+.05,yaw,-Math.atan2(h-g,(to-from)/count))
     }
   }
 }
 for(const section of planks.values())tarima(section.flush(scene,texture))
}
