import {edgeMark} from './rowHomes.js'
import {offset,footprint} from './ratlla.js'

// A run includes shallow projecting bays, some less than three metres
// deep. They have the same frontage as their full-depth neighbours.
// Check the actual edge and height before replacing a generic module.
export const salinesRows=[
 [11502,1,1707275230],[11501,1,1026629991],[11515,2,58997738],[11499,1,3538313327],
 [11514,4,2857668087],[11498,1,2043005318],[11513,2,683632326],[11496,1,4280979790],
 [11512,2,3330321873],[11494,1,2514670423],[11493,3,1817116639],[11511,2,866458723],
 [11289,3,657980242],[11285,3,4137361881],[11286,5,3439808097],[11283,3,2489150438],
 [11405,5,1808570990],[11400,3,840938738],[11397,3,25353080],[11393,3,2994961334],
 [11422,0,2179375933],[11392,5,1498730437],[11390,5,666170443],[11419,0,4010479823],
 [11359,3,3177919829]
]
export function salinesHomes(buildings,fronts){
 for(const [bi,i,seed] of salinesRows){
   const b=buildings[bi]
   if(!b||edgeMark(b,i)!==seed)continue
   const faces=fronts.get(b)
   if(faces)continue
   const module={bays:2,paired:true,trim:0,light:true,terracotta:false,entry:seed%2,gate:-1,type:'salines'}
   const front={kind:'dwelling',style:'portal',side:-1,reach:1.04,seed,house:'brick',tint:'#c5815a',module}
   fronts.set(b,{[i]:front})
 }
}

// Frames use a street axis along the pavement and positive depth towards
// the carriageway, except on Salines where the two sides share one origin.
export const salines=[-909.2,2684,-Math.atan2(16.1,62.2)]
export const avenida=[-673.9,2309.7,-1.84],bailen=[-819,2484.2,-1.84],
 cabana=[-744.8,2530.1,-1.855],tauro=[-757.5,2575.8,-1.881]
const doors=[
 [26.01,20.29,15.56,10.66,5.83,0.5,-6.78,-11.87,-16.92,-21.89,-26.6,-32.56],
 [53.62,48.21,43.7,38.66,33.61,28.64,20.78,15.83,10.65,5.91,0.87,-4.9]
]
export const salinesWalks={
 'santa-pola':offset(salines,66.43,3.54).slice(0,2),
 'maros-estilistas':offset(salines,47.87,6.35).slice(0,2),
 'camping-tauro':offset(tauro,4.54,-2.81).slice(0,2),
 'la-terracita':offset(tauro,-19.67,1.42).slice(0,2),
 'la-cabana':offset(cabana,-2.14,1.84).slice(0,2),
 'agemar':offset(bailen,1.86,7.47).slice(0,2)
}
export function salinesPlan(map,obstacles){
 if(!map.roads?.some(r=>r.id===24037286))return
 const items=[]
 const add=(frame,type,x,z,w,d,info={},angle=0)=>{
   const p=offset(frame,x,z)
   p[2]+=angle
   items.push({type,p,w,d,...info})
   if(w>0)obstacles.push({p:footprint(p,w,d),salines:type})
 }
 const on=(frame)=>(...args)=>add(frame,...args)
 const street=on(salines)
 // Offset each gate by the actual entrance, not the midpoint of the
 // house. Two families share an end wall beside the narrow footpath.
 for(const [k,row] of doors.entries()){
   const z=k?-6.28:7.24
   for(const [j,x] of row.entries()){
     const right=j?(x+row[j-1])/2:k?61.55:28.51
     const left=j+1<row.length?(x+row[j+1])/2:k?-6.29:-33.92
     const c=(left+right)*.5
     street('garden',c,z,right-left,.23,{gate:(x-c)*(k?1:-1),number:(k?4:1)+j*2},k?0:Math.PI)
   }
 }
 for(const [x,z,d] of [[28.46,9.916,5.35],[-3.89,9.802,5.124],[-.55,9.802,5.124],
    [61.56,-11.54,10.52],[23.74,-11.91,11.26],[26.63,-11.52,10.48]])
   street('boundary',x,z,d,.19,{},Math.PI/2)
 street('mirror',29.14,6.85,.126,.126)
 // Keep a covered through path along the windows, including the two
 // ends of the bar. Place the kerb furniture outside this passage.
 street('terrace',69.41,8.52,9.03,5.09)
 for(const x of [65.52,69.41,73.28])street('planter',x,5.58,1.39,.548)
 for(const x of [-27.8,-15.8,-3.96,7.44,18.42,30.38,41.05,51.57,60.09,76.32,85.26])
   street('plane',x,3.8+Math.max(0,x-64)*.069,.467,.467)
 for(const x of [-22.26,-9.6,2.52,13.63,24.8,35.61,46.19,56.88])
   street('plane',x,-3.78,.467,.467)
 street('bench',57.76,3.97)
 street('bench',80.07,5.28)
 street('board',95.38,7.22,1.33,.33,{grocery:true},-Math.PI/2)
 street('board',83.29,11.37,.68,.504)
 street('bollard',92.54,6.81,.183,.183)
 street('pot',37.18,12.7,.45,.45)
 street('pot',46.45,12.7,.45,.45)

 // The hedge is interrupted by the axial path and the three entrances.
 for(const [x,z,w,a] of [[71.31,-7.95,9.54,0],[89.14,-7.48,18.54,0],[66.9,-15.17,10.39,Math.PI/2],
    [67.23,-34.57,21.08,Math.PI/2],[98.32,-14.69,11.4,Math.PI/2],[98.47,-36,23.28,Math.PI/2]])
   street('hedge',x,z,w,.73,{},a)
 for(const [x,z] of [[71.3,-13.58],[89.8,-13.53],[95.12,-29.81],[89.61,-41],
    [73.23,-33.5],[70.81,-43.05],[94.51,-36.06],[85.21,-33.24]])
   street('canopy',x,z,.56,.56)
 street('slide',80.45,-17.91,4.62,1.85)
 street('spring',84.22,-16.46,2.13,.77)
 street('spring',79.16,-14.42,2.13,.77)
 street('bench',82.22,-22.91,0,0,{},Math.PI)
 street('bench',86.87,-18.48,0,0,{},Math.PI/2)
 street('bin',87.24,-20.71)
 for(let j=0;j<4;j++)street('container',88.41+j*1.52,-2.694,1.31,1.063,{index:j})

 const camp=on(avenida)
 camp('lemon',-12.14,0,15.92,.21)
 camp('lemon',12.46,0,17.04,.21)
 for(let j=0;j<3;j++)camp('flag',-4.98-j*2.35,.49,.136,.136,{index:j})
 camp('palm',4.89,1.29,1.24,1.24)
 camp('barrel',3.95,-5.69,.67,.67)
 camp('porch',8.63,-6.84,0,0,{style:'bar',span:8.84,depth:3.74})
 for(const x of [6.24,8.65,11.06])camp('table',x,-6.04,1.64,.77)
 for(const x of [4.37,8.64,12.88])camp('post',x,-5.13,.14,.14,{style:'bar'})
 for(const x of [-14.45,-17.85])camp('van',x,-14.38,2.24,5.63,{stripe:'#aa4833'})
 for(const x of [-17.19,-12.76,-8.63,16.9,19.5])camp('pine',x,x>0?-4.3:-10,.44,.44)
 const villa=on(bailen)
 villa('fence',-9.16,0,15.26,.49)
 villa('fence',7.54,0,12.06,.49)
 villa('gate',0,0,3.04,.23)
 villa('porch',-7.45,-5.61,0,0,{style:'tent',span:8.3,depth:4.2})
 for(const x of [-11.48,-3.43])villa('post',x,-3.64,.125,.125,{style:'tent'})
 for(const x of [-12.7,-10.44,3.62,5.46])villa('cypress',x,-2.14,.46,.51)
 const cabin=on(cabana)
 cabin('boxwood',-11.4,0,15.13,.63)
 cabin('boxwood',4.56,0,10.22,.63)
 cabin('iron',-2.19,0,0,0)
 cabin('board',-4.51,.59,.831,.39,{menu:true})
 cabin('planter',1.67,.66,1.76,.49)
 cabin('porch',3.82,-5.39,0,0,{style:'tent',span:6.43,depth:6.76})
 cabin('porch',-10.08,-5.61,0,0,{style:'wood',span:6.38,depth:5.86})
 for(const x of [-13.03,-7.11,.82,6.83]){
   const wood=x<0
   cabin('post',x,wood?-2.8:-2.23,.155,.155,{style:wood?'wood':'tent'})
   cabin('post',x,-8.38,.155,.155,{style:wood?'wood':'tent'})
 }
 for(const x of [-11.44,-8.39,2.6,5.47])for(const z of [-3.71,-6.8])cabin('table',x,z,1.64,.77)
 const site=on(tauro)
 for(const [x,w] of [[-25.14,7.99],[-12.76,10.84],[12.25,19.83]])site('rails',x,0,w,.724)
 site('board',-18.08,.12,.92,.573,{menu:true})
 site('bin',-21.51,.76)
 site('porch',-15.58,-6.48,0,0,{style:'tent',span:4.93,depth:4.63})
 site('porch',3.86,-8.66,0,0,{style:'wood',span:4.97,depth:3.28})
 for(const x of [-17.87,-13.26,1.52,6.14])site('post',x,x<0?-4.36:-7.19,.137,.137,{style:x<0?'tent':'wood'})
 site('parasol',-23.76,-4.29,2.02,.92)
 site('table',-15.95,-5.47,1.64,.77)
 for(const x of [-9.88,4.93]){
   site('slats',x,-.91,4.68,.169)
   site('tauro',x,.48,2.47,.167)
 }
 for(const x of [2.28,5.64])site('pot',x,-6.36,.448,.448)
 for(const [x,z] of [[-9.68,-6.71],[9.29,-4.23],[13,-6.69],[20.15,-7.3],[4.64,-18.54]])
   site('pine',x,z,.452,.452)
 for(const [x,z] of [[10.71,-7.76],[16.77,-14.07],[20.15,-14.07]])site('van',x,z,2.24,5.63,{stripe:x>16?'#bb793b':'#467583'})

 // A few hand-planted areas replace procedural trees so windows, gates
 // and play equipment remain visible from their respective pavements.
 const zones=[[salines,30,1,69,18],[salines,82,-27,18,23],[avenida,0,-6,20,10],
   [bailen,-4,-4,15,6],[cabana,-4,-4,15,7],[tauro,-3,-9,25,11]].map(([f,x,z,u,v])=>{
     const [a,b,t]=offset(f,x,z)
     return {a,b,c:Math.cos(t),s:Math.sin(t),u,v}
   })
 function reserved(x,z){
   if(x< -960||x> -636||z<2270||z>2741)return false
   for(const {a,b,c,s,u,v} of zones){
     const dx=x-a,dz=z-b
     if(Math.abs(dx*c-dz*s)<u&&Math.abs(dx*s+dz*c)<v)return true
   }
   return false
 }
 return {items,reserved}
}
