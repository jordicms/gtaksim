// Llegadas de las dos casillas del casco de B2. Se generan una vez sobre la
// base y se guardan en docs/fidelidad/parcelas/b2/camaras.json.
//   node scripts/parcelas-b2/llegadas.mjs         escribe las que falten
//   BRISA_PUNTOS=<ruta absoluta del json> BRISA_SALIDA=<carpeta> \
//     node scripts/parcelas-b4/camaras.mjs --todas
// Una llegada ya guardada no se recalcula: antes y después usan la misma.
import {readFileSync as read,writeFileSync as write,existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import data from '../../data/benicassim.json' with {type:'json'}
import {survey} from '../../src/survey.js'
import {simulation} from '../../src/sim.js'
import {jump} from '../../src/trips.js'
import {dist} from '../../src/geo.js'

// Nombre, X, Z, rumbo en grados (0 hacia −Z, 90 hacia +X) e inclinación.
const puntos=[
 // -7,-2 · La Comba, de este a oeste
 ['72-comba-fila',-1152,-223,-66,9],['72-comba-bar',-1165,-223.6,-6,11],['72-comba-6',-1177,-225,-2,13],
 ['72-comba-10',-1187,-226,0,14],['72-comba-12',-1195,-227,8,15],['72-comba-16',-1210,-227.6,-4,15],
 ['72-comba-20',-1226,-229.4,-2,20],['72-comba-medianera',-1247,-232.4,68,14],['72-comba-casa',-1257,-235.4,-22,5],
 ['72-solar-este',-1147,-240,-98,8],
 // Montevideo, Uruguay y la urbanización del 25 d'Abril
 ['72-montevideo',-1266,-262,78,7],['72-uruguay-13',-1254,-281,38,7],['72-uruguay-rosa',-1247,-280.4,176,3],
 ['72-uruguay-oeste',-1259,-283,-42,7],
 ['72-abril-norte',-1250,-222.6,-128,5],['72-abril-este',-1258,-186,-78,6],['72-abril-sur',-1275,-114,-52,6],
 // Edificio municipal y esquina con la plaza
 ['72-municipal-o',-1096,-240,84,9],['72-municipal-s',-1088,-226,28,10],['72-municipal-n',-1091,-266,128,9],
 ['72-salz-31',-1089,-201,142,15],['72-salz-29',-1085,-206,146,13],
 // -7,-1 · les Oliveres, de norte a sur
 ['71-olivers-pico',-1107,-190,118,12],['71-olivers-frente',-1114,-178,116,10],['71-olivers-32',-1118,-162,82,11],
 ['71-olivers-26',-1124,-143,84,14],['71-salz-esquina',-1122,-124,46,15],['71-salz-12',-1100,-121.6,2,13],
 ['71-salz-10',-1091,-121,0,12],['71-olivers-nou',-1122,-125,162,11],['71-olivers-17',-1131,-96,102,12],
 ['71-olivers-lacolada',-1139,-58,52,12],['71-camins-20',-1112,-49,-6,9],['71-camins-18',-1098,-44,12,13],
 ['71-salz-dinamic',-1103,-126,180,15],['71-salz-clinica',-1090,-125,184,13],
 ['71-camins-22',-1141,-61,150,14],['71-olivers-seta',-1146,-41,92,14],['71-camins-24',-1112,-56,198,14],
 ['71-olivers-solar',-1150,-27,82,5],['71-olivers-27',-1153,-15,88,14],['71-olivers-29',-1158,-4,102,13],
 ['71-olivers-29s',-1160,17,70,12],
 ['71-dolors-90',-1076,-9,-86,8],['71-dolors-94',-1076,1,-80,8],
 ['71-muntaner-taller',-1237,-93.2,118,4],['71-tarrega-taller',-1218,-28,-28,4],
 ['71-tarrega-hilera',-1284,-44.4,-60,6],['71-muntaner-hilera',-1262,-99.4,-102,6],['71-hilera-puerta',-1246,-97,-150,4]
]
const file=fileURLToPath(new URL('../../docs/fidelidad/parcelas/b2/camaras.json',import.meta.url))
const saved=existsSync(file)?JSON.parse(read(file,'utf8')):[]
const map={...data,street:survey(data)},s=simulation(map)
const round=p=>p.map(v=>+v.toFixed(2))
// Nearest walkable spot to the wanted one, reported when it moves.
function stand(p){
 if(s.safe(p,.42))return p
 for(let r=.15;r<9;r+=.15)for(let a=0;a<6.28;a+=.36){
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
for(const [id,x,z,deg,tilt] of puntos){
 if(saved.some(v=>v.id===id))continue
 const walk=stand([x,z]),look=+(deg*Math.PI/180).toFixed(6)
 if(dist(walk,[x,z])>.15)console.log(id,x,z,'→',...walk)
 const arrival={walk,point:car(walk,look),look,lift:+(5*Math.tan(tilt*Math.PI/180)-.55).toFixed(4),time:655,mode:3,first:true}
 jump(s,arrival)
 if(s.blocked(...s.player(),.32)||!s.safe(s.car))console.log('Revisar',id,arrival.point)
 saved.push({id,sector:id[1]==='2'?'-7,-2':'-7,-1',group:id.slice(0,2),arrival})
}
write(file,'[\n'+saved.map(v=>JSON.stringify(v)).join(',\n')+'\n]\n')
console.log(saved.length,'llegadas')
