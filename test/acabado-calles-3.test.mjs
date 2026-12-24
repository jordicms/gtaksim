import test from 'node:test'
import assert from 'node:assert/strict'
import {calles} from '../src/acabado/calles/indice.js'
import {enTramo} from '../src/acabado/suelo/plano.js'
import {medir} from '../src/acabado/calles/ferrandis/fachadas.js'

const calle=id=>calles.find(c=>c.id===id)
const bocas=['sequiota','mestre-segarra','colon','tarrega','albeniz','sanguesa','cubells','desert','ilustracio','pere','gual']
const caras=id=>Object.keys(calle(id).fachadas.caras)

test('Les Creus, las bocacalles y los tramos nuevos de Ferrandis están dados de alta con sus caras',()=>{
 for(const id of ['creus',...bocas])assert.ok(caras(id).length>50,id)
 for(const id of ['ferrandis-94','ferrandis-110','ferrandis-170','ferrandis-186'])assert.ok(caras(id).length>140,id)
 assert.equal(new Set(calles.map(c=>c.id)).size,calles.length)
})
test('Ferrandis va seguido, sin huecos ni solapes entre tramos',()=>{
 const l=calles.filter(c=>c.id.startsWith('ferrandis')).map(c=>c.marco).sort((a,b)=>a.z0-b.z0)
 assert.equal(l.length,14);assert.equal(l[0].z0,396.6);assert.equal(l.at(-1).z1,4279)
 for(let i=1;i<l.length;i++)assert.equal(l[i].z0,l[i-1].z1)
})
// Un portal o una vivienda en «vueltas» sale con el interior del comercio de al lado.
test('los portales y viviendas de las calles nuevas no salen como tienda',()=>{
 const no=['creus-5','creus-7','colon-portal','tarrega-portal','albeniz-three','albeniz-five','sanguesa-ten','desert-nine','postal-door','desert-door']
 for(const id of ['creus',...bocas])for(const v of calle(id).locales?.vueltas??[])assert.ok(!no.includes(v),id+' '+v)
})
test('los faroles estimados caen en su calle y las luces los siguen',()=>{
 for(const id of ['tarrega','sanguesa','cubells','desert','creus'])for(const [x,,z] of calle(id).luces())assert.ok(enTramo(calle(id),[x,z]),id+' '+x+','+z)
})
// Los cuerpos volados tapaban en el guion la fachada que tienen debajo.
test('las fachadas principales bajo un mirador están en la lista de su calle',()=>{
 for(const [id,k] of [['ilustracio','-1097.8,310.7/-1059.2,302.7/4'],['pere','-1056.9,342.9/-1090.8,346.0/4'],['bayer-nord','-898.7,-176.7/-899.3,-184.3/3'],['bayer-sur','-921.5,-382.3/-921.0,-375.8/3']])assert.ok(k in calle(id).fachadas.caras,id)
})
test('el comedor del Trinimar conserva su cristalera',()=>{
 const b={p:[[21.5,2788.4],[30.6,2753.9],[36.3,2763.2],[38.6,2766.9],[33.8,2769.8],[32.5,2770.6],[30.9,2768],[30.3,2770.7],[25.9,2789.7]],h:3.5,base:0,levels:1}
 const c=medir(b,0);assert.ok(c?.ground.length>4);assert.equal(c.source,'estimado')
})
