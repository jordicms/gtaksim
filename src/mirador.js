import {box,tube,ball} from './art.js'
import {dist,random} from './geo.js'
import {offset} from './ratlla.js'

const white='#fbf6e5',timber='#895733',metal='#708482',ink='#29424a',tile='#bd6844'
const olive='#777c44',blue='#25758a',leaf='#448d5c'
function terrace(view){
 const {at,plan,place,paving,height,props,local,glass,letter}=view
 const b=(...a)=>place(box,...a)
 // Tie the pergola to the edge of the elevated walk. Leave a double bay
 // open on the axis of the palm avenue. All posts share the collision plan.
 for(const [z,d] of plan.posts){
   b('#b5a790',z,d,.235,.41,.275,.41)
   b('#625f56',z,d,.46,.316,.25,.316)
   b(timber,z,d,1.82,.262,2.77,.27)
   for(const k of [-1,1])b('#87512e',z+.331*k,d,2.795,.155,1.012,.148,0,-.8*k)
 }
 for(const d of [9.18,15.01]){
   b('#724528',1535,d,3.184,.27,.273,17.14)
   for(const v of [-1,1])b('#b67643',1535,d+.148*v,3.19,.051,.172,17.23)
 }
 for(let j=0;j<39;j++){
   const z=1526.52+.447*j
   b(j%4===0?'#ab7042':'#bc8354',z,12.075,3.432,7.035,.232,.126)
   if(!(j%4))b('#794924',z,12.075,3.548,7.16,.077,.159)
 }
 for(let i=0;i<8;i++)b('#815530',1535,9.12+i*.847,3.59,.094,.069,17.58)
 for(let z=1525.5;z<1559;z+=.98)b('#c4916b',z,12.18,.138,7.39,.012,.075)
 for(const z of [1528.6,1538.1,1541.36,1548,1567,1584,1603]){
   b('#dbcebb',z,14.4,.539,.59,.185,2.47)
   b('#efebe1',z,14.09,.818,.142,.54,2.47)
   for(const d of [-.84,.84])b('#b4ab99',z+d,14.4,.302,.42,.384,.182)
 }
 for(const [a,end] of plan.rails){
   const n=Math.ceil((end-a)/1.82)
   for(let j=0;j<=n;j++){
     const z=a+(end-a)*j/n
     place(tube,'#c9cebf',z,15.98,.65,.044,1.12,.044)
     if(!j)continue
     const t=z-(end-a)/n
     for(const y of [.37,.76,1.17])b(metal,(z+t)/2,15.98,y,.059,.059,dist(at(t),at(z))+.01)
   }
 }
 // The low face of the roof meets the path beyond the rail. The building
 // underneath does not protrude through the platform.
 for(let t=1525.7;t<1560;t+=1.3){
   const end=Math.min(t+1.3,1560.1)
   const q=(z,d,dy)=>{const [x,v]=at(z,d);return [x,height(x,v)+dy,v]}
   paving.quad(q(t,16,.124),q(end,16,.124),q(end,16.56,.124),q(t,16.56,.124),white)
   paving.quad(q(t,16.56,.124),q(end,16.56,.124),q(end,16.56,-.39),q(t,16.56,-.39),'#bd9b7c')
 }
 const booth=at(1557.5,9.37)
 const boothBox=(...a)=>local(booth,box,...a)
 for(const side of [-1,1]){
   for(const dx of [-.734,.734])boothBox(white,dx,.824*side,1.33,.115,2.43,.115)
   local(booth,glass,'#5892a7',0,.82*side,1.52,1.39,1.73,.024)
   local(booth,glass,'#89afb6',.741*side,0,1.52,.022,1.73,1.6)
   boothBox(white,.72*side,0,.446,.09,.63,1.72)
   boothBox(white,0,.806*side,.446,1.55,.63,.1)
 }
 boothBox('#d2c49e',0,0,2.57,1.87,.152,2.089)
 boothBox(blue,0,0,2.418,1.694,.195,1.82)
 letter('PLATGES',offset(booth,-.871,0),2.394,1.61,.232,-Math.PI/2,blue)
 for(const z of [1523.5,1546.7,1553.2,1574.5,1593.64]){
   b('#c39b72',z,8.05,.44,.74,.643,1.97)
   b('#efe2c7',z,8.05,.763,.806,.133,2.036)
   place(view.plants.Seto,olive,z,8.05,.868,.721,.62,1.949)
 }
 const info=at(1545.84,10.96)
 for(const k of [-1,1]){
   local(info,box,timber,0,k*.962,1.25,.13,2.38,.13)
   local(info,box,tile,.26*k,0,2.534,.69,.15,2.451,0,0,-.414*k)
 }
 local(info,box,'#5b402c',0,0,1.613,.105,1.571,2.008)
 local(info,box,'#e7d5ad',-.06,0,1.621,.042,1.382,1.828)
 letter('ELS TERRERS',offset(info,-.088,0),2.122,1.777,.323,-Math.PI/2,ink)
 for(let i=0;i<5;i++)local(info,box,i%2?olive:blue,-.088,.406-.097*i,1.825-.147*i,.017,.041,.72)
 local(info,box,blue,-.087,-.542,1.48,.018,.755,.472)
 place(props.Papelera,0xffffff,1548.23,9.57,.14,1,1,1)
 for(const [z,d] of [[1529.72,7.75],[1612.02,13.71],[1884.07,8.63]]){
   place(tube,'#b3bdb7',z,d,2.75,.048,5.5,.048)
   place(ball,white,z,d,5.5,.102,.102,.102)
   for(let j=0;j<9;j++)b(z===1612.02?leaf:blue,z+j*.172+.096,d+.072*Math.sin(j),4.99-.026*j,.044,.849,.238,Math.cos(j)*.34)
 }
 const directions=at(1612.02,13.71)
 local(directions,box,blue,-.088,0,2.66,.081,.449,2.251)
 letter('Les Barraques',offset(directions,-.137,0),2.66,2.214,.435,-Math.PI/2,blue)
 for(const z of [1611.26,1618.49])for(let i=0;i<3;i++)
   place(props.Bolardo,'#576668',z,8.42+i*1.683,.138,.082,.782,.082)
}

function palms(view){
 const {at,plan,height,batch,place,palm,spot,props,lights,shadow}=view
 const rng=random(115)
 // Rows follow the actual wooden ramp and the tiled access to the spur.
 for(const [a,b,,r] of plan.paths)if(r.id===61161217||r.id===620383778){
   const l=dist(a,b),wood=r.id===61161217
   const frame=[...a,Math.atan2(b[0]-a[0],b[1]-a[1])]
   if(l<10)continue
   for(const side of [-1,1]){
     for(let i=0;i<5;i++){
       const [x,z,rot]=offset(frame,side*(wood?3.49:4.19),wood?3.1+6.342*i:6.82+6.39*i)
       if(plan.nearPath(x,z,.51)||plan.buildings(x,z,1))continue
       const y=height(x,z)
       batch.add(shadow,0xffffff,x,y+.05,z,4.7,1,4.7)
       batch.add(tube,'#bda47d',x,y-.08,z,.79,.24,.79)
       palm(x,z,8.13+1.52*rng())
       if(!wood&&i%2===0)batch.add(props.Banco,0xffffff,x+1.1,y+.05,z+2*side,1,1,1,rot+Math.PI/2)
     }
   }
 }
 for(const z of [1196,1207,1227,1235,1553,1565,1575,1587,1595,1605,1617,1872,1889,1902]){
   const d=z<1400?9:z<1860?12.62:10.46
   const [x,v]=at(z,d)
   if(plan.buildings(x,v,.92)||plan.nearPath(x,v,1.04))continue
   spot(palm,z,d,7.79+1.74*rng())
   place(shadow,0xffffff,z,d,.153,4.46,1,4.46)
   place(tube,'#ba9b75',z,d,.06,.731,.213,.731)
 }
 for(const z of [1214.8,1222.52])for(const d of [12.4,26.8,39.2]){
   const [x,v]=at(z,d)
   if(plan.nearPath(x,v,.54))continue
   place(tube,ink,z,d,1.91,.067,3.82,.067)
   place(tube,ink,z,d,.451,.126,.902,.126)
   place(box,ink,z,d,3.64,1.09,.082,.079)
   for(const k of [-1,1]){
     const [u,t]=at(z,d+k*.452)
     place(tube,ink,z,d+k*.452,3.781,.101,.284,.101)
     place(ball,'#fff3c9',z,d+k*.452,4.04,.224,.239,.224)
     lights.push([u,height(u,t)+4.04,t,'bayer'])
   }
 }
 for(let i=0;i<6;i++){
   const z=1225.54+i*.726
   for(const d of [9,9.83])place(tube,metal,z,d,.455,.027,.91,.027)
   place(box,metal,z,9.415,.907,.873,.053,.051)
 }
}
export function mirador(view){
 terrace(view)
 palms(view)
}
