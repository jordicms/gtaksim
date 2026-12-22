// Llegadas de D · centro. Se generan una vez y se guardan en
// docs/fidelidad/parcelas/d-centro/camaras.json. Antes y después usan la
// misma: una llegada guardada no se recalcula.
//   node scripts/parcelas-d/centro.mjs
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
import {lindes,calles} from '../../src/parcelasD/centro/lindes.js'

// Nombre, parcela, calle, metros hacia la calle, metros a lo largo e
// inclinación. El punto sale del frente más largo a esa calle y mira a su
// centro. Con dos coordenadas en vez de calle, la cámara va a ese punto.
const puntos=[
 // -1,3
 ['13-ferrandis-50',5662,'Ferrandis',9,-8,8],['13-ferrandis-48',5663,'Ferrandis',9,7,8],['13-ferrandis-53',5664,'Ferrandis',9,-6,8],
 ['13-ferrandis-42',5665,'Ferrandis',9,6,8],['13-ferrandis-49',5666,'Ferrandis',10,-9,7],['13-ferrandis-tierra',5276,'Ferrandis',9,5,8],
 // -2,3
 ['23-torre-argentina',5450,'Argentina',6,-24,26],['23-torre-ferrandis',5450,'Ferrandis',14,10,28],['23-ferrandis-5451',5451,'Ferrandis',9,6,8],
 ['23-ferrandis-5275',5275,'Ferrandis',9,-7,8],['23-argentina-13',5449,'Argentina',5,-24,16],['23-argentina-17',5448,'Argentina',6,11,8],
 ['23-miravet-5455',5455,'Miravet',3,-13,8],['23-miravet-5454',5454,'Miravet',3,12,8],['23-miravet-5453',5453,'Miravet',3,9,8],
 ['23-miravet-5452',5452,'Miravet',3,-14,8],['23-miravet-5272',5272,'Miravet',3,12,8],['23-miravet-5273',5273,'Miravet',3,-14,8],
 ['23-miravet-5271',5271,'Miravet',3,12,8],['23-colonia-argentina',5671,'Argentina',6,30,8],
 // -3,3
 ['33-torres-jaume',5279,'Jaume',11,-14,26],['33-jaume-5270',5270,'Jaume',11,-7,8],['33-jaume-5446',5446,'Jaume',11,7,8],
 ['33-argentina-esquina',5447,'Argentina',6,-22,18],['33-jaume-174',5289,'Jaume',11,6,9],['33-jaume-182',5176,'Jaume',11,7,9],
 ['33-jaume-184',5178,'Jaume',11,-7,8],['33-jaume-5177',5177,'Jaume',11,7,8],['33-romerets-5177',5177,'Romerets',4.5,-10,8],
 ['33-romerets-53',5180,'Romerets',8,6,9],['33-romerets-5184',5184,'Romerets',8,6,8],['33-joanot-5',5174,'Joanot',5,9,8],
 ['33-joanot-14',5183,'Joanot',8,8,8],['33-joanot-5173',5173,'Joanot',5,9,8],
 // -4,3
 ['43-joanot-16',5038,'Romerets',8,9,8],['43-joanot-5189',5189,'Joanot',9,-12,9],['43-octubre-5189',5189,'Octubre',9,6,9],
 ['43-joanot-22',5004,'Joanot',8,-8,9],['43-octubre-5122',5122,'Octubre',5,-9,9],['43-octubre-5190',5190,'Octubre',5,-17,9],
 ['43-octubre-17',5121,'Octubre',5,10,9],['43-octubre-5119',5119,'Octubre',5,-10,9],['43-jucar-5005',5005,'Alcal',6,14,8],
 ['43-jucar-5010',5010,'Alcal',6,-8,8],['43-jucar-5008',5008,'Alcal',6,7,8],['43-jucar-5006',5006,'Alcal',6,3,8],
 // -5,3
 ['53-joanot-5111',5111,'Joanot',5,-11,9],['53-martos-5111',5111,'Martos',9,6,9],['53-ferrocarril-5017',5017,'Ferrocarril',5,-9,8]
]
// Casillas sin finca que retratar: punto a pie, punto al que mira e inclinación.
const campo=[
 ['64-tauro',[-1046,881],[-1040,850],7],['64-nacional',[-1000,846],[-1040,850],6],
 ['74-karts',[-1205,833],[-1236,815],8],['74-frares',[-1150,864],[-1190,845],5],
 ['84-frares-tossalet',[-1335,848],[-1360,835],5],['84-xiva',[-1395,775],[-1405,745],5],
 ['94-camp',[-1560,833],[-1620,833],4],['85-tossalet',[-1360,960],[-1352,955],7],['95-camp',[-1575,974],[-1620,990],4],
 ['03-mar',[-85,640],[60,640],2],['53-martos-parc',[-700,625],[-770,640],5]
]
const file=fileURLToPath(new URL('../../docs/fidelidad/parcelas/d-centro/camaras.json',import.meta.url))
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
// Longest front of the plot on that street, facing away from its houses.
function frente(cp,calle){
 const p=plots[cp],c=p.reduce((s,q)=>[s[0]+q[0]/p.length,s[1]+q[1]/p.length],[0,0])
 const [[a,b]]=lindes.get(cp)[0].filter((_,j)=>calles.get(cp)[j].toLowerCase().includes(calle.toLowerCase())).sort((p,q)=>dist(...q)-dist(...p))
 const l=dist(a,b),m=[(a[0]+b[0])/2,(a[1]+b[1])/2],n=[(b[1]-a[1])/l,-(b[0]-a[0])/l]
 const side=inside(p,m[0]+n[0]*1.5,m[1]+n[1]*1.5)?-1:1
 return [l,m,n.map(v=>v*side)]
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
for(const [id,cp,calle,out,along,tilt] of puntos){
 if(saved.some(v=>v.id===id))continue
 const [l,m,n]=frente(cp,calle)
 const want=[m[0]+n[0]*out-n[1]*along,m[1]+n[1]*out+n[0]*along],walk=stand(round(want))
 const look=+Math.atan2(m[0]-walk[0],walk[1]-m[1]).toFixed(6)
 if(dist(walk,want)>1.5)console.log(id,'movido',dist(walk,want).toFixed(1))
 const arrival={walk,point:car(walk,look),look,lift:+(5*Math.tan(tilt*Math.PI/180)-.55).toFixed(4),time:655,mode:3,first:true}
 jump(s,arrival)
 if(s.blocked(...s.player(),.32)||!s.safe(s.car))console.log('Revisar',id,arrival.point)
 saved.push({id,sector:'D.centro',group:id.slice(0,2),arrival})
}
for(const [id,want,to,tilt]of campo){
 if(saved.some(v=>v.id===id))continue
 const walk=stand(want),look=+Math.atan2(to[0]-walk[0],walk[1]-to[1]).toFixed(6)
 if(dist(walk,want)>1.5)console.log(id,'movido',dist(walk,want).toFixed(1))
 const arrival={walk,point:car(walk,look),look,lift:+(5*Math.tan(tilt*Math.PI/180)-.55).toFixed(4),time:655,mode:3,first:true}
 saved.push({id,sector:'D.centro',group:id.slice(0,2),arrival})
}
write(file,'[\n'+saved.map(v=>JSON.stringify(v)).join(',\n')+'\n]\n')
console.log(saved.length,'llegadas')
