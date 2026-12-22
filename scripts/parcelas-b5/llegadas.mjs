// Llegadas de B5. Se calculan una vez sobre la base y se guardan en
// docs/fidelidad/parcelas/b5/camaras.json. Una llegada guardada no cambia:
// antes y después usan la misma.
//   node scripts/parcelas-b5/llegadas.mjs
//   BRISA_PUNTOS=<ruta absoluta del json> BRISA_SALIDA=<carpeta> \
//     node scripts/parcelas-b4/camaras.mjs --todas
import {readFileSync as read,writeFileSync as write,existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import data from '../../data/benicassim.json' with {type:'json'}
import {survey} from '../../src/survey.js'
import {simulation} from '../../src/sim.js'
import {jump} from '../../src/trips.js'
import {dist} from '../../src/geo.js'

// Nombre, X, Z, rumbo en grados (0 hacia −Z, 90 hacia +X) e inclinación.
const puntos=[
 // −1,−2 · la Corte, lado del mar, de sur a norte
 ['51-ordesa',-165,-198,62,17],['51-ordesa-puerta',-163.6,-207,97,5],['51-ordesa-cocheras',-161.5,-222,118,6],
 ['51-corte55',-160.4,-236,78,17],['51-corte55-puerta',-155.8,-262,122,8],['51-corte53',-154.6,-272,58,13],
 ['51-corte53-frente',-153.6,-281,90,14],['51-villamar',-151.6,-299,72,11],['51-villamar-reja',-150.6,-309,112,7],
 ['51-corte49',-149.4,-321,92,5],['51-corte49-norte',-147.6,-335,82,4],['51-corte47',-146.2,-350,90,4],
 ['51-corte45',-144,-363,74,4],
 // la Corte, lado interior
 ['51-corte42',-155.6,-241,-92,5],['51-corte40',-155,-252,-92,5],['51-corte38',-153.4,-262,-92,5],
 ['51-corte38-norte',-152.4,-271,-88,5],['51-corte36',-151,-287,-90,5],['51-europa',-149.4,-305,-104,6],
 ['51-corte-solar',-148.6,-317,-70,4],
 // a lo largo
 ['51-corte-sur',-158.5,-216,8,7],['51-corte-norte',-145.6,-346,187,7],['51-vegas-fin',-172,-231,88,10],
 // pasaje hasta el paseo
 ['51-pasaje-ordesa',-100,-229.6,170,24],['51-pasaje-55',-128,-228,24,22],['51-pasaje-28',-84,-230.4,8,24],
 // Bernat Artola
 ['51-artola30',-31,-205,-86,19],['51-artola30-pasaje',-34,-228,-122,19],['51-artola28',-34.5,-240,-62,20],
 ['51-artola28-verja',-36.5,-256,-92,8],['51-artola27',-38,-275,-96,8],['51-artola26',-38,-291,-84,7],
 ['51-artola26-norte',-39.4,-308,-112,6],['51-artola25',-40.4,-322,-80,6],['51-artola25-norte',-41.4,-336,-96,6],
 ['51-artola24',-42,-348,-88,4],['51-artola23',-42.4,-361,-94,4],['51-paseo-sur',-34,-203,-14,10],
 ['51-paseo-norte',-43,-352,184,12],
 // −1,1 · Ferrandis Salvador, lado del mar, de norte a sur
 ['58-ferrandis17',-93.4,183.4,121,5],['58-ferrandis17-sur',-101,196,116,5],['58-ferrandis19',-108.4,208.4,121,5],
 ['58-ferrandis21',-119,224.4,112,6],['58-ferrandis21-casa',-126.4,236,121,7],['58-ferrandis21-pinos',-136,251,121,6],
 ['58-ferrandis21-sur',-147,269,118,5],['58-bajada',-155,284,104,4],['58-ferrandis25',-163.6,296,121,6],
 ['58-ferrandis25-sur',-176,316,121,6],['58-ferrandis27',-188.6,338,121,8],['58-ferrandis27-sur',-198,356,92,8],
 // lado interior
 ['58-ferrandis18',-101.6,220,-62,7],['58-ferrandis20',-110,233,-55,7],
 // a lo largo
 ['58-ferrandis-largo-n',-92,190,207,8],['58-ferrandis-largo-s',-168,312,27,8],
 // playa
 ['58-playa17',-46,221,-28,6],['58-playa21',-80,256,-52,7],['58-playa21-sur',-101,288,-62,7],
 ['58-playa25',-114,322,-72,7],['58-playa27',-131,366,-74,7],['58-tarima',-110.8,300,21.5,4],
 // 0,−1 · 0,−2 · 0,1
 ['52-litoral-este',100,-41.5,83,2],['52-litoral-oeste',20,-55.7,-130,3],['52-litoral-tierra',60,-50,-150,4],
 ['59-orilla-norte',6,-262,90,2],['59-orilla-norte-tierra',6,-262,-90,6],['59-orilla-larga',4,-190,8,3],
 ['50-orilla-sur',4,190,90,2],['50-orilla-sur-tierra',4,190,-60,5],['50-orilla-larga',4,186,190,3]
]
const file=fileURLToPath(new URL('../../docs/fidelidad/parcelas/b5/camaras.json',import.meta.url))
const saved=existsSync(file)?JSON.parse(read(file,'utf8')):[]
const map={...data,street:survey(data)},s=simulation(map)
const round=p=>p.map(v=>+v.toFixed(2))
// Nearest walkable spot to the wanted one, reported when it moves.
function stand(p){
 if(s.safe(p,.42))return p
 for(let r=.15;r<30;r+=.15)for(let a=0;a<6.28;a+=.36){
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
const cells={51:'-1,-2',58:'-1,1',52:'0,-1',59:'0,-2',50:'0,1'}
for(const [id,x,z,deg,tilt] of puntos){
 if(saved.some(v=>v.id===id))continue
 const walk=stand([x,z]),look=+(deg*Math.PI/180).toFixed(6)
 if(dist(walk,[x,z])>.15)console.log(id,x,z,'→',...walk)
 const arrival={walk,point:car(walk,look),look,lift:+(5*Math.tan(tilt*Math.PI/180)-.55).toFixed(4),time:655,mode:3,first:true}
 jump(s,arrival)
 if(s.blocked(...s.player(),.32)||!s.safe(s.car))console.log('Revisar',id,arrival.point)
 saved.push({id,sector:cells[id.slice(0,2)],group:id.slice(0,2),arrival})
}
write(file,'[\n'+saved.map(v=>JSON.stringify(v)).join(',\n')+'\n]\n')
console.log(saved.length,'llegadas')
