import sys,os,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from cuerpo import *
json.dump({n:{k:[round(float(x),4) for x in v] for k,v in juntas(m).items()} for n,m in (('h',False),('m',True))},open(os.path.join(sys.argv[-1],'juntas.json'),'w'))
