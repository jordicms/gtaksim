// Llegadas de B4.5 y B4.6. Se generan una vez sobre la base y se guardan en
// docs/fidelidad/parcelas/b4/camaras-oeste.json para que no se pierdan.
//   node scripts/parcelas-b4/oeste.mjs            escribe las que falten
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
 // B4.5 · Leopoldo Querol, de norte a sur, las dos aceras
 ['45-querol44',-877.6,187.2,-68,10],['45-querol46',-878.4,201,-52,13],['45-rosa',-877.8,219.6,-35,14],
 ['45-ladrillo',-885,224.6,48,15],['45-pasaje',-882.3,184.2,128,8],['45-terracota',-885.4,211.6,128,14],
 ['45-frutas',-885.8,227.6,118,6],['45-celia',-887.6,234.6,133,15],['45-celosias',-889,247.4,132,15],
 ['45-karlos',-878.6,215.6,-138,9],['45-cochera',-879.3,238.4,-78,6],['45-pizarra',-880.6,243.6,-62,9],
 ['45-pilastras',-881.8,251.6,-62,10],['45-blanca',-882.2,263.8,-48,11],['45-esquina58',-884,279.6,-52,13],
 ['45-escuela',-882.4,284.6,-118,8],
 // Guitarrista Tárrega
 ['45-tarrega-n',-852,219.8,-38,16],['45-tarrega-e',-833,219.6,18,18],['45-tarrega-s',-860,213.6,142,17],
 ['45-tarrega-casa',-866,213.4,158,13],['45-tarrega-fin',-822,214,150,18],
 // Pasaje, Albéniz y manzanas curvas
 ['45-paso250',-812,251.6,-86,9],['45-paso-sur',-848,250.6,200,9],
 ['45-albeniz-n',-862,284.4,-38,16],['45-albeniz-n2',-836,285.4,-32,14],['45-albeniz-s',-858,279.4,142,14],
 ['45-rotonda',-821.6,287,206,13],['45-curva-e',-818.6,303,-90,12],['45-evian-n',-846,331.6,-32,14],
 ['45-evian-s',-852,331.4,150,13],['45-evian-e',-823,331,205,13],['45-querol-sur',-889.4,300,122,14],
 ['45-querol-sur2',-890.6,331,135,14],
 // Peris y avenida del Ferrocarril
 ['45-peris-hotel',-806.8,186,-88,11],['45-peris-torre',-806.6,199.6,-72,16],['45-peris-bloque',-804.6,234,-62,16],
 ['45-peris-corretgera',-804.2,262,-70,13],['45-ferro-tapia',-779.8,328,62,9],['45-ferro-tapia2',-776.6,349,48,9],
 ['45-solar',-788.4,262,92,4],
 // B4.6 · Romerets y el camino al Passeig
 ['46-palmeras',-712,206,130,7],['46-camino',-701,205,65,8],['46-verja',-699,187,75,8],
 ['46-bloque-n',-686,229,222,12],['46-bloque-e',-671,249,236,13],['46-bloque-s',-655,276,250,12],
 ['46-romerets-pinos',-634,301,232,6],['46-romerets-chalet',-611.6,337,-62,5],
 ['46-romerets-esquina',-645,287.6,104,6],['46-romerets-15',-621.6,316,68,8],['46-romerets-23',-608.6,342,52,8],
 // Cremaller y Nou d'Octubre
 ['46-cremaller-n',-663,301,-48,12],['46-cremaller-n2',-688,326,-42,13],['46-cremaller-pinos',-664,299,140,7],
 ['46-cremaller-3',-688,325,132,4],['46-cremaller-solar',-706,352,72,3],
 ['46-octubre',-641,355.8,8,5],['46-octubre-e',-622,354.8,-18,5],
 // Magnòlia
 ['46-magnolia-15',-622,289.2,168,8],['46-magnolia-9',-588,290.4,188,8],['46-magnolia-7',-566.4,291.2,168,6],
 ['46-magnolia-pista',-590,292,-10,5],['46-magnolia-torre',-628,290,-8,6],['46-magnolia-e',-556,292.4,28,4],
 // Farja, las dos aceras, y el camino peatonal
 ['46-farja-34',-662,226.4,-22,6],['46-farja-solar',-633,228,8,3],['46-farja-22',-608,229.6,2,5],
 ['46-farja-20',-585,230.8,4,10],['46-farja-verja',-570,233,0,7],['46-farja-20e',-556.6,232.6,6,10],
 ['46-farja-ladrillo',-664,225,160,6],['46-farja-torre',-631,227,172,7],['46-farja-ocre',-588,228.8,182,7],
 ['46-farja-obra',-557,230.2,176,8],['46-camino-farja',-648.9,214,-62,6]
]
const file=fileURLToPath(new URL('../../docs/fidelidad/parcelas/b4/camaras-oeste.json',import.meta.url))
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
