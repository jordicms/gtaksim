// Llegadas de D · Ametlers y Cervantes, como scripts/parcelas-c/casco.mjs. Se
// generan una vez sobre la base y se guardan en
// docs/fidelidad/parcelas/d-ametlers/camaras.json. Antes y después
// usan la misma: una llegada guardada no se recalcula.
//   node scripts/parcelas-d-ametlers/llegadas.mjs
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
// El punto sale del frente más largo de la parcela (o del que mira al rumbo que
// se diga) y mira a su centro.
const puntos=[
 // -1,4
 ['14-ferrandis-73',5268,11,-9,8],['14-ferrandis-73-sur',5268,11,9,8],['14-ferrandis-71',5269,11,-6,7],['14-ferrandis-67',5443,11,7,7],
 ['14-ferrandis-65',5444,12,-7,10],['14-ferrandis-63',5445,12,8,9],['14-ferrandis-61',5445,12,-12,9],['14-ferrandis-56',5159,16,14,18],['14-ferrandis-60',5159,13,-30,15],['14-ferrandis-62',5160,12,-6,18],
 // -2,4
 ['24-vilareal-1',5104,14,-9,16],['24-vilareal-8',5161,15,-9,18],['24-vilareal-12',5162,15,9,18],['24-cervantes-21',5157,13,-9,16],['24-cervantes-21-este',5157,13,9,16],
 ['24-cervantes-9',5158,13,8,18],['24-cervantes-56',5159,14,0,20,'n'],['24-ferrandis-52',5277,12,6,6],['24-vilareal-16',5164,10,-6,8],['24-vilareal-20',5166,9,3,9],
 // -3,4
 ['34-jaume-194',4995,15,10,8],['34-jaume-196',4995,13,-14,8],['34-albacete-oeste',4995,11,12,8,'w'],['34-jaume-200',5000,13,-7,8],['34-cervantes-25',5002,13,-7,8],['34-albacete-hilera',5002,10,8,8,'w'],['34-cervantes-23',5172,13,-9,10],['34-jaume-179',5172,13,8,10],
 ['34-jaume-186',5179,12,6,7],['34-cervantes-14',5181,11,-6,8],['34-cervantes-16',5182,11,7,8],['34-ametlers-1',5025,11,7,8],['34-ametlers-2',5060,11,-7,8],['34-cervantes-35',5059,10,6,7],['34-albacete-10',5027,10,-5,7],['34-albacete-12',5028,10,6,7],
 ['34-vilareal-24',5168,9,3,9],['34-vilareal-16d',5163,13,-9,14],['34-rogesmar',5108,11,5,7],
 // -4,4
 ['44-cervantes-18',5012,10,6,6],['44-cervantes-20',5013,10,-6,7],['44-romerets-70',5011,11,7,8],['44-cervantes-24',5051,9,3,8],['44-cervantes-28',5016,10,-6,7],['44-cervantes-47',5053,10,6,6],['44-cervantes-43',5055,10,-6,6],['44-cervantes-41',5056,10,6,6],['44-cervantes-39',5057,10,-6,6],['44-cervantes-37',5058,10,5,6],
 ['44-ametlers-4',5061,10,-5,6],['44-ametlers-8',5063,10,5,7],['44-ametlers-10',5064,10,-5,6],['44-ametlers-12',5065,10,5,6],['44-ametlers-14',5066,10,-5,6],['44-ametlers-3',5024,10,5,6],['44-ametlers-5',5023,10,-5,6],['44-ametlers-7',5022,10,5,6],['44-ametlers-9',5021,10,-5,6],['44-ametlers-13',5019,10,5,7],
 ['44-albacete-8',5026,10,-4,7],['44-quatre-14',5039,12,-8,9],['44-quatre-9',5042,12,7,9],['44-quatre-24',5041,12,-5,9],['44-quatre-26',5050,12,9,9],['44-quatre-34',5050,12,-14,9],
 // -5,4
 ['54-ametlers-15',5018,10,6,6],['54-frares',4923,14,-10,8]
]
const file=fileURLToPath(new URL('../../docs/fidelidad/parcelas/d-ametlers/camaras.json',import.meta.url))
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
const near=plots.filter(p=>p[0][0]>-1000&&p[0][0]<60&&p[0][1]>600&&p[0][1]<1020)
const rumbos={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]}
// Longest run of the plot line with open public ground in front of it.
function frente(cp,rumbo){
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
   if([1.2,2.4,3.4].some(r=>near.some(q=>inside(q,m[0]+n[0]*r,m[1]+n[1]*r))))continue
   if(rumbo&&n[0]*rumbos[rumbo][0]+n[1]*rumbos[rumbo][1]<.7)continue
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
for(const [id,cp,out,along,tilt,rumbo] of puntos){
 if(saved.some(v=>v.id===id))continue
 const [l,m,n]=frente(cp,rumbo)
 if(!l){console.log('Sin frente',id,cp);continue}
 const want=[m[0]+n[0]*out-n[1]*along,m[1]+n[1]*out+n[0]*along],walk=stand(round(want))
 const look=+Math.atan2(m[0]-walk[0],walk[1]-m[1]).toFixed(6)
 if(dist(walk,want)>1.5)console.log(id,'movido',dist(walk,want).toFixed(1))
 const arrival={walk,point:car(walk,look),look,lift:+(5*Math.tan(tilt*Math.PI/180)-.55).toFixed(4),time:655,mode:3,first:true}
 jump(s,arrival)
 if(s.blocked(...s.player(),.32)||!s.safe(s.car))console.log('Revisar',id,arrival.point)
 saved.push({id,sector:'D.ametlers',group:id.slice(0,2),arrival})
}
write(file,'[\n'+saved.map(v=>JSON.stringify(v)).join(',\n')+'\n]\n')
console.log(saved.length,'llegadas')
