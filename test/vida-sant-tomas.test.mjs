import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,Vector3} from 'three'
import {aves as todas} from '../src/acabado/vida/aves.js'
import santTomas from '../src/acabado/calles/sant-tomas/calle.js'
import {murmullo,reparto,campanadas} from '../src/acabado/vida/sonido.js'

const aves=(scene,o)=>todas(scene,{corros:santTomas.vida.palomas,...o})
test('las palomas se apartan antes de que llegue la bici y vuelven cuando se va',()=>{
 const a=aves(new Scene(),{suelo:()=>20,small:false}),cam=new Vector3(-977,22,-252)
 const lejos=[-977,-100],p=a.palomas[0]
 let t=0
 const pasa=(s,donde,v)=>{let n=0;for(const fin=t+s;t<fin;t+=1/20)n+=a.actualizar(t,cam,donde,v,1,[],santTomas.vida.vencejos);return n}
 assert.equal(pasa(2,lejos,5),0)
 assert.ok(pasa(.2,[p.x+1.5,p.z],5)>=1)
 pasa(3,[p.casa[0]+1.5,p.casa[1]],5)
 assert.ok(p.y>26&&p.t>0)
 pasa(48,lejos,5)
 assert.ok(p.t<0&&Math.hypot(p.x-p.casa[0],p.z-p.casa[1])<1.4)
 assert.ok(Array.from(a.colomar.instanceMatrix.array).every(Number.isFinite))
 assert.ok(Array.from(a.vencejos.instanceMatrix.array).every(Number.isFinite)&&a.vencejos.visible)
})
test('parado al lado, las palomas no se asustan',()=>{
 const a=aves(new Scene(),{suelo:()=>0,small:true}),p=a.palomas[0]
 for(let t=0;t<2;t+=.05)assert.equal(a.actualizar(t,new Vector3(p.x,2,p.z+5),[p.x+1,p.z],0,1),0)
})
test('el murmullo se repite sin salto y la terraza suena por su lado',()=>{
 const d=murmullo(4000,2,3)
 assert.ok(d.every(Number.isFinite)&&Math.abs(d[0]-d.at(-1))<.35)
 const [cerca,derecha]=reparto([0,0],[1,0],[[4,0]]),[lejos]=reparto([0,0],[1,0],[[40,0]])
 assert.ok(cerca>.5&&lejos<.03&&derecha>.5)
 assert.equal(campanadas(719,720.2),12)
 assert.equal(campanadas(700,701),0)
 assert.equal(campanadas(179,180.1),0)
})
test('un coche que pasa también las espanta; uno parado, no',()=>{
 const a=aves(new Scene(),{suelo:()=>0,small:false}),p=a.palomas[0],cam=new Vector3(p.x,2,p.z+5),c=[{p:[p.x+1.5,p.z],v:0}]
 for(let t=0;t<1;t+=.05)assert.equal(a.actualizar(t,cam,[0,0],0,1,c),0)
 c[0].v=6;assert.ok(a.actualizar(1.05,cam,[0,0],0,1,c)>=1)
 // Por el carril de al lado pasan sin molestar.
 const b=aves(new Scene(),{suelo:()=>0,small:false}),q=b.palomas[0]
 assert.equal(b.actualizar(0,cam,[0,0],0,1,[{p:[q.x+9,q.z],v:9}]),0)
})
