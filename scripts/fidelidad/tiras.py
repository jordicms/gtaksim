# Desde la raíz: python3 scripts/fidelidad/tiras.py <lote> [px/m] [alcance]
# Genera una tira por cada fila "vía nombre" de scripts/viario-<lote>/tiras.txt
# en docs/fidelidad/viario-<lote>/evidencia/. Ver tira.py.
import sys,subprocess,os
lote=sys.argv[1];k=sys.argv[2] if len(sys.argv)>2 else '10';reach=sys.argv[3] if len(sys.argv)>3 else '12'
dest=f'docs/fidelidad/viario-{lote}/evidencia';os.makedirs(dest,exist_ok=True)
for line in open(f'scripts/viario-{lote}/tiras.txt'):
    if not line.strip():continue
    rid,name=line.split()
    subprocess.run([sys.executable,'scripts/fidelidad/tira.py',rid,'0','0',reach,f'{dest}/tira-{name}.jpg',k],check=True)
