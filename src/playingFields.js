import fields from '../data/deportes.json' with {type:'json'}
import {buildingIndex} from './geo.js'
import {footprint,offset} from './ratlla.js'
import {torremar,canchas} from './torremar.js'

// OSM ways keep their first edge as a key so changing the order of the
// surface layer cannot swap the markings of adjacent courts.
const byEdge=new Map(fields.map(([way,key,sport,club=false])=>[key.join(),{way,sport,club}]))
export const clubGate=[-541.9,1000.65,Math.PI-.349]

// Parcel outline, OSM 170564765. The placement of shade trees is scenic.
export const boundary=[
 [-705.1,1161.5],[-631.2,1158.6],[-629.7,1157],[-610.8,1137],[-611.8,1132.2],
 [-610.8,1127.6],[-608.4,1123.3],[-605,1120.4],[-602.8,1115.3],[-604,1081.8],
 [-608.2,1078],[-608.4,1075],[-604.4,1071.3],[-609.5,983],[-543.4,1007.5],
 [-502.1,1022.7],[-503.7,1026.9],[-475.8,1037.6],[-474.3,1033.4],[-471.9,1034.2],
 [-469.3,1038],[-460.2,1153.8],[-532.3,1148.3],[-547.7,1259],[-705.8,1230.6]
]
const shade=[
 [-703.1,1228.3],[-702.9,1214],[-702.9,1206.8],[-702.7,1192.5],[-702.6,1185.4],[-702.5,1171.1],[-702.4,1163.9],
 [-688.4,1163.5],[-681.2,1163.3],[-666.9,1162.7],[-659.8,1162.4],[-645.5,1161.9],[-638.3,1161.6],[-608.6,1134.2],
 [-607.3,1126.9],[-600.2,1112.9],[-600.7,1098.6],[-602.2,1061.7],[-602.7,1054.6],[-522,1018.2],[-515.3,1020.7],
 [-472.5,1036.3],[-471.3,1047.6],[-470.1,1061.9],[-467.9,1090.5],[-466.2,1111.9],[-465.6,1119],[-464.5,1133.3],
 [-464,1140.4],[-469.4,1150.4],[-476.6,1149.8],[-490.8,1148.8],[-498,1148.2],[-512.3,1147.1],[-519.4,1146.6],
 [-535.3,1150.2],[-536.3,1157.3],[-538.3,1171.5],[-539.2,1178.6],[-541.2,1192.8],[-542.2,1199.8],[-545.2,1221.1],
 [-546.1,1228.2],[-548.1,1242.4],[-549.1,1249.5],[-556.5,1254.7],[-563.6,1253.4],[-577.7,1250.9],[-584.7,1249.6],
 [-598.8,1247.1],[-605.9,1245.8],[-620,1243.3],[-627,1242],[-641.1,1239.5],[-648.1,1238.2],[-662.2,1235.7],
 [-669.3,1234.4],[-683.4,1231.9],[-690.4,1230.6],[-521.9,1048.7],[-527.8,1054.6],[-532.8,1070],[-538,1065],
 [-543.7,1071],[-544.3,1082],[-551.3,1089.2],[-556.5,1084.2],[-562.3,1090.1],[-562.9,1101.1],[-568.7,1107.1],
 [-574.5,1113.1],[-580.4,1119.1],[-585.5,1114],[-591.3,1120],[-501.5,1037.9],[-512.5,1039],[-514.2,1030.5],
 [-529.5,1023.9],[-537.1,1020.5],[-550.6,1024.9],[-574.3,1048.3],[-539.2,1089.7],[-533.2,1095.4],[-521.1,1106.8],
 [-611.3,1140.6],[-622.9,1152.5],[-640.3,1170.4],[-641,1181.4],[-590.7,1129.7],[-595.9,1124.7],[-601.7,1130.7],
 [-602.3,1141.7],[-487,1135],[-493,1132],[-595,1015]
]
export const clubWalk=[
  [-542.28,995.6],[-543.01,1004.2],[-544.1,1013.5],[-579.2,1048],
  [-588.3,1051.32],[-597.76,1061.7],[-608.46,1072.6],[-609.11,1076.4],
  [-604.19,1088.3],[-603.29,1104.7]
]
const miniGolf=[[-497.1,1101.3,1.084],[-488,1101.8,1.91],[-478,1098.93,1.254],[-471.3,1101,.18],
 [-492.2,1107.53,1.174],[-482.3,1106.69,1.816],[-472.39,1109.49,1.107],[-490.4,1114.1,1.369],
 [-480.94,1113.51,1.67],[-471.554,1115.49,1.138],[-491.48,1121.32,.126],[-485.07,1121.73,-.419],
 [-477.51,1122.1,1.52],[-470.86,1123.8,.14],[-482.85,1130.05,1.146],[-474.45,1132.61,1.879]]

// Some corners were surveyed as two shorter segments. Fit the smallest
// enclosing oriented rectangle instead of assuming exactly four vertices.
function frame(ring){
 let best
 for(const [i,[x,z]] of ring.entries()){
   const [u,v]=ring.at(i-1),a=Math.atan2(x-u,z-v)
   if(x===u&&z===v)continue
   const c=Math.cos(a),s=Math.sin(a)
   const across=ring.map(([x,z])=>c*x-s*z),along=ring.map(([x,z])=>s*x+c*z)
   const x0=Math.min(...across),z0=Math.min(...along)
   const w=Math.max(...across)-x0,l=Math.max(...along)-z0
   if(best&&w*l>=best.w*best.l)continue
   const X=x0+w/2,Z=z0+l/2
   best={p:[X*c+Z*s,Z*c-X*s,w<l?a:a+Math.PI/2],w:Math.min(w,l),l:Math.max(w,l)}
 }
 return best
}

// The single L-shaped pitch next to the terrace contains three nets.
// Two more sit on the east half of the old five-a-side pitch. Their
// positions are measured in the frame of the surviving tennis court.
// Keep local keys separate from OpenStreetMap way numbers.
export const poolCourts=[-613.2,-35.25,Math.atan2(3.1,37.9)]
// The coloured rectangles at Montornés share a single local grid.
// Each is anchored to the corresponding pitch, never to its array index.
export const terrerola=[-3192.172,3147.491,.941381287]
const clubSurfaces={
 '-3206.1,3106.3,-3192.1,3115.7':['tenis-azul','tennis',7.14,-26.38,16.14,35.86,'#575787','#71957e',true],
 '-3209.8,3146.5,-3198,3130.4':['canastas','basketball',0,0,18.64,29.4,'#6497be'],
 '-3187.1,3115.7,-3198,3130.4':['tenis-verde','tennis',17.11,3.04,14.95,33.86,'#59957c','#b36a53'],
 '-3209.8,3146.5,-3185,3164.3':['fronton','pelota',-13.91,.56,8.52,29.77,'#bd6650'],
 '-3177.7,3155.6,-3188.8,3171.8':['padel','padel',-8.13,21.32,9.49,19.41,'#77a97d','#8aa673',true]
}
function* pitches(surfaces){
 for(const [type,ring] of surfaces){
   if(type!=='pitch')continue
   const key=[...ring[0],...ring[1]].join()
   const data=byEdge.get(key)
   const padel=(n,x,z,w,l)=>{
     const p=offset(poolCourts,x,z)
     p[2]+=Math.PI/2
     return [{way:'torre-vicent-'+n,sport:'padel',club:false,municipal:true},{p,w,l}]
   }
   if(clubSurfaces[key]){
     const [part,sport,x,z,w,l,paint,margin,across]=clubSurfaces[key]
     const p=offset(terrerola,x,z)
     if(across)p[2]-=Math.PI/2
     yield [{way:'montornes-'+part,sport,paint,margin,montornes:true},{p,w,l}]
   }else if(key==='-632.9,-42.9,-633.8,-54.3'){
     yield padel(1,-10.07,-15.52,10.22,19.91)
     yield padel(2,10.94,-15.52,10.22,19.91)
     yield padel(3,10.94,-25.39,6.31,19.91)
   }else if(data?.way===24739708){
     yield padel(4,9.78,14.58,10.12,19.52)
     yield padel(5,9.78,23.89,6.05,19.52)
   }else if(data){
     const bounds=frame(ring)
     if(bounds)yield [data,bounds]
   }
 }
}

export function playingFields(map,obstacles=[],parked){
 const courts=[],fixtures=[],reservedAreas=[]
 function reserve(p,w,l){reservedAreas.push({p:footprint(p,w,l)})}
 function fixture(kind,p,w,l,top,owner){
   const f={kind,p,w,l,top,owner}
   obstacles.push({p:footprint(p,w,l),sport:kind})
   fixtures.push(f)
 }
 const propias=map.surfaces?.length?canchas:[]
 for(const [data,bounds] of [...pitches(map.surfaces||[]),...propias]){
   const {sport,way,club}=data,{p}=bounds
   const {w,l}=bounds
   const tennis=sport==='tennis',paddle=sport==='padel',pickle=sport==='pickleball'
   const racquet=tennis||paddle||pickle
   const width=tennis?Math.min(w,10.97):pickle?6.1:paddle?Math.min(w,10):sport==='basketball'?Math.min(15,w-.58):w*.943
   const length=tennis?Math.min(l,23.77):pickle?13.4:paddle?Math.min(l,20):sport==='basketball'?Math.min(28,l-.58):l*.944
   const court={...data,...bounds,width,length}
   courts.push(court)
   reserve(p,w+.32,l+.3)
   const item=(kind,x,z,a,span,d,h)=>{
     const q=offset(p,x,z)
     q[2]+=a
     fixture(kind,q,span,d,h,way)
   }
   if(racquet){
     item('net',0,0,0,width+(paddle?-1.28:.28),.093,tennis?1.06:.93)
     if(paddle)for(const k of [-1,1]){
       item('screen',0,k*(l-.36)/2,0,w-.42,.114,3.55)
       for(const j of [-1,1]){
         const side=(l-3.71)*.5
         item('screen',j*(w-.35)*.5,k*(l-side-.36)*.5,Math.PI/2,side,.109,3.024)
       }
     }
     if(club&&tennis){
       for(const s of [-1,1])item('lamp',s*(width/2+1.79),s*8.15,0,.2,.2,6.41)
     }
   }else if(sport==='pelota'){
     const half=club?w/2:w
     for(const i of club?[-1,1]:[0]){
       const z=way===297971712?1:-1
       item('rebound',i*half*.5,z*((l-.24)*.5-(way===297971712?1.08:0)),0,half-.16,.24,club?6.18:4.71)
     }
     if(club)item('side',0,0,Math.PI/2,l-2.52,.217,4.35)
     if(data.montornes)item('side',w/2-.123,0,Math.PI/2,l-.28,.212,5.04)
   }else if(sport==='basketball'){
     for(const k of [-1,1])item('hoop',0,k*length/2,k===1?Math.PI:0,.154,.154,3.6)
   }else{
     const span=length>72?7.34:3.076,h=length>72?2.45:2
     for(const k of [-1,1])item('goal',0,k*length/2,k>0?Math.PI:0,span,.118,h)
   }
 }
 if(propias.length){
   const t=torremar(obstacles,parked)
   fixtures.push(...t.fixtures)
   for(const p of t.reservas)reservedAreas.push({p})
 }
 const club=courts.some(c=>c.club)
 if(club){
   for(const [i,[x,z]] of shade.entries()){
     const p=[x,z,(i%7)*.852]
     reserve(p,3.396,3.396)
     fixture('shade',p,.408,.408,5.75+(i%6)*.52,i)
   }
   for(const p of clubWalk.slice(3))reserve([...p,0],4.22,4.22)
   reserve(offset(clubGate,8.52,-9.24),108,19)
   for(const [lo,hi] of [[-42.25,-3.35],[4.12,63.58]]){
     const n=Math.ceil((hi-lo)/6)
     for(let i=0;i<n;i++)fixture('fence',offset(clubGate,lo+(i+.5)*(hi-lo)/n,-3.41),(hi-lo)/n,.21,1.912)
   }
   for(const x of [-3.35,4.12])fixture('pier',offset(clubGate,x,-3.41),.626,.59,2.44)
   for(const x of [-37.4,-28.3,-19.05,-10.51,8.77,25.61,35.81,44.31,55.842])
     fixture('olive',offset(clubGate,x,-7.72),.437,.437,4.27)
   for(const x of [-31.2,-6.2,16.9,46.94])fixture('lamp',offset(clubGate,x,-1.81),.17,.17,4.46)
   for(const [i,p] of miniGolf.entries()){
     reserve(p,4.46,9.087)
     fixture('flag',offset(p,0,-2.61),.077,.077,.96,i)
   }
 }
 const reserved=buildingIndex(reservedAreas)
 return {courts,fixtures,reserved,golf:club?miniGolf:[],gate:club?clubGate:null}
}
