import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import plots from '../data/plots.json' with {type:'json'}
import {alzadosHCentro as alzados} from '../src/parcelasH/centro/alzados.js'
import {limitesHCentro as limites,cortesHCentro as cortes} from '../src/parcelasH/centro/cierres.js'
import {celdas,vecinas,vacios,caseta} from '../scripts/parcelas-h-centro/zona.mjs'
import {centrados as oeste} from '../src/viario/h2/ejes.js'
import {centrados as centro} from '../src/viario/h5/ejes.js'
import {zona} from './comun-parcelas-g.mjs'
import {elevation} from '../src/geo.js'
import {lotes} from '../src/parcelasH/centro/taller.js'
import {apoyos} from '../src/parcelasH/centro/apoyos.js'

const dentroDe=(p,x,z)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[e,f]=p[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}
 return c
}
const medio=p=>[0,1].map(k=>p.reduce((t,q)=>t+q[k],0)/p.length)
const de=l=>data.buildings.flatMap((b,i)=>l.some(cp=>dentroDe(plots[cp],...medio(b.p)))?[i]:[])
// Lo que ya hicieron Montornés este y oeste no se vuelve a medir.
const hechos=[...de(vecinas),caseta],casillas=new Set(celdas.values()),centrados=new Map([...oeste,...centro])
const dentro=(x,z)=>casillas.has(Math.floor(x/180)+','+Math.floor(z/180))
// En un fondo de saco el centro del coche no pasa de dos metros antes del final.
const vias=data.roads.filter(r=>!r.walk&&r.p?.length>1&&r.p.some(([x,z])=>x>-3700&&x< -2600&&z>2240&&z<3700))
const eje=r=>centrados.get(r.id)??r.p,lejos=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])
const suelta=(r,q)=>!vias.some(o=>o!==r&&eje(o).some(p=>lejos(p,q)<3))
const corta=p=>{const l=lejos(p[0],p[1]);return l>4?[p[0].map((v,k)=>v+(p[1][k]-v)*2.1/l),...p.slice(1)]:p.slice(1)}
const ejes=new Map(vias.map(r=>{
 let p=eje(r)
 if(suelta(r,p[0]))p=corta(p)
 if(suelta(r,p.at(-1)))p=corta(p.toReversed()).reverse()
 return [r.id,p]
}))
const {s,rows}=zona('Centro',{alzados,limites,cortes,dentro,celdas,abiertos:vacios,ajenos:[...hechos,...vacios],ejes})
test('Centro · lo que ya hicieron las zonas de al lado conserva sus fachadas',()=>{
 for(const [i]of alzados)assert.ok(!hechos.includes(i),i)
})
test('Centro · los cierres siguen la ladera sin escalones ni huecos por debajo',()=>{
 const mal=[]
 for(const r of rows)for(let u=.5;u<r.length;u+=1){
   const [a,b]=[r.point(u-.5),r.point(u)].map(([x,z])=>s.ground?.(x,z)??0)
   if(Math.abs(a-b)>1)mal.push(r.id+' '+u.toFixed(1))
 }
 assert.deepEqual(mal,[])
})
test('Centro · ninguna casa queda al aire ni hundida en la ladera',()=>{
 const cota=elevation(data),mal=[]
 for(const vs of lotes.values())for(const v of vs)if(!v.hecho){
   const base=cota(...apoyos.get(v.bu)),pie=v.ring.map(p=>cota(...p))
   // El muro baja tres metros desde el apoyo: la 4022 salva 5,4 m de cuesta con 2,9.
   if(base-Math.min(...pie)>2.95||Math.max(...pie)-base>2.6)mal.push(v.bu)
 }
 assert.deepEqual(mal,[])
})

test('los huecos de las casas llevan colores que existen',()=>{
 // Un nombre que no está en la paleta se queda en blanco sin que nada falle.
 let n=0;const malos=[],mira=v=>{
   if(!v||typeof v!=='object')return
   if(Array.isArray(v)&&typeof v[2]==='string'&&typeof v[0]==='number'&&typeof v[5]==='string'){n++;if(!/^#[0-9a-f]{6}$/i.test(v[5]))malos.push(v)}
   for(const x of Object.values(v))mira(x)
 }
 mira(alzados)
 assert.ok(n>100);assert.deepEqual(malos,[])
})
