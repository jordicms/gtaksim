// Paredes sin acabado que se ven desde las calles terminadas, de más a menos vistas.
//   node scripts/acabado/costados.mjs [calle…]     (sin nombres, todas)
// Con GUARDA=2.2 escribe además las que pesan eso o más en caras-torres.js de
// cada calle, detrás de las que ya tuviera, con la altura desde la que asoman. Mismo formato que caras.js.
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {simulation} from '../../src/sim.js'
import {survey} from '../../src/survey.js'
import {recipe} from '../../src/blocks.js'
import {inspection} from '../parcelas-a/fincas.mjs'
import {axes} from '../../src/parcelasA/relieve.js'
import {calles} from '../../src/acabado/calles/indice.js'
import {claveDe} from '../../src/acabado/fachada/tramo.js'
import * as deSiempre from '../../src/acabado/calles/terra/aparte.js'
import {colores} from '../../src/acabado/calles/ferrandis-corte/colores.js'
import {quiosco} from '../../src/acabado/calles/torre-placa/quiosco.js'

const LEJOS=85,pide=process.argv.slice(2),data=JSON.parse(readFileSync('data/benicassim.json')),map={...data,street:survey(data)},{height,buildings,fronts}=inspection(simulation(map),map)
// Las que se quedan con el dibujo de siempre y las modeladas a mano no faltan.
const hechas=new Set([...calles.flatMap(c=>Object.keys(c.fachadas?.caras??{})),...Object.values(deSiempre).flat(),...colores,...quiosco]),total={}
for(const calle of calles){
 if(pide.length&&!pide.includes(calle.id)||!calle.fachadas)continue
 const {x0,x1,z0,z1}=calle.marco,{nombre}=calle.fachadas.mirar,ojos=[]
 for(const r of data.roads.filter(r=>(r.name||'').includes(nombre)))r.p.slice(1).forEach((q,i)=>{
   const p=r.p[i],L=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.ceil(L/12)
   for(let j=0;j<n;j++){const x=p[0]+(q[0]-p[0])*(j+.5)/n,z=p[1]+(q[1]-p[1])*(j+.5)/n;if(x>x0&&x<x1&&z>z0&&z<z1)ojos.push([x,height(x,z)+1.8,z])}
 })
 if(!ojos.length)continue
 const cerca=buildings.filter(b=>b?.p?.some(([x,z])=>x>x0-LEJOS&&x<x1+LEJOS&&z>z0-LEJOS&&z<z1+LEJOS)),grupo=recipe(cerca,0,0,height,()=>40,fronts).group,muros=[]
 for(const b of grupo)b.p.forEach((p,i)=>{const q=b.p[(i+1)%b.p.length];muros.push({b,i,ax:p[0],az:p[1],bx:q[0],bz:q[1],top:b.base+b.h,base:b.base})})
 const de=ojos.map(e=>muros.filter(m=>Math.min(Math.hypot(m.ax-e[0],m.az-e[2]),Math.hypot(m.bx-e[0],m.bz-e[2]))<LEJOS))
 for(const m of muros){
   const k=claveDe(m.b,m.i);if(hechas.has(k))continue
   const a=axes(m.b,m.i);if(a.length<1.5)continue
   const o=a.point(0,0,0),v=a.point(0,0,1),nx=v[0]-o[0],nz=v[2]-o[2];let peso=0,asoma=1e9
   ojos.forEach((e,j)=>{
     const d=Math.hypot(e[0]-o[0],e[2]-o[2]),cos=((e[0]-o[0])*nx+(e[2]-o[2])*nz)/d
     if(d>LEJOS||cos<.1)return
     for(const f of [-.35,.35]){
       const p=a.point(f*a.length,0,.03),dx=p[0]-e[0],dz=p[2]-e[2];let y=a.bottom
       for(const w of de[j]){
         if(w===m)continue
         const ex=w.bx-w.ax,ez=w.bz-w.az,den=dx*ez-dz*ex;if(Math.abs(den)<1e-9)continue
         const gx=w.ax-e[0],gz=w.az-e[2],t=(gx*ez-gz*ex)/den,s=(gx*dz-gz*dx)/den
         if(t>0&&t<.9992&&s>=0&&s<=1&&w.base<a.bottom+1.5)y=Math.max(y,e[1]+(w.top-e[1])/t)
       }
       if(y<a.bottom+a.height-.1)asoma=Math.min(asoma,y-a.bottom)
       peso=Math.max(peso,(a.bottom+a.height-y)*a.length*cos/d**2*100)
     }
   })
   if(peso>1.5&&!(total[k]?.peso>peso))total[k]={peso,asoma,calle:calle.id,donde:[o[0],o[2]].map(Math.round).join(),L:+a.length.toFixed(1),h:+a.height.toFixed(1),medida:!!m.b.elevations?.[m.i]}
 }
}
const l=Object.entries(total).sort((a,b)=>b[1].peso-a[1].peso)
console.log(l.length+' paredes');const por={};for(const [,t] of l)por[t.calle]=(por[t.calle]??0)+1;console.log(por)
for(const [k,t] of l.slice(0,+(process.env.CUANTAS??60)))console.log(t.peso.toFixed(1),t.calle,t.donde,'largo',t.L,'alto',t.h,t.medida?'medida':'',k)
if(process.env.GUARDA)for(const id of new Set(l.map(([,t])=>t.calle))){
 const suyas=l.filter(([,t])=>t.calle===id&&t.peso>=+process.env.GUARDA).map(([k,t])=>[k,Math.max(0,Math.floor(t.asoma*10-3))]),lista=`src/acabado/calles/${id}/caras-torres.js`
 if(!suyas.length)continue
 // Se añaden a las que ya tuviera la calle.
 if(existsSync(lista))suyas.unshift(...Object.entries((await import('../../'+lista)).torres))
 writeFileSync(lista,'// Torres y traseras que asoman por encima de lo de delante. Sale de costados.mjs.\nexport const torres={'+suyas.map(([k,v])=>JSON.stringify(k)+':'+v).join(',\n')+'}\n')
 console.log(id,suyas.length)
}
