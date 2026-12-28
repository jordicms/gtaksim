// Arranque real en menos de un minuto: la visita normal en bici, un paseo a
// pie y un coche del garaje. Usa la página de ensayo, que no se publica.
import assert from 'node:assert/strict'
import {existsSync,readdirSync} from 'node:fs'
import {homedir} from 'node:os'
import {pathToFileURL} from 'node:url'
import {join} from 'node:path'

// Un Node de Intel abre Chrome traducido y la carga no termina. Si está el
// Chromium arm64 de Playwright, se usa sin tener que indicarlo.
if(!process.env.BRISA_CHROME&&process.platform==='darwin'){
 const root=join(homedir(),'Library/Caches/ms-playwright')
 const found=existsSync(root)?readdirSync(root).filter(n=>n.startsWith('chromium_headless_shell-')).sort().reverse()
  .map(n=>join(root,n,'chrome-headless-shell-mac-arm64/chrome-headless-shell')).find(existsSync):null
 if(found)process.env.BRISA_CHROME=found
}
const {rehearsal,browse}=await import('./bici-pagina.mjs')
const file=await rehearsal(),browser=await browse(),errors=[],start=Date.now()
try{
 const page=await browser.newPage({viewport:{width:1000,height:600}})
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>m.type()==='error'&&errors.push(m.text()))
 await page.goto(pathToFileURL(file).href,{waitUntil:'commit'})
 await page.waitForFunction(()=>window.ensayo?.ready&&document.querySelector('#load')?.hidden,null,{timeout:120000,polling:200})
 const loaded=(Date.now()-start)/1000
 // Si no se lee, el juego lo calcula igual y solo se nota en que tarda más.
 const trazado=await page.evaluate(()=>performance.getEntriesByType('measure').filter(m=>m.name.startsWith('trazado-')).map(m=>m.detail))
 assert.deepEqual(trazado,['leído','leído'],'El trazado hecho al compilar no se ha leído')
 const read=()=>page.evaluate(()=>{const {s}=ensayo;return {kmh:s.speed*3.6,p:[...(s.foot||s.car)].slice(0,2),id:s.vehicle.id,foot:!!s.foot}})
 // En tiempo del juego: la máquina puede ir despacio.
 const play=async n=>{const t=await page.evaluate(()=>ensayo.s.t);await page.waitForFunction(([t,n])=>ensayo.s.t>=t+n,[t,n],{timeout:60000,polling:16})}
 const forward=async n=>{const a=await read();await page.keyboard.down('w');await play(n);const b=await read();await page.keyboard.up('w');return {...b,moved:Math.hypot(b.p[0]-a.p[0],b.p[1]-a.p[1])}}
 const bike=await forward(2.5)
 assert.equal(bike.id,'bici');assert.ok(bike.kmh>8&&bike.moved>3,'La bici no avanza')
 await page.keyboard.down('s');await play(2);await page.keyboard.up('s')
 await page.keyboard.press('KeyE');await play(.5)
 const walk=await forward(1.5)
 assert.ok(walk.foot&&walk.moved>1,'A pie no se avanza')
 // El garaje pide estar parado y con sitio: se vuelve a la bici en la salida.
 await page.evaluate(()=>ensayo.jump('centro'));await play(.5)
 await page.keyboard.press('KeyL');await page.locator('#models button').nth(2).click();await page.click('#takeCar')
 await page.waitForFunction(()=>!ensayo.s.foot&&ensayo.s.vehicle.id!=='bici',null,{timeout:10000})
 await play(.5);const car=await forward(2.5)
 assert.ok(car.kmh>10&&car.moved>4,'El coche no avanza')
 // Un canvas en blanco también carga sin errores.
 const tones=await page.evaluate(async src=>{
   const img=new Image();img.src=src;await img.decode();const c=new OffscreenCanvas(64,36),g=c.getContext('2d');g.drawImage(img,0,0,64,36)
   const d=g.getImageData(0,0,64,36).data,seen=new Set();for(let i=0;i<d.length;i+=4)seen.add((d[i]>>4)+','+(d[i+1]>>4)+','+(d[i+2]>>4));return seen.size
 },'data:image/png;base64,'+(await page.screenshot()).toString('base64'))
 assert.ok(tones>40,'La escena sale casi en blanco')
 assert.deepEqual(errors,[])
 console.log(`Arranque bien · carga ${loaded.toFixed(0)} s · bici ${bike.kmh.toFixed(0)} km/h · a pie ${walk.moved.toFixed(1)} m · ${car.id} ${car.kmh.toFixed(0)} km/h`)
}finally{await browser.close()}
