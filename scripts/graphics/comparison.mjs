// Standalone proof sheet made from matched game captures. It contains no
// renderer, map, model or game code. Keep the source PNG hashes in the report.
import assert from 'node:assert/strict'
import {readFile,writeFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {join} from 'node:path'
import {trips} from '../../src/trips.js'
import {launch} from './browser.mjs'

const file=process.argv[2],dir=process.env.BRISA_CAPTURAS
if(!file||!dir)throw Error('Indica el informe de --candidate --pixels y su carpeta BRISA_CAPTURAS')
const report=JSON.parse(await readFile(file))
assert.ok(report.candidate&&!report.disabled&&!report.repeat&&report.method==='pixels'&&report.end)
const sha=bytes=>createHash('sha256').update(bytes).digest('hex')
assert.equal(sha(await readFile('Brisa-Candidata.html')),report.releaseInfo['Brisa-Candidata.html'].sha256)
const data=[],browser=await launch()
try{
 const page=await browser.newPage()
 await page.context().setOffline(true)
 async function photo(mode,row,tag){
   const buffer=await readFile(join(dir,mode+'-'+row.id+'-'+tag+'.png'))
   assert.equal(sha(buffer),row.hash)
   return page.evaluate(async src=>{
     const image=new Image()
     image.src=src
     await image.decode()
     const c=document.createElement('canvas')
     c.width=image.naturalWidth;c.height=image.naturalHeight
     c.getContext('2d').drawImage(image,0,0)
     return c.toDataURL('image/webp',.96)
   },'data:image/png;base64,'+buffer.toString('base64'))
 }
 for(const mode of ['Alta','Eco']){
   const [base,next]=report.cases.filter(c=>c.mode===mode)
   assert.equal(base.revision,report.reference)
   for(const current of next.rows){
     const {id,buffer,pose,camera}=current
     const original=base.rows.find(r=>r.id===id)
     assert.deepEqual({pose,camera,buffer},{pose:original.pose,camera:original.camera,buffer:original.buffer})
     const name=id==='vuelo'?'Vuelo sobre Heliòpolis':id==='vitrinas-bayer'?'Escaparates de Bayer':trips.find(t=>t.id===id).name
     let entry=data.find(r=>r.id===id)
     if(!entry){
       const mins=Math.floor(pose.time%1440)
       const time=[Math.floor(mins/60),mins%60].map(n=>String(n).padStart(2,'0')).join(':')
       data.push(entry={id,name,time})
     }
     const pair=[]
     for(const row of [original,current])pair.push({src:await photo(mode,row,pair.length?'rama':'base'),calls:row.calls,triangles:row.triangles})
     entry[mode]={buffer,pair}
   }
 }
}finally{await browser.close()}

// Start at street level by the sea, with both furniture and foliage in view.
const first=data.findIndex(v=>v.id==='botavara')
if(first>0)data.unshift(...data.splice(first,1))
const html=`<!DOCTYPE html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Brisa · Comparativa de Benicàssim</title>
<style>
*{box-sizing:border-box}body{margin:0 auto;width:min(1320px,94vw);padding:20px 0 32px;background:#0c2229;color:#fff9e9;font:15px/1.45 system-ui,sans-serif}
header,nav,footer,.group{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
header{padding-bottom:14px;border-bottom:1px solid #345159;color:#b1d6d3;font-size:13px;font-weight:600;letter-spacing:.04em}
strong{font:italic 900 28px Arial;color:#ffbb59;letter-spacing:-.04em;margin-right:18px}a{color:#8debd5;text-underline-offset:4px}
nav{margin:17px 0}button,select{background:#193840;border:1px solid #476066;border-radius:10px;color:inherit;font:inherit;font-weight:560;padding:8px 14px;cursor:pointer;min-height:42px}
button[aria-pressed=true]{color:#10262d;background:#ffca72;border-color:#ffca72}
button:hover,a:hover{filter:brightness(1.25)}:focus-visible,figure:focus-within{outline:2px solid #ffeab8;outline-offset:3px}
select{max-width:60vw;background:#102d36}.group{gap:6px;flex-wrap:nowrap}
figure{margin:0 auto 15px;position:relative;overflow:hidden;border-radius:13px;aspect-ratio:var(--ratio);max-width:calc(68vh * var(--ratio));--p:50%;background:#10242e}
img,input{position:absolute;inset:0;width:100%;height:100%;margin:0}
#before{clip-path:inset(0 calc(100% - var(--p)) 0 0)}
input{cursor:ew-resize;opacity:0;touch-action:pan-y}
i{position:absolute;left:var(--p);width:2px;height:100%;background:#fffaf0;transform:translateX(-50%)}
i:after{content:'↔';position:absolute;top:50%;transform:translate(-50%,-50%);color:#082530;background:#fffaf0;border-radius:50%;font:24px/42px Arial;width:42px;text-align:center;box-shadow:0 2px 6px #0005}
b{position:absolute;background:#062931e6;top:3%;padding:6px 12px;border-radius:6px;font-size:13px;left:2%}
b+b{left:auto;right:2%;color:#ffcb77}
#numbers{font-variant-numeric:tabular-nums;color:#a6e2d7}small{display:block;color:#a4bfbe;margin-top:12px}
@media(max-width:680px){body{font-size:13px;padding-top:10px}button,select{padding:7px 10px}nav,footer{margin:12px 0;gap:9px}
nav>.group:first-child{width:100%}select{flex:1;min-width:0;max-width:100%}b{font-size:11px;padding:4px 8px}header{font-size:12px;gap:5px}}
@media(max-width:390px){header{font-size:10px}strong{font-size:22px;margin-right:8px}header a{font-size:13px}}
@media(max-height:500px) and (min-width:681px){body{padding:5px 0;font-size:13px}header{padding-bottom:4px;font-size:11px}strong{font-size:21px}
nav{margin:5px 0}button,select{min-height:36px;padding:5px 10px}figure{max-width:calc((100vh - 141px) * var(--ratio));margin-bottom:7px}}
</style>
<header><div><strong>BRISA</strong>BENICÀSSIM &nbsp; / &nbsp; REVISIÓN GRÁFICA</div><a id="open" target="_blank" rel="noopener">Jugar esta vista ↗</a></header>
<nav aria-label="Encuadre y calidad">
<div class="group"><button id="prev" aria-label="Anterior">←</button><select id="scene" aria-label="Lugar"></select><button id="next" aria-label="Siguiente">→</button></div>
<span id="clock"></span><div class="group"><button data-mode="Alta">Alta</button><button data-mode="Eco">Eco</button></div></nav>
<figure><img id="after"><img id="before"><b>Ciudad actual</b><b>Candidata</b><i></i><input aria-label="Porcentaje de la ciudad actual" type="range" min="0" max="100" value="50"></figure>
<footer><div class="group"><button data-pos="100">Antes</button><button data-pos="50">Comparar</button><button data-pos="0">Después</button></div><span id="numbers"></span></footer>
<small>Capturas del juego con cámara y hora fijas · Ciudad ${report.reference.slice(0,7)} · Eco con pantalla táctil emulada · Coste de un fotograma con todas las pasadas.</small>
<small>© OpenStreetMap · D. G. del Catastro · Mapzen · Obra derivada de PNOA MA 2024 CC BY 4.0 scne.es</small>
<script>
const data=${JSON.stringify(data).replaceAll('<','\\u003c')}
const $=q=>document.querySelector(q),select=$('select'),bar=$('input')
let mode='Alta'
data.forEach((v,i)=>select.add(new Option(String(i+1).padStart(2,'0')+'  ·  '+v.name,i)))
function show(i){
 select.selectedIndex=(i+data.length)%data.length
 const v=data[select.selectedIndex],{buffer:[w,h],pair:[a,b]}=v[mode]
 $('figure').style.setProperty('--ratio',w/h)
 $('#before').src=a.src;$('#after').src=b.src
 $('#before').alt=v.name+' antes';$('#after').alt=v.name+' después'
 $('#clock').textContent=v.time+'   ·   '+w+' × '+h+' px'
 const f=n=>n.toLocaleString('es-ES')
 $('#numbers').textContent=f(a.triangles)+' → '+f(b.triangles)+' triángulos   ·   '+a.calls+' → '+b.calls+' llamadas'
 $('#open').href='Brisa-Candidata.html?'+(v.id==='vuelo'?'ruta=aeroclub':'vista='+encodeURIComponent(v.id))
 $('#open').textContent=v.id==='vuelo'?'Ir al aeroclub ↗':'Jugar esta vista ↗'
 document.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.mode===mode))
}
function slide(n){
 bar.value=n;$('figure').style.setProperty('--p',n+'%')
 document.querySelectorAll('b').forEach((el,i)=>el.hidden=i?n>82:n<18)
 $('i').hidden=n==0||n==100
 document.querySelectorAll('[data-pos]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.pos===n))
}
bar.oninput=()=>slide(+bar.value)
select.onchange=()=>show(select.selectedIndex)
$('#next').onclick=()=>show(select.selectedIndex+1)
$('#prev').onclick=()=>show(select.selectedIndex-1)
document.querySelectorAll('[data-pos]').forEach(x=>x.onclick=()=>slide(+x.dataset.pos))
document.querySelectorAll('[data-mode]').forEach(x=>x.onclick=()=>{mode=x.dataset.mode;show(select.selectedIndex)})
show(0);slide(50)
</script></html>`
await writeFile('Brisa-Comparativa.html',html)
console.log(data.length,'vistas en Alta y Eco ·',Buffer.byteLength(html),'bytes')
