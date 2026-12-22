// Llegadas de C · casco y Almadrava. Se generan una vez sobre la base y se
// guardan en docs/fidelidad/parcelas/c-casco/camaras.json. Antes y después
// usan la misma: una llegada guardada no se recalcula.
//   node scripts/parcelas-c/casco.mjs
//   BRISA_PUNTOS=<ruta absoluta del json> BRISA_SALIDA=<carpeta> \
//     node scripts/parcelas-b4/camaras.mjs --todas
import {readFileSync as read,writeFileSync as write,existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import data from '../../data/benicassim.json' with {type:'json'}
import plots from '../../data/plots.json' with {type:'json'}
import {survey} from '../../src/survey.js'
import {simulation} from '../../src/sim.js'
import {jump} from '../../src/trips.js'
import {dist} from '../../src/geo.js'

// Nombre, parcela, metros hacia la calle, metros a lo largo e inclinación.
// El punto sale del frente más largo de la parcela y mira a su centro.
const puntos=[
 // -6,-3
 ['63-bayer-pares',6075,8,-9,14],['63-bayer-nones',6104,8,8,14],['63-agueda-mercat',6174,8,-5,12],
 ['63-agueda-sur',6162,8,9,12],['63-tomas-106',6096,9,-8,14],['63-tomas-viejas',6133,10,8,12],
 ['63-rita',6119,8,6,14],['63-vinya',6122,7,-7,10],['63-moscatell',6297,10,8,18],['63-mar',6066,9,-6,14],
 // -5,-3
 ['53-violant-68',1252,13,-9,6],['53-violant-80',1258,13,8,6],['53-violant-56',1248,13,8,6],
 ['53-bayer-55',6080,10,-9,18],['53-bayer-41',6085,8,7,14],['53-tomas-140',6278,12,-9,16],
 ['53-clot-28',1236,11,8,10],['53-bayer-69',6283,9,7,14],
 // -4,-3
 ['43-pobla-3',1244,10,-7,8],['43-pobla-14',1215,10,7,7],['43-pobla-22',1220,10,-7,7],
 ['43-terramar',6221,12,8,8],['43-violant-44',1223,11,-7,7],['43-violant-52',1211,11,7,7],['43-pobla-10',1214,10,6,6],
 // -3,-3
 ['33-jaume-51',1314,13,-8,8],['33-jaume-57',1299,12,8,8],['33-violant-24',1309,11,-7,8],
 ['33-america-3',1302,10,6,7],['33-pollosa-1',1317,10,-6,8],['33-violant-36',1200,11,6,8],['33-pollosa-2',1312,10,6,8],
 // -2,-3
 ['23-agulles-5',1311,14,-10,12],['23-agulles-6',1372,14,10,16],['23-tarrega',1347,13,-9,9],
 ['23-salat',1310,14,9,14],['23-violant-6',1350,11,6,7],['23-violant-11',1336,10,-6,7],['23-violant-18',1307,10,6,8],
 // -1,-3
 ['13-artola-13',1361,12,-6,8],['13-artola-14',1362,11,7,7],['13-artola-15',1363,11,6,8],['13-artola-18',1366,20,-9,24],
 ['13-artola-19',1368,11,6,8],['13-corte-14',1371,18,10,22],['13-corte-18',1370,16,-9,18],['13-artola-22',1324,11,6,8],
 // -6,-4
 ['64-moscatell-7',1119,8,-7,12],['64-antoni-6',1112,8,7,13],['64-antoni-13',6292,11,-8,18],['64-antoni-16',1121,8,7,14],
 ['64-antoni-21',6309,8,-8,14],['64-antoni-28',1131,9,8,12],['64-agueda-43',6156,9,7,12],['64-vinya-10',6315,8,-7,14],
 ['64-rita-21',1127,10,8,14],
 // -5,-4
 ['54-albereda-1',1106,10,-8,10],['54-albereda-5',1104,10,7,14],['54-moscatell-tapia',1102,9,-8,8],
 ['54-tomas-171',1108,9,6,12],['54-barcelona-2',1239,16,-8,8],['54-pobla-19',1238,11,7,7],['54-pobla-17',1264,11,-7,7],
 // -4,-4
 ['44-albocasser-4',1228,11,-6,7],['44-albocasser-12',1232,11,6,7],['44-balma-6',1208,11,-6,8],['44-balma-12',1205,11,6,8],
 ['44-sarthou-9',1195,12,7,8],['44-sarthou-10',1318,14,-9,12],['44-sarthou-13',1194,11,6,7],['44-pobla-32',1192,11,-6,7],
 // -3,-4
 ['34-sarthou-1',1315,14,-9,12],['34-jaume-32',1358,13,7,8],['34-jaume-33',1406,17,9,18],['34-sarthou-2',1397,13,-7,10],
 ['34-sarthou-6',1354,12,7,7],['34-sarthou-7',1196,11,-6,7],
 // -2,-4
 ['24-comin-3',1401,18,-10,22],['24-comin-5',1400,18,9,20],['24-agulles-14',1407,15,9,18],
 // -1,-4
 ['14-artola-3',1388,12,-6,9],['14-artola-4',1389,12,6,12],['14-artola-5',1390,12,-6,9],['14-artola-6',1391,12,5,8],
 ['14-artola-9',1394,12,-5,8],['14-artola-10',1395,12,6,9],['14-corte-6',1404,20,-9,24],['14-corte-10',1405,20,9,22]
]
const file=fileURLToPath(new URL('../../docs/fidelidad/parcelas/c-casco/camaras.json',import.meta.url))
const saved=existsSync(file)?JSON.parse(read(file,'utf8')):[]
const map={...data,street:survey(data)},s=simulation(map)
const round=p=>p.map(v=>+v.toFixed(2))
const inside=(p,x,z)=>{
 let hit=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,b]=p[i],[c,d]=p[j]
   if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)hit=!hit
 }
 return hit
}
const near=plots.filter(p=>p[0][0]>-1150&&p[0][0]<50&&p[0][1]>-800&&p[0][1]<-280)
// Longest run of the plot line with open public ground in front of it.
function frente(cp){
 const p=plots[cp]
 let best=[0]
 let area=0
 for(let i=0;i<p.length;i++){const [a,b]=p[i],[c,d]=p[(i+1)%p.length];area+=a*d-c*b}
 const side=area>0?1:-1
 for(let i=0;i<p.length;i++){
   const a=p[i]
   let j=i+1,b=p[j%p.length]
   const [x,z]=a,ang=Math.atan2(b[1]-z,b[0]-x)
   while(j<i+p.length-1){
     const c=p[(j+1)%p.length],t=Math.atan2(c[1]-b[1],c[0]-b[0])
     if(Math.abs(Math.atan2(Math.sin(t-ang),Math.cos(t-ang)))>.2)break
     b=c;j++
   }
   const l=dist(a,b),n=[side*(b[1]-a[1])/l,-side*(b[0]-a[0])/l],m=[(a[0]+b[0])/2,(a[1]+b[1])/2]
   if([2,4,6].some(r=>near.some(q=>inside(q,m[0]+n[0]*r,m[1]+n[1]*r))))continue
   if(l>best[0])best=[l,m,n]
 }
 return best
}
function stand(p){
 if(s.safe(p,.42))return p
 for(let r=.15;r<12;r+=.15)for(let a=0;a<6.28;a+=.36){
   const q=round([p[0]+r*Math.sin(a),p[1]+r*Math.cos(a)])
   if(s.safe(q,.43))return q
 }
 throw Error('Sin acceso a pie '+p)
}
// The parked car stays behind the visitor, out of the picture.
function car(w,a){
 let best=Infinity,spot
 for(let r=9;r<35;r+=4)for(let k=0;k<16;k++){
   const th=a+Math.PI+Math.PI*k/8,q=s.net.snap([w[0]+r*Math.sin(th),w[1]-r*Math.cos(th)],true,true).p
   if(!s.safe(q,1.42)||dist(q,w)<8.6)continue
   const score=dist(q,w)+Math.max(0,5-(q[1]-w[1])*Math.cos(a)+(q[0]-w[0])*Math.sin(a))*.8
   if(score<best){best=score;spot=q}
 }
 return round(spot??s.net.snap(w,true,true).p)
}
for(const [id,cp,out,along,tilt] of puntos){
 if(saved.some(v=>v.id===id))continue
 const [l,m,n]=frente(cp)
 if(!l){console.log('Sin frente',id,cp);continue}
 const want=[m[0]+n[0]*out-n[1]*along,m[1]+n[1]*out+n[0]*along],walk=stand(round(want))
 const look=+Math.atan2(m[0]-walk[0],walk[1]-m[1]).toFixed(6)
 if(dist(walk,want)>1.5)console.log(id,'movido',dist(walk,want).toFixed(1))
 const arrival={walk,point:car(walk,look),look,lift:+(5*Math.tan(tilt*Math.PI/180)-.55).toFixed(4),time:655,mode:3,first:true}
 jump(s,arrival)
 if(s.blocked(...s.player(),.32)||!s.safe(s.car))console.log('Revisar',id,arrival.point)
 saved.push({id,sector:'C.casco',group:id.slice(0,2),arrival})
}
write(file,'[\n'+saved.map(v=>JSON.stringify(v)).join(',\n')+'\n]\n')
console.log(saved.length,'llegadas')
