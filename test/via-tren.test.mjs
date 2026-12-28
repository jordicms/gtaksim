import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {segment,collides} from '../src/geo.js'
import {tramos,pasos,cotaCarril,enViaducto} from '../src/campo/via/nivel.js'
import {solidosTren} from '../src/campo/via/vista.js'

const map=JSON.parse(readFileSync('data/benicassim.json')),{height}=survey(map)
const carril=(x,z)=>cotaCarril(x,z)??height(x,z)

test('la vía va seguida, sin escalones ni tramos enterrados',()=>{
 for(const t of tramos)for(const d of [-2.4,2.4]){
   let antes
   for(let s=0;s<t.eje.length;s+=2){
     const [x,z]=t.eje.at(s,d),y=carril(x,z)
     assert.ok(height(x,z)<y+.05,`${t.id} enterrada en Z ${z.toFixed(0)}`)
     if(antes!==undefined)assert.ok(Math.abs(y-antes)<.18,`${t.id}: escalón en Z ${z.toFixed(0)}`)
     antes=y
   }
 }
})
test('cada camino pasa por debajo con su gálibo y sin tocar los muros',()=>{
 for(const p of pasos){
   for(let s=0;s<=p.bajo.length;s+=1){
     const [x,z]=p.bajo.at(s)
     if(Math.abs(p.paso.d(x,z))<=p.fondo)assert.ok(p.paso.tapa(x,z)-height(x,z)>p.alto,`${p.id}: techo bajo a ${s} m`)
     for(const k of [-1,0,1]){const q=p.bajo.at(s,k*1.6);assert.ok(![...solidosTren(),...p.paso.estribos].some(m=>collides(m,...q,.2)),`${p.id}: muro en el camino a ${s} m`)}
   }
 }
})
test('el viaducto salva la nacional y ninguna pila pisa una calzada',()=>{
 const via=tramos[0].eje
 for(const r of map.roads)for(let i=1;i<r.p.length;i++){
   const [a,b]=[r.p[i-1],r.p[i]],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2)||1
   if(Math.max(a[1],b[1])< -2100||Math.min(a[1],b[1])> -1310)continue
   for(let j=0;j<=n;j++){
     const x=a[0]+(b[0]-a[0])*j/n,z=a[1]+(b[1]-a[1])*j/n
     if(!enViaducto(z)||r.kind==='path'||via.project(x,z).d>5)continue
     assert.ok(carril(x,z)-2.1-height(x,z)>4.3,`${r.id} sin gálibo en Z ${z.toFixed(0)}`)
   }
 }
 const pilas=solidosTren().slice(0,31)
 for(const p of pilas)for(const r of map.roads)for(let i=1;i<r.p.length;i++)assert.ok(!p.some(q=>segment(...q,r.p[i-1],r.p[i]).d<r.w/2+.4),`pila sobre ${r.id}`)
})
