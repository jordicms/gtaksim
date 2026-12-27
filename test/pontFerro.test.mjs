import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {inside} from '../src/singulares/dentro.js'
import {solidosPont,suelo,ALTO,pont} from '../src/singulares/pontFerro.js'
import {canas,borde} from '../src/campo/canas.js'

const map=JSON.parse(readFileSync('data/benicassim.json')),{height,viario}=survey(map)
// Pasa el eje de cada vía cercana, medio metro en medio metro, con su ancho.
const pisadas=(centro,radio)=>map.roads.flatMap(r=>{
 const p=viario.runs?.get(r.id)?.p||r.p,q=[]
 for(let i=1;i<p.length;i++){
   const [a,b]=[p[i-1],p[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])
   if(Math.min(Math.hypot(a[0]-centro.x,a[1]-centro.z),Math.hypot(b[0]-centro.x,b[1]-centro.z))>radio)continue
   for(let s=0;s<l;s+=.5)for(const d of [-r.w/2,0,r.w/2])q.push([a[0]+(b[0]-a[0])*s/l-(b[1]-a[1])*d/l,a[1]+(b[1]-a[1])*s/l+(b[0]-a[0])*d/l,r.id])
 }
 return q
})
test('Pont de Ferro: los estribos dejan libres la avenida, las aceras y el carril bici',()=>{
 const q=pisadas(pont,60)
 assert.ok(q.length>300)
 for(const {p} of solidosPont())for(const [x,z,id] of q)assert.ok(!inside(p,x,z),`la vía ${id} choca en ${x.toFixed(1)}, ${z.toFixed(1)}`)
 // Por debajo de la celosía cabe un autobús.
 assert.ok(suelo+ALTO-.35-.12-.18-height(-859.8,-557)>3.6)
})
test('Rotonda del sur: las cañas quedan dentro de la isleta',()=>{
 assert.ok(canas.length>120&&canas.every(([x,z])=>inside(borde,x,z)))
 for(const [x,z,id] of pisadas({x:-1177,z:5039},60))assert.ok(!canas.some(([u,v])=>Math.hypot(u-x,v-z)<1),'cañas en la vía '+id)
})
