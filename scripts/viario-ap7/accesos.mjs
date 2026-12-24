// Rampas de los pasos inferiores de la AP-7: baja o sube cada camino desde la boca
// hasta el relieve del juego, sin pasar del 10 %. Hay que repetirlo si cambia el
// relieve o la rasante: node scripts/viario-ap7/accesos.mjs
import {readFileSync,writeFileSync} from 'node:fs'
import {elevation,dist} from '../../src/geo.js'
import {trazado} from '../../src/viario/carretera/trazado.js'
import {eje,cota,inferiores,semi,talud} from '../../src/viario/ap7/trazas.js'
import {extras} from '../../src/viario/ap7/caminos.js'

const map=JSON.parse(readFileSync('data/benicassim.json')),natural=elevation(map).natural,vias=new Map(map.roads.map(r=>[r.id,r]))
const PENDIENTE=.1,ALCANCE=130,r1=n=>Math.round(n*10)/10,r2=n=>Math.round(n*100)/100
const fondo=p=>p.luz?semi+.4:Math.max(semi+.6,semi+(cota(p.s)-Math.max(...p.piso)-p.alto-.55)/talud)
const salida={}
for(const p of inferiores){
 const D=fondo(p),recta=p.cruce??tramoRecto(vias.get(p.via).p)
 // De la boca del monte a la del mar.
 const d=q=>{const h=eje.project(...q);return h.d*h.lado}
 let [a,b]=recta;if(d(a)<d(b))[a,b]=[b,a]
 const e=trazado([a,b]),enD=k=>{let u=-40,v=e.length+40;for(let i=0;i<40;i++){const m=(u+v)/2;d(e.at(m))>k?u=m:v=m}return u}
 const sa=enD(D),sb=enD(-D),A=e.at(sa),B=e.at(sb)
 const cotaDe=(q,s,y0)=>{const n=natural(...q);return Math.max(y0-PENDIENTE*s,Math.min(y0+PENDIENTE*s,n))}
 const ramas=[]
 const rama=(puntos,s0,y0,boca)=>{
   // Avanza por la línea hasta tocar el relieve.
   const t=trazado(puntos),filas=[];let fin=t.length,junto=0
   for(let s=0;;s=Math.min(t.length,s+4)){
     const q=t.at(s),y=cotaDe(q,s0+s,y0);filas.push([s,y])
     junto=Math.abs(y-natural(...q))<.06?junto+1:0
     if(junto>2||s>=t.length||s0+s>ALCANCE){fin=s;break}
   }
   const corte=[t.at(0)];for(const w of t.tramos)if(w.s+w.l<fin-.5)corte.push(w.b);corte.push(t.at(fin))
   return {p:corte.map(q=>q.map(r1)),cota:filas.map(([s,y])=>[r1(s),r2(y)]),muere:junto>0,boca,completa:fin>=t.length-.01}
 }
 const nudo=q=>map.roads.filter(r=>r.kind!=='motorway'&&r.p.some(v=>dist(v,q)<.3))
 for(const [k,M,fin,s,y0] of [[1,A,a,sa,p.piso[0]],[-1,B,b,e.length-sb,p.piso[1]]]){
   const propias=extras[p.id]?.[k]
   if(propias){for(const l of propias)ramas.push(rama([M,...l],0,y0,k));continue}
   // Lo que queda de la recta hasta su nudo y, desde él, cada camino que sale.
   const resto=dist(M,fin)
   if(k*(d(fin)-d(M))<1){ramas.push(rama([M,[M[0]+(fin[0]-M[0]||0),M[1]]].slice(0,1).concat([e.at(k>0?sa-6:sb+6)]),0,y0,k));continue}
   const r=rama([M,fin],0,y0,k);ramas.push(r)
   // Sigue por cada camino que sale del nudo, y del siguiente, hasta llegar al relieve.
   const hechas=new Set([p.via]),cola=r.completa&&!r.muere?[[fin,resto]]:[]
   while(cola.length){
     const [q,s0]=cola.shift()
     for(const v of nudo(q)){
       if(hechas.has(v.id))continue
       hechas.add(v.id)
       const i=v.p.findIndex(w=>dist(w,q)<.3)
       for(const l of [v.p.slice(i),v.p.slice(0,i+1).reverse()])if(l.length>1){
         const n=rama([q,...l.slice(1)],s0,y0,k);n.ancho=v.w;ramas.push(n)
         if(n.completa&&!n.muere)cola.push([l.at(-1),s0+n.cota.at(-1)[0]])
       }
     }
   }
 }
 salida[p.id]={bocas:[A.map(r2),B.map(r2)],fondo:r2(D),ramas:ramas.map(({p,cota,muere,boca,ancho=3.2})=>({boca,semi:r1(Math.max(2.2,ancho/2+.6)),p,cota,muere}))}
 console.log(p.id,'fondo',D.toFixed(1),'libre',(cota(p.s)-Math.max(...p.piso)).toFixed(1),ramas.map(r=>`${r.boca>0?'monte':'mar'} ${r.cota.at(-1)[0]} m ${r.cota[0][1]}→${r.cota.at(-1)[1]}${r.muere?'':' SIN LLEGAR'}`).join(' · '))
}
// La recta de la vía que corta la autopista.
function tramoRecto(p){for(let i=1;i<p.length;i++){const [a,b]=[eje.project(...p[i-1]),eje.project(...p[i])];if(a.lado!==b.lado&&a.d<130&&b.d<130)return [p[i-1],p[i]]}}
const lineas=Object.entries(salida).map(([id,v])=>` ${JSON.stringify(id)}:{bocas:${JSON.stringify(v.bocas)},fondo:${v.fondo},ramas:[\n${v.ramas.map(r=>'  '+JSON.stringify(r)).join(',\n')}\n ]}`)
writeFileSync('src/viario/ap7/accesos.js','// Hecho por scripts/viario-ap7/accesos.mjs. No se edita a mano.\nexport const accesos={\n'+lineas.join(',\n')+'\n}\n')
