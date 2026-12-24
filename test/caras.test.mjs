import test from 'node:test'
import assert from 'node:assert/strict'
import {Color} from 'three'
import {Surface} from '../src/art.js'
test('Cada cara guarda sus puntos, su textura y su color en orden',()=>{
 const s=new Surface(),A=[0,0,0],B=[1,0,0],C=[1,1,0],D=[0,1,0]
 s.quad(A,B,C,D,'#d5c9b0',2,3,.5);s.tri(A,B,C,0x3fc0c1);s.tri(A,B,C,'#d5c9b0',[[.1,.2],[.3,.4],[.5,.6]])
 assert.deepEqual(s.p,[...A,...B,...C,...A,...C,...D,...A,...B,...C,...A,...B,...C])
 assert.deepEqual(s.uv,[0,.5,2,.5,2,3.5,0,.5,2,3.5,0,3.5,0,0,1,0,1,1,.1,.2,.3,.4,.5,.6])
 const c=new Color('#d5c9b0').toArray(),d=new Color(0x3fc0c1).toArray()
 assert.deepEqual(s.colors,[...Array(6).fill(c).flat(),...Array(3).fill(d).flat(),...Array(3).fill(c).flat()])
})
