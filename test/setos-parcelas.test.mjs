import test from 'node:test'
import {strict as assert} from 'node:assert'
import {ball,Surface} from '../src/art.js'
import {boundary} from '../src/parcelasA/tapias.js'
import {tinteDeSeto} from '../src/parcelasA/jardin.js'

function clipped(length,plainHedge=false,width=.75){
 const tops=[],garden=new Surface(),stone=new Surface(),tiles=new Surface()
 const point=(u,d=0)=>[u,d]
 const row={point,length,angle:0,wall:[0,.12,'#eeeeee'],spans:[],entries:[],
   clipped:[[0,length,.3,1.81,width]],plainHedge,rooted:true}
 boundary(row,{height:(x,z)=>x*.07-z*.021,trim:{add:(...args)=>tops.push(args)},garden,stone,tiles})
 return {tops,faces:garden.p.length/18}
}

test('El seto conserva ambas caras, cinco pares de hojas y tres copas por tramo',()=>{
 for(const length of [.28,.91,1.682,5.02,67.29]){
   const {tops,faces}=clipped(length)
   const n=Math.ceil(length/1.697),delta=length/n
   assert.equal(tops.length,n*3)
   assert.equal(faces,2+(3+5*2)*n)
   for(let j=0;j<n;j++){
     let previous
     for(const [k,[g,,x,y,z,rx,ry,rz]]of tops.slice(j*3,j*3+3).entries()){
       assert.equal(g,ball)
       assert.ok(Math.abs(x-delta*(j+.1+.4*k))<1e-6)
       assert.ok(Math.abs(y-(1.798+x*.07-z*.021))<1e-6)
       assert.ok(ry<.096&&rz<.375)
       if(k!==1)assert.equal(rx,Math.min(.29,.376*delta))
       if(previous)assert.ok(x-rx<=previous)
       previous=x+rx
     }
   }
 }
})
test('Los setos planos, anchos o muy cortos no generan copas individuales',()=>{
 for(const args of [[7.02,true],[1.13,false,1.9],[.16]])assert.equal(clipped(...args).tops.length,0)
})
test('Un seto de color oscuro se aclara sin perder el verde, y los claros no cambian',()=>{
 assert.equal(tinteDeSeto('#c6d9bf'),'#c6d9bf');assert.equal(tinteDeSeto('#a8be82'),'#a8be82')
 const [r,g,b]=[1,3,5].map(i=>parseInt(tinteDeSeto('#3c6050').slice(i,i+2),16))
 assert.ok(g>r&&g>b&&g>150&&g<180)
})
