import {footprint,offset} from './ratlla.js'
import {dist,collides,random,buildingIndex} from './geo.js'
import {waveBank} from './pools.js'
import {diners} from './diners.js'
import {courses,bowl} from './toboganes.js'

// The park is turned about eight degrees from the service road. Local
// positive X runs from customer services to the ticket windows.
export const gate=[-1077.35,1120,-Math.atan2(24.6,-3.3)]
export const tower=[-988.54,1205.44,-.137]
export function parkPoint(u,v,a=0){
 const p=offset(gate,u,v)
 p[2]+=a
 return p
}
const pi=Math.PI
export const parkBays=[
 ...Array.from({length:3},(_,i)=>parkPoint(31.95+i*3.86,.11)),
 ...Array.from({length:12},(_,i)=>parkPoint(42.24+i*2.67,-.06-i*.032)),
 ...Array.from({length:10},(_,i)=>parkPoint(48.28+i*2.67,-12.97-i*.031)),
 ...Array.from({length:13},(_,i)=>parkPoint(-41.03-i*2.71,-1.38-i*.038)),
 ...Array.from({length:6},(_,i)=>parkPoint(85.17+i*3.08,-1.07,pi))
]

// Short paths link the arcades and snack bars to the footways in the
// street map. Leave a dry route around both sides of the wave pool.
export const paths=[
 [5.66,[-1077.35,1120],[-1062.8,1121.8],[-1059.22,1135.33],[-1049.22,1148.44],[-1033.4,1162.3],[-1015.5,1166.3],[-992.52,1178.74],[-978,1180]],
 [4.21,[-1063.63,1121.91],[-1060.08,1110.4],[-1039.53,1093.35],[-1020.3,1068.48],[-986.47,1063.11],[-972.8,1056.3]],
 [4.47,[-1060,1110.3],[-1042.8,1112],[-1035.35,1105.4],[-1016.62,1104.51],[-1006.4,1112.4],[-987.07,1113.2],[-981.74,1119.25],[-980.28,1138],[-982.38,1145.6]],
 [4.1,[-1058.73,1135.22],[-1046.87,1135.7],[-1038.76,1148.53],[-1023.7,1157.4],[-1005.5,1153.6],[-994.1,1140.2],[-980.28,1138],[-973,1133.54],[-966.9,1133.2]],
 [3.51,[-1039.52,1093.18],[-1032,1085.96],[-1024.71,1089.66],[-1016.62,1104.51]],
 [3.9,[-1015.1,1166.2],[-1004.34,1184.37],[-991.73,1195.25],[-979.85,1194.66],[-960.2,1183.21],[-924.19,1178.73],[-908.6,1191.3],[-879.9,1215.6]],
 [4.51,[-991.73,1195.25],[-980.5,1194.71],[-964.67,1198.4],[-966.6,1219.28],[-957.92,1231.49],[-918.8,1232.5],[-904.94,1218.7],[-905.5,1195.48],[-879.6,1194.6]],
 [3.81,[-978,1180],[-963,1183.36],[-955.1,1167.08],[-939.34,1163.59]],
 [3.68,[-907.5,1107.6],[-896.6,1110.73],[-877,1135.5],[-862.1,1157.42],[-849.85,1174.68],[-865.3,1197.5],[-880,1206.15],[-904.94,1218.7]],
 [3.67,[-908,1138.32],[-899.51,1125.09],[-896.6,1110.73]]
]

// Width, offset behind the lip, elevation of the first tread and roof.
// Adjacent lanes start on a common platform.
const structures=[
 ['dunas2',8.55,.66],['rio',3.3,0],['black',3.24,0],['twin1',7.46,.81],['remolino',3.8,0],
 ['big',5.39,1.08],['salto',3.98,0],['wow',4.28,0],['bucle',3.24,0],['tornado',3.21,0],
 ['anguila',2.55,0],['tifon',2.12,0],['tunel',2.41,0],['mini1',4.71,.542]
]
function supportPlan(slides,add){
 const platforms=[],posts=[]
 for(const [id,w,dx] of structures){
   const {track,r}=slides.find(s=>s.id===id)
   const [[x,z,h],[u,v]]=track
   const d=h<8?1.95:3.58
   const p=offset([x,z,Math.atan2(u-x,v-z)],-dx,-d/2)
   platforms.push({id,p,w,d,top:h-r})
   for(const i of [-1,1])for(const j of [-1,1])
     add('trestle',offset(p,i*(w*.5-.24),j*(d*.5-.27)),.29,.29)
 }
 // Do not put an upright through the tube underneath a crossover.
 // Neighbouring flumes can share a bent, but the bowl has its own legs.
 for(const s of slides){
   if(/^(dunas|mini)|^twin[02]|^salida/.test(s.id))continue
   let length=0
   for(let j=1;j<s.track.length;j++){
     const [x,z,h]=s.track[j],end=h-s.r
     length+=dist(s.track[j],s.track[j-1])
     if(length<7.7||end<1.6&&x< -910||j>s.track.length-4)continue
     if(posts.some(o=>dist(o.p,[x,z])<2.1)||slides.some(t=>t.track.some(([u,v,y])=>
       y<h-1.09&&Math.abs(x-u)<t.r+.53&&Math.hypot(u-x,v-z)<t.r+.445)))continue
     const p=[x,z,0]
     posts.push({p,end})
     add('upright',p,.398,.398)
     length=0
   }
 }
 return {platforms,posts}
}

// Visitors on dry land can be addressed. The swimmers use the same
// skeletons, with a different arm motion and no shadow on the water.
function publicDay(guests,wavePool){
 const visitors=[
   [-1080.22,1129.4,-1078.38,1129.77],[-1080.31,1126.98,-1078.42,1127.1],[-1079.12,1111.28,-1076.36,1111.67],
   [-1062.72,1113.35,-1066.4,1114.49],[-1062.64,1124.53,-1054,1120],[-1050.2,1107.79,-1050,1101],
   [-1058.31,1136.04,-1060,1144],[-1058.84,1137.41,-1059.3,1138],[-1049.22,1120.54,-1053,1124],
   [-1043.12,1128.71,-1042.37,1122.1],[-1033.75,1118.5,-1000,1130],[-1039.92,1139.67,-1025,1129.3],
   [-1020.52,1109.03,-1021.46,1112],[-1009.38,1103.39,-1001,1091],[-993.86,1108.67,-992.27,1106],
   [-985.7,1118.36,-959.56,1114],[-986.24,1092.24,-971.42,1091],[-971.1,1058.85,-932,1103],
   [-971.92,1059.93,-978,1058.4],[-982.48,1147,-953.9,1136],[-991.87,1154.33,-1004.38,1149],
   [-989.18,1165.92,-944.88,1155],[-987.94,1166.3,-994.1,1165],[-986.42,1188.45,-987,1201],
   [-994.39,1206.91,-989,1210],[-998.56,1197.32,-989,1204],[-964.11,1206.8,-942.57,1201],
   [-934.17,1186.67,-944.91,1200],[-934.83,1185.72,-926.07,1190],[-905.18,1216.89,-920.34,1219],
   [-892.47,1211,-899,1204],[-886.33,1217.85,-874.48,1226.34],[-872.97,1178.07,-895,1165],
   [-854.01,1165.76,-867,1184],[-952,1135,-968,1134],[-953.45,1136,-942,1140]
 ].map(([x,z,u,v],j)=>({
   type:'local',venue:'aquarama',p:[x,z],a:Math.atan2(u-x,z-v),seed:((j+1)*.71937)%1,
   v:0,from:10.1+(j%8)*.127,to:19.52-(j%5)*.177
 }))
 const swimming=[
   [-1026.84,1126.22],[-1025.47,1125.16],[-1017.6,1121.95],[-1004,1131.45],[-1025.1,1144.68],
   [-1003.6,1135.41],[-996.7,1126.92],[-1010.5,1090.6],[-998,1086],[-977.8,1087.64],
   [-970.67,1104.6],[-948.14,1199.55],[-941.7,1196.6],[-943.3,1197.7],[-932.74,1213.53],
   [-923.54,1204.83],[-954.96,1213.61],[-933.22,1223.51],[-945.17,1204.24]
 ]
 for(const [j,p] of swimming.entries()){
   const seed=((j+1)*.637179)%1
   const bank=wavePool&&collides(wavePool,...p,0)?waveBank(p,wavePool):0
   guests.push({type:'swimmer',venue:'aquarama',bank,p,a:j<2?.646+pi*j:pi*2*seed,seed,v:0,from:10.55+j%7*.19,to:19.17-j%6*.13})
 }
 return visitors
}

export function parquePlan(map,obstacles,parked){
 if(!map.roads?.some(r=>r.id===26209638))return
 const pools=(map.pools||[]).filter(p=>p[0][0]>-1060&&p[0][0]<-846&&p[0][1]>1052&&p[0][1]<1230)
 const lanes=pools.find(p=>p[0][0]===-965.1&&p[0][1]===1083.5)
 const basins=pools.filter(p=>p!==lanes)
 for(const p of basins)obstacles.push({p,parque:'pool'})
 const items=[],{guests,join}=diners()
 function add(type,p,w,d,j=0){
   items.push({type,p,w,d,j})
   if(w>0)obstacles.push({p:footprint(p,w,d),parque:type})
   return p
 }
 const front=(type,u,v,w,d,a=0,j=0)=>add(type,parkPoint(u,v,a),w,d,j)
 function run(type,[x,z],[u,v],d,j=0){
   return add(type,[(x+u)/2,(z+v)/2,Math.atan2(z-v,u-x)],Math.hypot(x-u,z-v),d,j)
 }
 // Clear span between two offices. Each passage admits a pedestrian
 // with room for a pram. A full-size car cannot fit between two rails.
 front('office',-8.827,-4.224,7.12,8.448)
 for(const x of [-5.12,.1,5.12]){
   front('pier',x,-.21,.456,.483)
   front('pier',x,-8.19,.456,.493)
 }
 for(let j=-3;j<=3;j++)front('reader',j*1.697,-3.996,.261,1.44,0,j)
 for(const x of [-5.13,5.13])front('rope',x,1.54,.19,2.4)
 for(const k of [-1,1]){
   front('fence',k*35.74,14.61,46.6,.107)
   front('oleander',k*35.83,13.89,45.73,1.12)
   front('fence',k*9.39,14.61,5.97,.107)
   front('oleander',k*9.39,13.72,5.93,1.21)
   front('palm',k*10.26,11.45,.78,.78,0,1)
   front('hedge',k*8.9,9.12,5.03,.73)
   front('box',k*5.25,9.58,.46,.54)
 }
 for(const x of [-20.72,-19.09,-17.46])front('mast',x,11.77,.172,.172)
 for(const [j,x] of [-38.6,-51.8,-73,34.8,51.3,65,84.6,106.7].entries())
   front('tree',x,10.03-.009*x,.62,.62,0,j)
 for(const j of [3,5,8,11,13,16,19,21,24,25,28,30,33,36,38,41,43]){
   const p=parkBays[j]
   parked.push({p:p.slice(0,2),a:pi-p[2],seed:((j*35+16)%103)/103,v:0,parked:true,parque:true})
   obstacles.push({p:footprint(p,1.88,4.29),parked:true,parque:'car'})
 }
 front('map',-7.98,-12.26,2.48,.249,-.38)
 front('arrow',5.44,-13.94,.37,.37)
 front('rocks',-.91,-19.29,5.6,2.78)
 for(const [j,[x,z]] of [[-13.35,-14.87],[11.52,-13.62],[-15.46,-30.46],[16.19,-32.67],[-23.87,-44.3],[27.79,-44.32]].entries())
   front('palm',x,z,.88,.88,0,j+2)
 for(const [j,[x,z,a]] of [[21.15,-28.25,.78],[23.58,-30.61,.78],[26.36,-33.16,.78],[28.96,-35.59,.78],[-22.35,-28.77,-.7],[-24.62,-31.34,-.7]].entries()){
   const p=front('table',x,z,1.8,.92,a,j)
   join('aquarama',p,p,.481,.597,10.57+j*.117,18.48-j*.07,true,j%3?0:1)
 }
 // The perimeter follows the inside of the service lane. Split the
 // long slopes into sections so the lower rail stays on the grass.
 const boundary=[
   [-1058.1,1208.2],[-1062,1228],[-1049,1230],[-1000,1243],[-944,1259],
   [-911,1264],[-859,1277],[-840,1237],[-844,1170],[-865,1126],
   [-899,1075],[-930,1057],[-975,1048],[-1020,1046],[-1033.2,1057.6]
 ]
 for(let i=1;i<boundary.length;i++){
   const a=boundary[i-1],b=boundary[i],n=Math.ceil(dist(a,b)/5.18)
   const at=k=>a.map((v,k2)=>v+(b[k2]-v)*k/n)
   for(let j=0;j<n;j++)run('screen',at(j),at(j+1),.18,j+i)
 }
 // The central banks of parasols are aligned with the short pool,
 // while the beds at Los Lagos face the water from different angles.
 const rows=[
   ...Array.from({length:6},(_,i)=>parkPoint(-12.15+4.81*i,-31.63,pi+.02)),
   ...Array.from({length:5},(_,i)=>parkPoint(-10.31+4.87*i,-36.96,pi-.13)),
   ...Array.from({length:5},(_,i)=>[-1024.5+5.25*i,1071.28+.86*i,.18]),
   ...Array.from({length:4},(_,i)=>[-957.13+i*5.14,1185.28+i*.08,.03]),
   ...Array.from({length:5},(_,i)=>[-952.24+i*5.4,1226.91+i*.04,3.15]),
   ...Array.from({length:5},(_,i)=>[-912.27,1193+5.44*i,1.53])
 ]
 const nearWater=p=>basins.some(r=>collides(r,...p.slice(0,2),2.24))
 for(const [j,p] of rows.entries()){
   if(nearWater(p))continue
   add('straw',p,.163,.163,j)
   for(const k of [-1,1])add('bed',offset(p,k*.92,.29),.723,1.99,2*j+(k>0?1:0))
 }
 add('tower',tower,8.24,8.02)
 add('clock',[-995.26,1202.76,-1.72],1.61,.25)
 add('bowl',[...bowl.slice(0,2),.735],3.64,3.64)
 run('trough',[-876.2,1178.6],[-864.8,1191.4],2.45)
 add('pirate',[-1003.6,1090.9,.56],0,0)
 add('buckets',[-1053.77,1122.98,.11],0,0)
 add('breakers',[-986.76,1131.81,-1.7],0,0)
 add('kraken',[-964.33,1103.89,-1.86],0,0)
 add('little',[-917.55,1217.43,-.038],6.83,12.08)
 add('boa',[-974.1,1091.4,-1.89],0,0)
 for(const [j,[x,z]] of [[-1038,1101],[-1031,1078],[-1013,1060],[-1040.8,1139],[-1013.15,1144.73],[-996,1147],
   [-989.2,1099.8],[-992.1,1072.86],[-984.88,1093.58],[-1047.4,1161.8],[-1018.6,1174],[-1013.96,1193.56],
   [-1006.96,1209.54],[-979.3,1186.37],[-974.17,1218.75],[-964,1226.92],[-948.14,1177.14],[-928.3,1184.4],
   [-917.22,1183.93],[-907.5,1228.56],[-900.24,1203.3],[-902.18,1188.27],[-910.58,1168.75],
   [-904.41,1157.3],[-878.3,1236],[-862.4,1220.91],[-865,1139.57],[-918.64,1069.27]].entries())
   add('palm',[x,z,0],.73,.73,j+9)
 for(const [j,[x,z,a]] of [[-967.28,1228.8,-.25],[-1029.7,1065.8,0],[-1005.84,1173.27,-1.83],[-897.64,1212.2,-1.34]].entries())
   add('kiosk',[x,z,a],5.49,3.83,j)
 for(const [j,[x,z,a]] of [[-895.84,1225.61,.22],[-887.19,1227.96,.23],[-879.04,1229.64,.24],
   [-871.3,1231.71,.24],[-873.16,1207.76,.66],[-867.34,1203.54,.68]].entries())add('picnic',[x,z,a],4.7,2.33,j)
 // Shade at the edges of the picnic area and along the high eastern
 // boundary. Keep sightlines open between the three banks of slides.
 const shade=buildingIndex([
   ...(map.buildings||[]).filter(({p:[[x,z]]})=>x> -1080&&x< -820&&z>1020&&z<1280),
   ...items.filter(o=>o.w).map(o=>({p:footprint(o.p,o.w,o.d)}))
 ])
 const rng=random(463129)
 const pines=[
   [-1032,1052,-1004,1049,5],[-974,1051,-921,1053,9],[-914,1064,-851,1146,16],
   [-964,1248,-919,1255,9],[-1020,1223,-1006,1219,4],[-910,1241,-903,1259,4],
   [-884,1262,-854,1259,6],[-960,1239,-931,1241,5],[-906,1231,-865,1238,8],
   [-852,1247,-847,1201,7],[-1057,1227,-1032,1228,4],[-875,1216,-859,1211,4]
 ]
 for(const [a,b,x,z,n] of pines)for(let i=0;i<n;i++){
   const k=i/(n-1)
   const p=[a+k*(x-a)+(rng()-.5)*5,b+k*(z-b)+(rng()-.5)*4,0]
   const size=5.8+rng()*4.43
   if(!shade(p[0],p[1],1.17))add('pine',p,.471,.471,size)
 }
 const slides=courses()
 const {platforms,posts}=supportPlan(slides,add)
 // Low sections of the slides block the path. Passages beneath the
 // higher coils stay open, including the route around the launch hill.
 for(const {track,r,id} of slides){
   if(/^dunas/.test(id)||id==='salida')continue
   for(let i=0;i<track.length-1;i+=3){
     const a=track[i],b=track[Math.min(i+3,track.length-1)]
     if(b[2]-r>(b[0]>-869?-2.96:2.33))continue
     const p=[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(a[1]-b[1],b[0]-a[0])]
     obstacles.push({p:footprint(p,dist(a,b)+.34,r*1.96),parque:'chute'})
   }
 }
 if(lanes)obstacles.push({p:lanes,parque:'hill'})
 const fields=[
   ['grass',[-1073,1044],[-909,1058],[-842,1139],[-850,1281],[-1009,1243],[-1060,1218]],
   ['patio',...footprint(parkPoint(69.54,-6.73),87,31.12)],
   ['patio',...footprint(parkPoint(-54.46,-6.85),60.45,27.56)],
   ['scrub',[-1054,1243],[-852,1293],[-861,1315],[-1057,1264]],
   ['orchard',[-969,1294],[-861,1321],[-877,1386],[-986,1355]],
   ['grassland',[-1063,1270],[-976,1291],[-995,1354],[-1071,1336]],
   ['scrub',[-862,1114],[-806,1132],[-831,1244],[-851,1281],[-838,1230],[-843,1171]],
   ['orchard',[-792,1140],[-741,1157],[-766,1268],[-815,1254]],
   ['scrub',[-1032,1038],[-978,990],[-905,1007],[-923,1047]],
   ['grassland',[-899,1008],[-831,1024],[-852,1095],[-896,1051]]
 ].map(([kind,...points])=>[kind,points])
 function reserved(x,z){
   return x> -1094&&x< -839&&z>1042&&z<1247+(x+1014)*.253
 }
 function poolFloor(ring,height){
   if(basins.includes(ring))return height(...ring[0])+.079
 }
 const wavePool=basins.find(ring=>ring[0][0]===-1030.2&&ring[0][1]===1148.3)
 return {items,guests,visitors:publicDay(guests,wavePool),wavePool,posts,platforms,slides,lanes,basins,fields,reserved,poolFloor}
}
