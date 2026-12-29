// Abre la muestra de ejemplos/ en un navegador, desde arriba y con niebla: anda, choca,
// pinta y se recupera si se pierde la gráfica. Hace falta `npm run build` antes.
//   node scripts/entrada.mjs [carpeta para las fotos]
import assert from 'node:assert/strict'
import {spawn,execFileSync} from 'node:child_process'
import {mkdir} from 'node:fs/promises'
import {join} from 'node:path'
import {browse} from './bici-pagina.mjs'

const fotos=process.argv[2],puerto=process.env.PORT||'5197',base='http://127.0.0.1:'+puerto+'/ejemplo.html'
execFileSync(process.execPath,['ejemplos/compila.mjs'],{stdio:'inherit'})
if(fotos)await mkdir(fotos,{recursive:true})
const sirve=spawn(process.execPath,['scripts/serve.mjs'],{env:{...process.env,PORT:puerto},stdio:['ignore','pipe','inherit']})
await new Promise((si,no)=>{sirve.stdout.once('data',si);sirve.once('exit',()=>no(Error('No se ha podido servir en '+puerto)))})
const browser=await browse()
try{
 for(const modo of ['cenital','niebla']){
   const page=await browser.newPage({viewport:{width:1200,height:675}}),errores=[]
   page.on('pageerror',e=>errores.push(e.message))
   page.on('console',m=>(m.type()==='error'||/Trazado|WebGL|GL_/.test(m.text()))&&errores.push(m.text()))
   await page.route('**/favicon.ico',r=>r.fulfill({status:204}))
   const t=Date.now()
   await page.goto(base+'?modo='+modo)
   await page.waitForFunction(()=>window.muestra,null,{timeout:180000,polling:200})
   const abre=(Date.now()-t)/1000
   const lista=()=>page.waitForFunction(()=>{window.quietas=muestra.ciudad.montando?0:(window.quietas||0)+1;return quietas>8},null,{timeout:120000,polling:100}).catch(e=>{throw Error('No acaba de montarse. '+errores.join(' · '),{cause:e})})
   const foto=n=>fotos&&page.screenshot({path:join(fotos,modo+'-'+n+'.jpg'),quality:88})
   await lista();assert.deepEqual(errores,[]);await foto('1')
   const trazado=await page.evaluate(()=>performance.getEntriesByType('measure').filter(m=>m.name.startsWith('trazado-')).map(m=>m.detail))
   assert.deepEqual(trazado,['leído','leído'],'El trazado hecho al compilar no se ha leído')
   // Se anda con las teclas de la muestra.
   const donde=()=>page.evaluate(()=>[muestra.yo.x,muestra.yo.z]),a=await donde()
   await page.keyboard.down('w');await page.waitForTimeout(3000);await page.keyboard.up('w')
   const b=await donde(),anda=Math.hypot(b[0]-a[0],b[1]-a[1])
   assert.ok(anda>2,'El personaje no anda')
   // Ni atraviesa las casas ni el objeto propio.
   const r=await page.evaluate(()=>{
     const {ciudad:c,cono}=muestra,p=cono.position,q={x:p.x,z:p.z+4,radio:.35},casa={x:q.x,z:q.z,radio:.35}
     const lejos=c.mueve(q,0,-3.9),pared=c.mueve(casa,60,0)
     const con=c.libre(p.x,p.z),{x,z}=p;c.quita(cono);const sin=c.libre(x,z);c.pon(cono,{choca:{x,z,radio:.8}})
     return {lejos,cerca:Math.hypot(q.x-x,q.z-z),pared,con,sin,calle:c.calle(x,z),alto:c.suelo(x,z)-c.altura(x,z),y:q.y}
   })
   assert.ok(r.cerca>1.1,'Atraviesa el objeto propio');assert.ok(r.pared<30,'Atraviesa las casas')
   assert.ok(!r.con&&r.sin,'El hueco del objeto no se libera');assert.ok(r.calle.nombre&&Number.isFinite(r.y)&&Math.abs(r.alto)<1)
   await lista();await foto('2')
   const tonos=async()=>page.evaluate(async src=>{
     const img=new Image();img.src=src;await img.decode();const c=new OffscreenCanvas(64,36),g=c.getContext('2d');g.drawImage(img,0,0,64,36)
     const d=g.getImageData(0,0,64,36).data,ve=new Set();for(let i=0;i<d.length;i+=4)ve.add((d[i]>>4)+','+(d[i+1]>>4)+','+(d[i+2]>>4));return ve.size
   },'data:image/png;base64,'+(await page.screenshot()).toString('base64'))
   const ve=await tonos();assert.ok(ve>(modo==='niebla'?15:40),'Sale casi en blanco: '+ve)
   assert.deepEqual(errores,[])
   // Perder la gráfica: three avisa por la consola, así que se mira después.
   await page.evaluate(async()=>{
     const g=document.getElementById('vista').getContext('webgl2').getExtension('WEBGL_lose_context')
     g.loseContext();await new Promise(r=>setTimeout(r,500));g.restoreContext()
   })
   await page.waitForTimeout(1500);await lista();await foto('3')
   assert.ok(await tonos()>ve*.6,'No se recupera la gráfica')
   const refleja=await page.evaluate(async()=>{
     const {escena}=muestra.ciudad,r=await new Promise(si=>{escena.onBeforeRender=si});escena.onBeforeRender=()=>{}
     const e=escena.getObjectByName('Fachadas en volumen').children.map(o=>o.material?.envMap).find(Boolean)
     return !!e&&!!r.properties.get(e).__webglTexture
   })
   assert.ok(refleja,'Los cristales se quedan sin reflejo')
   assert.deepEqual(errores.filter(e=>!/context/i.test(e)),[])
   console.log(`${modo} bien · abre en ${abre.toFixed(0)} s · anda ${anda.toFixed(1)} m · ${JSON.stringify(await page.evaluate(()=>muestra.ciudad.sectores))}`)
   await page.close()
 }
}finally{await browser.close();sirve.kill()}
