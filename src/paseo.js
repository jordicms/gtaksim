// Coordinates in metres relative to the centreline of Ferrandis Salvador.
// Negative side faces the hills. Each shop occupies three 4 m bays.
export const cafes=[
 {z:976,side:-1,style:0,title:'LA SAL',fabric:'Coral',color:'#b6482b'},
 {z:920,side:1,style:1,title:'MARINA',fabric:'Marina',color:'#14675d'},
 {z:778,side:-1,style:2,title:'EL PATI',fabric:'Marina',color:'#276477'}
]
export const crossings=[938,820,705]
export const stateAt=(i,t)=>{
 const phase=(t+9*i)%26
 return phase<14?'green':phase<17?'amber':'red'
}
export function paseo(map){
 const roads=map.roads.filter(r=>!r.walk&&r.name.includes('Ferrandis'))
 function locate(z){
   for(const r of roads)for(let i=1;i<r.p.length;i++){
     let [x1,z1]=r.p[i-1],[x2,z2]=r.p[i]
     if(z1<z2)[x1,z1,x2,z2]=[x2,z2,x1,z1]
     if(z1<=z||z2>z||Math.abs(x1+145)>60)continue
     const x=x1+(x2-x1)*(z1-z)/(z1-z2)
     const a=Math.atan2(x2-x1,z1-z2),u=Math.sin(a),v=Math.cos(a)
     const pos=(t,d)=>[x+t*u+d*v,z-t*v+d*u]
     return {x,z,a,u,v,pos}
   }
   throw new Error('Falta el tramo de Ferrandis Salvador '+z)
 }
 const sites=cafes.map(c=>({...c,...locate(c.z)}))
 const lights=crossings.map((z,i)=>({...locate(z),i}))
 const obstacles=[]
 for(const {side:k,pos,style} of sites){
   const area=(t,d,w,h)=>obstacles.push({p:[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>pos(t+i*w/2,k*(d+j*h/2)))})
   area(style===1?-5.61:5.61,7,.69,.36)
   area(0,12.35,12.05,3.54)
   for(const t of [-4,0,4])area(t,7.63,2.1,.69)
   for(const t of [-6.65,6.65])area(t,7.45,.65,.65)
 }
 for(const {pos} of lights)for(const k of [-1,1]){
   const [x,z]=pos(-k*2.39,k*3.98)
   obstacles.push({p:[[-.12,-.12],[.12,-.12],[.12,.12],[-.12,.12]].map(([a,b])=>[x+a,z+b])})
 }
 return {lights,sites,obstacles}
}

// Distance available for the centre of an approaching car, including its front overhang.
export function stopDistance(lights,car,t){
 const [x,z]=car.p
 for(const l of lights){
   if(Math.abs(z-l.z)>36||stateAt(l.i,t)==='green')continue
   const dir=Math.cos(car.a-l.a)
   if(Math.abs(dir)<.85)continue
   const side=Math.sign(dir)
   const lateral=((x-l.x)*l.v+(z-l.z)*l.u)*side
   const forward=((z-l.z)*l.v-(x-l.x)*l.u)*side
   if(lateral<.1||lateral>3.32||forward<5.55)continue
   if(stateAt(l.i,t)==='amber'&&forward-5.8<car.v*car.v/9)continue
   return Math.max(0,forward-5.8)
 }
 return Infinity
}

// Use the same height as the level terrace slab, then the sidewalk outside it.
export function footHeight(map,height){
 const {sites}=paseo(map)
 const spans=[]
 for(const r of map.roads)if(!r.walk&&r.name.includes('Ferrandis')){
   for(let i=1;i<r.p.length;i++){
     const [x,z]=r.p[i-1],[x1,z1]=r.p[i]
     if(Math.min(z,z1)<650||Math.max(z,z1)>1040||Math.abs(x+145)>=60)continue
     const length=Math.hypot(x1-x,z1-z)
     if(length>0)spans.push({x,z,u:(x1-x)/length,v:(z1-z)/length,length})
   }
 }
 return ([x,z])=>{
   if(z>4392&&map.airfield)return map.airfield.pavement([x,z])
   if(map.inland?.northPavement&&z<396.6)return map.inland.northPavement(x,z)
   const deck=map.inland?.town?.montornes?.pavement(x,z)||map.inland?.town?.miradores?.pavement(x,z)||map.inland?.town?.sala?.pavement(x,z)||map.inland?.town?.kart?.pavement(x,z)||map.inland?.school?.pavement(x,z)||map.inland?.summer?.pavement(x,z)
   if(deck)return deck
   if(map.inland?.terrers&&z>1040&&z<2807&&x>-238&&x<94){
     const t=map.inland.terrers
     return t.paved(x,z)||t.deck(x,z)
   }
   if(x< -187||x> -108||z<650||z>1040)return 0
   for(const s of sites){
     const dx=x-s.x,dz=z-s.z,d=(dx*s.v+dz*s.u)*s.side
     if(d>=6.03&&d<=14.09&&Math.abs(dx*s.u-dz*s.v)<7.24)
       return height(...s.pos(0,s.side*7.63))+.098-height(x,z)
   }
   for(const s of spans){
     const dx=x-s.x,dz=z-s.z,d=dz*s.u-dx*s.v,t=dx*s.u+dz*s.v
     if(t<0||t>s.length||Math.abs(d)<3.39||Math.abs(d)>6.27)continue
     if(d<0&&(Math.abs(z-866.4)<4.12||Math.abs(z-732.7)<4.12))return 0
     return .093
   }
   return 0
 }
}
