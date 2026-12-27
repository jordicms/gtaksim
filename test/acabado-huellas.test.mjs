import test from 'node:test'
import assert from 'node:assert/strict'
import {plan,crece,parte,tabla,cercanas,CERCA} from '../scripts/acabado/huellas.mjs'

const calle=(n,h=()=>'a')=>new Map(Array.from({length:n},(_,i)=>[i+',0',h(i)]))
test('solo se rehacen la casilla que cambia y sus vecinas, y se miran las siguientes',()=>{
 const {cambian,rehacer,mirar}=plan(calle(20),calle(20,i=>i===10?'b':'a'))
 assert.deepEqual(cambian,['10,0'])
 assert.deepEqual([...rehacer].sort(),['10,0','11,0','9,0'])
 assert.deepEqual([...mirar].sort(),['10,0','11,0','12,0','8,0','9,0'])
})
test('sin cambios no se rehace nada, y una casilla sin huella siempre',()=>{
 assert.equal(plan(calle(5),calle(5)).rehacer.size,0)
 assert.ok(plan(calle(4),calle(5)).rehacer.has('4,0'))
 assert.equal(crece(['0,0'],new Set(['0,0','5,5']),2).size,1)
})
test('cada perfil lleva su huella',()=>{
 const h={'0,0':'x.y'}
 assert.equal(parte(h,0).get('0,0'),'x');assert.equal(parte(h,1).get('0,0'),'y')
})
// Un suelo de 400 m en cuadros de 10, con un pico donde se diga.
const suelo=(px,pz,alto=1)=>{
 const p=[],i=[],n=41
 for(let z=0;z<n;z++)for(let x=0;x<n;x++){const X=x*10-200,Z=z*10-200;p.push(X,X===px&&Z===pz?alto:0,Z)}
 for(let z=0;z<n-1;z++)for(let x=0;x<n-1;x++){const a=z*n+x;i.push(a,a+n,a+1,a+1,a+n,a+n+1)}
 return {p:new Float32Array(p),i:new Uint32Array(i)}
}
const uno=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],desde=({p,i},m=uno,x=0,z=0)=>cercanas(tabla(p,i),m,x,z,CERCA).join()
test('de una pieza grande, un cambio lejano no toca la casilla y uno a 30 m sí',()=>{
 const antes=desde(suelo())
 for(const [x,z] of [[200,200],[-150,0],[70,0],[0,-60]])assert.equal(desde(suelo(x,z)),antes,x+','+z)
 for(const [x,z] of [[30,0],[0,-30],[-20,20],[0,0]])assert.notEqual(desde(suelo(x,z)),antes,x+','+z)
 // También si se mueve a otro sitio, si baja un palmo o si desaparece un triángulo.
 assert.notEqual(desde(suelo(30,0,-.2)),antes)
 const q=suelo(),k=(20*40+22)*6;assert.notEqual(desde({p:q.p,i:new Uint32Array([...q.i.slice(0,k),...q.i.slice(k+3)])}),antes)
 // La casilla de al lado del cambio lejano sí lo nota.
 assert.notEqual(desde(suelo(70,0),uno,60,0),desde(suelo(),uno,60,0))
})
test('un triángulo enorme cuenta en todas las casillas a las que llega',()=>{
 const g=y=>({p:new Float32Array([-500,0,-500,500,0,-500,0,y,900]),i:new Uint32Array([0,1,2])})
 assert.notEqual(desde(g(0)),desde(g(3)))
})
test('la pieza grande cuenta donde está puesta, con índice o sin él, y una pequeña no lleva tabla',()=>{
 const {p,i}=suelo(30,0),suelta=new Float32Array([...i].flatMap(v=>[...p.slice(v*3,v*3+3)])),corrida=[...uno];corrida[12]=300
 assert.equal(cercanas(tabla(suelta),uno,0,0,CERCA).join(),desde({p,i}))
 assert.equal(cercanas(tabla(p,i),corrida,0,0,CERCA)[0],0)
 assert.ok(cercanas(tabla(p,i),corrida,300,0,CERCA)[0]>0)
 assert.equal(tabla(new Float32Array([0,0,0,10,0,0,0,10,0])),null);assert.equal(tabla(new Float32Array(0)),null)
})
