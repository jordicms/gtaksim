"""Comparación antes y después en el motor, sin instalación ni datos externos.
python3 scripts/fidelidad/contraste.py c5 /directorio/de/capturas
"""
import csv
import json
import math
import statistics
import sys
from pathlib import Path
from PIL import Image

lote, trabajo = sys.argv[1:]
destino = Path('docs/fidelidad/viario') / lote
camaras = json.loads((destino / 'camaras.json').read_text())
raiz = Path(trabajo)
raices = [raiz / (lote + '-' + n) for n in ('antes', 'despues')]
datos = [json.loads((p / 'data.json').read_text()) for p in raices]
resumen = []
fotos = []
reporte = []
for m, modo in enumerate(['Alta', 'Eco']):
    perfiles = [d['profiles'][m] for d in datos]
    for perfil in perfiles:
        assert perfil['mode'] == modo
        assert [r['id'] for r in perfil['rows']] == [c[0] for c in camaras]
    antes, despues = perfiles
    assert antes['viewport'] == despues['viewport']
    for i, cam in enumerate(camaras):
        nombre, via, x, z, rumbo = cam[:5]
        azimut = (math.degrees(rumbo) + 49) % 360
        casilla = f'{math.floor(x/180)},{math.floor(z/180)}'
        a, b = [p['rows'][i] for p in perfiles]
        assert a['pose'] == b['pose'] and a['pose']['p'] == [x,z], nombre
        assert len(a['camera']) == len(b['camera']) == 32
        assert max(abs(u-v) for u, v in zip(a['camera'],b['camera'])) < 1e-8, nombre
        assert a['buffer'] == b['buffer']
        if not m:
            fotos.append([nombre,casilla,via,x,z,round(azimut,1),round(a['camera'][13],3)])
        for j,r in enumerate([a,b]):
            etapa = ['antes','despues'][j]
            g = r['graphics']
            assert g['profile'] == ['alto','eco'][m] and not g['errors'] and not g['failures'], nombre
            assert len(r['ms']) >= 16
            ms = sorted(r['ms'])
            reporte.append([casilla,nombre,modo,etapa,x,z,rumbo,round(azimut,1),a['pose']['time'],round(r['camera'][13],6),
                            *r['buffer'],r['calls'],r['triangles'],round(r['mem']/2**20,2),len(ms),
                            round(statistics.median(ms),2),round(ms[math.ceil(.95*len(ms))-1],2),int(r['footFree'])])
            d = destino / etapa
            d.mkdir(exist_ok=True)
            file = f'{modo}-{nombre}'
            img = Image.open(raices[j]/(file+'.png')).convert('RGB')
            assert list(img.size) == r['buffer']
            img.save(d / (file+'.webp'),quality=85,method=4)
    for j in range(2):
        etapa = ['antes','despues'][j]
        conjunto = [r for r in reporte if r[2:4] == [modo,etapa]]
        medianas = [round(statistics.median(r[i] for r in conjunto),2) for i in [12,13,14,16,17]]
        resumen.append([modo,etapa,*medianas,sum(r[-1] for r in conjunto)])
        print(modo,etapa,len(conjunto),medianas, 'a pie',resumen[-1][-1])
with open(destino / 'mediciones.csv','w',newline='') as f:
    w = csv.writer(f,lineterminator='\n')
    w.writerow('casilla vista perfil version x z giro_rad azimut_grados minuto altura_ojo_m ancho_px alto_px llamadas triangulos geometria_MiB intervalos mediana_ms p95_ms libre_a_pie'.split())
    w.writerows(reporte)
ficha = dict(vistas=fotos,medianas=resumen,muestras=[{**{k:d[k] for k in ['cpu','chrome','date','sha256']},
    'render':[p['system']['renderer'] for p in d['profiles']]} for d in datos])
(destino / 'lecturas.json').write_text(json.dumps(ficha,ensure_ascii=False,indent=1)+'\n')
html = Path('scripts/fidelidad/par.html').read_text()
(destino / 'comparar.html').write_text(html.replace('BLOQUE',lote.upper()).replace('LISTA_DE_VISTAS',json.dumps(fotos,ensure_ascii=False)))
