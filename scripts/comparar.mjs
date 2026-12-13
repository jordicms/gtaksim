import {readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
const [folder,out='Brisa-Comparativa.html']=process.argv.slice(2)
if(!folder)throw Error('Indica la carpeta con los pares Old0.jpg y New0.jpg hasta Old8.jpg.')
const scenes=[
 ['Desert de les Palmes','10:25','Fíjate en la inclinación del coche y en la unión entre el arcén y la ladera.'],
 ['Bajada hacia el cruce','10:25','Compara los accesos laterales, la grava y las balizas.'],
 ['En sentido contrario','10:25','El mismo tramo en el otro carril y en dirección opuesta.'],
 ['Entrada en curva','10:25','Sigue las líneas blancas a lo largo de la curva.'],
 ['Cambio de pendiente','10:25','Compara la altura del horizonte desde la cámara de seguimiento.'],
 ['Vista elevada','10:25','La franja de grava sustituye a la acera en la curva.'],
 ['Apoyo de las ruedas','10:25','Vista lateral del Levante GT sobre la calzada.'],
 ['Desert de noche','21:16','Comprueba el contraste entre la pintura, el firme y los márgenes.'],
 ['Desert en modo Eco','10:25','El mismo punto de la primera vista con menor resolución.']
]
const pairs=scenes.map((_,i)=>['Old','New'].map(key=>{
 const data=readFileSync(join(folder,key+i+'.jpg'))
 if(data.readUInt16BE()!==0xffd8)throw Error('JPEG inválido '+key+i)
 return 'data:image/jpeg;base64,'+data.toString('base64')
}))
const html=`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Brisa · Benicàssim antes y después</title>
<style>
*{box-sizing:border-box}body{margin:auto;padding:20px 4vw 32px;width:min(100%,1430px);background:#101d20;color:#fff9ed;font:16px/1.45 system-ui,sans-serif}
header,section,footer,nav{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
header{border-bottom:1px solid #405457;padding-bottom:14px;color:#afd5cb;font-size:13px;letter-spacing:.1em;text-transform:uppercase}
strong{font:italic 700 29px Georgia;color:#f5ca77;letter-spacing:-.03em;text-transform:none}
h1{font:500 clamp(25px,3vw,46px) Georgia;letter-spacing:-.03em;margin:0}section{margin:18px 0}
button,select{background:#1b3034;color:inherit;font:inherit;border:1px solid #526467;border-radius:10px;padding:8px 12px;cursor:pointer}
button:hover,button[aria-pressed=true]{background:#f5ca77;color:#172125}button:focus-visible,select:focus-visible,figure:focus-within{outline:2px solid #f5ca77;outline-offset:3px}
figure{margin:0 auto 15px;position:relative;overflow:hidden;border-radius:13px;aspect-ratio:16/9;--p:44%;max-width:calc(120vh)}
figure>*{position:absolute}img,input{inset:0;width:100%;height:100%;margin:0}
#old{clip-path:inset(0 calc(100% - var(--p)) 0 0)}
input{cursor:ew-resize;opacity:0;touch-action:pan-y}i{left:var(--p);width:2px;background:white;height:100%;transform:translateX(-50%)}
i:after{content:'↔';position:absolute;top:50%;transform:translate(-50%,-50%);background:#fff;color:#102024;padding:5px 9px;border-radius:50%;font:24px system-ui}
b{top:4%;padding:5px 10px;background:#0e2024db;font-size:13px;border-radius:6px;left:2%}b+b{left:auto;right:2%}
footer{color:#bbd1d1}p{margin:0}small{color:#a1bbba}nav{gap:6px}#note{margin-top:14px;color:#f6cb80}
@media(max-width:670px){body{font-size:14px}button,select{padding:7px}b{font-size:11px}}
</style>
<header><strong>Brisa</strong><span>Benicàssim · Carretera del Desert</span></header>
<section><h1 id="title"></h1><nav><button id="prev" aria-label="Vista anterior">←</button><select id="scene" aria-label="Vista"></select><button id="next" aria-label="Vista siguiente">→</button></nav></section>
<figure><img id="current" alt=""><img id="old" alt=""><b>Anterior</b><b>Actual</b><i></i><input id="divider" aria-label="Porcentaje de la imagen anterior" type="range" min="0" max="100" value="44"></figure>
<footer><nav><button data-pos="100">Anterior</button><button data-pos="44">Comparar</button><button data-pos="0">Actual</button></nav><p>Arrastra el separador para comparar.</p></footer>
<p id="note" aria-live="polite"></p><small id="meta"></small>
<script>
const scenes=${JSON.stringify(scenes)},pairs=${JSON.stringify(pairs)}
const get=id=>document.getElementById(id),selector=get('scene'),bar=get('divider')
scenes.forEach(([name],i)=>selector.add(new Option((i+1)+' · '+name,i)))
function show(i){
 i=(i+scenes.length)%scenes.length
 selector.value=i
 const [name,time,note]=scenes[i]
 get('title').textContent=name
 get('note').textContent=note
 get('meta').textContent=time+' · Calidad '+(i===8?'Eco':'alta')+' · Misma posición y hora · La cámara se adapta a la pendiente'
 get('current').src=pairs[i][1]
 get('old').src=pairs[i][0]
 get('current').alt=name+' actual'
 get('old').alt=name+' en la entrega anterior'
}
function slide(n){
 bar.value=n
 bar.parentNode.style.setProperty('--p',n+'%')
 document.querySelectorAll('b').forEach((b,i)=>b.hidden=i?n>82:n<18)
 document.querySelector('i').hidden=n==0||n==100
 document.querySelectorAll('[data-pos]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pos==n))
}
get('prev').onclick=()=>show(+selector.value-1)
get('next').onclick=()=>show(+selector.value+1)
selector.onchange=()=>show(+selector.value)
bar.oninput=()=>slide(bar.value)
document.querySelectorAll('[data-pos]').forEach(b=>b.onclick=()=>slide(+b.dataset.pos))
show(0);slide(44)
</script></html>`
writeFileSync(out,html)
