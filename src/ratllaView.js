import {vestir,vestirSitio} from './costa/playa.js'
import {box,tube,ball} from './art.js'
import {streetFrame,curvedLight,waterTap,archedShelter,busPaint,acero,chapa} from './coastProps.js'
import {dist,random} from './geo.js'
import {endBassot} from './bassot.js'
import {blocks,cycleAt,curbAt,stopBay,inlandCurb,bays,fences,streets,sideRoad,parada,fountains,square} from './ratlla.js'
import {beach,roundabout} from './senillar.js'

const white='#fbf5e5',iron='#2c3f41',blue='#18558e',sand='#d6b898',yellow='#ffd24e'
const cycleLeft=t=>cycleAt(t)-1.2,cycleRight=t=>cycleAt(t)+1.2
const atHeight=(height,[x,z],h)=>[x,height(x,z)+h,z]
function ground({at,height,crosses,asphalt,paving,elevated,paint,batch,place}){
 const b=(...args)=>place(box,...args)
 // All ribbons share row vertices. Constant-width quads would leave
 // triangles of bare ground where the cycle track skirts the shelter.
 for(const {a,b:end,z,near,side,wall} of blocks(crosses)){
   const band=(layer,left,right,h,c)=>{
     const v=(t,d)=>atHeight(height,at(t,typeof d==='number'?d:d(t)),h)
     layer.quad(v(a,left),v(end,left),v(end,right),v(a,right),c,(end-a)/6,1)
   }
   function curb(side,h){
     const vertex=(t,y)=>atHeight(height,at(t,side(t)),y)
     paving.quad(vertex(a,-.045),vertex(end,-.045),vertex(end,h),vertex(a,h),'#c6af92')
   }
   band(asphalt,inlandCurb,-1.7,.002,'#fefefe')
   band(asphalt,1.86,curbAt,.003,'#ffffff')
   if(!side){
     const h=near?.035:.11
     band(paving,-6.32,near?-5.23:inlandCurb,.11,'#e0cbbb')
     if(near)band(paving,-5.23,inlandCurb,h,'#c27960')
     band(paving,t=>inlandCurb(t)-.18,inlandCurb,h+.009,near?'#a5644f':'#e8dccb')
     curb(inlandCurb,h+.009)
     if(!near&&!stopBay(z)&&Math.floor(z/2)%2)band(paint,-2.14,-2.025,.023,white)
   }
   curb(near?curbAt:t=>curbAt(t)-.3,near?.119:.09)
   if(!near)curb(t=>curbAt(t)+.02,.2)
   band(paving,curbAt,cycleLeft,.105,near?'#c57b61':'#d7c8ae')
   band(paving,cycleLeft,cycleRight,.105,'#b76750')
   band(elevated,cycleRight,12.32,.125,'#ffffff')
   band(paving,t=>cycleRight(t)-.07,t=>cycleRight(t)+.05,.132,'#f0cfab')
   if(near)band(paving,t=>curbAt(t)-.09,t=>curbAt(t)+.09,.12,'#e1ceb8')
   else{band(paving,t=>curbAt(t)-.3,t=>curbAt(t)+.02,.09,'#c9a78e');band(paving,t=>curbAt(t)+.02,t=>curbAt(t)+.42,.2,'#c39a80')}
   if(!near){
     if(!stopBay(z))band(paint,1.68,1.8,.024,white)
     if(Math.floor(z/2)%2===0)band(paint,t=>cycleAt(t)-.04,t=>cycleAt(t)+.04,.126,white)
   }else band(paving,cycleRight,t=>cycleRight(t)+.83,.142,'#c37960')
   // Connect the ends of the wall along a chord, including the inside
   // of the bend. The same normal offsets form the collision polygon.
   if(wall){
     const u=at(a,12.2),v=at(end,12.2)
     const x=(u[0]+v[0])/2,t=(u[1]+v[1])/2,y=height(x,t)
     const rot=Math.atan2(v[0]-u[0],v[1]-u[1]),l=dist(u,v)+.014
     batch.block(sand,x,y+.226,t,.36,.71,l,rot)
     batch.block('#f2dfbf',x,y+.6,t,.46,.089,l,rot)
   }
 }
 const rows=square(at)
 for(let i=1;i<rows.length;i++)for(let j=0;j<3;j++){
   const p=(r,k)=>atHeight(height,rows[r][k],.125)
   if(j===1){
     paving.quad(p(i-1,j),p(i,j),p(i,j+1),p(i-1,j+1),'#b76750')
     const mid=(r,o)=>atHeight(height,[rows[r][1][0]+1.2+o,rows[r][1][1]],.145)
     if(i%2===0)paint.quad(mid(i-1,-.04),mid(i,-.04),mid(i,.04),mid(i-1,.04),white)
   }else elevated.quad(p(i-1,j),p(i,j),p(i,j+1),p(i-1,j+1),'#ffffff')
 }
 for(const {z,d} of bays(crosses)){
   const t=z-2.51*Math.cos(at(z)[2])
   b(white,t,d,.027,2.07,.014,.105)
   for(const k of [-1,1])b(white,t,d+k*.99,.027,.093,.014,.58)
 }
 for(const z of crosses)if(z>endBassot){
   const far=cycleRight(z),red=z===3798.9||z===4090
   if(red)b('#ad584a',z,-.95,.031,6.43,.014,3.8)
   for(let d=-3.86;d<far-.12;d+=.748){
     const high=d>curbAt(z)-.16
     b(white,z,d,high?.138:.052,.41,.018,3.27)
   }
   for(const d of [-4.78,far+.45]){
     for(let i=-6;i<=6;i++)b('#dc906a',z+.224*i*Math.cos(at(z)[2]),d,d<0?.054:.159,.59,.018,.064)
   }
 }
}
function furnishings(view){
 const {at,height,place,spot,pine,palm,pole,plants,props,lights,shadow,crosses,sign,pasa=()=>{}}=view
 const rng=random(292),b=(...args)=>place(box,...args)
 for(const {a,b:end,z,style} of fences()){
   const len=dist(at(a,-6.29),at(end,-6.29))+.035,d=-6.29
   if(style==='malla'||style==='muro'){
     const alto=style==='muro'?1.2:.82
     b('#eeeae0',z,d,alto/2-.05,.24,alto+.1,len);b(white,z,d,alto+.02,.3,.08,len)
     if(style==='malla'){
       b('#3f5a49',z,d,1.13,.05,.54,len);b(white,z,d,1.44,.12,.08,len);b(white,a,d,1,.26,1.02,.2)
     }
     place(plants.Seto,'#99b368',z,d-.97,1+rng()*.52,1.5,1.4+rng()*.65,len*.89)
     if(rng()<.13){pasa(2);rng()}
     continue
   }
   const brick=style==='brick',rail=style==='rail'
   b(brick?'#a85e42':'#e8d9c1',z,d,.332,.26,.88,len)
   b(white,z,d,.79,.34,.1,len)
   b(brick?'#bf765a':white,a,d,.91,.33,1.99,.23)
   b('#e3d3b7',a,d,1.95,.4,.12,.32)
   if(style==='white'){
     for(let j=0;j<8;j++){
       const t=a+(j+.5)*(end-a)/8
       place(tube,white,t,d,1.137,.052,.57,.052)
       place(ball,'#ebdfce',t,d,1.04,.096,.167,.096)
     }
     b(white,z,d,1.448,.262,.13,len)
   }else if(rail){
     for(const y of [.91,1.83])b('#718586',z,d,y,.062,.054,len)
     for(let i=1;i<=9;i++)b('#657879',a+i*(end-a)/10,d,1.37,.054,.927,.038)
   }else{
     for(let i=0;i<6;i++)b(brick?'#ede7d7':'#79543f',z,d,.942+i*.159,.12,.12,len)
   }
   place(plants.Seto,brick?'#879e56':'#99b368',z,d-.97,1+rng()*.52,1.5,1.4+rng()*.65,len*.89)
   if(rng()<.13)spot(pine,z,-9,6.3+rng()*2.2)
 }
 for(const [z,name] of streets){
   pole(z+5.68,-4.56,3.32,.055,'#b3b0a7')
   sign(name,z+5.75,-4.56,3.02,1.89,.365)
   for(const k of [-1,1])for(const d of [-5.98,-4.49])place(props.Bolardo,'#536265',z+5.23*k,d,.12,.089,.71,.089)
 }
 for(let z=3686,i=0;z<4273;z+=11.18,i++){
   if(crosses.some(t=>Math.abs(t-z)<4.25)||Math.abs(z-parada)<13)continue
   const d=10.62
   // Los árboles están en src/heliopolis.js, en su sitio. El sorteo se gasta igual.
   pasa(z>4036&&z<4125||i%11===7?2:28);rng()
   if(i%2===0){
     place(props.Banco,acero,z+2.01,d,.136,1,1,1,Math.PI/2)
     place(props.Papelera,chapa,z+3.46,d+.14,.129,1,1,1)
   }
 }
 for(let z=3688;z<4272;z+=22.36){
   if(crosses.some(t=>Math.abs(t-z)<3.15)||Math.abs(z-parada)<16)continue
   const d=cycleRight(z)+.27
   curvedLight(view,z,d)
   if(sideRoad(z+5)||Math.abs(z+5-3949)<13)continue
   pole(z+5,-4.51,6.63,.068,'#a2a9a7')
   b(iron,z+5,-4.13,6.58,.88,.14,.365)
   const [x,t]=at(z+5,-3.93)
   lights.push([x,height(x,t)+6.5,t])
 }
 for(const [z,d] of fountains)waterTap(view,z,d)
}

function shelter(view){
 const {place,at}=view
 archedShelter(view,at(parada,5.43),'La Curva')
 for(let j=0;j<7;j++)for(const k of [-1,1]){
   place(box,yellow,3952+j*2.14+k*.535,2.855,.032,.096,.018,2.18,-k*.96)
 }
 busPaint(view,3965.9)
}
export function ratlla(view){
 const frame=streetFrame(view)
 ground(frame)
 furnishings(frame)
 shelter(frame)
 beach({...frame,local:vestir(frame.local),place:vestirSitio(frame.place)})
 roundabout(frame)
}
