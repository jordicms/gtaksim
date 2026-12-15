import test from 'node:test'
import {sprintSpeed} from '../src/motion.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {PerspectiveCamera,Vector3} from 'three'
import {simulation,yaw,diff,jobs} from '../src/sim.js'
import {dist,segment} from '../src/geo.js'
import {survey,inlandPlan} from '../src/survey.js'
import {subjects,album,opticsAngles} from '../src/photos.js'
import {albumBook} from '../src/album.js'
import {distance} from '../src/coastRoute.js'
import {startTour} from '../src/coastTour.js'
import {jump,trips} from '../src/trips.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const alt={...map,street:null,inland:inlandPlan(map)}
const id=jobs.indexOf(album)
function game(data=map,records={}){
 const s=simulation(data,()=>{},records)
 s.start(id)
 return s
}

test('El álbum conserva las marcas anteriores y solo se cobra al entregar los cuatro encuadres',()=>{
 assert.equal(id,9)
 assert.equal(jobs[id-1].id,'bartolo')
 const records={0:61,6:21,8:147},s=game(map,records)
 for(const fresh of [true,false]){
   s.start(id)
   for(const [i,subject] of subjects.entries()){
     assert.equal(s.step,i)
     assert.equal(s.job,id)
     assert.deepEqual(s.foot,subject.point)
     assert.deepEqual(s.goal.p,s.foot)
     for(let j=0;j<90;j++)s.tick(1/60)
     assert.equal(s.step,i)
     assert.ok(!s.photos.shoot())
     assert.ok(s.photos.open())
     assert.ok(!s.photos.shoot())
     assert.equal(s.step,i)
     assert.ok(!s.photos.open())
     s.photos.move(-subject.dx,-subject.dy)
     assert.ok(s.photos.ready())
     assert.ok(s.photos.shoot())
     assert.ok(!s.photos.shoot())
     assert.equal(s.dialog.at,'picture')
     assert.equal(s.dialog.index,i)
     assert.equal(s.dialog.name,subject.name)
     if(i<3){
       assert.equal(!!records[id],!fresh)
       assert.equal(s.photos.open(),false)
     }else assert.equal(s.dialog.role.includes('+'+album.cash),fresh)
     s.choose(0)
   }
   assert.equal(s.job,-1)
   assert.ok(!s.photos.active())
   assert.ok(!s.photos.open())
   assert.deepEqual(records,{0:61,6:21,8:147,9:6})
 }
})

test('El visor inmoviliza el mundo, admite cancelar y no se puede disparar desde la parada anterior',()=>{
 const s=game()
 s.tick(.02,{up:true})
 s.photos.open()
 const p=s.foot.slice(),t=s.t,clock=s.time
 for(let i=0;i<80;i++)s.tick(.04,{run:true,left:true,up:true})
 assert.deepEqual(s.foot,p)
 assert.equal(s.t,t)
 assert.equal(s.time,clock)
 s.photos.move(30,-100)
 assert.equal(s.photos.lens.dx,.41)
 assert.equal(s.photos.lens.dy,-.39)
 s.photos.close()
 assert.ok(!s.photos.shoot())
 assert.equal(s.step,0)
 s.photos.open();s.photos.center();s.photos.shoot();s.choose(1)
 assert.equal(s.step,1)
 assert.ok(!s.photos.near())
 assert.ok(!s.photos.open())
 s.rescue()
 assert.ok(s.photos.near())
 assert.deepEqual(s.foot,subjects[1].point)
 s.toggle()
 assert.equal(s.foot,null)
 assert.equal(s.job,-1)
 assert.deepEqual(s.records,{})
})

test('El punto del visor coincide con la proyección 3D del edificio para cada zoom y orientación',()=>{
 const camera=new PerspectiveCamera(35,1.5,.12,11500),h=map.street.height
 for(const subject of subjects){
   for(const zoom of [1,1.3])for(const [dx,dy] of [[0,0],[subject.dx,subject.dy],[-.41,.39],[.41,-.39]]){
     const {tilt,yaw,fov}=opticsAngles({dx,dy,zoom,subject})
     camera.fov=fov;camera.updateProjectionMatrix()
     const {point:p,look:q}=subject
     const target=new Vector3(q[0],h(...q)+subject.height,q[1])
     camera.position.set(p[0],h(...p)+1.79,p[1])
     camera.lookAt(target)
     camera.rotateY(yaw);camera.rotateX(tilt);camera.updateMatrixWorld()
     const marker=target.project(camera)
     assert.ok(Math.abs(marker.x/2-dx)<1e-8)
     assert.ok(Math.abs(marker.y/2+dy)<1e-8)
   }
 }
})

test('Una nueva misión, los viajes rápidos y la visita guiada siempre sueltan la cámara',()=>{
 const s=game()
 for(const act of [()=>s.start(0),()=>s.visit(4),()=>jump(s,trips[0]),()=>startTour(s,map,true)]){
   s.start(id);s.photos.open()
   assert.ok(s.photos.lens)
   act()
   assert.ok(!s.photos.active()&&!s.photos.lens)
   const t=s.t;s.tick(.02);assert.ok(s.t>t)
 }
})

test('El negativo se limita a cuatro tomas, valida el formato y sobrevive en memoria si no hay almacenamiento',()=>{
 const descriptor=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
 try{
   let value='not-json'
   Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
     getItem:()=>value,setItem:(_,json)=>value=json
   }})
   const book=albumBook(),jpeg='data:image/jpeg;base64,/9j/AAAA'
   assert.equal(book.get(0),null)
   assert.equal(book.add(4,{toDataURL:()=>jpeg},700,false),false)
   assert.equal(book.add(0,{toDataURL:()=>''},700,false),false)
   assert.equal(book.add(0,{toDataURL:()=>jpeg+'A'.repeat(390000)},700,false),false)
   assert.ok(book.add(0,{toDataURL:()=>jpeg},2020.5,false))
   assert.deepEqual(albumBook().get(0),{jpg:jpeg,minute:580,print:false})
   value=JSON.stringify([{jpg:'https://example.invalid/',minute:100,print:true}])
   assert.equal(albumBook().get(0),null)
   globalThis.localStorage.setItem=()=>{throw Error('quota')}
   assert.ok(book.add(1,{toDataURL:()=>jpeg},810,true))
   assert.ok(!book.saved&&book.get(1).print)
 }finally{
   if(descriptor)Object.defineProperty(globalThis,'localStorage',descriptor)
   else delete globalThis.localStorage
 }
})

test('El coche queda fuera de los 1.326 m de paseo. Los tres tramos se pueden recorrer a pie en ambas ediciones',()=>{
 for(const data of [map,alt]){
   const s=game(data)
   let length=0
   for(const t of subjects){
     const path=s.route.slice()
     length+=distance(path)
     for(let k=1;k<path.length;k++){
       const p=path[k-1],q=path[k],n=Math.max(1,Math.ceil(dist(p,q)/.25))
       for(let j=0;j<=n;j++){
         const pt=p.map((v,l)=>v+(q[l]-v)*j/n)
         assert.ok(s.walkable(pt,.84),t.name+' '+pt)
       }
     }
     s.rescue()
     assert.ok(s.photos.open());s.photos.center();assert.ok(s.photos.shoot())
     s.choose(1)
   }
   assert.ok(Math.abs(length-1325.83)<.05)
 }
})

test('Se puede completar el álbum sin viajes rápidos usando solo los controles del personaje',()=>{
 const s=game(),car=s.car.slice()
 for(const subject of subjects){
   let frames=0,i=1
   const path=s.route.slice()
   while(!s.photos.near()&&frames++<60*135){
     const p=s.foot
     while(i<path.length-1&&dist(p,path[i])<3)i++
     const ang=diff(yaw(p,path[i]),s.angle)
     const turn=ang-s.steer*.219
     assert.ok(path.some((q,i)=>i>0&&segment(...p,path[i-1],q).d<1.75))
     s.tick(1/60,{up:Math.abs(ang)<.6,run:true,left:turn<-.017,right:turn>.017})
   }
   assert.ok(s.photos.open(),subject.name)
   s.photos.center()
   assert.ok(s.photos.shoot())
   s.choose(1)
 }
 assert.deepEqual(s.car,car)
 assert.equal(s.job,-1)
 assert.ok(Math.abs(s.records[id]-1325.83/sprintSpeed)<4,'Duración del recorrido a máxima velocidad · '+s.records[id]+' s')
})
