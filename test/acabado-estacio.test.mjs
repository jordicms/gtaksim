import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {calles} from '../src/acabado/calles/indice.js'
import {retailBlocks} from '../src/shops.js'
import {localesDe} from '../src/acabado/locales/indice.js'
import {levantar} from '../src/acabado/locales/bajo.js'

const calle=id=>calles.find(c=>c.id===id)
// Van seguidas en el índice; detrás pueden venir las de otra zona.
const mias=calles.slice(calles.findIndex(c=>c.id==='estacio'),calles.findIndex(c=>c.id==='joanot-est')+1)
const letra={pide:()=>({ancho:3,alto:.8,margen:.2,centro:0}),uv:()=>[0,0,1,1]}
const locales=[]
for(const [b,f] of retailBlocks(JSON.parse(readFileSync(new URL('../data/benicassim.json',import.meta.url)))).fronts){
 if(!Object.values(f).some(q=>q.stores?.length))continue
 locales.push(...localesDe({...b,fronts:Object.fromEntries(Object.entries(f).map(([i,q])=>[i,{...q,bottom:q.bottom??20,lintel:q.lintel??30}])),levels:3,base:20,h:10}))
}

test('las calles de la estación están dadas de alta con sus caras',()=>{
 assert.equal(mias.length,33)
 for(const c of mias)assert.ok(Object.keys(c.fachadas.caras).length>30,c.id)
})
test('Jaume I va seguida, sin huecos ni solapes entre tramos',()=>{
 const l=mias.filter(c=>c.id.startsWith('jaume')).map(c=>c.marco)
 assert.equal(l.length,15);assert.equal(l[0].z0,-1117);assert.equal(l.at(-1).z1,2990)
 for(let i=1;i<l.length;i++)assert.equal(l[i].z0,l[i-1].z1)
})
test('cada número de la zona encuentra su comercio',()=>{
 const con=new Set(locales.filter(l=>!l.portal).map(l=>l.store.id))
 for(const id of ['l-anden','casa-vicente','naturaldea','el-corb','la-piccolina','fisioterapia-y-osteopatia-maria-silvestre','solet','viceversa','rogesmar-gran-av-jaume-i-17','la-terracita','hotel-bersoca','orbe','fuit-lounge','casa-celia','33studio','aigua-sens'])assert.ok(con.has(id),id)
})
// Un garaje con mostrador detrás, o encendido como una tienda, sería inventarse un comercio.
test('los portales y garajes salen con zaguán, sin horario ni luz de tienda',()=>{
 const portales=locales.filter(l=>l.portal),paneles=new Set(portales.map(l=>l.panel))
 for(const p of ['estacio-door','estacio-gate','querol-garage','masia-garaje'])assert.ok(paneles.has(p),p)
 for(const l of portales){const r=levantar(l,letra,false);assert.equal(r.cierra,false,l.panel);assert.equal(r.enciende,false,l.panel);assert.ok(r.triangulos>0,l.panel)}
})
test('los jardines a pie de acera no se pavimentan',()=>{
 for(const c of mias)if(!/^(estacio|perez)/.test(c.id))assert.ok(c.suelo.relleno<=1.5,c.id)
 assert.ok(calle('estacio').suelo.relleno>5)
})
