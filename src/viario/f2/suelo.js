import {marcasLote} from '../marcas.js'
import {trazos,firmeSinAcera,reparte} from '../trazos.js'
import {dibujaGlorietas,dibujaIsletas} from '../glorieta.js'
import * as v from './secciones.js'
import {pintaMohino,firmeRamales} from './mohino.js'
import {pintaPlaya} from './playa.js'

export function dibuja(view){
 if(!view.viario.runs.size)return
 marcasLote(view)
 firmeSinAcera(view)
 const en=([x,z])=>[x,view.height(x,z)+.012,z]
 // En trozos de tres metros: enteras se separaban del terreno y tapaban las isletas pintadas.
 const cuna=(a,b,c)=>{
   const l=[Math.hypot(b[0]-a[0],b[1]-a[1]),Math.hypot(c[0]-b[0],c[1]-b[1]),Math.hypot(a[0]-c[0],a[1]-c[1])],i=l.indexOf(Math.max(...l))
   if(l[i]<3)return view.asphalt.tri(en(a),en(b),en(c),'#ffffff')
   const [p,q,r]=[[a,b,c],[b,c,a],[c,a,b]][i],m=[(p[0]+q[0])/2,(p[1]+q[1])/2]
   cuna(p,m,r);cuna(m,q,r)
 }
 for(const p of v.cunas)for(let i=1;i<p.length-1;i++)cuna(p[0],p[i],p[i+1])
 firmeRamales(view)
 dibujaGlorietas(v.glorietas,view);dibujaIsletas(v.isletas,view)
 // Ferrocarril: bordillo claro de la franja plantada que separa la bici, al oeste.
 for(const id of [v.ferroSur,v.ferroNorte]){
   const r=view.viario.runs.get(id)
   for(let s=0;s<r.length-.1;s+=3){
     const e=Math.min(r.length,s+3)
     if(r.openings.some(o=>o.k!==-1&&e>o.lo&&s<o.hi)||r.marks.some(m=>Math.abs(m.s-s-1.5)<3.6))continue
     view.strip(view.paving,r.at(s,3.65),r.at(e,3.65),.3,0,.1,'#e4e0d4')
   }
 }
 const {ceda,alto,treinta,rumbo,barra,banda,orilla,aspa}=trazos(view)
 pintaMohino(view);pintaPlaya(view)
 for(const [id,a,b]of reparte(view.viario,[v.jaumeA,v.jaumeB,v.jaumeC],2733,2859))for(const k of [-1,1])banda(id,k,a,b)
 // Apòstol Santiago: raya continua del lado del mar. El Palmeral y Ribalta: la de los coches.
 orilla(v.apostol,-1);banda(v.palmeral,1,2790,2870);banda(v.ribaltaSur,-1,2710,2830)
 aspa(v.palmeral,2701,2703.4,2.9,3.7)
 alto(v.fleming,-68,-3.6,3.4);alto(v.delicias,3015,-3.2,3.4);alto(v.xertMar,178,-1.2,1.7);alto(v.pobla,-105.5,-1.6,2.4)
 // Bandas sonoras delante de Ribalta.
 for(const x of [-28,-48,-62])for(const d of [0,.8,1.6])barra(v.fleming,x-d,-3.6,3.4,.3)
 for(const [id,n,d]of [[v.pobla,-157,-.4],[v.pobla,-92,0],[v.pobla,-12,-.5],[v.apostol,2817,-.7],[v.apostol,2852,-.7],
   [v.apostol,3016,-.7],[v.apostol,3129,-.7]])treinta(id,n,d)
 rumbo(v.ribalta,3199,0);rumbo(v.ribaltaSur,2833,1.55,0,false);rumbo(v.mohinoA,-68,1.75)
 for(const x of [-434,-463])ceda(v.mohinoF,x,-3.2,-.2)
 for(const z of [3092,3116])for(const d of [-1.6,1.6])rumbo(v.palmeralN,z,d)
 rumbo(v.florida,3050,0);rumbo(v.alcora,2803,0);rumbo(v.alcora,2753,0);rumbo(v.traiguera,-533,0)
}
