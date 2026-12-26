// Qué caras de una calle se levantan en volumen: las que se ven desde la
// calzada. La calle es una ficha de src/acabado/calles/ y su lista se guarda al lado. Mira desde la altura de la bici cada 7 m y guarda, por cada cara,
// desde qué altura asoma. Al final dice si cabe en la memoria reservada.
//   node scripts/acabado/fachadas.mjs sant-tomas   (unos 25 s; hay que
//   repetirlo si cambian las casas de la calle). Admite varias a la vez.
// Las urbanizaciones ligeras usan la misma mirada: scripts/ligero/caras.mjs.
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {simulation} from '../../src/sim.js'
import {survey} from '../../src/survey.js'
import {recipe} from '../../src/blocks.js'
import {inspection} from '../parcelas-a/fincas.mjs'
import {axes} from '../../src/parcelasA/relieve.js'

const ids=globalThis.miradaLigera?[]:process.argv.slice(2)
if(!globalThis.miradaLigera)for(const id of ids.length?ids:[''])if(!id||!existsSync('src/acabado/calles/'+id+'/calle.js'))throw Error('Di qué calle: una carpeta de src/acabado/calles/')
for(const id of ids)if(!existsSync('src/acabado/calles/'+id+'/caras.js'))writeFileSync('src/acabado/calles/'+id+'/caras.js','export const caras={}\n')
const data=JSON.parse(readFileSync('data/benicassim.json')),map={...data,street:survey(data)},{height,buildings,fronts}=inspection(simulation(map),map)
const {claveDe}=await import('../../src/acabado/fachada/tramo.js')
for(const id of ids)await mirar(id)
async function mirar(id){
const dir='src/acabado/calles/'+id+'/',file=dir+'caras.js'
const {default:calle}=await import('../../'+dir+'calle.js'),visibles=ver({...calle.fachadas.mirar,vias:calle.suelo?.vias})
writeFileSync(file,`// Generado por scripts/acabado/fachadas.mjs. No se edita a mano.
// Cara (sus dos puntas y sus plantas): desde qué altura se ve, en decímetros.
export const caras=${JSON.stringify(visibles).replace(/,"/g,',\n"')}
`)
console.log(id+': '+Object.keys(visibles).length+' caras')
}
// `clases`, si se dan, son las únicas vías desde las que se mira, y `vale` dice
// qué caras de cada cuerpo pueden entrar.
export function ver({nombre,trozos,tambien={},z0=-1e9,z1=1e9,x0=-1e9,x1=1e9,fondo=42,clases,vale=()=>true,propios,vecinas=15,vias}){
// Con `propios` (números de edificio), de los demás solo entran las caras a menos de `vecinas` metros de las vías de la ficha.
const suyos=propios&&new Set(propios.flatMap(n=>data.buildings[n].p.map(String))),mias=data.roads.filter(r=>vias?.includes(r.id)).flatMap(r=>r.p.slice(1).map((q,i)=>[r.p[i],q]))
// Con `trozos` una vía larga que empieza fuera del tramo entra solo en lo que cae dentro.
const partir=([a,b])=>{const n=trozos?Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/7):1,q=t=>[0,1].map(i=>a[i]+(b[i]-a[i])*t/n);return n<2?[[a,b]]:Array.from({length:n},(_,i)=>[q(i),q(i+1)])}
const segs=data.roads.filter(r=>(r.name||'').includes(nombre)&&(!clases||clases.includes(r.kind))).flatMap(r=>r.p.slice(1).flatMap((q,i)=>partir([r.p[i],q]))).filter(([a])=>a[1]<z1&&a[1]>z0&&a[0]<x1&&a[0]>x0)
if(!segs.length&&clases)return {}
if(!segs.length)throw Error('Ninguna vía se llama «'+nombre+'» en ese tramo')
function eje(x,z,lista=segs){
 let b=1e9
 for(const [[a,c],[d,e]] of lista){const L=(d-a)**2+(e-c)**2,t=Math.max(0,Math.min(1,((x-a)*(d-a)+(z-c)*(e-c))/L));b=Math.min(b,Math.hypot(x-a-(d-a)*t,z-c-(e-c)*t))}
 return b
}
const juntas=buildings.filter(b=>b?.p?.some(([x,z])=>eje(x,z)<fondo+18))
const dentro=(x,z)=>juntas.some(({p})=>{let si=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if(p[i][1]>z!==p[j][1]>z&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])si=!si;return si})
const ojos=[]
for(const [a,b] of segs){
 const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/7),nx=-(b[1]-a[1])/L,nz=(b[0]-a[0])/L
 for(let j=0;j<n;j++)for(const k of [-1,1])for(const o of [4,2.6,1.2]){
   // En una calle estrecha, 4 m al lado del eje ya es dentro de una casa.
   const x=a[0]+(b[0]-a[0])*j/n+nx*o*k,z=a[1]+(b[1]-a[1])*j/n+nz*o*k
   if(o>2&&dentro(x,z))continue
   ojos.push([x,map.street.height(x,z)+1.8,z]);break
 }
}
const grupo=recipe(juntas,0,0,height,()=>40,fronts).group,muros=[],caras=[]
for(const b of grupo)for(let i=0;i<b.p.length;i++){
 const p=b.p[i],q=b.p[(i+1)%b.p.length],m={ax:p[0],az:p[1],bx:q[0],bz:q[1],top:b.base+b.h,base:b.base}
 muros.push(m)
 const a=axes(b,i),[x,,z]=a.point(0,0,0)
 if(suyos&&!(suyos.has(String(p))&&suyos.has(String(q)))&&eje(x,z,mias)>vecinas)continue
 if(a.length>=1&&eje(x,z)<fondo&&vale(b,i))caras.push({b,i,a,m,x,z})
}
const vecinos=ojos.map(e=>muros.filter(m=>Math.min(Math.hypot(m.ax-e[0],m.az-e[2]),Math.hypot(m.bx-e[0],m.bz-e[2]),Math.hypot((m.ax+m.bx)/2-e[0],(m.az+m.bz)/2-e[2]))<fondo+20)),visibles={}
for(const {b,i,a,m,x,z} of caras){
 const q=a.point(0,0,1),nx=q[0]-x,nz=q[2]-z
 let min=99,peso=0
 ojos.forEach((e,k)=>{
   const d=Math.hypot(e[0]-x,e[2]-z),cos=((e[0]-x)*nx+(e[2]-z)*nz)/d
   if(d>fondo+18||cos<.08)return
   for(const f of [-.42,0,.42]){
     const p=a.point(f*a.length,0,.03),dx=p[0]-e[0],dz=p[2]-e[2]
     const tapan=[]
     for(const w of vecinos[k]){
       if(w===m)continue
       const ex=w.bx-w.ax,ez=w.bz-w.az,den=dx*ez-dz*ex
       if(Math.abs(den)<1e-9)continue
       const gx=w.ax-e[0],gz=w.az-e[2],t=(gx*ez-gz*ex)/den,s=(gx*dz-gz*dx)/den
       if(t<=0||t>=.9992||s<0||s>1)continue
       // Un cuerpo volado no tapa lo que tiene debajo.
       const alza=h=>e[1]+(h-e[1])/t-a.bottom
       tapan.push([w.base>a.bottom+1.5?alza(w.base):-1e9,alza(w.top)])
     }
     let r=0,libre=0,y=0
     for(const [de,a_] of tapan.sort((u,v)=>u[0]-v[0])){
       if(de<=r+.05)r=Math.max(r,a_)
       if(de>y)libre+=Math.min(de,a.height)-y
       y=Math.max(y,Math.min(a_,a.height));if(y>=a.height)break
     }
     libre+=a.height-y
     if(libre>.1&&r<a.height-.1){min=Math.min(min,r);peso+=libre*a.length*cos/d**2}
   }
 })
 if(peso<(b.elevations?.[i]?.08:.2))continue
 visibles[claveDe(b,i)]=Math.round(min*10)
}
for(const k in tambien)if(visibles[k]===undefined){visibles[k]=tambien[k]}
// Los trozos cortos de una esquina redonda van con la cara a la que siguen.
for(const b of grupo)for(let vuelta=0;vuelta<8;vuelta++)for(let i=0,k=b.p.length;i<k;i++){
 const L=axes(b,i).length,clave=claveDe(b,i)
 if(L>=1||L<.13||visibles[clave]!==undefined||!vale(b,i))continue
 const junto=[(i+1)%k,(i+k-1)%k].map(j=>visibles[claveDe(b,j)]).filter(v=>v!==undefined)
 if(junto.length){visibles[clave]=Math.min(...junto)}
}
return visibles
}
// Con la lista ya escrita se cuentan los vértices en un proceso limpio.
if(ids.length===1&&readFileSync('src/acabado/calles/indice.js','utf8').includes('./'+ids[0]+'/'))process.stdout.write(execFileSync(process.execPath,['scripts/acabado/reserva.mjs',ids[0]]))
