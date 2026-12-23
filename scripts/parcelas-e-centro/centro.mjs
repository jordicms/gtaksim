// Llegadas de E · centro. Se generan una vez y se guardan en
// docs/fidelidad/parcelas/e-centro/camaras.json. Antes y después usan la
// misma: una llegada guardada no se recalcula.
//   node scripts/parcelas-e-centro/centro.mjs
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
import {lindes,calles} from '../../src/parcelasE/centro/lindes.js'

// Nombre, parcela, calle, metros hacia la calle, metros a lo largo e
// inclinación. El punto sale del frente más largo a esa calle y mira a su
// centro. Con dos coordenadas en vez de calle, la cámara va a ese punto.
const puntos=[
 // -1,8 y -1,9
 ['18-ferrandis-4870',4870,'Ferrandis',10,-20,8],['18-platja-4870',4870,'Passeig',9,4,8],['18-ferrandis-4882',4882,'Ferrandis',9,5,8],
 ['19-ferrandis-4672',4672,'Ferrandis',9,5,8],['19-platja-4672',4672,'Passeig',8,4,8],
 // -2,8
 ['28-astoria-4797',4797,'Astoria',6,-14,14],['28-eivissa-4796',4796,'Eivissa',7,9,9],['28-astoria-4799',4799,'Astoria',6,12,16],
 ['28-ferrandis-4801',4801,'Ferrandis',10,8,14],['28-astoria-4801',4801,'Astoria',6,16,14],['28-ferrandis-4803',4803,'Ferrandis',10,-8,14],
 ['28-barraques-4804',4804,'Barraques',7,-16,14],['28-barraques-4678',4678,'Barraques',4,-9,9],
 // -2,9
 ['29-ferrandis-4669',4669,'Ferrandis',9,9,8],['29-ferrandis-4671',4671,'Ferrandis',9,7,8],['29-ferrandis-4682',4682,'Ferrandis',12,-14,20],
 ['29-ferrandis-4680',4680,'Ferrandis',12,6,20],['29-ferrandis-4683',4683,'Ferrandis',10,8,14],
 ['29-gimeno-4684',4684,'Gimeno',8,-12,9],
 // -3,8
 ['38-jaume-4795',4795,'Jaume',11,-16,16],['38-barraques-4806',4806,'Barraques',7,9,12],['38-barraques-4794',4794,'Barraques',7,-11,12],
 ['38-azahar-4842',4842,'Azahar',6,-11,14],['38-azahar-4841',4841,'Azahar',6,8,10],['38-jaume-4820',4820,'Jaume',11,8,14],
 ['38-barraques-4660',4660,'Barraques',7,-14,14],['38-barraques-4661',4661,'Barraques',7,10,8],
 // -3,9
 ['39-jaume-4675',4675,'Jaume',12,-16,18],['39-gimeno-4675',4675,'Gimeno',9,12,18],['39-jaume-4825',4825,'Jaume',11,9,16],
 ['39-jaume-4650',4650,'Jaume',10,5,9],['39-jaume-4693',4693,'Jaume',10,-5,9],
 // -4,8
 ['48-barraques-4657',4657,'Barraques',7,-13,10],['48-gimeno-4657',4657,'Gimeno',9,14,10],['48-barraques-4658',4658,'Barraques',7,11,11],
 ['48-barraques-4659',4659,'Barraques',7,-11,11],['48-barraques-4831',4831,'Barraques',7,9,10],['48-jordi-4816',4816,'Jordi',7,9,11],
 ['48-barraques-4816',4816,'Barraques',7,10,11],
 // -4,9
 ['49-gimeno-4629',4629,'Gimeno',9,9,10],['49-gimeno-4630',4630,'Gimeno',9,-10,10],['49-severo-4628',4628,'Severo',4,9,10],
 ['49-severo-4627',4627,'Severo',7,-8,10],['49-punta-4429',4429,'Punta',7,8,9],['49-punta-4410',4410,'Punta',7,-9,9],
 // -5,9
 ['59-punta-4392',4392,'Punta',7,12,10],['59-columbretes-4407',4407,'Columbretes',7,-10,10],['59-ferrocarril-4407',4407,'Ferrocarril',7,13,10],
 ['59-punta-4409',4409,'Punta',7,12,10],['59-columbretes-4409',4409,'Columbretes',7,-11,10],['59-severo-4401',4401,'Severo',4,9,10]
]
// Fincas sin cierre propio y casillas de campo: punto a pie, punto al que mira
// e inclinación.
const campo=[
 ['29-roc-4688',[-332.55,1695.2],[-326.7,1691.4],9],['39-roc-4691',[-373.17,1687.04],[-366.8,1684.1],9],
 ['49-severo-4400',[-712,1622],[-730,1625],7],
 ['58-caseta-4400',[-747,1558],[-762,1541],7],['68-camp',[-985,1545],[-960,1520],3],['78-camp',[-1100,1509],[-1120,1535],3],
 ['88-camp',[-1262,1440],[-1300,1460],3]
]
const file=fileURLToPath(new URL('../../docs/fidelidad/parcelas/e-centro/camaras.json',import.meta.url))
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
 saved.push({id,sector:'E.centro',group:id.slice(0,2),arrival})
}
for(const [id,want,to,tilt]of campo){
 if(saved.some(v=>v.id===id))continue
 const walk=stand(want),look=+Math.atan2(to[0]-walk[0],walk[1]-to[1]).toFixed(6)
 if(dist(walk,want)>1.5)console.log(id,'movido',dist(walk,want).toFixed(1))
 const arrival={walk,point:car(walk,look),look,lift:+(5*Math.tan(tilt*Math.PI/180)-.55).toFixed(4),time:655,mode:3,first:true}
 saved.push({id,sector:'E.centro',group:id.slice(0,2),arrival})
}
write(file,'[\n'+saved.map(v=>JSON.stringify(v)).join(',\n')+'\n]\n')
console.log(saved.length,'llegadas')
