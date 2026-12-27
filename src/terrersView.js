import {Batch,box,tube,ball,contactPatch} from './art.js'
import {dist,random} from './geo.js'
import {terrersPlan,start,end,junction,inland,approaches,atStop} from './terrers.js'
import {offset} from './ratlla.js'
import {railView} from './ferrocarrilView.js'
import {dibujaValla} from './singulares/ferrandis.js'
import {streetFrame,curvedLight,waterTap,archedShelter,busPaint,acero,chapa} from './coastProps.js'
import {avenueGround} from './terrersRoad.js'
import {boardwalks} from './boardwalks.js'
import {mirador} from './mirador.js'
import {restaurantView} from './restaurantView.js'
import {sportView} from './sportView.js'
import {hotelView} from './hotelView.js'
import {hotelGardens} from './hotelGardens.js'
import {eurosolView} from './eurosolView.js'
import {bayerView} from './bayerView.js'
import {tomasView} from './tomasView.js'
import {pinarView} from './pinarView.js'
import {nordView} from './nordView.js'
import {plazaView} from './plazaView.js'
import {ribaltaGardens} from './ribaltaGardens.js'
import {ribaltaBlocks} from './ribaltaBlocks.js'
import {twoLevels} from './twoLevels.js'
import {arcadeView} from './arcadeView.js'
import {frontage} from './terrersFronts.js'

const white='#fbf6e5',metal='#61777a',ink='#29424a',blue='#266588',yellow='#ffd661'

function boundaries(view){
 const {at,plan,place,plants,pine,spot}=view
 const b=(...args)=>place(box,...args),randomise=random(156)
 for(const {a,b:end,z,d,side,type,vista} of plan.fences){
   const length=dist(at(a,d),at(end,d))+.015
   if(vista)dibujaValla(b,plants,place,{a,b:end,d,side},vista,length)
   else{
   const stone=type==='stone',brick=type==='brick',hedge=type==='hedge'
   const cap=stone?.97:hedge?.45:brick?.85:.72
   const base=stone?'#c19876':hedge?'#e1cdae':brick?'#a55637':type==='bars'?'#d8c9a7':'#f3e8d2'
   b(base,z,d,(cap-.15)/2,.261,cap+.15,length)
   b(white,z,d,cap,.345,.098,length)
   const top=hedge?1.29:brick?2.12:1.88
   b(base,a,d,top*.5,.34,top,.26)
   b('#e4d7bf',a,d,top,.422,.103,.38)
   if(hedge)place(plants.Seto,'#819957',z,d+side*.37,1.15,.88,1.75,length*.91)
   else if(type==='slats'||brick){
     for(let i=0;i<6;i++)b(brick?white:'#80705d',z,d,cap+.143+i*.173,.093,.132,length)
   }else if(type==='white'){
     for(let j=0;j<7;j++)b(white,a+(j+.5)*(end-a)/7,d,1.15,.123,.79,.146)
     b(white,z,d,1.58,.226,.139,length)
   }else {
     for(const y of [cap+.176,1.79])b(stone?'#575445':'#f0ebdb',z,d,y,.12,.064,length)
     for(let i=0;i<9;i++)b(stone?'#795038':'#889390',a+(i+.5)*(end-a)/9,d,(1.8+cap)/2,.049,1.8-cap,.052)
     if(stone)for(let j=0;j<4;j++)b(j%2?'#b18c68':'#d8bb99',a+(j+.5)*(end-a)/4,d,.4+randomise()*.4,.283,.273,.49)
   }
   }
   if(randomise()<.65&&(vista||type!=='hedge'))place(plants.Seto,'#9dac63',z,d+side*.99,1.06,1.27,1.6+randomise()*.74,length*.85)
   const depth=d+side*(2.27+randomise()*1.34)
   const [x,t]=at(z,depth)
   if(randomise()<.142&&!plan.buildings(x,t,1.9)&&!plan.nearPath(x,t,1.25))spot(pine,z,depth,5.63+3.46*randomise())
 }
}

function busStops(view){
 const {at,plan,place,local,letter,glass,props}=view
 const b=(...args)=>place(box,...args)
 for(const {z,d,kind,origin} of plan.features){
   if(kind==='drinking_water')waterTap(view,z,d)
   if(kind==='bench')place(props.Banco,0xffffff,z,d,.13,1,1,1,Math.PI/2)
   if(kind!=='bus_stop')continue
   const k=Math.sign(d)
   if(z>2410){
     const t=z<2600?2460:2775
     archedShelter(view,offset(origin,-.76,0),z<2600?'Fondo':'Heliòpolis')
     for(let j=-3;j<=3;j++)for(const side of [-1,1]){
       b(yellow,t+(j*1.987+side*.49)*Math.cos(at(t)[2]),3.043,.032,.096,.018,1.943,-side*1.017)
     }
     busPaint(view,t+5)
     continue
   }
   const post=origin?offset(origin,-.089,3):at(z,d)
   if(!origin&&k<0)post[2]+=Math.PI
   const v=(...args)=>local(post,box,...args)
   local(post,tube,'#c7c7ba',0,0,1.563,.043,3.126,.043)
   v(blue,0,0,2.978,.67,.67,.092)
   letter('BUS',offset(post,0,.053),2.98,.647,.451)
   v(white,0,0,1.67,.31,.581,.072)
   for(let i=0;i<4;i++)v(blue,0,.041,1.854-i*.114,.267,.038,.014)
   busPaint(view,z+4*k,k,.84*k)
   if(!origin){
     b(white,z,d,.077,.45,.128,.39)
     place(props.Banco,0xffffff,z+1.97,d,.124,1,1,1,k*Math.PI/2)
     continue
   }
   // The smaller glass shelters have no supporting posts on the street
   // side. This leaves the narrow pavement level with the boarding kerb.
   const piece=(...args)=>local(origin,box,...args)
   for(const j of [-1,0,1])piece(metal,0,1.779*j,1.38,.094,2.54,.103)
   for(const y of [.356,1.25,2.525])piece(metal,0,0,y,.09,.078,3.68)
   local(origin,glass,'#76aeb1',0,0,1.426,.036,2.01,3.59)
   piece(white,-.614,0,2.637,1.695,.128,3.97)
   piece(metal,-1.426,0,2.618,.132,.179,4.026)
   for(let i=0;i<12;i++)piece(metal,-.596,-1.793+i*.324,2.575,1.579,.052,.079)
   for(const t of [-1.17,1.17])piece(ink,-.22,t,.362,.151,.51,.103)
   for(const y of [.61,.91,1.039])piece(y>.8?'#ae7952':'#cf975b',y>.8?-.069:-.202,0,y,y>.8?.078:.364,.098,3.43)
   piece(white,-.074,.747,1.723,.054,1.061,1.18)
   letter('Horari',offset(origin,-.105,.747),2.094,1.144,.25,-Math.PI/2)
   for(let i=0;i<5;i++)piece(i%2?metal:blue,-.111,.747,1.865-i*.125,.027,.041,.954)
 }
}

function avenueTrees(view){
 const {at,height,plan,place,spot,pole,lights,palm,pine,props,shadow}=view
 const rng=random(247)
 const clear=(z,w)=>!plan.marks.some(m=>Math.abs(m.z-z)<w)&&
   !plan.features.some(f=>Math.abs(f.z-z)<(f.kind==='bus_stop'?w+3:w*.6))&&
   !approaches.some(t=>Math.abs(t-z)<w)
 for(let z=start+5;z<end;z+=23.72){
   if(!clear(z,3.1))continue
   if(z>2075&&!atStop(z))curvedLight(view,z,plan.cycle(z)+1.4)
   if(junction(z,1))continue
   const d=inland(z)-.31,[x,t]=at(z,d+1.34)
   pole(z,d,6.17,.071,'#929f9d')
   pole(z,d,.79,.113,ink)
   place(box,'#979f99',z,d+.69,6.17,1.457,.093,.097,0,0,.113)
   place(box,'#475459',z,d+1.34,6.22,.796,.122,.439)
   lights.push([x,height(x,t)+6.151,t])
 }
 for(let z=2091,i=0;z<end;z+=10.37,i++){
   if(!clear(z,3)||atStop(z)>.26)continue
   const d=z>2138?10.64:8.51
   const [x,t]=at(z,d)
   if(plan.buildings(x,t,1)||plan.nearPath(x,t,1))continue
   place(shadow,0xffffff,z,d,.15,4,1,4)
   place(box,'#b19973',z,d,.139,1.47,.038,1.47)
   if(z>2565&&z<2632||i%12===6)spot(pine,z,d,6.63+rng()*1.68)
   else spot(palm,z,d,7.36+rng()*2.2)
   if(z>2138&&z<2660&&i%2===0&&clear(z+2.18,2.1)){
     place(props.Banco,acero,z+2.18,d,.136,1,1,1,Math.PI/2)
     place(props.Papelera,chapa,z+3.98,d,.132,1,1,1)
   }
 }
}

export function terrersView(view){
 const {scene,map,height}=view
 const plan=(map.street||map.inland)?.terrers||terrersPlan(map),{at}=plan
 const batch=new Batch(scene,112)
 function place(shape,c,z,d,y,w,h,l,rot=0,rx=0,rz=0){
   const [x,t,a]=at(z,d)
   batch.add(shape,c,x,height(x,t)+y,t,w,h,l,a+rot,rx,rz)
 }
 const pole=(z,d,h,r=.05,c=ink)=>place(tube,c,z,d,h/2,r,h,r)
 const spot=(f,z,d,h)=>{const [x,v]=at(z,d);f(x,v,h)}
 const frame=streetFrame({...view,batch,plan,at,place,pole,spot,shadow:contactPatch()})
 avenueGround(frame)
 boundaries(frame)
 busStops(frame)
 avenueTrees(frame)
 boardwalks(frame)
 mirador(frame)
 frontage(frame)
 const sports=(map.street||map.inland)?.sports
 if(sports)sportView({...frame,plan:sports})
 const hotels=(map.street||map.inland)?.hotels
 if(hotels){
   const courtyard={...frame,plan:hotels}
   restaurantView(courtyard)
   hotelGardens(courtyard)
   hotelView(courtyard)
 }
 if((map.street||map.inland)?.rail)railView(frame)
 const bayer=(map.street||map.inland)?.bayer
 if(bayer)bayerView({...frame,plan:bayer})
 const tomas=(map.street||map.inland)?.tomas
 if(tomas)tomasView({...frame,plan:tomas})
 const pinar=(map.street||map.inland)?.pinar
 if(pinar)pinarView({...frame,plan:pinar})
 const nord=(map.street||map.inland)?.nord
 if(nord)nordView({...frame,plan:nord})
 const plaza=(map.street||map.inland)?.plaza
 if(plaza)plazaView({...frame,plan:plaza})
 const ribalta=(map.street||map.inland)?.ribalta
 if(ribalta){
   const district={...frame,plan:ribalta}
   twoLevels(district)
   ribaltaBlocks(district)
   ribaltaGardens(district)
 }
 const eurosol=(map.street||map.inland)?.eurosol
 if(eurosol){
   const court={...frame,plan:eurosol}
   arcadeView(court)
   eurosolView(court)
 }
 batch.flush()
}
