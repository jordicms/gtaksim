import {BufferGeometry,Float32BufferAttribute} from 'three'
import {gable} from './art.js'
import {kit,ink,white,wood} from './hotelGardens.js'
import {villas,villaEdge,verge} from './ferrocarril.js'
import {lineX,random} from './geo.js'
import {pasajes} from './parcelasE/norte/pasajes.js'

const iron='#47494a',clay='#b26242',cream='#faebd2',glass='#38545d',ochre='#de9967'
const sides=[-1,1]

// Pads grow in opposing pairs around an older, thicker stem.
export function pricklyPear({t,o},x,z,y,size){
 t('#718146',x,z,y+.442*size,.081*size,.901*size,.079*size)
 for(const s of sides)for(let i=0;i<5;i++){
   const h=i*.24+.81,v=x+s*(.135+.149*i)*size
   o(i%2?'#7b963e':'#547539',v,z,y+h*size,.212*size,.331*size,.094*size,s*.32,0,-s*.59)
   o('#879d45',v,z+.066,y+(h+.31)*size,.148*size,.256*size,.062*size,-s*.42,0,s*.14)
   if(i%2)o('#bb4c32',v,z+.066,y+(h+.556)*size,.045*size,.059*size,.049*size)
 }
}

function chalet(view,{p,width:w,depth:d},south){
 const {b,t,seto,floor,q,y0}=kit(view,p),frente=b,body=south?'#dda277':'#efb487'
 const y=5.986,rise=1.437,run=w/2+.55,l=Math.hypot(run,rise),a=Math.atan2(rise,run)
 // All elevations start from the same datum. A deeper base follows the
 // falling terrain without changing the level of the window sills.
 b(body,0,-d*.5,2.471,w,7.012,d)
 b('#bb835c',0,-d*.5,-.211,w+.088,1.398,d+.109)
 for(const z of [-d-.055,.001])view.local(p,gable,body,0,z,y-.018,w,rise,1.1)
 for(const s of sides){
   const u=s*run*.5
   b('#805542',u,-d*.5,y+rise*.5,l+.033,.198,d+1.16,0,0,-s*a)
   b(cream,u,.536,y+rise*.5-.056,l+.093,.165,.135,0,0,-s*a)
   for(let j=0;j<15;j++){
     const v=(j+.5)/15
     b(['#b65c39','#be6444','#c66e4c'][(j+(s<0?2:0))%3],s*v*run,-d*.5,y+rise*(1-v)+.122,l/14.24,.097,d+1.313,0,0,-s*a)
   }
   for(let j=0;j<36;j++){
     const z=.59-(d+1.18)*j/35
     t('#d7845d',u,z,y+rise*.5+.147,.061,l+.053,.061,0,0,s*(Math.PI/2-a))
   }
   b(cream,s*(run-.031),-d*.5,y-.018,.088,.214,d+1.36)
 }
 t('#b35535',0,-d*.5,y+rise+.149,.14,d+1.47,.14,0,Math.PI/2)
 b(body,w*.187,-d*.738,y+rise-.19,.897,2.41,.76)
 b(cream,w*.187,-d*.738,y+rise+.949,.955,.122,.81)
 b(clay,w*.187,-d*.738,y+rise+1.051,1.016,.098,.863)
 // Rear wing and its terrace.
 b(body,0,-d-1.947,.821,w-.29,3.951,4.027)
 b(cream,0,-d-1.947,2.787,w-.115,.22,4.151)
 function window(x,h,width,height,open=true,b=frente){
   b(cream,x,.026,h,width+.258,height+.241,.114)
   b(ink,x,.117,h,width+.032,height+.096,.101)
   b(glass,x,.177,h,width-.074,height-.02,.046)
   b(white,x,.202,h,.051,height,.056)
   b(white,x,.219,h-height*.5-.074,width+.371,.11,.407)
   for(const s of sides){
     const u=x+s*(open?width*.768:width*.25)
     b(white,u,.243,h,width*.498,height+.013,.084)
     for(let i=0;i<11;i++)b('#d7d4be',u,.29,h+(i-5)*height*.078,width*.424,.036,.035,0,.33)
   }
   if(!open)return
   for(let j=0;j<8;j++)b(iron,x+(j/7-.5)*width,.307,h-.022,.022,height+.064,.03)
   for(const v of [-.25,.25])b(iron,x,.313,h+height*v,width+.05,.028,.03)
 }
 window(-w*.227,4.616,1.439,1.652,!south)
 window(w*.23,4.616,1.276,1.478)
 window(w*.236,1.746,1.208,1.341)
 // The other three walls had no opening. White blinds, as in the cadastral
 // photograph of the group from Matilde Salvador. Their position is estimated.
 for(const [x,z,turn,places] of [[w/2,-d/2,Math.PI/2,[[-d*.24,4.6],[d*.2,4.6],[-d*.24,1.75],[d*.2,1.75]]],
     [-w/2,-d/2,-Math.PI/2,[[-d*.2,4.6],[d*.24,4.6],[-d*.2,1.75],[d*.24,1.75]]],[0,-d,Math.PI,[[-w*.24,4.6],[w*.24,4.6]]]]){
   const cara=kit(view,q(x,z,turn)),dy=y0-cara.y0
   for(const [u,h] of places)window(u,h,1.12,1.18,false,(c,x,z,y,...rest)=>cara.b(c,x,z,y+dy,...rest))
 }
 b(wood,0,.094,1.27,1.223,2.61,.14)
 for(let j=0;j<7;j++)b('#a6714c',-.455+j*.148,.182,1.27,.119,2.363,.045)
 b('#bfad75',.353,.232,1.253,.043,.436,.091)
 // Narrow white garage and open pergola sheltered by the lower eave.
 const g=-w*.291
 b(body,g,.88,1.14,3.08,3.399,2.059)
 b(cream,g,1.983,1.196,2.753,2.546,.089)
 for(let j=0;j<18;j++)b('#d2cdc0',g,2.038,.106+j*.131,2.614,.016,.03)
 b(ochre,g,1.068,2.915,3.32,.224,2.45)
 b(cream,g,1.141,3.062,3.417,.116,2.469)
 const x=w*.234
 for(const s of sides){
   b(wood,x+s*1.74,2.791,1.258,.169,3.611,.168)
   b(cream,x+s*1.74,2.791,.031,.311,.997,.352)
 }
 b(wood,x,2.795,2.976,3.986,.218,.204)
 for(let i=0;i<12;i++)b(i%4?wood:'#ac7650',x-1.793+i*.327,1.531,3.167,.097,.171,3.368)
 for(let j=0;j<5;j++)seto('#51733a',x-1.44+j*.738,2.663,3.144,1.042,.658,.921)
 floor('#c6b7a3',g,4.513,2.824,5.51)
}

function boundary(view,[p,w,kind]){
 const {b,t,o,seto,point,y0}=kit(view,p)
 const y=x=>point(x,0,0)[1]-y0
 if(kind==='link'){
   b('#c8c0b3',0,0,.259,w,.99,.232)
   b('#d4d1cb',0,0,.795,w,.094,.26)
   b('#414349',0,0,1.906,w,.049,.112)
   for(let j=0;j<13;j++)b('#626d75',-.999+j*.167,0,1.346,.082,1.149,.08)
   seto('#cad397',0,-.483,1.208,2.351,2.178,.883)
   return
 }
 if(kind==='fence'){
   const n=Math.ceil(w/2.5),step=w/n
   for(let i=0;i<=n;i++){
     const x=-w/2+i*step
     t('#788182',x,0,y(x)+.746,.038,1.818,.038)
     if(!i)continue
     const u=x-step*.5,angle=Math.atan2(y(x)-y(x-step),step)
     for(const h of [.142,.737,1.577])b('#808985',u,0,y(u)+h,step+.026,.026,.031,0,0,angle)
     for(let j=0;j<5;j++){
       const v=x-(j+.5)*step/5
       b('#949997',v,0,y(v)+.83,.012,1.442,.017)
     }
   }
   return
 }
 if(kind==='gate'||kind==='door'){
   const door=kind==='door'
   for(const s of sides)b('#faf6e9',s*(w*.5-.095),0,1.027,.158,2.349,.15)
   b(iron,0,-.011,1.069,w-.26,2.14,.083)
   for(let i=0;i<19;i++)b(white,0,.046,.071+i*.113,w-.171,.094,.069)
   if(!door)b('#d1cfc7',0,.088,1.07,.049,2.132,.037)
   if(door){
     b(iron,-.501,.099,1.027,.157,.058,.049)
     b(white,.677,0,1.28,.342,2.749,.338)
     b(iron,.677,0,2.72,.321,.103,.313)
     o('#ffebbb',.677,0,2.94,.229,.264,.229)
   }
   return
 }
 const hedge=kind==='hedge',count=Math.ceil(w/1.53),step=w/count
 for(let j=0;j<count;j++){
   const x=(j+.5)*step-w/2,h=y(x)
   b('#ce8d62',x,0,h+.278,step+.009,.889,.239)
   b('#f0d7b6',x,0,h+.739,step+.028,.098,.299)
   if(hedge){
     b('#3b592d',x,-.015,h+1.719,step+.022,1.99,.689)
     seto('#ccdf98',x,-.046,h+2.397,step*1.37,1.272,.916,j%2*.067)
     seto('#afd78c',x,.031,h+1.552,step*1.31,1.791,.934,.09)
   }else{
     for(let k=0;k<8;k++)b(white,x,.026,h+.846+.123*k,step,.088,.084)
     b(cream,x+step/2,0,h+1.201,.196,1.587,.244)
   }
 }
}

// A scatter of low grass in one batch along the former track. The
// footprint follows both paths, with no tuft inside the cycle lane.
function vergeGrass(view){
 const {map,height,batch}=view
 const lane=map.roads.find(r=>r.id===827671953),track=map.roads.find(r=>r.id===878923039)
 if(!lane||!track)return
 const east=lane.p.filter(([,z])=>z>=1228),west=track.p.slice().reverse()
 const rng=random(12903),colors=['#a4a556','#a9a16a','#81944b','#bdaf74','#9f9b4a']
 const geometry=new BufferGeometry(),v=[]
 for(let i=0;i<14;i++){
   const a=i*2.39,x=Math.sin(a)*.318,z=Math.cos(a)*.318
   const h=.578+.485*rng(),size=.101+.197*rng()
   v.push(x-size*z,0,z+size*x,x+size*z,0,z-size*x,x*1.65,h,z*1.65)
 }
 geometry.setAttribute('position',new Float32BufferAttribute(v,3))
 geometry.computeVertexNormals()
 for(let i=0;i<297;i++){
   const z=1232+rng()*188,min=lineX(west,z)+track.w*.5+1.1,max=lineX(east,z)-lane.w*.5-1.11
   if(max<=min)continue
   const x=min+rng()*(max-min),h=.131+rng()*.382
   for(let j=0;j<3;j++){
     const a=x+rng()-.5,b=z+rng()-.5,w=.19+rng()*.433
     batch.add(geometry,colors[(i+j)%colors.length],a,height(a,b)-.222,b,w,h*(.78+rng()*.422),w,rng()*Math.PI)
   }
 }
 // Taller, thinner scattered patches behind the wire fence.
 const lot=kit(view,[verge[0],verge[1],-1.719])
 for(let i=0;i<307;i++){
   const [x,z]=lot.q(rng()*31.8,-1.24-rng()*8.26)
   const w=.41+rng()*.565,h=.231+rng()*.64
   batch.add(geometry,colors[i%colors.length],x,height(x,z)-.203,z,w,h,w,rng()*Math.PI)
 }
}

export function villaStreet(view){
 pasajes(view)
 vergeGrass(view)
 const {map}=view
 const plan=(map.street||map.inland).rail
 for(const [i,house] of villas.entries())chalet(view,house,!!i)
 for(const section of plan.sections)boundary(view,section)
 // Slim lights on the grass side, clear of the separate walking path.
 for(const [x,z] of plan.lamps){
   const {b,t,y0}=kit(view,[x,z,.102])
   t(iron,0,0,2.117,.052,4.422,.052)
   t('#7e827e',0,0,.343,.086,.934,.086)
   b(iron,.277,0,4.297,.629,.103,.106)
   b('#646563',.609,0,4.325,.58,.113,.335)
   b('#fff4d5',.609,0,4.243,.538,.062,.293)
   view.lights.push([x+.61,y0+4.204,z-.062])
 }
 const garden=kit(view,villaEdge)
 pricklyPear(garden,3.35,-.73,.124,1.419)
 pricklyPear(garden,4.58,-.91,.121,.954)
 for(let j=0;j<8;j++)garden.seto('#486932',5.51+j*.82,-2.16,.68,1.11,1.91,.945)
}
