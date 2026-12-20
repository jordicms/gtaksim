import {marcasLote} from '../marcas.js'
import {roadArrow,roadStop,roadCycle} from '../markings.js'
import {dibujaSendas} from '../viaVerde.js'
import {margenes} from './farja.js'
import {enlace} from './enlace.js'
import {glorieta} from './jardin.js'
import {puentes} from './puentes.js'
import {detenciones} from './calle.js'
import {peral,bodolz,gual,jutge,castello,camp,estadi,descenso,desert} from './trazas.js'
import {carrilN} from './giros.js'

export function dibuja(view){
 const {viario:r,paint,strip}=view
 if(!r.runs.has(descenso))return
 dibujaSendas(view)
 marcasLote(view)
 puentes(view)
 enlace(view)
 glorieta(view)
 margenes(view)
 const run=id=>r.runs.get(id)
 const linea=(p,q,w=.12,c='#f4f1e4',h=.041)=>strip(paint,p,q,w,0,h,c)
 const alto=roadStop(linea),flecha=roadArrow(linea),bici=roadCycle(linea)
 for(const [id,n] of detenciones){
   const a=run(id),s=a.chain(n),w=a.w/2,d=id===133524490?w/2:0
   linea(a.at(s,d?0:-w+.08),a.at(s,w-.08),.348)
   alto(a.at(s-2.33,d),a.angle(s),.904)
 }
 function marca(a,d,w=.121,trazo=0,paso=2.3,inicio=.06,fin=a.length){
   const p=s=>a.at(s,typeof d==='function'?d(s):d)
   for(let s=inicio;s<fin-.01;s+=paso)linea(p(s),p(Math.min(fin,s+(trazo||paso))),w)
 }
 for(const id of [469217223,1536899607,170245645,170245646,214434078,170245647]){
   const a=run(id),e=s=>carrilN(a,s,true,false)-1.76
   marca(a,e,.151)
   marca(a,s=>e(s)-3.58,.152)
   if(id===214434078){
     marca(a,s=>carrilN(a,s,true,true)+1.78,.139)
     marca(a,s=>e(s)+3.5,.28,1.75,3.26,41.08)
   }else if(id===170245647){
     // La línea gruesa separa la salida del carril de paso y continúa
     // hasta el extremo de D1. La cuña se abre unos 70 m tras el tablero.
     marca(a,s=>e(s)+3.56,.288,1.75,3.26,0,6.54)
     marca(a,s=>e(s)+3.56,.226,0,2.1,6.54)
     marca(a,s=>e(s)+7,.133,0,2.1,.01,36.64)
     marca(a,s=>e(s)+7,.205,1.37,2.56,36.64,70.95)
     const n=11.94
     flecha(a.at(n,e(n)+1.78),a.angle(n),0,1.2)
     flecha(a.at(n,e(n)+5.24),a.angle(n),1,1.16)
     flecha(a.at(n,e(n)-1.78),a.angle(n)+Math.PI,0,1.19)
   }else marca(a,s=>e(s)+3.58,.143)
 }
 for(const id of [24277651,descenso,desert,586081318,23918629,170245642,170245643,586083763]){
   const a=run(id),curva=id===586081318||id===descenso||id===desert||id===24277651
   if(id===descenso||id===24277651)marca(a,0,.089)
   else if(curva)marca(a,0,.116,2.39,6.2)
   else marca(a,0)
   if(curva||id===23918629)for(const k of [-1,1])marca(a,k*Math.min(3.3,a.w/2-.146))
 }
 for(const [id,n,d,turn=0] of [
   [170245643,410,1.57],[170245643,404,-1.49],[23918629,513,1.68],[23918629,511,-1.63],
   [23918629,594,-1.57,1],[23918628,607,.03],[373015195,681,0],[23970731,670,0],
   [24020083,-1036,0],[estadi,-1020,0],[bodolz,391,0,-1],[gual,-1042,0],[jutge,-1043,0],[camp,-991,0]
 ]){
   const a=run(id),s=a.chain(n)
   flecha(a.at(s,d),a.angle(s)+(d<0?Math.PI:0),turn,.94)
 }
 // V58 y V67. La caja amarilla de recogida está a continuación del
 // portón, no en la línea de llegada a la fachada del gimnasio.
 const nave=run(peral),p=(x,d)=>nave.at(nave.chain(x),d)
 const amarillo='#ecbb47'
 for(const x of [-1252.21,-1250.36])linea(p(x,4.52),p(x,2.77),.097,amarillo,.056)
 linea(p(-1252.21,2.77),p(-1250.36,2.77),.097,amarillo,.056)
 // V68–70. Reserva sin coches y borde amarillo en el frente sanitario.
 const centro=run(camp),q=(x,d)=>centro.at(centro.chain(x),d)
 for(let i=0;i<5;i++){
   const x=-948.98+1.12*i
   linea(q(x,i%2?3.77:1.93),q(x+1.12,i%2?1.93:3.77),.117,amarillo,.056)
 }
 for(const [a,b] of [[-975,-969.2],[-958,-932]])for(let x=a;x<b;x+=1.2)
   linea(q(x,3.966),q(Math.min(b,x+1.2),3.966),.13,amarillo,.129)
 const b=run(bodolz)
 for(const d of [1.61,2.86])marca(b,d,.11,0,2.11,1,b.length-3)
 bici(b.at(b.chain(387.11),2.21),b.angle(15),.066)
 for(const z of [433.43,476.14]){
   const v=run(z<450?castello:173660883),s=v.chain(z)
   linea(v.at(s-2.84),v.at(s+2.86))
 }
}
