// Assemble only game screenshots captured by scripts/avioneta.mjs.
import {readFile,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {sightseeing} from '../src/airPath.js'
const dir=process.argv[2]||process.env.BRISA_CAPTURAS
if(!dir)throw Error('Indica la carpeta de capturas de la avioneta en Alta')
const flight=[
 ['Por la costa',[
   ['serradal','La recta desde la Ratlla'],['gurugu','Mediana de palmeras'],['puerta','Aparcamiento del aeroclub'],
   ['camino','Entrada a pie'],['plataforma','Junto al ala'],['avioneta','Aeròdrom del Pinar']]],
 ['Salida del Grau',[
   ['panel','Vista de cabina'],['rodaje','Rodaje hasta la pista'],['morro','Carrera de despegue'],['salida','Ascenso junto al Grau']]],
 ['Del Gurugú a Voramar',[]],['Regreso por el pueblo',[]],
 ['Vuelta al aparcamiento',[
   ['aproximacion','Aproximación al aeródromo'],['pista','Sobre el umbral'],['toma','Toma de tierra'],
   ['llegada','De nuevo en la plataforma'],['vuelta','Camino de regreso'],['coche','Junto al coche']]]
]
for(const [i,[,,place]] of sightseeing.entries())flight[i<10?2:3][1].push(['costa-'+String(i+1).padStart(2,'0'),place])
let gallery='',count=0
for(const [title,poses] of flight){
 gallery+='<section><h2>'+title+'</h2><div class="grid">'
 for(const [name,caption] of poses){
   const image=await readFile(join(dir,'Alta-'+name+'.jpg'))
   if(image.readUInt16BE()!==0xffd8)throw Error('Captura ilegible '+name)
   const id=String(++count).padStart(2,'0')
   gallery+='<button type="button" aria-label="Ampliar '+caption+'"><img alt="'+caption+'" width="1280" height="720" loading="lazy" src="data:image/jpeg;base64,'+image.toString('base64')+'"><span><i>'+id+'</i> '+caption+'</span></button>'
 }
 gallery+='</div></section>'
}
const html=`<!doctype html>
<html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Brisa · El vuelo del Pinar</title><style>
*{box-sizing:border-box}
body{margin:0;background:#f4f1e7;color:#173b40;font:16px/1.48 system-ui,sans-serif}
header{background:#0d3036;color:#f4f1e7}
main,.hero,footer{max-width:1450px;margin:auto;padding:clamp(18px,4.2vw,66px)}
main{padding-top:0}
header span,h1,h2{font-weight:810;line-height:1.04}
header span{text-transform:uppercase;letter-spacing:.13em;font-size:12px;color:#99ddca}
h1{font-size:clamp(39px,5.5vw,81px);letter-spacing:-.055em;margin:19px 0}
p{max-width:72ch;margin:12px 0 25px}
a{display:inline-block;font-weight:730;background:#ffd267;color:#102e36;padding:13px 20px;margin:0 12px 7px 0;border-radius:12px;text-decoration:none}
a+a{background:none;color:#a6e2d0;padding-inline:0}
a:hover{text-decoration:underline}
h2{font-size:clamp(24px,3vw,39px);margin:38px 0 20px;letter-spacing:-.035em}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}
button{color:inherit;border:0;background:transparent;cursor:pointer;font:inherit;font-weight:690;padding:0}
button span{display:block;text-align:left;padding-top:7px;line-height:1.23}
img{display:block;width:100%;height:auto;border-radius:13px}
button:hover img{outline:3px solid #228778}
i{font:680 13px system-ui;color:#166957;margin-right:10px}
:focus-visible{outline:3px solid #178477;outline-offset:4px}
footer{padding-top:0;color:#435e61;font-size:13px}
dialog{background:#0a252b;color:#fff;border:0;border-radius:14px;width:min(1440px,97vw);padding:10px;overflow:auto}
dialog img{max-height:calc(94dvh - 100px);object-fit:contain}
dialog::backdrop{background:#061319e8}
nav{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding-top:8px}
nav button{background:#22595a;padding:10px 14px;border-radius:8px}
output{flex:1}
@media(max-width:680px){.grid{grid-template-columns:1fr}output{flex-basis:100%}nav{gap:7px}nav button{flex:1;padding:9px 5px}}
</style>
<body><header><div class="hero"><span>Brisa &nbsp; / &nbsp; Benicàssim</span><h1>El vuelo del Pinar</h1>
<p>Desde la Ratlla, conduce 1,71 km junto al mar. Elige la primera opción al aparcar y al llegar al ala. Pulsa <b>G</b> para hacer el vuelo de estas imágenes o <b>W</b> para salir y pilotar. Con <b>R</b> puedes volver a pista.</p>
<a href="Brisa.html?ruta=aeroclub">Hacer la ruta →</a><a href="Brisa.html?vista=aeroclub">Conducir con GPS ↗</a>
</div></header>
<main>${gallery}</main>
<dialog aria-label="Captura ampliada"><img id="photo" alt=""><nav><output aria-live="polite"></output><button id="prev">Anterior</button><button id="next">Siguiente</button><button id="close">Cerrar</button></nav></dialog>
<footer>${count} capturas en 3D del juego · © OpenStreetMap · D. G. del Catastro · Mapzen</footer>
<script>
const list=[...document.querySelectorAll('main button')],d=document.querySelector('dialog'),img=d.querySelector('img')
let active=0
function show(i){
 active=(i+list.length)%list.length
 const ref=list[active].querySelector('img')
 img.src=ref.src
 img.alt=ref.alt
 d.querySelector('output').textContent=(active+1)+' / '+list.length+' · '+ref.alt
}
list.forEach((b,i)=>b.onclick=()=>{show(i);d.showModal()})
d.querySelector('#prev').onclick=()=>show(active-1)
d.querySelector('#next').onclick=()=>show(active+1)
d.querySelector('#close').onclick=()=>d.close()
d.onkeydown=e=>{
 if(e.key==='ArrowRight')show(active+1)
 if(e.key==='ArrowLeft')show(active-1)
}
</script></body></html>`
await writeFile('Brisa-Aeroclub.html',html)
console.log(count,'capturas del vuelo · Brisa-Aeroclub.html')
