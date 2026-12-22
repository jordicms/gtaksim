// Conduce la bici en el juego de verdad y guarda una imagen de cada paso.
//   node scripts/bici-capturas.mjs [escritorio|vertical|apaisado|enlaces] [carpeta]
import {mkdir} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {rehearsal,browse} from './bici-pagina.mjs'

const mode=process.argv[2]||'escritorio',out=process.argv[3]||'docs/bici'
await mkdir(out,{recursive:true})
const sizes={escritorio:{width:1280,height:720},vertical:{width:390,height:844},apaisado:{width:844,height:390}}
const phone=mode==='vertical'||mode==='apaisado',viewport=sizes[mode]||sizes.escritorio
const file=await rehearsal(),browser=await browse(),errors=[]
try{
 const context=await browser.newContext({viewport,isMobile:phone,hasTouch:phone,deviceScaleFactor:phone?2:1})
 const page=await context.newPage()
 page.on('pageerror',e=>errors.push(e.message))
 const ready=()=>page.waitForFunction(()=>window.ensayo?.ready&&document.querySelector('#load')?.hidden,null,{timeout:240000,polling:200})
 if(mode==='enlaces'){
   // Lo que ya empezaba en coche o a pie sigue igual. Solo cambia la visita normal.
   for(const [query,vehicle,camera] of [['','bici',3],['?coche=cala','cala',0],['?coche=bici&vista=la-corte','bici',3],['?vista=la-corte','gt',0],['?mision=maleta','gt',0],['?ruta=costa','gt'],['?punto=-131.6,912.7','gt']]){
     await page.goto(pathToFileURL(file).href+query,{waitUntil:'commit'});await ready()
     const got=await page.evaluate(()=>({id:ensayo.s.vehicle.id,cam:ensayo.cam,job:ensayo.s.job}))
     console.log(query||'(visita normal)',JSON.stringify(got))
     assert.equal(got.id,vehicle,query);if(camera!=null)assert.equal(got.cam,camera,query)
   }
   // Del garaje a la bici y de la bici a un coche del garaje.
   await page.goto(pathToFileURL(file).href+'?vista=la-corte',{waitUntil:'commit'});await ready()
   await page.keyboard.press('KeyL');await page.click('#takeBike')
   await page.waitForFunction(()=>ensayo.s.riding())
   await page.keyboard.press('KeyL');await page.screenshot({path:out+'/garaje.jpg',type:'jpeg',quality:84})
   await page.locator('#models button').nth(2).click();await page.click('#takeCar')
   const kept=await page.evaluate(()=>({id:ensayo.s.vehicle.id,guardado:JSON.parse(localStorage.getItem('brisa-garaje-1')).id}));console.log('garaje',kept);assert.ok(kept.id!=='bici'&&kept.id===kept.guardado)
   assert.deepEqual(errors,[]);console.log('enlaces: bien')
   await browser.close();process.exit()
 }
 await page.goto(pathToFileURL(file).href,{waitUntil:'commit'})
 await ready()
 const shot=name=>page.screenshot({path:`${out}/${mode}-${name}.jpg`,type:'jpeg',quality:84})
 const read=()=>page.evaluate(()=>({kmh:+(ensayo.s.speed*3.6).toFixed(1),p:ensayo.s.car.map(n=>+n.toFixed(1)),a:ensayo.s.angle,lean:+ensayo.s.ride.lean.toFixed(3),veh:ensayo.s.vehicle.id,foot:!!ensayo.s.foot,cam:ensayo.cam,slip:+ensayo.s.ride.slip.toFixed(2)}))
 // Esperar en tiempo del juego: la máquina puede ir despacio.
 const play=async n=>{const t=await page.evaluate(()=>ensayo.s.t);await page.waitForFunction(([t,n])=>ensayo.s.t>=t+n,[t,n],{timeout:60000,polling:16})}
 await play(1);await shot('salida')
 console.log('salida',JSON.stringify(await read()))
 assert.equal((await read()).veh,'bici');assert.equal((await read()).cam,3)
 let finger
 if(phone){
   const cdp=await context.newCDPSession(page),points=new Map()
   const send=type=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:[...points].map(([id,[x,y]])=>({id,x,y,radiusX:8,radiusY:8}))})
   finger={
     async down(id,x,y){points.set(id,[x,y]);await send('touchStart')},
     async move(id,x,y){points.set(id,[x,y]);await send('touchMove')},
     // Chrome suelta los dedos que aparecen en la orden, no los que faltan.
     async up(id){const [x,y]=points.get(id);points.delete(id);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[{id,x,y}]})}
   }
   // Los botones de la bici no se pisan ni salen de la pantalla.
   const boxes=await page.evaluate(()=>['bell','exit','cam','pause','speed','location'].map(id=>{const e=document.getElementById(id);if(!e||e.hidden)return;const r=e.getBoundingClientRect();return r.width?{id,l:r.left,t:r.top,r:r.right,b:r.bottom}:null}).filter(Boolean))
   for(const [i,a] of boxes.entries()){
     assert.ok(a.l>=0&&a.t>=0&&a.r<=viewport.width&&a.b<=viewport.height,a.id+' fuera')
     for(const b of boxes.slice(i+1))assert.ok(Math.min(a.r,b.r)-Math.max(a.l,b.l)<=1||Math.min(a.b,b.b)-Math.max(a.t,b.t)<=1,a.id+' pisa '+b.id)
   }
   const x=viewport.width*.72,y=viewport.height*.62
   await finger.down(1,x,y);await play(2.5);await shot('pedal')
   const v=await read();console.log('dedo apoyado',v.kmh);assert.ok(v.kmh>8)
   await finger.move(1,x-60,y);await play(.45);await shot('giro')
   const g=await read();console.log('dedo a la izquierda',JSON.stringify(g));assert.ok(g.lean<-.02||g.lean>.02)
   await finger.down(2,viewport.width*.25,y);await finger.move(2,viewport.width*.25+50,y);await play(.2);await shot('mirada');await finger.up(2)
   await finger.move(1,x,y+75);await play(.2)
   assert.ok(await page.evaluate(()=>ensayo.s.braking),'El dedo abajo frena');await play(2.2)
   const b=await read();console.log('dedo abajo',JSON.stringify(b));assert.ok(b.kmh<1);await finger.up(1)
   await page.evaluate(()=>ensayo.jump('centro'));await page.touchscreen.tap(...await page.evaluate(()=>{const r=document.getElementById('bell').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}))
   assert.ok(await page.evaluate(()=>ensayo.s.t-ensayo.s.ride.bell<3),'El botón del timbre suena')
   await page.evaluate(()=>{ensayo.cam=0});await play(.6);await shot('atras')
   await page.touchscreen.tap(...await page.evaluate(()=>{const r=document.getElementById('exit').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}))
   await play(.6);await shot('a-pie');assert.ok((await read()).foot)
   await page.touchscreen.tap(...await page.evaluate(()=>{const r=document.getElementById('exit').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}))
   await play(.4);assert.ok(!(await read()).foot,'Vuelve a la bici')
 }else{
   await page.keyboard.down('w');const marks=[]
   for(const t of [2,2,2]){await play(t);marks.push((await read()).kmh)}
   console.log('a 2, 4 y 6 s',marks);await shot('pedal')
   await page.keyboard.down('a');await play(.35);await shot('giro');console.log('giro',JSON.stringify(await read()));await page.keyboard.up('a')
   await page.keyboard.up('w');await page.keyboard.down('s');await play(2.6);await page.keyboard.up('s')
   console.log('parada',JSON.stringify(await read()))
   await page.keyboard.press('KeyH');assert.ok(await page.evaluate(()=>ensayo.s.t-ensayo.s.ride.bell<2))
   await page.keyboard.press('KeyE');await play(.6);await shot('a-pie');assert.ok((await read()).foot)
   await page.keyboard.press('KeyE');await play(.4);assert.ok(!(await read()).foot)
   for(const [name,id] of [['corte','la-corte'],['paseo','torreon'],['via-verde','via-verde']]){
     await page.evaluate(id=>ensayo.jump(id),id)
     // Los sitios a pie empiezan aquí ya montados, mirando a lo mismo.
     await page.evaluate(()=>{const {s}=ensayo;if(s.foot){s.car=s.foot.slice();s.foot=null;s.own(true);ensayo.cam=3}})
     await play(3)
     assert.equal((await read()).veh,'bici',name)
     await shot(name);await page.keyboard.down('w');await play(3);await shot(name+'-rodando')
     await page.evaluate(()=>{ensayo.cam=0});await play(.8);await shot(name+'-atras')
     await page.keyboard.up('w');console.log(name,JSON.stringify(await read()))
   }
   await page.evaluate(()=>{ensayo.jump('centro');ensayo.s.time=22*60});await play(2);await page.keyboard.down('w');await play(2);await shot('noche');await page.keyboard.up('w')
 }
 assert.deepEqual(errors,[])
 console.log(mode+': bien')
}finally{await browser.close()}
