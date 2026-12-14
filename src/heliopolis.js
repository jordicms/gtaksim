import {Batch,box,tube,ball,contactPatch,label} from './art.js'
import {bassot,solids,startBassot,endBassot,bay,junction,stopZ,beachZ} from './bassot.js'
import {lineX,random} from './geo.js'
import {endRatlla,inRatlla,cycleAt,ratllaSolids,square,pavement} from './ratlla.js'
import {ratlla} from './ratllaView.js'

// Local chainage follows the CV-1502 centre line. Positive offsets face the sea.
export const endPromenade=endRatlla
const access=z=>junction(z)||[2846.7,2964.6,3077.5,3201.4].some(t=>Math.abs(t-z)<4.4)
export const inPromenade=(x,z)=>z<=endBassot?z>=2805.5&&Math.abs(x-185.2-.627*(z-2987.34))<16:inRatlla(x,z)
const avenue=id=>id===55378185||id===664892697
export const isPromenade=(id,a,b)=>avenue(id)&&Math.min(a[1],b[1])>=2805.5&&Math.max(a[1],b[1])<=endPromenade
export const isCoastCrossing=(x,z,a)=>inPromenade(x,z)&&z<=endPromenade&&
 (z<=endBassot?Math.abs(a+.56)<.2:a<0&&a>-.84)
export function crossSection(map){
 const axis=map.roads.filter(r=>avenue(r.id)).flatMap(r=>r.p).sort((a,b)=>a[1]-b[1])
 const x=z=>lineX(axis,z)
 return (z,d=0)=>{
  const span=z<=endBassot?2:7.5
  const lo=z-span,hi=Math.min(endPromenade,z+span)
  const a=Math.atan2(x(hi)-x(lo),hi-lo)
  return [x(z)+Math.cos(a)*d,z-Math.sin(a)*d,a]
 }
}
// Street-level reference at Mohino, November 2024. The same spans drive
// the meshes and collision shapes. Gates beyond the junction are estimates.
export function mohinoFrontage(){
 const runs=[]
 for(let a=3142;a<startBassot;a+=2.5){
   const b=Math.min(a+2.5,startBassot),z=(a+b)*.5
   if(access(z)||[3163,3248,3309,3365].some(t=>Math.abs(t-z)<2.1))continue
   runs.push({a,b,z})
 }
 return runs
}
const crossings=map=>map.crossings.filter(p=>isCoastCrossing(...p)).map(p=>p[1])
export function coastCrossings(map){
 const at=crossSection(map)
 return crossings(map).filter(z=>z>=startBassot).sort((a,b)=>a-b).map(z=>{
   const [x,,rot]=at(z)
   return {z,p:[x,z],a:-rot,coast:true,far:z>endBassot?cycleAt(z)+2.3:6.65}
 })
}
function* sections(crosses){
 for(let t=2805.5;t<endBassot;t+=1.5){
  const end=Math.min(t+1.5,endBassot),z=(t+end)*.5
  yield {t,end,z,near:crosses.some(v=>Math.abs(v-z)<1.9)}
 }
}
export function promenadeGround(map,obstacles,parked=[]){
 const at=crossSection(map)
 for(const {a,b} of mohinoFrontage()){
   const p=[[a,-6.22],[a,-5.94],[b,-5.94],[b,-6.22]].map(([z,d])=>at(z,d).slice(0,2))
   obstacles.push({p,mohino:true})
 }
 const crosses=crossings(map)
 solids(at,obstacles,sections(crosses))
 ratllaSolids(at,obstacles,parked,crosses)
 const rows=square(at),plaza=[...rows.map(r=>r[0]),...rows.reverse().map(r=>r[3])]
 return ([x,z])=>{
   if(z>endBassot+8)return pavement(at,plaza,crosses,x,z)
   const [u,,angle]=at(z)
   const d=(x-u)*Math.cos(angle)
   const t=z+d*Math.sin(angle),shift=bay(t)
   if(t>endBassot)return pavement(at,plaza,crosses,x,z)
   if(d< -3.88&&d> -6.1&&!access(t))return .11
   if(d>2.27+1.86*shift&&d<12.15)return d<4.8+3.99*shift?.105:.125
   return 0
 }
}
export function heliopolis({scene,map,height,lights,palm,pine,plants,props,paving,asphalt,strip,paint,elevated}){
 const at=crossSection(map),rng=random(4311),batch=new Batch(scene,112),shadow=contactPatch()
 const ink='#29393d',stone='#d1b695',white='#ebe9dc',blue='#116495'
 const crosses=crossings(map)
 function place(shape,c,z,d,y,w,h,l,rot=0,rx=0,rz=0){
  const [x,v,a]=at(z,d)
  batch.add(shape,c,x,height(x,v)+y,v,w,h,l,a+rot,rx,rz)
 }
 const b=(...args)=>place(box,...args)
 const pole=(z,d,h,r=.05,c=ink)=>place(tube,c,z,d,h/2,r,h,r)
 const spot=(f,z,d,h)=>{const [x,v]=at(z,d);f(x,v,h)}
 for(const {t,end,z,near} of sections(crosses)){
  const path=(surface,d,w,y,c)=>strip(surface,at(t,d),at(end,d),w,0,y,c,.016)
  path(asphalt,-2.69,2.38,.001,'#ffffff')
  // Shared cross-sections keep the cycle track continuous around the bus bay.
  function band(surface,left,right,y,c){
    const vertex=(t,d)=>{
      const [x,v]=at(t,d(bay(t)))
      return [x,height(x,v)+y,v]
    }
    surface.quad(vertex(t,left),vertex(end,left),vertex(end,right),vertex(t,right),c,(end-t)/6,1)
  }
  const curb=k=>2.28+1.86*k,cycle=k=>2.28+3.99*k,walk=k=>4.8+3.99*k
  if(z>=startBassot-1){
    if(bay(t)||bay(end)){
      band(asphalt,()=>2.12,curb,.003,'#ffffff')
      band(elevated,curb,cycle,.105,'#e3cfb6')
    }
    band(paving,cycle,walk,.105,'#b7b9b1')
    band(elevated,walk,()=>12.22,.125,'#ffffff')
  }else{
    path(paving,3.55,2.55,.105,'#999591')
    path(elevated,8.52,7.44,.125,'#ffffff')
  }
  if(!access(z)){
   path(paving,-4.98,2.2,.11,'#e1cfc3')
   b('#d5cabe',z,-3.91,.016,.18,.196,1.8)
   if(!near&&Math.round(t/1.5)%2)b(white,z,-1.92,.025,.11,.015,1.22)
  }
  if(z>startBassot){
    for(const edge of [curb,walk])band(paving,k=>edge(k)-.089,k=>edge(k)+.089,.134,'#c69674')
  }else for(const d of [2.28,4.81])b('#bb866e',z,d,.015,.19,.207,1.8)
  if(z>3142&&near&&z<startBassot){
    b('#ba715d',z,-4.51,.121,.94,.021,1.8)
    b('#c17c67',z,5.32,.132,.88,.021,1.8)
  }
  if(!near){
   if(!bay(z))for(const d of [1.71,2.03])path(paint,d,.092,.019,white)
   b(stone,z,12.06,.22,.38,.73,1.82)
   b('#e5d4b8',z,12.06,.596,.48,.082,1.81)
  }
  if(!bay(z)&&Math.round(t/1.5)%7===0){
   b(ink,z,1.85,.034,.36,.027,.69)
   for(let i=-3;i<=3;i++)b('#84908e',z+i*.071,1.85,.052,.34,.015,.039)
  }
 }
 function crossingSign(z,off){
  pole(z+1.9,off,2.91)
  b(blue,z+1.9,off,2.62,.76,.76,.07)
  for(let i=0;i<10;i++)b(white,z+1.94,off,2.36+i*.055,.64-i*.061,.058,.02)
  place(ball,ink,z+1.96,off,2.66,.047,.048,.025)
  for(const s of [-1,1]){
   b(ink,z+1.97,off+.059*s,2.46,.036,.16,.026,0,0,s*.65)
   b(ink,z+1.97,off+.055*s,2.57,.034,.14,.026,0,0,s*1.03)
  }
  b(ink,z+1.97,off,2.57,.064,.149,.025)
 }
 for(const z of crosses){
  if(z>endBassot){
    crossingSign(z,cycleAt(z+1.9)+1.4)
    continue
  }
  if(z>=startBassot){
    b('#bb705d',z,-4.51,.121,.94,.021,3.55)
    b('#c17c67',z,5.32,.132,.88,.021,3.55)
  }
  if(Math.abs(z-beachZ)<.1)b('#a15a4e',z,-.8,.028,5.98,.016,3.78)
  for(let i=0;i<11;i++)b(white,z,-3.31+i*.756,i<8?.043:.134,.405,.016,3.2)
  crossingSign(z,4.95)
 }
 for(let z=2811;z<endBassot-2;z+=13.35){
  if(crosses.some(v=>Math.abs(v-z)<(z>startBassot?4.6:2.4))||Math.abs(z-3102)<4||Math.abs(z-stopZ)<11||Math.abs(z-beachZ)<8)continue
  for(const s of [-1,1])pole(z+s*.27,2.32,.56,.035)
  b(ink,z,2.32,.56,.07,.07,.72)
  const d=10.72
  place(shadow,0xffffff,z,d,.153,4,1,4)
  b('#967c59',z,d,.129,1.49,.045,1.49)
  if(z<2988&&z>2895||z>3142&&Math.round(z/13.35)%3===0||rng()<.28)spot(pine,z,d,6.6+rng()*1.7)
  else spot(palm,z,d,6+rng()*3)
  if(z>2880&&z<3100)spot(palm,z+5.25,15+rng()*4,5.1+rng()*3)
  if(rng()<.54){
    place(props.Banco,0xffffff,z+2,10.48,.13,1,1,1,Math.PI/2)
    place(props.Papelera,0xffffff,z+3.45,10.64,.13,1,1,1)
  }
 }
 for(let z=2812;z<endBassot-2;z+=25){
  if(Math.abs(z-stopZ)<14||crosses.some(v=>z>startBassot&&Math.abs(v-z)<3.15))continue
  const d=5.28
  pole(z,d,4.56,.061);pole(z,d,.63,.123)
  for(let j=0;j<10;j++){
   const a=(j+.5)*Math.PI/10
   b(ink,z,d+.58*(1-Math.cos(a)),4.56+.58*Math.sin(a),.204,.083,.086,0,0,Math.PI/2-a)
  }
  place(ball,'#fff6d5',z,d+1.16,4.34,.173,.241,.173)
  place(tube,ink,z,d+1.16,4.53,.32,.11,.32)
  const [x,v]=at(z,d+1.16);lights.push([x,height(x,v)+4.34,v])
 }
 // Distinct enclosures on the inland side. Keep the two side street mouths open.
 for(let z=2884;z<3137;z+=1){
  if(access(z)||Math.abs(z-3006)<1.75||Math.abs(z-3042)<1.9)continue
  const d=-6.08
  if(z<2964){
   b('#e5e2d9',z,d,.95,.12,2.2,1.2)
   for(let i=0;i<6;i++)b('#c8c8c3',z+i/6-.42,d+.071,.96,.04,2.17,.029)
   b('#b5b6b1',z,d,2.08,.18,.094,1.22)
   continue
  }
  const lattice=z>=3000&&z<3039||z>3077,metal=z>=3039&&z<3077
  b(z>3077?'#ae6346':lattice?'#ebe4d7':stone,z,d,.404,.31,1,1.22)
  b('#e6d3bd',z,d,.959,.36,.113,1.2)
  if(z%3===0)b(white,z,d,1,.36,2.1,.29)
  if(lattice){
   const c=z>3077?white:'#bd7757'
   for(let i=0;i<5;i++)b(c,z,d,1.01+i*.209,.14,.065,1.22)
   for(let i=0;i<5;i++)b(c,z+i*.2-.4,d,1.44,.14,.82,.057)
   place(plants.Seto,'#91a36c',z,d-.64,1.74,1.08,1.03,1.17)
  }else if(metal){
   for(let i=0;i<9;i++)b(ink,z+i/9-.44,d,1.45,.12,1.55,.097)
  }else{
   for(let i=0;i<7;i++)b(i%2?'#914933':'#a45636',z,d,1.08+i*.143,.12,.124,1.2)
   b('#a75634',z,d,2.08,.48,.14,1.21)
  }
  if(z%9===1)spot(pine,z,-8.25,6+rng()*3)
 }
 // White slats, warm masonry, planting and a clear mouth at Avinguda de Mohino.
 for(const {a,b:end,z} of mohinoFrontage()){
   const d=-6.08,len=(end-a)*1.181
   const c=z<3250?'#eadfcf':'#e0dbca'
   b('#a58770',z,d,.14,.26,.61,len)
   b('#cdb69e',z,d,.43,.31,.076,len)
   b(c,z,d,.96,.095,1.05,len)
   for(let j=0;j<9;j++)b('#faf6ed',z,d+.065,.5+j*.119,.071,.074,len)
   b('#b5977b',a,d,.66,.29,1.68,.22)
   b('#eee2ce',a,d,1.53,.34,.11,.31)
   b('#7b934b',z,-9.41,-.162,6.49,.18,len)
   if(z<3200||z>3250)place(plants.Seto,'#83984d',z,-6.89,1.1,1.06,1.13,2.1)
   if(Math.floor(a-3142)%20===0)spot(palm,z,-10.51,7.8+1.4*Math.sin(z))
 }
 // Drinking fountain from the mapped feature next to the crossing.
 const feature=map.features.find(([k,p])=>k==='drinking_water'&&Math.abs(p[0]-333.5)<.2&&Math.abs(p[1]-3209.2)<.2)
 if(feature){
   const [x,z]=feature[1],y=height(x,z)
   batch.block(ink,x,y+.55,z,.31,.9,.29)
   batch.add(tube,'#a4b6b7',x,y+1,z,.23,.09,.23)
   batch.add(tube,'#68797e',x,y+1.08,z-.14,.027,.17,.027)
 }
 const z=3102.9
 for(const s of [-1,1])pole(z+1.62*s,6.97,2.48,.083,blue)
 for(let j=-4;j<=4;j++)b(white,z,6.53+j*.185,2.67-j*j*.016,.21,.091,4.58,0,0,-.17*j)
 b(blue,z,7.01,1.37,.13,1.26,3.94)
 b(white,z,6.51,.59,.56,.121,3.34)
 for(let j=0;j<10;j++)b(j%2?white:blue,3092+j*.197,9.3,1.23,1.8,2.45,.24)
 b(white,3092.9,9.3,2.56,2.21,.19,2.62)
 const [x,v,a]=at(3092.9,8.38)
 label(scene,'Benicàssim  ·  Platges',x,height(x,v)+2.12,v,a-Math.PI/2,2.2,.39,blue)
 const view={scene,at,height,place,pole,spot,palm,pine,plants,props,lights}
 bassot(view)
 ratlla({...view,batch,shadow,asphalt,paving,elevated,paint,map,crosses})
 batch.flush()
}

// Upward-facing road mesh for the Mohino trials, in metres relative to the
// start. Small bevels at the kerbs avoid cracks between adjacent surfaces.
export function roadMesh(map,height,start){
 const at=crossSection(map),points=[],indices=[]
 const sections=[[-42,0],[-6.14,0],[-6.08,.11],[-3.88,.11],[-3.82,0],
   [0,0],[2.22,0],[2.28,.105],[4.77,.105],[4.82,.125],[12.15,.125],[12.22,0],[42,0]]
 const n=sections.length,rows=[]
 for(let z=3130;z<=3410;z+=4)rows.push(z)
 for(const edge of [3201.4-4.4,3201.4+4.4])rows.push(edge-.12,edge+.12)
 for(const z of rows.sort((a,b)=>a-b)){
   const row=points.length/3
   for(const [d,dy] of sections){
     const [x,t]=at(z,d)
     const lift=d<0&&access(z)?0:dy
     points.push(x-start[0],height(x,t)+lift,t-start[1])
   }
   if(row)for(let k=row;k<row+n-1;k++)indices.push(k-n,k,k+1,k-n,k+1,k+1-n)
 }
 return {vertices:new Float32Array(points),indices:new Uint32Array(indices)}
}
