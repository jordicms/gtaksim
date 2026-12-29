import {betweenRocas,betweenVistamar} from './estates.js'
import {Batch,box,seto,tube,ball,contactPatch,label} from './art.js'
import {bassot,solids,startBassot,endBassot,bay,junction,stopZ,beachZ} from './bassot.js'
import {lineX,random} from './geo.js'
import {footprint,endRatlla,inRatlla,cycleAt,ratllaSolids,square,pavement} from './ratlla.js'
import {ratlla} from './ratllaView.js'
import {crossingSign,acero,chapa} from './coastProps.js'

// Árboles del paseo y de la arena, sacados de la vista aérea: [Z, separación].
// Eucaliptos en grupos, datileras en la franja que parte acera y carril bici, y
// palmeras bajas detrás del murete. Las alturas son estimadas.
export const eucaliptos=[[2855,9.6],[2877,10.8],[2886,10.7],[2907,8.9],[2982,7],[2986,10.5],[3064,6.4],[3066,10],[3075,8.2],[3082,9.8],[3153.6,6.6],[3154,10.8],[3167,7.1],[3169,10.8],
 [3229,6.4],[3232,10.1],[3239,8.5],[3351,6.6],[3353,10.8],[3363,6.6],[3365,10.8],[3371,8.1],[3378,10.8],[3436,10.8],[3442,8.7],[3459,8.2],[3512,7],[3521,8.1],[3533,7.6],[3540,10.6],[3546,8.7],[3577,10.8],[3581,10],
 [3701.5,8.6],[3707.5,-5.75],[3713.5,-5.75],[3722.5,-5.75],[3747.5,9.4],[3755.5,9.6],[3895,8.8],[3906.5,7.6],[3914.5,8],[4115.5,8.2],[4233.5,-5.75],[4242,-5.75],[4262,-5.75],[4269.5,8.6],[4277,8.2]]
export const datileras=[2867,2897,2917,2948,2995,3006,3017,3034,3042,3090,3117,3129,3158,3179,3186,3242,3253,3273,3279,3286,3297,3308,3315,3387,3568,3600,3604,3610,3616,3626,
 3684.5,3691.5,3763.5,3809,3814.5,3819.5,3825,3842,3848,3859.5,3865,3881.5,3986,3991.5,3996.5,4012.5,4033,4039,4051,4056.5,4126,4133,4147,4160.5,4174,4181,4188.5,4195,4202,4208.5,4216,4223,4231,4244.5,4250,4257]
// Copas redondas y bajas, a los dos lados: [Z, separación, altura].
export const redondos=[[3711,6.6,3.4],[3717,6.6,4.2],[3734,6.9,3.2],[3832,6.8,4.4],[3837.5,6.8,4.6],[3936,7,4],[3982,8.6,5.2],[4046,7.2,3],[4065,7.2,3.8],[4139,8,6],[4152,7.4,4.8],[4168,7.4,4.8],
 [3857,-5.75,4.6],[3865,-5.75,4.6],[3873.5,-5.75,3.6],[3882,-5.75,4.8],[3980.5,-5.75,4],[3984.5,-5.75,4],[3991.5,-5.75,4.6],[4137,-5.75,4.4],[4147,-5.75,4.8],[4160,-5.75,4.6],
 [4196,-5.75,4],[4201,-5.75,4.6],[4208.5,-5.75,4.6],[4215.5,-5.75,4.8],[4222,-5.75,4.8],[4251,-5.75,3.8]]
export const deArena=[[2827,20.6],[2828,24.9],[2832,22.3],[2836,20.6],[2985,21.4],[2991,23.6],[2992,14.9],[2999,21.3],[3010,17.9],[3014,14.2],[3017,25],[3020,22.1],[3024,14.2],[3033,16.4],[3037,24.6],[3046,17.5],[3046,25.6],
 [3061,24.3],[3065,27.8],[3091,17.5],[3104,19.7],[3115,19.5],[3162,18.8],[3167,14.5],[3182,17.1],[3188,16.3],[3195,15.5],[3204,15.5],[3236,17.8],[3245,16.7],[3289,17.7],[3295,16],[3610,15.8],[3616,17.1],[4174.5,14.9],[4181.5,16.4],[4228,15],[4228.6,18]]

// Local chainage follows the CV-1502 centre line. Positive offsets face the sea.
export const endPromenade=endRatlla
export const access=z=>junction(z)||[2846.7,2964.6,3077.5,3201.4].some(t=>Math.abs(t-z)<4.4)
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
   if(z>3256&&z<3301||betweenVistamar(z)||access(z)||[3163,3248,3291,3309,3365].some(t=>Math.abs(t-z)<2.1))continue
   runs.push({a,b,z})
 }
 return runs
}
// Coches en fila del lado de tierra, vistos desde la calle en noviembre de 2024.
// Los huecos son los cruces, las puertas y los dos tramos con el bordillo libre;
// qué plazas están ocupadas es estimado. En Z 3514 deja su coche quien llega al Bassot.
const puertas=[2877,3006,3042,3106.5,3163,3248,3278.7,3291,3309,3336.6,3365,3465,3506,3514,3552,3589,3626,3652]
export function* plazas(crosses){
 for(let z=2856,i=0;z<endBassot-3;i++,z+=5.6){
   if([z-2.8,z,z+2.8].some(access)||z>3116&&z<3145||z>3389&&z<3452||
     puertas.some(t=>Math.abs(t-z)<3.9)||crosses.some(t=>Math.abs(t-z)<5.4))continue
   yield {z,d:-2.91,occupied:i%5!==1&&i%3!==2,seed:((i*43+11)%127)/127}
 }
}
export const crossings=map=>map.crossings.filter(p=>isCoastCrossing(...p)).map(p=>p[1])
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
  yield {t,end,z,near:crosses.some(v=>Math.abs(v-z)<1.9)||[3053.1,3077.5].some(v=>Math.abs(v-z)<2.06)}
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
 for(const {z,d,occupied,seed} of plazas(crosses))if(occupied){
   const [x,t,a]=at(z,d)
   parked.push({p:[x,t],a:-a,v:0,parked:true,seed})
   obstacles.push({p:footprint([x,t,a],1.88,4.52),heliopolis:'parking',parked:true})
 }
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
function arboles({at,height,place,batch,props,pine,palm,spot,shadow}){
 const pie=(z,d,w,l)=>{place(shadow,0xffffff,z,d,.153,l,1,l);place(box,'#967c59',z,d,.129,w,.045,w)}
 const palmera=(z,d,h,especie,talla,grueso)=>{
   if(!props.palmeral)return spot(palm,z,d,h)
   const [x,v]=at(z,d);props.palmeral.planta({x,y:height(x,v),z:v,h,especie,talla,grueso,giro:z*1.7,vence:.05*Math.sin(z*3.1)})
 }
 for(const [z,d] of eucaliptos){
   const h=9.6+2.2*Math.sin(z*1.93),[x,v]=at(z,d)
   pie(z,d,1.9,7)
   if(props.Eucalipto)batch.add(props.Eucalipto,0xffffff,x,height(x,v)+.1,v,h*1.12,h,h*1.12,z*2.3)
   else spot(pine,z,d,h)
 }
 for(const [z,d,h] of redondos){
   const [x,v]=at(z,d);pie(z,d,1.2,3.4)
   if(props.Eucalipto)batch.add(props.Eucalipto,0xffffff,x,height(x,v)+.1,v,h*1.05,h,h*1.05,z*1.9)
   else spot(pine,z,d,h)
 }
 // Desde Pintor Tasio la franja sigue al carril.
 for(const z of datileras){const d=z<endBassot?6.25:cycleAt(z)+1.95;pie(z,d,1.3,4);palmera(z,d,7.6+1.5*Math.sin(z*2.7),'datilera',.95)}
 for(const [z,d] of deArena)palmera(z,d,2.7+.8*Math.sin(z+d*2),'canaria',.62,.2)
}
export function heliopolis({scene,map,height,lights,palm,pine,plants,props,paving,asphalt,strip,paint,elevated,pasa=()=>{}}){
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
   b('#d5cabe',z,-3.91,-.084,.18,.396,1.8)
   if(!near&&Math.round(t/1.5)%2)b(white,z,-1.92,.025,.11,.015,1.22)
  }
  if(z>startBassot){
    band(paving,k=>walk(k)-.089,k=>walk(k)+.089,.134,'#c69674')
    if(near)band(paving,k=>curb(k)-.089,k=>curb(k)+.089,.134,'#c69674')
    else{band(paving,k=>curb(k)-.3,k=>curb(k)+.02,.09,'#c9a78e');band(paving,k=>curb(k)+.02,k=>curb(k)+.42,.2,'#c39a80')}
  }else{
   b('#bb866e',z,4.81,-.085,.19,.407,1.8)
   if(near)b('#bb866e',z,2.28,.015,.19,.207,1.8)
   else{b('#c9a78e',z,2.14,-.01,.32,.2,1.8);b('#c39a80',z,2.5,.05,.4,.3,1.8)}
  }
  if(z>3142&&near&&z<startBassot){
    b('#ba715d',z,-4.51,.121,.94,.021,1.8)
    b('#c17c67',z,5.32,.132,.88,.021,1.8)
  }
  if(!near){
   if(!bay(z))path(paint,1.71,.12,.019,white)
   b(stone,z,12.06,.22,.38,.73,1.82)
   b('#e5d4b8',z,12.06,.596,.48,.082,1.81)
  }
  if(!bay(z)&&Math.round(t/1.5)%7===0){
   b(ink,z,1.85,.034,.36,.027,.69)
   for(let i=-3;i<=3;i++)b('#84908e',z+i*.071,1.85,.052,.34,.015,.039)
  }
 }
 for(const z of crosses){
  if(z>endBassot){
    crossingSign({place,pole},z,cycleAt(z+1.9)+1.4)
    continue
  }
  if(z>=startBassot){
    b('#bb705d',z,-4.51,.121,.94,.021,3.55)
    b('#c17c67',z,5.32,.132,.88,.021,3.55)
  }
  if(Math.abs(z-beachZ)<.1)b('#a15a4e',z,-.8,.028,5.98,.016,3.78)
  for(let i=0;i<11;i++)b(white,z,-3.31+i*.756,i>7?.134:Math.abs(z-beachZ)<.1?.043:.024,.405,.016,3.2)
  crossingSign({place,pole},z,4.95)
 }
 for(let z=2811;z<endBassot-2;z+=13.35){
  if([3053.1,3077.5,3097.7,3519.6].some(v=>Math.abs(z-v)<4.1)||crosses.some(v=>Math.abs(v-z)<(z>startBassot?4.6:2.4))||Math.abs(z-3102)<4||Math.abs(z-stopZ)<11||Math.abs(z-beachZ)<8)continue
  for(const s of [-1,1])pole(z+s*.27,2.32,.56,.035)
  b(ink,z,2.32,.56,.07,.07,.72)
  const d=10.72
  // Aquí iba un árbol cada 13 m; los de verdad se plantan abajo.
  pasa(z<2988&&z>2895||z>3142&&Math.round(z/13.35)%3===0||rng()<.28?2:28);rng()
  if(z>2880&&z<3100){rng();rng()} // Keep the remaining tree sequence stable.
  if(rng()<.54){
    place(props.Banco,acero,z+2,10.48,.13,1,1,1,Math.PI/2)
    place(props.Papelera,chapa,z+3.45,10.64,.13,1,1,1)
  }
 }
 arboles({at,height,place,batch,props,pine,palm,spot,shadow})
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
 for(const {z} of plazas(crosses))b(white,z-2.8,-2.87,.025,1.9,.014,.11)
 // Distinct enclosures on the inland side. Keep the two side street mouths open.
 for(let z=2884;z<3137;z+=1){
  if(access(z)||Math.abs(z-3006)<1.75||Math.abs(z-3042)<1.9)continue
  const d=-6.08
  // The restaurant opens onto the pavement between the white screens.
  if(z>=2909&&z<=2956||z>=3019&&z<=3026||betweenRocas(z))continue
  if(z<2964){
   b('#e5e2d9',z,d,.95,.12,2.2,1.2)
   for(let i=0;i<6;i++)b('#c8c8c3',z+i/6-.42,d+.071,.96,.04,2.17,.029)
   b('#b5b6b1',z,d,2.08,.18,.094,1.22)
   continue
  }
  if(z>=3000&&z<3039){
   b('#ece7da',z,d,.3,.26,.8,1.22)
   place(seto,'#64854c',z,d-.3,1.35,.7,1.4,1.22)
   if(z%9===1)spot(pine,z,-8.25,6+rng()*3)
   continue
  }
  const lattice=z>3077,metal=z>=3039&&z<3077
  b(lattice?'#ae6346':stone,z,d,.304,.31,1.2,1.22)
  b('#e6d3bd',z,d,.959,.36,.113,1.2)
  if(z%3===0)b(white,z,d,1,.36,2.1,.29)
  if(lattice){
   for(let i=0;i<5;i++)b(white,z,d,1.01+i*.209,.14,.065,1.22)
   for(let i=0;i<5;i++)b(white,z+i*.2-.4,d,1.44,.14,.82,.057)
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
   if(z<3163){
     // Tapia blanca lisa pasada la puerta del 206.
     b('#efece2',z,d,.84,.26,1.68,len);b(white,z,d,1.71,.32,.08,len)
   }else if(z>3301&&z<3311){
     b('#efece2',z,d,.3,.26,.8,len);place(seto,'#64854c',z,d-.3,1.35,.7,1.4,len)
   }else{
   b('#a58770',z,d,.14,.26,.61,len)
   b('#cdb69e',z,d,.43,.31,.076,len)
   b(c,z,d,.96,.095,1.05,len)
   for(let j=0;j<9;j++)b('#faf6ed',z,d+.065,.5+j*.119,.071,.074,len)
   b('#b5977b',a,d,.66,.29,1.68,.22)
   b('#eee2ce',a,d,1.53,.34,.11,.31)
   }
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
 const view={scene,at,height,place,pole,spot,palm,pine,plants,props,lights,pasa}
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
