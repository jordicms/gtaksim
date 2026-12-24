import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import plots from '../data/plots.json' with {type:'json'}
import {alzadosHMontornes as alzados} from '../src/parcelasH/montornes/alzados.js'
import {limitesHMontornes as limites,cortesHMontornes as cortes} from '../src/parcelasH/montornes/cierres.js'
import {celdas,ajenas,vecinas,vacios} from '../scripts/parcelas-h-montornes/zona.mjs'
import {centrados} from '../src/viario/h2/ejes.js'
import {zona} from './comun-parcelas-g.mjs'
import {elevation} from '../src/geo.js'
import {lotes} from '../src/parcelasH/montornes/taller.js'
import {apoyos} from '../src/parcelasH/montornes/apoyos.js'

const dentroDe=(p,x,z)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[e,f]=p[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}
 return c
}
const centro=p=>[0,1].map(k=>p.reduce((t,q)=>t+q[k],0)/p.length)
const de=l=>data.buildings.flatMap((b,i)=>l.some(cp=>dentroDe(plots[cp],...centro(b.p)))?[i]:[])
// El club, los arcos de Ample y las casas de Riu Ebre se hicieron a mano.
const aMano=de(ajenas),dentro=(x,z)=>x>=-3600&&x< -2880&&z>=2880&&z<3600
// En un fondo de saco el centro del coche no pasa de dos metros antes del final.
const vias=data.roads.filter(r=>!r.walk&&r.p?.length>1&&r.p.some(([x,z])=>x>-3700&&x< -2780&&z>2780&&z<3700))
const eje=r=>centrados.get(r.id)??r.p,lejos=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])
const suelta=(r,q)=>!vias.some(o=>o!==r&&eje(o).some(p=>lejos(p,q)<3))
const corta=p=>{const l=lejos(p[0],p[1]);return l>4?[p[0].map((v,k)=>v+(p[1][k]-v)*2.1/l),...p.slice(1)]:p.slice(1)}
const ejes=new Map(vias.map(r=>{
 let p=eje(r)
 if(suelta(r,p[0]))p=corta(p)
 if(suelta(r,p.at(-1)))p=corta(p.toReversed()).reverse()
 return [r.id,p]
}))
const {s,rows}=zona('Montornés',{alzados,limites,cortes,dentro,celdas,abiertos:vacios,ajenos:[...aMano,...de(vecinas),...vacios],ejes})
test('Montornés · las piscinas del mapa no son edificios',()=>{
 for(const i of vacios)assert.ok(s.safe(centro(data.buildings[i].p),.6),i)
})
test('Montornés · lo hecho a mano conserva sus fachadas',()=>{
 for(const [i]of alzados)assert.ok(!aMano.includes(i),i)
})
test('Montornés · los cierres siguen la ladera sin escalones ni huecos por debajo',()=>{
 const mal=[]
 for(const r of rows)for(let u=.5;u<r.length;u+=1){
   const [a,b]=[r.point(u-.5),r.point(u)].map(([x,z])=>s.ground?.(x,z)??0)
   if(Math.abs(a-b)>1)mal.push(r.id+' '+u.toFixed(1))
 }
 assert.deepEqual(mal,[])
})
test('Montornés · ninguna casa queda al aire ni hundida en la ladera',()=>{
 const cota=elevation(data),mal=[]
 for(const vs of lotes.values())for(const v of vs)if(!v.hecho){
   const base=cota(...apoyos.get(v.bu)),pie=v.ring.map(p=>cota(...p))
   // El muro baja tres metros desde el apoyo.
   if(base-Math.min(...pie)>2.8||Math.max(...pie)-base>2.6)mal.push(v.bu)
 }
 assert.deepEqual(mal,[])
})
