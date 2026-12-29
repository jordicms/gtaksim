import test from 'node:test'
import assert from 'node:assert/strict'
import {recorte} from '../src/viario/recorte.js'

const calle=(id,p,w,kind='b1')=>({id,p,w,kind})
const viario=(...l)=>({runs:new Map(l.map(r=>[r.id,r])),overrides:new Map(l.map(r=>[r.id,r.p.map((_,i)=>i?null:undefined)]))})
const area=l=>l.reduce((t,p)=>t+Math.abs(p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1]},0))/2,0)
const caja=(x0,x1,z0,z1)=>[[x0,z0,0],[x1,z0,0],[x1,z1,.1],[x0,z1,.1]]

test('La acera se corta en el borde torcido de la calzada que cruza',()=>{
 const a=calle(1,[[-30,0],[0,0],[30,0]],6),b=calle(2,[[0,0],[20,20]],4),v=viario(a,b),c=recorte(v,[],a)
 // Un paño de acera de 1,5 m sobre la boca de una calle a 45 grados.
 const l=c.parte(caja(-2,8,3,4.5),true)
 assert.ok(Math.abs(area(l)-(15-1.5*4*Math.SQRT2))<.05,String(area(l)))
 for(const p of l)for(const [x,z] of p)assert.ok(Math.abs(x-z)/Math.SQRT2>2-1e-6)
 // El alto se reparte por el corte, y lejos del cruce no se toca nada.
 assert.ok(l.flat().every(q=>q[2]>=-1e-9&&q[2]<=.1+1e-9))
 assert.equal(c.parte(caja(12,18,3,4.5),true),null)
 assert.ok(c.dentro(4,4)&&!c.dentro(10,2))
})
test('El hormigón para en el asfalto que manda y el asfalto no se corta',()=>{
 const ancha=calle(1,[[-30,0],[0,0],[30,0]],6),estrecha=calle(3,[[-30,40],[0,40],[30,40]],3.5),h=calle(2,[[0,0],[0,40]],4.4,'b1-hormigon'),v=viario(ancha,estrecha,h)
 const c=recorte(v,[],h),l=c.parte(caja(-2.2,2.2,0,6),false)
 assert.ok(Math.abs(area(l)-4.4*3)<.01)
 // Acaba en una más estrecha que pasa de largo: también para en su borde.
 assert.ok(Math.abs(area(c.parte(caja(-2.2,2.2,36,40),false))-4.4*2.25)<.01)
 assert.equal(recorte(v,[],ancha).parte(caja(-3,3,-3,3),false),null)
})
