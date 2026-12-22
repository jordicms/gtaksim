// Llegadas de D sur. Se generan una vez sobre la base y se guardan en
// docs/fidelidad/parcelas/d-sur/camaras.json: antes y después usan la misma.
//   node scripts/parcelas-d-sur/camaras.mjs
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
 // -1,5 · Ferrandis Salvador y Frares
 ['15-mar-5267',-138,931,-117,916,7],['15-mar-5266',-138,988,-114,972,7],['15-mar-5265',-137,1034,-118,1018,6],
 ['15-mar-5095',-139,1036,-117,1046,6],['15-frares-4982',-151,1031,-164,1046,5],['15-villas-5100',-126,1019,-154,1008,8],
 ['15-playa-5266',-86,984,-112,978,5],['15-ferrandis-5099',-137,968,-166,962,24],
 // -1,6 · Ferrandis Salvador y els Terrers
 ['16-mar-5094',-141,1086,-122,1096,7],['16-mar-5093',-147,1122,-124,1112,8],['16-mar-5092',-149,1146,-126,1135,8],
 ['16-mar-5091',-151,1163,-128,1154,6],['16-mar-4875',-152,1202,-128,1190,7],['16-mar-4874',-154,1214,-130,1203,7],
 ['16-mar-4872',-159,1252,-128,1238,7],['16-terrers-4985',-180,1166,-168,1150,7],
 // -2,5 · Frares, Lluís Vives y Castell Sufera
 ['25-frares-4991',-322,1028,-335,1042,7],['25-frares-4980',-304,1028,-280,1052,24],['25-sufera-4994',-361,1042,-345,1070,8],
 ['25-frares-4983',-245,1031,-222,1062,14],['25-frares-4981',-212,1030,-196,1044,6],['25-frares-5101',-312,1031,-285,1008,22],
 ['25-frares-locales',-240,1032,-222,1020,7],['25-pasqual-5097',-364,938,-336,918,18],['25-frares-5103',-352,1030,-336,1006,14],
 // -2,6 · els Terrers, Vallet Chornet y el Faro
 ['26-vives-4988',-309,1131,-284,1100,16],['26-vives-4992',-308.5,1112,-335,1092,22],['26-terrers-4987',-314,1166,-286,1144,14],
 ['26-terrers-4989',-243,1168,-232,1152,7],['26-terrers-4984',-232,1168,-196,1128,24],['26-vallet-4903',-246,1217,-226,1194,24],
 ['26-vallet-4904',-300,1215,-288,1200,9],['26-vallet-4905',-326,1214,-332,1200,8],['26-vallet-4900',-296,1214,-284,1230,7],
 ['26-vallet-4899',-234,1218,-226,1232,8],['26-faro-4898',-206,1266,-196,1250,9],
 // -3,5 · Jaume I, Frares, Albacete y Sant Pasqual
 ['35-frares-4911',-404,1029,-392,1044,8],['35-frares-4913',-418,1033,-442,1052,6],['35-frares-4999',-426,1020,-446,1000,9],
 ['35-albacete-5030',-479,968,-495,958,8],['35-albacete-5029',-477,938,-502,922,8],['35-jaume-5001',-414,908,-438,916,8],
 ['35-jaume-5106',-412,944,-392,930,8],['35-jaume-5096',-411,970,-390,962,6],['35-jaume-4998',-414,952,-448,958,6],
 // -3,6 · Jaume I, Albacete, els Terrers y Vallet Chornet
 ['36-jaume-4909',-408,1130,-390,1142,8],['36-jaume-4910',-409,1118,-388,1108,7],['36-jaume-4914',-406.5,1101,-440,1090,8],
 ['36-albacete-4912',-460,1130,-444,1120,8],['36-albacete-4917',-464,1152,-446,1142,7],['36-terrers-4901',-394,1158.5,-384,1176,8],
 ['36-jaume-4908',-409,1196,-394,1186,8],['36-vallet-4907',-386,1214,-374,1200,8],['36-jaume-4895',-412,1218,-372,1234,24],
 // -4,5 · Frares y Quatre Vents
 ['45-frares-5049',-648,967,-638,930,8],['45-frares-5049b',-694,942,-674,914,8],['45-quatre-5040',-597,923,-613,917,8],
 ['45-quatre-5036',-606,942,-586,938,8],['45-frares-5036',-578,986,-572,955,8],['45-frares-5035',-556,997,-540,962,6],
 ['45-frares-solar',-668,944,-660,980,2],
 // -4,6 y las casillas sin edificios o con una sola pieza
 ['46-ferrocarril',-714,1140,-670,1180,3],['55-frares',-740,900,-800,960,2],['65-buddha',-1010,1014,-1040,1024,8],
 ['65-buddha-frente',-1078,1012,-1046,1019,6],['75-gasolinera',-1090,900,-1112,892,4],['05-orilla',-20,960,-110,985,2],['56-campo',-724,1160,-800,1170,2],
 ['66-aquarama',-1086,1130,-1060,1150,6],['76-campo',-1090,1190,-1170,1190,3],['86-tossalet',-1330,1180,-1370,1170,3],
 ['96-seixa',-1450,1190,-1540,1180,3],['06-orilla',-60,1130,-125,1130,2]
]
const file=fileURLToPath(new URL('../../docs/fidelidad/parcelas/d-sur/camaras.json',import.meta.url))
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
 saved.push({id,sector:'D.sur',group:id.slice(0,2),arrival})
}
mkdirSync(new URL('.','file://'+file),{recursive:true})
write(file,'[\n'+saved.map(v=>JSON.stringify(v)).join(',\n')+'\n]\n')
console.log(saved.length,'llegadas')
