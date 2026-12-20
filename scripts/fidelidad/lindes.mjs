// Contraste geométrico de los perfiles efectivos de la rama. MDT es un
// GeoTIFF WCS en coordenadas geográficas, fuera del repositorio. Requiere
// Pillow como alcance.py. No se usa un MDT de 5 m para resolver un bordillo.
import {readFileSync,writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {buildingIndex} from '../../src/geo.js'
import {edge,outer,opening} from '../../src/viario/curbs.js'

export function contraste(map,lot,dir,tif){
 const {height}=map.street
 const plots=buildingIndex(JSON.parse(readFileSync('data/plots.json')).map(p=>({p})))
 const solid=buildingIndex(map.buildings)
 const xy=[],samples=[],f=x=>x.toFixed(2)
 const median=a=>a.sort((a,b)=>a-b)[Math.floor(a.length/2)]
 const events=['via,lado,referencia,desde_m,hasta_m,x_contacto,z_contacto,x_final,z_final,ancho_desde_eje_m,referencia_desde_eje_m,solape_max_m']
 function profile(r,k){
   const total=Math.ceil(r.length),ds=r.length/total
   const active=new Map(),values=[]
   function finish(kind){
     const q=active.get(kind)
     if(!q)return
     events.push([r.id,k<0?'izq':'der',kind,...[q.lo,q.hi,...q.p,...q.end,q.w,q.l,q.w-q.l].map(f)].join(','))
     active.delete(kind)
   }
   for(let i=0;i<total;i++){
     const s=(i+.5)*ds,a=r.angle(s),[x,z]=r.at(s),dx=Math.cos(a)*k,dz=Math.sin(a)*k
     const e=edge(r,s,k),w=opening(r,s,k)?r.w/2:Math.max(e,outer(r,s,k))
     for(const [kind,index] of [['parcela',plots],['edificio',solid]]){
       let l=0
       for(;l<Math.max(13,w)&&!index(x+l*dx,z+l*dz,.001);l+=.2);
       if(kind==='parcela')values.push(l)
       if(l>=w-.19){finish(kind);continue}
       const q=active.get(kind)||{lo:i*ds,w:0,l:0}
       if(w-l>q.w-q.l)Object.assign(q,{w,l,p:[x+l*dx,z+l*dz]})
       q.hi=(i+1)*ds
       q.end=[x+l*dx,z+l*dz]
       active.set(kind,q)
     }
   }
   for(const kind of active.keys())finish(kind)
   return median(values)
 }
 for(const r of lot.runs.values()){
   const n=Math.max(2,Math.ceil(r.length/4))
   const points=Array.from({length:n+1},(_,i)=>r.at(r.length*i/n))
   samples.push({r,start:xy.length,points,left:profile(r,-1),right:profile(r,1)})
   xy.push(...points)
 }
 const dem=JSON.parse(execFileSync('python3',['-c',`
import json,sys,math
from PIL import Image
im=Image.open(sys.argv[1])
dx,dz,_=im.tag_v2[33550]
_,_,_,lon,lat,_=im.tag_v2[33922]
assert any(t in im.tag_v2[34735] for t in (4258,4326))
c=math.cos(math.radians(49));s=math.sin(math.radians(49))
def sample(x,z):
    i=math.floor((.06961+(x*c-z*s)/85335-lon)/dx)
    j=math.floor((lat-40.04734+(x*s+z*c)/111036)/dz)
    assert 0<=i<im.width and 0<=j<im.height,(x,z)
    return im.getpixel((i,j))
print(json.dumps([sample(*p) for p in json.load(sys.stdin)]))
`,tif],{input:JSON.stringify(xy)}))
 const levels=['via,m,x0,z0,x1,z1,terreno_juego_0,terreno_juego_1,mdt05_0,mdt05_1,pendiente_juego_pct,pendiente_mdt05_pct,mediana_diferencia_m,distancia_mediana_parcela_izq,distancia_mediana_parcela_der']
 for(const {r,start,points,left,right} of samples){
   const z=points.map(p=>(r.deck??height)(...p)),ref=dem.slice(start,start+points.length)
   const slope=h=>100*(h.at(-1)-h[0])/r.length
   levels.push([r.id,...[r.length,...points[0],...points.at(-1),z[0],z.at(-1),ref[0],ref.at(-1),
     slope(z),slope(ref),median(z.map((v,j)=>v-ref[j])),left,right].map(f)].join(','))
 }
 writeFileSync(dir+'cotas.csv',levels.join('\n')+'\n')
 writeFileSync(dir+'lindes.csv',events.join('\n')+'\n')
}
