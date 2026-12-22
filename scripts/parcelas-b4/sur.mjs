// Llegadas de B4.7 y B4.8. Se generan una vez sobre la base y se guardan en
// docs/fidelidad/parcelas/b4/camaras-sur.json para que no se pierdan.
//   node scripts/parcelas-b4/sur.mjs            escribe las que falten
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
 // B4.7 · Gran Avinguda Jaume I, las dos aceras de norte a sur
 ['47-jaume-solares',-445.5,196,-78,4],['47-jaume-obra',-445,216,-62,4],['47-jaume-130',-444.6,247,-75,6],
 ['47-jaume-134',-444,263,-80,6],['47-jaume-136',-443.6,276,-96,6],['47-jaume-142',-443,297,-82,6],
 ['47-jaume-144',-442.4,314,-80,6],['47-jaume-146',-441.6,328,-86,6],['47-jaume-148',-440.8,341,-92,6],
 ['47-jaume-150',-440,355,-104,6],['47-gransol',-446.6,190,72,12],['47-jaume-6020',-446,210,84,7],
 ['47-jaume-pinos',-445,241,96,6],['47-jaume-palmera',-444,268,84,6],['47-jaume-castell',-443,288,78,6],
 ['47-jaume-setos',-442,318,70,6],['47-jaume-blanca',-441,340,92,8],['47-josep-esquina',-433,364.4,34,8],
 // Farja, callejón y Gladiol
 ['47-farja-seto',-530,232.4,150,6],['47-farja-arcos',-506,232.4,178,7],['47-farja-rosetas',-470,232.4,170,6],
 ['47-callejon',-521,266,96,7],['47-callejon-s',-521.5,284,62,7],['47-gladiol-ocre',-486,254,-86,8],
 ['47-gladiol-oliva',-486.4,276,-96,8],['47-gladiol-pinos',-486.4,308,-82,6],['47-gladiol-forja',-486,326,-74,6],
 ['47-gladiol-verja',-485.6,346,-100,6],['47-gladiol-brezo',-485.4,362,-110,6],['47-gladiol-teja',-486,252,80,7],
 ['47-gladiol-terracota',-486.4,284,96,7],['47-gladiol-patio',-486,318,84,7],['47-gladiol-lamas',-485.6,342,96,7],
 ['47-gladiol-seto',-485.4,360,86,6],['47-magnolia-n',-505,293.4,-20,7],['47-magnolia-s',-508,293,200,5],
 // Mas Castell y Josep García, tramo oeste
 ['47-castell-seto',-424,300.4,16,6],['47-castell-18',-400,298.6,-14,6],['47-castell-16',-382,297,6,7],
 ['47-castell-sur',-402,299,172,6],['47-castell-porton',-386,297.6,196,6],['47-josep-10',-404,361.6,8,6],
 ['47-farja-bloque',-430,227.6,170,6],['47-farja-cipres',-406,226.6,176,5],['47-farja-reja',-380,226,186,6],
 // B4.8 · Farja este
 ['48-farja-6020',-384,226,-8,7],['48-farja-granate',-340,225,-20,8],['48-farja-rampa',-306,223.6,24,7],
 ['48-farja-cana',-284,222.8,10,6],['48-farja-blanca',-248,222,6,8],['48-farja-ocres',-352,225,186,6],
 ['48-farja-adosadas',-322,224.4,172,7],['48-farja-adosadas-e',-296,223.4,190,7],['48-farja-gris',-266,223,184,7],
 // Mas Castell y Josep García, tramo este
 ['48-castell-14',-364,295.4,4,7],['48-castell-12',-347,294,0,7],['48-castell-buganvilla',-333,292.6,-14,7],
 ['48-castell-rosetones',-310,290.6,-4,6],['48-castell-3',-262,286.2,4,7],['48-castell-azul',-352,294.4,176,6],
 ['48-castell-obra',-318,291.4,184,5],['48-castell-pista',-284,288.4,176,4],['48-castell-seto',-246,284.6,190,7],
 ['48-josep-8',-350,354.2,14,7],['48-josep-5',-322,349.8,10,7],['48-josep-4',-286,345.4,4,8],
 ['48-josep-1',-258,342,16,7],['48-josep-rampa',-368,357,170,12],['48-josep-olivo',-336,352,176,14],
 ['48-josep-torre',-262,342.6,176,14],
 // La Corte y Ferrandis Salvador
 ['48-corte-89',-223,206,82,7],['48-corte-calado',-224.4,230,86,5],['48-corte-95',-227,256,90,6],
 ['48-corte-rampa',-228.4,274,96,6],['48-corte-97',-227.6,288,84,7],['48-corte-lona',-222.6,304,70,6],
 ['48-corte-salmon',-216.6,322,62,5],['48-corte-ladrillo',-227,252,-88,7],['48-corte-esquina',-226,292,-110,7],
 ['48-corte-moll',-214,326,-92,6],['48-corte-torre',-203,352,-104,14],['48-ferrandis-cipreses',-172,320,-64,6],
 ['48-ferrandis-pinos',-154,292,-70,6]
]
const file=fileURLToPath(new URL('../../docs/fidelidad/parcelas/b4/camaras-sur.json',import.meta.url))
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
 saved.push({id,sector:'B4.'+id[1],group:id.slice(0,2),arrival})
}
write(file,'[\n'+saved.map(v=>JSON.stringify(v)).join(',\n')+'\n]\n')
console.log(saved.length,'llegadas')
