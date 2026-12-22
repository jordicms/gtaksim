#!/usr/bin/env python3
"""Archiva las parejas de antes y después de un lote de viario.

python3 scripts/fidelidad/comparar.py <lote> "<título>" <vistas.json> <antes> <después>

vistas.json es [[casilla, cámara, pie], …]. Las carpetas de antes y después
salen de perspectivas.mjs con ANCHO=1376. Escribe en
docs/fidelidad/viario/<lote>/ los JPG de 1376 px y 200 KB como mucho, y una
página comparar.html que funciona abierta desde el disco.
"""
import io, json, os, sys
from PIL import Image

lote, titulo, vistas, antes, despues = sys.argv[1:]
raiz = os.path.join('docs/fidelidad/viario', lote)
lista = json.load(open(vistas))

def guarda(origen, destino):
    im = Image.open(origen).convert('RGB')
    assert im.width == 1376, f'{origen}: {im.width} px de ancho'
    for q in range(86, 40, -4):
        b = io.BytesIO()
        im.save(b, 'JPEG', quality=q, optimize=True, progressive=True)
        if b.tell() <= 200_000:
            break
    os.makedirs(os.path.dirname(destino), exist_ok=True)
    open(destino, 'wb').write(b.getvalue())
    return b.tell()

datos, total = [], 0
for casilla, nombre, pie in lista:
    for carpeta, origen in (('antes', antes), ('despues', despues)):
        total += guarda(f'{origen}/Alta-{nombre}.png', f'{raiz}/{carpeta}/{nombre}.jpg')
    fila = next(r for r in json.load(open(f'{despues}/data.json'))['profiles'][0]['rows'] if r['id'] == nombre)
    p = fila['pose']['p']; x, z = p[0], p[-1]
    datos.append([nombre, casilla, pie, round(x, 1), round(z, 1)])
for carpeta in ('antes', 'despues'):
    for f in os.listdir(f'{raiz}/{carpeta}'):
        if f[:-4] not in {d[0] for d in datos}:
            os.remove(f'{raiz}/{carpeta}/{f}')

pagina = '''<!doctype html>
<html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Brisa · LOTE · Antes y después</title>
<style>
*{box-sizing:border-box}body{margin:0 auto;padding:2.4vw;max-width:2100px;background:#10292e;color:#f8f2de;font:16px/1.5 system-ui,sans-serif}
header{display:flex;align-items:center;gap:12px;flex-wrap:wrap}h1{font-size:clamp(20px,2vw,34px);margin:0 auto 0 0;font-weight:600}
a{color:#89dfd1}button,select{background:#1b3c41;color:#faf8ee;border:1px solid #729093;border-radius:6px;padding:.5em .8em;font:inherit;max-width:100%}
main{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:1.4em 0 .6em}figure{margin:0}
img{display:block;width:100%;border-radius:4px}@media(max-width:850px){main{grid-template-columns:1fr}}
</style>
<header><h1>LOTE · TITULO</h1><button id="p" aria-label="Vista anterior">←</button><select id="s" aria-label="Vista"></select><button id="n" aria-label="Vista siguiente">→</button></header>
<main><figure><figcaption>Antes</figcaption><img id="a" alt="Antes"></figure><figure><figcaption>Después</figcaption><img id="d" alt="Después"></figure></main>
<p id="t" aria-live="polite"></p><p><a href="README.md">Ficha del lote</a></p>
<script>
const v=DATOS,e=id=>document.getElementById(id),s=e('s')
v.forEach(([n,c],i)=>s.add(new Option(c+' · '+n.replaceAll('-',' '),i)))
function ver(i){i=(i+v.length)%v.length;s.value=i;const [n,c,t,x,z]=v[i];e('a').src='antes/'+n+'.jpg';e('d').src='despues/'+n+'.jpg';e('t').textContent='Casilla '+c+' · X '+x+', Z '+z+' · '+t}
s.onchange=()=>ver(+s.value);e('p').onclick=()=>ver(+s.value-1);e('n').onclick=()=>ver(+s.value+1)
onkeydown=k=>{if(k.target!==s&&/Arrow(Left|Right)/.test(k.key))ver(+s.value+(k.key==='ArrowRight'?1:-1))}
ver(Math.max(0,v.findIndex(f=>f[0]===location.hash.slice(1))))
</script></html>
'''
pagina = pagina.replace('LOTE', lote.upper()).replace('TITULO', titulo).replace('DATOS', json.dumps(datos, ensure_ascii=False))
open(f'{raiz}/comparar.html', 'w').write(pagina)
print(len(datos), 'parejas,', total // 1000, 'KB')
