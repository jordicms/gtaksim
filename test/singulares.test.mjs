// Edificios grandes y casas de más de 60 m² que seguían con el dibujo general.
import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import plots from '../data/plots.json' with {type:'json'}
import {alzadosGrandes} from '../src/singulares/alzados.js'
import {alzadosCampo} from '../src/singulares/campo/alzados.js'
import {limitesGrandes,cortesGrandes} from '../src/singulares/cierres.js'
import {limitesCampo,cortesCampo} from '../src/singulares/campo/cierres.js'
import {nichosVistos,tumbas,cipreses} from '../src/singulares/cementerio.js'
import {casasCampo} from '../src/singulares/campo/vistas.js'
import {alzadosAnexos} from '../src/singulares/anexos/alzados.js'
import {abiertos,terrazas,parejas} from '../src/singulares/suelos.js'
import {sierra} from '../src/singulares/sierra.js'
import {openCourt} from '../src/civic.js'
import {naves} from '../src/singulares/naves.js'
import {segment} from '../src/geo.js'
import {dosCaras} from '../src/art.js'
import {celdas as grandes} from '../scripts/singulares/grandes.mjs'
import {celdas as campo} from '../scripts/singulares/campo.mjs'
import {zona} from './comun-parcelas-g.mjs'

const dentroDe=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[e,f]=p[j];if(b>z!==f>z&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c}
const celdas=new Map([...grandes,...campo]),fincas=[...celdas.keys()].map(cp=>plots[cp]),caja=fincas.map(p=>[0,1].map(k=>[Math.min(...p.map(q=>q[k])),Math.max(...p.map(q=>q[k]))]))
const suelo=data.buildings.flatMap((b,i)=>openCourt(b)?[i]:[]),alzados=[...alzadosGrandes,...alzadosCampo],hechos=new Set(alzados.map(a=>a[0]))
// Los edificios que otra zona ya había medido dentro de estas fincas no son de aquí.
const dentro=(x,z)=>fincas.some((p,i)=>x>caja[i][0][0]&&x<caja[i][0][1]&&z>caja[i][1][0]&&z<caja[i][1][1]&&dentroDe(p,x,z))
const {s,buildings}=zona('Singulares',{alzados,limites:[...limitesGrandes,...limitesCampo],cortes:[...cortesGrandes,...cortesCampo],dentro,celdas,abiertos:suelo,
 ajenos:[...suelo,3720,3721,3722,3723]})
test('Singulares · los contornos copiados de la fábrica son los del mapa',()=>{
 for(const [i,{p,levels}] of Object.entries(naves))assert.deepEqual([p,levels],[data.buildings[i].p,data.buildings[i].levels],i)
})
test('Singulares · cada contorno que pasa a ser suelo existe y no se levanta',()=>{
 for(const k of abiertos){
   const l=data.buildings.filter(b=>b.p[0]+'/'+b.p.length===k)
   assert.equal(l.length,parejas.includes(k)?2:1,k)
   assert.ok(l.every(openCourt),k)
 }
})
test('Singulares · los volúmenes vistos no se pisan entre sí ni con el mapa',()=>{
 const vistos=[...nichosVistos,...casasCampo],puntos=p=>p.flatMap((a,i)=>{const b=p[(i+1)%p.length],c=[0,1].map(k=>p.reduce((t,q)=>t+q[k],0)/p.length);return [.02,.25,.5,.75].map(t=>a.map((v,k)=>{const q=v+(b[k]-v)*t;return q+(c[k]-q)*.12}))}),mal=[]
 vistos.forEach((v,i)=>{
   assert.ok(buildings.some(b=>b.p===v.p),'sin levantar '+i)
   for(const q of puntos(v.p).filter(q=>dentroDe(v.p,...q))){
     vistos.forEach((o,j)=>{if(j!==i&&dentroDe(o.p,...q))mal.push(i+' en '+j)})
     data.buildings.forEach((b,j)=>{if(Math.abs(b.p[0][0]-q[0])<90&&Math.abs(b.p[0][1]-q[1])<90&&!openCourt(b)&&dentroDe(b.p,...q))mal.push(i+' en BU '+j)})
   }
 })
 assert.deepEqual([...new Set(mal)],[])
})
test('Singulares · el cementerio se recorre y las tumbas y cipreses quedan fuera de los nichos',()=>{
 for(const p of [[-1170,-1060],[-1152.6,-1035],[-1166,-1010],[-1177,-1048.6]])assert.ok(s.safe(p,.4),p.join())
 for(const [x,z]of [...tumbas,...cipreses])assert.ok(!nichosVistos.some(v=>dentroDe(v.p,x,z)),x+','+z)
})
test('Singulares · la cubierta en sierra cubre la fábrica sin salirse de su planta',()=>{
 for(const id of [3674,3675]){
   const spec=alzadosGrandes.find(a=>a[0]===id&&a[4].sierra)[4].sierra,b=data.buildings[id],pts=[]
   sierra({quad:(c,...q)=>pts.push(...q)},{base:0,h:6.4},spec,true)
   assert.ok(pts.length>100&&pts.every(q=>q.every(Number.isFinite)))
   const alto=Math.max(...pts.map(q=>q[1]))
   assert.ok(alto>8&&alto<8.6,alto)
   // Como mucho, un metro de vuelo sobre el contorno del Catastro. La cubierta tapa además
   // el retranqueo de la puerta de Jobelsa, como en la ortofoto.
   for(const [x,,z]of pts)assert.ok(id===3674&&x>-1303&&z>2243&&z<2250||dentroDe(b.p,x,z)||b.p.some((a,i)=>segment(x,z,a,b.p[(i+1)%b.p.length]).d<1),id+' '+x+','+z)
 }
})
test('Singulares · los rótulos se leen derechos por las dos caras',()=>{
 const g=dosCaras(4,1),{position:p,uv}=g.attributes,i=g.index.array
 // Quien mira de frente (+Z) ve crecer U hacia +X. Quien mira por detrás, hacia −X.
 for(let t=0;t<i.length;t+=3){
   const [a,b,c]=[i[t],i[t+1],i[t+2]],X=k=>p.getX(k),Y=k=>p.getY(k)
   const cara=Math.sign((X(b)-X(a))*(Y(c)-Y(a))-(X(c)-X(a))*(Y(b)-Y(a)))
   assert.equal(cara,t<6?1:-1)
   for(const k of [a,b,c])assert.equal(uv.getX(k),cara>0?(X(k)+2)/4:(2-X(k))/4)
 }
})
test('Singulares · los cuerpos traseros llevan su propia cubierta y los contornos a ras de suelo no se levantan',()=>{
 const caras=new Map()
 for(const [i,cara]of alzadosAnexos)caras.set(i,(caras.get(i)??new Set()).add(cara))
 assert.ok(caras.size>200,caras.size)
 for(const [i]of caras)assert.ok(!openCourt(data.buildings[i]),i)
 for(const k of terrazas){
   const b=data.buildings.find(b=>b.p[0]+'/'+b.p.length===k)
   assert.ok(b&&openCourt(b),k)
 }
 // El hotel Trinimar (del 13384 al 13393) ya estaba hecho a mano: ninguna ficha general lo tapa.
 for(let i=13384;i<13394;i++)assert.ok(!caras.has(i),i)
})
