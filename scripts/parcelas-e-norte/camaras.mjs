// Llegadas de E norte. Se generan una vez sobre la base y se guardan en
// docs/fidelidad/parcelas/e-norte/camaras.json: antes y después usan la misma.
//   node scripts/parcelas-e-norte/camaras.mjs
//   BRISA_PUNTOS=<ruta absoluta del json> BRISA_SALIDA=<carpeta> \
//     node scripts/parcelas-b4/camaras.mjs --todas
import {readFileSync as read,writeFileSync as write,existsSync,mkdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import data from '../../data/benicassim.json' with {type:'json'}
import {survey} from '../../src/survey.js'
import {simulation} from '../../src/sim.js'
import {jump} from '../../src/trips.js'
import {dist} from '../../src/geo.js'

// Nombre, desde dónde (X, Z), hacia dónde (X, Z) e inclinación en grados.
const puntos=[
 // -1,7 · Ferrandis Salvador
 ['17-mar-4877',-162,1262,-138,1262,7],['17-mar-4876',-162,1278,-138,1287,7],['17-mar-4871n',-164,1300,-142,1306,7],
 ['17-mar-4871s',-168,1322,-146,1328,7],['17-mar-4878',-172,1372,-140,1374,6],['17-mar-4880',-177,1430,-155,1425,7],
 ['17-playa-4871',-92,1330,-128,1318,5],
 // -2,7 · el Faro, el Cid, Felip II y Eivissa
 ['27-ferrandis-4885',-158,1316,-186,1297,14],['27-faro-4886',-232,1262,-234,1286,7],['27-faro-4891',-330,1258,-341,1282,7],
 ['27-cid-4887',-268,1304,-257,1290,7],['27-cid-4889',-312,1300,-303,1288,8],['27-cid-4861',-256,1306,-215,1322,12],
 ['27-ferrandis-4862',-163,1386,-198,1360,14],['27-felip-4860',-350,1366,-315,1340,24],['27-felip-4848',-350,1362,-342,1376,8],
 ['27-ferrandis-4854',-172,1440,-203,1416,20],['27-eivissa-4855',-292,1441,-262,1424,18],['27-eivissa-4856',-316,1438,-304,1420,9],
 // -3,7 · Gran Avinguda, el Cid, Felip II, José Tárrega, Matilde Salvador
 ['37-jaume-4894',-411,1272,-386,1280,7],['37-cid-4893',-380,1296,-372,1283,8],['37-jaume-4859',-412,1306,-392,1316,7],
 ['37-jaume-4858',-413,1346,-388,1337,7],['37-jaume-4846',-414,1364,-396,1376,7],['37-eivissa-4857',-405,1424,-380,1404,10],
 ['37-opera-4811',-478,1330,-478,1305,8],['37-tarrega-4818',-480,1412,-496,1434,6],
 // -4,7 · Ferrocarril, Matilde Salvador, Xarq Al-Andalus, Jordi de Sant Jordi
 ['47-matilde-4812',-631,1303,-645,1277,9],['47-pasaje-4812',-618,1294,-622,1270,8],['47-matilde-4813',-678,1290.6,-660,1304,8],
 ['47-ferro-4813',-722,1330,-698,1326,8],['47-xarq-4845',-648.4,1358,-664,1368,8],['47-xarq-4838',-653,1392,-672,1400,8],
 ['47-xarq-4833',-658,1396,-640,1404,9],['47-xarq-4836',-648,1336,-630,1343,7],['47-jordi-4836',-575.5,1345,-600,1353,9],
 ['47-jordi-4817',-588,1384,-603,1380,8],
 // -6,7 y las casillas de campo
 ['67-gimeno-4553',-1000,1372,-1000,1340,5],['67-sala-4552',-1062,1386,-1046,1404,5],['67-explanada-4600',-1035,1350,-1042,1340,5],
 ['57-campo',-800,1350,-850,1330,2],['77-campo',-1170,1350,-1200,1340,2],['87-campo',-1370,1330,-1400,1350,2],
 ['97-campo',-1500,1330,-1560,1340,2]
]
const file=fileURLToPath(new URL('../../docs/fidelidad/parcelas/e-norte/camaras.json',import.meta.url))
const saved=existsSync(file)?JSON.parse(read(file,'utf8')):[]
const map={...data,street:survey(data)},s=simulation(map)
const round=p=>p.map(v=>+v.toFixed(2))
function stand(p){
 if(s.safe(p,.42))return p
 for(let r=.15;r<16;r+=.15)for(let a=0;a<6.28;a+=.36){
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
for(const [id,x,z,u,v,tilt] of puntos){
 if(saved.some(v=>v.id===id))continue
 const want=[x,z],walk=stand(want),look=+Math.atan2(u-walk[0],walk[1]-v).toFixed(6)
 if(dist(walk,want)>1.5)console.log(id,'movido',dist(walk,want).toFixed(1),walk)
 const arrival={walk,point:car(walk,look),look,lift:+(5*Math.tan(tilt*Math.PI/180)-.55).toFixed(4),time:655,mode:3,first:true}
 jump(s,arrival)
 if(s.blocked(...s.player(),.32)||!s.safe(s.car))console.log('Revisar',id,arrival.point)
 saved.push({id,sector:'E.norte',group:id.slice(0,2),arrival})
}
mkdirSync(new URL('.','file://'+file),{recursive:true})
write(file,'[\n'+saved.map(v=>JSON.stringify(v)).join(',\n')+'\n]\n')
console.log(saved.length,'llegadas')
