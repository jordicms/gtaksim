import test from 'node:test'
import assert from 'node:assert/strict'
import {campo,orla} from '../src/campo/campo.js'
import {bocas,enTunel} from '../src/campo/tunel.js'
import {casillas,huertos,setos} from '../src/campo/datos.js'
import {casillasMedidas} from '../src/flora/arbolado.js'
import {species} from '../src/forest.js'
import {puentesVia} from '../src/campo/puenteVia.js'
import {elevation} from '../src/geo.js'
import {readFileSync} from 'node:fs'
import {gomas,palmeras,enParque} from '../src/parques.js'

const todas=Object.keys(casillas).map(k=>({k,i:k.split(',').map(Number)}))
test('cada casilla del campo tiene sus 225 cuadros y huertos que existen',()=>{
 assert.ok(todas.length>330)
 for(const {k} of todas){
   const [texto,lista=[]]=casillas[k]
   const n=[...texto.matchAll(/([.a-zA-Z])(\d*)/g)].reduce((s,[,,q])=>s+Number(q||1),0)
   assert.equal(n,225,k)
   for(const h of lista)assert.ok(huertos[h]?.[1]>2&&huertos[h][2]>2,k)
 }
 for(const s of setos)assert.ok(Math.hypot(s[2]-s[0],s[3]-s[1])>5)
})
test('no pisa las casillas con árboles medidos',()=>{
 for(const k of casillasMedidas())assert.ok(!casillas[k],k)
})
test('las plantas quedan en su casilla, son siempre las mismas y no pasan del tope',()=>{
 for(const {k,i:[i,j]} of todas){
   const {plantas}=campo(i*180,j*180)
   assert.ok(plantas.length<760,k+' lleva '+plantas.length)
   assert.ok(campo(i*180,j*180,true).plantas.length<430,k+' en Eco')
   for(const p of plantas)assert.ok(species[p.kind]&&p.h>.3&&p.h<10&&p.width>0&&p.x>=i*180&&p.x<i*180+180&&p.z>=j*180&&p.z<j*180+180,k)
 }
 const [i,j]=todas[40].i
 assert.deepEqual(campo(i*180,j*180).plantas,campo(i*180,j*180).plantas)
})
test('junto a la N-340 hay naranjos en filas, cipreses y matorral donde se ven',()=>{
 const en=(x,z,clase,d)=>campo(Math.floor(x/180)*180,Math.floor(z/180)*180).plantas.filter(p=>p.kind===clase&&Math.hypot(p.x-x,p.z-z)<d).length
 assert.ok(en(-1400,2600,'naranjo',40)>15)
 assert.ok(en(-1370,4500,'cypress',60)>10)
 assert.ok(en(-1160,-560,'scrub',60)+en(-1160,-560,'pine',60)>12)
 assert.equal(campo(-300*180,0),null)
})
test('el suelo de goma y las palmeras están en su parque',()=>{
 for(const [color,p] of gomas)assert.ok(/^#[0-9a-f]{6}$/.test(color)&&p.length>3)
 assert.equal(palmeras.length,4)
 assert.ok(palmeras.every(([x,z])=>enParque(x,z)))
})
test('en el cruce de la Parreta los carriles pasan por encima del camino',()=>{
 const fondo=(x,z)=>30-(Math.abs(z-3164)<12?5.5:0)
 const cota=puentesVia({tracks:[['rail',[[-1481.8,3143.3],[-1480.1,3185.9]]],['rail',[[-1500,3000],[-1500,3040]]]]},fondo)
 assert.ok(Math.abs(cota(-1481,3164)-30)<.01)
 assert.equal(cota(-1500,3020),undefined);assert.equal(cota(-1470,3164),undefined)
})
test('el matorral del convento va a los dos lados del camino y deja libre la hierba del borde',()=>{
 const camino=[[[-4680,630],[-4500,630],2.5]],p=orla(-26*180,3*180,camino)
 assert.ok(p.length>150&&p.length<=561)
 assert.ok(orla(-26*180,3*180,camino,true).length<=201)
 for(const {x,z} of p)assert.ok(Math.abs(z-630)>4&&Math.abs(z-630)<11&&x>=-4680&&x<-4500)
 assert.ok(p.some(q=>q.z<630)&&p.some(q=>q.z>630))
 assert.deepEqual(orla(0,0,camino),[])
})
test('la vía pasa llana bajo el monte de Termalisme y el relieve no hace escalones junto a la AP-7',()=>{
 const map=JSON.parse(readFileSync(new URL('../data/benicassim.json',import.meta.url))),height=elevation(map)
 for(const b of bocas){
   assert.ok(Math.abs(height(b.x-b.u*8,b.z-b.v*8)-b.cota)<.1)
   assert.ok(height(b.x+b.u*16,b.z+b.v*16)>b.cota+8)
 }
 assert.ok(height(-1452,-650)>90)
 for(const [k,p] of map.tracks)if(k==='rail')for(let i=1;i<p.length;i++){
   const [a,c]=[p[i-1],p[i]],m=[(a[0]+c[0])/2,(a[1]+c[1])/2]
   if(m[1]>-1300&&m[1]<-190&&!enTunel(...m))assert.ok(height(...m)<44,'vía en cuesta en '+m)
 }
 for(let x=-1640;x<=-1400;x+=20)for(let z=-1240;z<-960;z+=4)assert.ok(Math.abs(height(x,z+4)-height(x,z))<3.5,'escalón en '+[x,z])
})
