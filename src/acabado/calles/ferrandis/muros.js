import {offset} from '../../../ratlla.js'
import {OBRA as O} from './obra.js'

// Muretes, vallas y barandillas de la avenida. Cada pieza va en el marco local
// q=[x,z,giro]: x hacia dentro, z a lo largo. `alto` es la cota del suelo.
const blanco='#efece3',cal='#f1ece0'
export function vallaMadera(o,q,l,y0,y1,{c=blanco,filas=3,paso=1.9}={}){
 const n=Math.max(1,Math.round(l/paso))
 for(let i=0;i<=n;i++){o.caja(q,O.liso,c,0,(i/n-.5)*l,(y0+y1)/2,.09,y1-y0+.06,.09,{bisel:.02})}
 for(let j=0;j<filas;j++){const y=y1-.07-j*(y1-y0-.02)/filas;o.caja(q,O.madera,c,-.055,0,y,.032,.125,l+.05,{bisel:.008})}
}
export function murete(o,q,l,h,{tipo=O.mamposteria,c='#bfae93',w=.3,tapa='#e6dcc6',vuelo=.035,alto=.06}={}){
 o.caja(q,tipo,c,0,0,h/2-.05,w,h+.1,l,{piso:.62})
 if(tapa)o.caja(q,O.granito,tapa,0,0,h+alto/2,w+2*vuelo,alto,l+.03,{bisel:.014})
}
export function pilar(o,q,x,z,h,{w=.36,tipo=O.liso,c=cal,tapa=cal}={}){
 o.caja(q,tipo,c,x,z,h/2-.04,w,h+.08,w,{bisel:.012,piso:.66});if(tapa)o.caja(q,O.granito,tapa,x,z,h+.035,w+.1,.07,w+.1,{bisel:.02})
}
export function tubos(o,q,l,y0,y1,c,{barras=.13,r=.019,x=0,postes=1.6}={}){
 const at=(z,y)=>{const [X,Z]=offset(q,x,z);return [X,o.height(q[0],q[1])+y,Z]},n=Math.max(1,Math.round(l/postes))
 for(const y of [y1,y0+.08])o.tubo([at(-l/2,y),at(l/2,y)],y===y1?r*1.25:r,O.metal,c,6,false)
 for(let i=0;i<=n;i++)o.poste(q,O.metal,c,x,(i/n-.5)*l,y0-.02,y1,r*1.25,6)
 if(barras){const m=Math.floor(l/barras);for(let i=1;i<m;i++)o.caja(q,O.metal,c,x,(i/m-.5)*l,(y0+.08+y1)/2,.013,y1-y0-.08,.013,{sin:'tb'})}
}
// Las vallas de parcela de la avenida, por el tipo que ya tenían.
export function cierre(o,q,l,side,tipo,plantas){
 const h=side
 if(tipo==='stone'){
   murete(o,q,l,.86,{c:'#c4a27f',tapa:'#ded0b6'});tubos(o,q,l,.92,1.72,'#574a3e',{barras:.125})
 }else if(tipo==='brick'){
   murete(o,q,l,.78,{tipo:O.plaqueta,c:'#a4583c',w:.26});for(let i=0;i<5;i++)o.caja(q,O.madera,'#ece6d8',0,0,.98+i*.2,.03,.15,l,{bisel:.006})
 }else if(tipo==='bars'){
   murete(o,q,l,.62,{tipo:O.liso,c:'#e6dcc6',w:.24});tubos(o,q,l,.7,1.72,'#e4e1d6',{barras:.11})
 }else if(tipo==='slats'){
   murete(o,q,l,.6,{tipo:O.liso,c:'#efe8da',w:.24});for(let i=0;i<7;i++)o.caja(q,O.madera,'#8a7460',0,0,.78+i*.155,.028,.13,l,{bisel:.006})
 }else if(tipo==='white'){
   murete(o,q,l,.62,{tipo:O.liso,c:'#f3efe4',w:.24});const n=Math.round(l/.16);for(let i=0;i<n;i++)o.caja(q,O.liso,'#f3f0e6',0,((i+.5)/n-.5)*l,1.13,.026,.86,.09,{sin:'b'});for(const y of [.86,1.42])o.caja(q,O.liso,'#f3f0e6',.03,0,y,.03,.08,l)
 }else murete(o,q,l,.4,{tipo:O.liso,c:'#e8dcc6',w:.24})
 if(tipo!=='stone'||plantas.r()<.7){const n=Math.max(1,Math.round(l/.85));for(let i=0;i<n;i++){const [x,z]=offset(q,h*(.5+plantas.r()*.12),((i+.5)/n-.5)*l);plantas.lista.push({x,z,y:o.height(x,z)-.02,ancho:.52,alto:tipo==='hedge'?1.45:1.25+plantas.r()*.6})}}
}
