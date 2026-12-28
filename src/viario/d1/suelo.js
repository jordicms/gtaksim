import {marcasComba} from './comba.js'
import {accesoEscala} from './pasamanos.js'
import {marcasLote} from '../marcas.js'
import {roadArrow,roadStop,roadCycle} from '../markings.js'
import {tierra} from './caminos.js'
import {dibujaSendas} from '../viaVerde.js'
import {margenes} from './farja.js'
import {enlace} from './enlace.js'
import {glorieta} from './jardin.js'
import {puentes} from './puentes.js'
import {detenciones} from './calle.js'
import {peral,bodolz,gual,jutge,castello,camp,estadi,descenso,desert,querol} from './trazas.js'
import {carrilN,motorNorte,motorSur} from './giros.js'

export function dibuja(view){
 const {viario:r,paint,strip}=view
 if(!r.runs.has(descenso))return
 dibujaSendas(view)
 tierra(view)
 marcasLote(view)
 puentes(view)
 accesoEscala(view)
 enlace(view)
 glorieta(view)
 margenes(view)
 const run=id=>r.runs.get(id)
 const linea=(p,q,w=.12,c='#f4f1e4',h=.041)=>strip(paint,p,q,w,0,h,c)
 const alto=roadStop(linea),flecha=roadArrow(linea),bici=roadCycle(linea)
 for(const [id,n] of detenciones){
   const a=run(id),s=a.chain(n),w=a.w/2+(id===34379223?.49:0)
   const d=id===133524490?w/2:id===34379223?motorSur:0
   linea(a.at(s,2*d-w+.08),a.at(s,w-.08),.348)
   alto(a.at(s-2.33,d),a.angle(s),.904)
 }
 function marca(a,d,w=.121,trazo=0,paso=2.3,inicio=.06,fin=a.length){
   const p=s=>a.at(s,typeof d==='function'?d(s):d)
   for(let s=inicio;s<fin-.01;s+=paso)linea(p(s),p(Math.min(fin,s+(trazo||paso))),w)
 }
 // Av. de Montemolino. El eje queda interrumpido en el paso,
 // la raya del lado de la bifurcación es discontinua.
 const curva=run(1150499669),bifurca=run(33181252)
 marca(curva,0,.097,0,.65,0,curva.length-1.42)
 marca(curva,-2.62,.107,0,.69)
 marca(curva,2.62,.107,0,.69,.01,curva.length-5.22)
 marca(bifurca,0,.101,0,.76,4.81)
 marca(bifurca,-2.64,.11,0,.69,6.23)
 marca(bifurca,2.64,.107,.99,1.91,5.23)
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
 marcasComba(view,linea,marca,alto)
 for(const id of [24277651,descenso,desert,23918629,170245642,170245643,586083763]){
   const a=run(id),curva=id===descenso||id===desert||id===24277651
   if(id===descenso||id===24277651)marca(a,0,.089)
   else if(curva)marca(a,0,.116,2.39,6.2)
   else marca(a,0)
   if(curva||id===23918629)for(const k of [-1,1])if(id!==descenso||k>0)marca(a,k*Math.min(3.3,a.w/2-.146))
 }
 for(const [id,n,d,turn=0] of [
   [170245643,410,1.57],[170245643,404,-1.49],[23918629,513,1.68],[23918629,511,-1.63],
   [23918629,594,-1.57,1],[23918628,607,.03],[373015195,681,0],[23970731,670,0],
   [24020083,-1036,0],[estadi,-1020,0],[gual,-1042,0],[jutge,-1043,0],[camp,-991,0]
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
 // Línea amarilla en el bordillo de la esquina de Marabrasa.
 // Desplazarla hacia la calzada, sin pintar sobre la propia baldosa.
 for(const {curb,back,anden} of r.corners){
   if(!anden)continue
   const losa=([x,z])=>[x,view.height(x,z)+.022,z]
   const fin=losa(anden.at(-2))
   for(let j=0;j<anden.length;j++){
     if(j===anden.length-3||j===anden.length-2)continue
     view.paving.tri(losa(anden[j]),fin,losa(anden[(j+1)%anden.length]),'#f3e7d2')
   }
   const banda=curb.map((p,i)=>p.map((x,j)=>x+(x-back[i][j])*.082))
   for(let i=1;i<banda.length;i++)linea(banda[i-1],banda[i],.115,'#d7ad4c')
 }
 // V68–70. Reserva sin coches y borde amarillo en el frente sanitario.
 const centro=run(camp),q=(x,d)=>centro.at(centro.chain(x),d)
 for(let i=0;i<5;i++){
   const x=-948.98+1.12*i
   linea(q(x,i%2?3.77:1.93),q(x+1.12,i%2?1.93:3.77),.117,amarillo,.056)
 }
 for(const [a,b] of [[-975,-969.2],[-958,-932]])for(let x=a;x<b;x+=1.2)
   linea(q(x,3.966),q(Math.min(b,x+1.2),3.966),.13,amarillo,.129)
 // V94–99. Las rayas de borde dejan libres las dos entradas del
 // taller. La calzada no tiene acera elevada ni una plaza en la isleta.
 const feria=run(586083763)
 for(const [a,b] of [[0,6.51],[12.32,20.05],[26.27,46.24],[50.12,86.64]])
   marca(feria,-3.39,.121,0,1.56,a,b)
 marca(feria,3.54,.136,0,1.54,0,38.94)
 marca(feria,3.54,.136,0,1.54,46.71,85.48)
 for(const [a,b,d] of [[27.12,38.77,6.36],[47.17,66.84,5.91]]){
   for(let s=a;s+2.18<b;s+=2.74)linea(feria.at(s,3.58),feria.at(s+2.18,d),.38)
   linea(feria.at(b-1.11,3.54),feria.at(b+.62,d),.14)
 }
 const boca=feria.chain(679.47)
 linea(feria.at(boca-2.27,3.73),feria.at(boca+.03,3.73),.323)
 alto(feria.at(boca-1.12,5.48),feria.angle(boca)-Math.PI/2,.83)
 // V102. La flecha apunta hacia el codo de Isaac Peral.
 flecha(nave.at(nave.chain(-1369.43)),nave.angle(149),0,.87)
 // V105–107. BUS entre la línea y el bordillo del instituto.
 const instituto=run(querol),bus=instituto.bays.find(t=>t.type==='bus')
 // El borde de la batería sale de D1 antes que el eje.
 marca(instituto,-1.69,.122,1.52,3.2,24.97,46.84)
 const e=instituto.w/2+.033
 linea(instituto.at(bus.lo,e),instituto.at(bus.hi,e),.131,amarillo)
 for(const s of [bus.lo,bus.lo+15.37])
   linea(instituto.at(s,e),instituto.at(s,e+1.86),.128,amarillo)
 const letras=[[[0,0],[0,1],[.8,1],[1,.85],[1,.63],[.8,.5],[0,.5],[.8,.5],
    [1,.38],[1,.14],[.82,0],[0,0]],[[0,1],[0,.1],[.16,0],[.84,0],[1,.1],[1,1]],
    [[1,.97],[.12,.97],[0,.83],[0,.59],[.13,.5],[.87,.5],[1,.41],[1,.12],[.87,0],[0,0]]]
 for(const s of [bus.lo+7.64,bus.lo+22.88])letras.forEach((g,i)=>{
   const p=([x,z])=>instituto.at(s+(z-.5)*1.61,e+.96+(i-1)*.579+(x-.5)*.352)
   for(let j=1;j<g.length;j++)linea(p(g[j-1]),p(g[j]),.107,amarillo,.052)
 })
 // V40 y V81–84. A cada lado de Gual la bicicleta cambia de
 // margen. Las dos bandas tienen circulación en ambos sentidos.
 const b=run(bodolz),sur=run(34379223)
 const par=(a,s,d)=>{
   bici(a.at(s,d),a.angle(s),.057)
   for(const k of [-1,1])flecha(a.at(s-1.6,d+k*.504),a.angle(s)+(k<0?Math.PI:0),0,.41)
 }
 for(const [a,d] of [[b,-2.61],[sur,-.24]]){
   const norte=a===b
   for(const [lo,hi] of norte?[[.07,6.6],[10,36.98]]:[[5.63,10.72],[14.04,18.64]]){
     for(const e of [0,.182])marca(a,d+e,.096,0,1.9,lo,hi)
   }
 }
 marca(b,.32,.115,1.25,2.77,b.chain(371.06),b.chain(393.04))
 par(b,b.chain(393.56),-3.63)
 par(sur,sur.chain(444.75),-1.24)
 const espera=sur.chain(448.08)
 linea(sur.at(espera,-2.19),sur.at(espera,-.24),.186)
 alto(sur.at(espera+.62,-1.7),sur.angle(espera)+Math.PI,.397)
 const n=b.chain(396.48)
 linea(b.at(n,-4.59),b.at(n,-2.65),.176)
 alto(b.at(n-.74,-3.14),b.angle(n),.437)
 // También se detiene quien sale del paseo en sentido contrario.
 alto([-1098.66,457.83],-.05,.455,.077)
 alto([-1099.1,406.27],-.11,.453,.079)
 // Al norte, en el cruce con Pere el Ceremoniós, el carril sigue en dos filas de cuadros.
 for(let i=0;i<9;i++)for(const d of [-2.5,-4.7]){
   const s=.9+i*1.25,[p,q]=[b.at(0,d),b.at(2,d)],en=t=>p.map((v,j)=>v+(v-q[j])*t/2)
   linea(en(s),en(s+.5),.5)
 }
 // Gual norte: bordillo amarillo en la esquina, hasta la bahía.
 const g=run(jutge),e0=.1-g.w/2,ini=g.chain(-1088)
 for(let s=ini;s<ini+11.5;s+=2.3)linea(g.at(s,e0),g.at(s+2.3,e0),.15,amarillo)
 // Carles Salvador, ante el garaje de la casa amarilla: zigzag amarillo en la fila.
 const c=run(40850412),z0=c.chain(-961.5),picos=[0,1,2,3,4].map(i=>c.at(z0+i*1.9,c.w/2+(i%2?1.85:.15)))
 for(let i=1;i<5;i++)linea(picos[i-1],picos[i],.12,amarillo)
 // El primer cruce corta en oblicuo la calzada norte de Gual.
 // El segundo desemboca en el andén sur de Carles Salvador.
 for(let i=0;i<8;i++){
   const z=449.37+i*.941,x=-1100.64+i*.037
   for(const u of [x,x+2.65])linea([u,z],[u+.02,z+.47],.45)
   const v=397.58+i*1.04
   for(const t of [-1099.64,-1097.14]){
     const w=t-.112*i
     linea([w,v],[w-.06,v+.47],.465,'#f4f1e4',.069)
   }
 }
 // La cuña rayada entre las balizas protege la entrada sur.
 linea([-1099.63,432.29],[-1095.64,429.21],.12,'#f4f1e4',.071)
 linea([-1099.79,430.58],[-1096.17,427.96],.12,'#f4f1e4',.071)
 for(let i=0;i<3;i++){
   const x=-1099.19+1.23*i,z=431.77-.92*i
   linea([x,z],[x-.78,z-.97],.38,'#f4f1e4',.071)
 }
 flecha(b.at(b.chain(391),motorNorte),b.angle(15),-1,.946)
 const avenida=run(castello),rio=run(173660883)
 marca(avenida,0,.126,0,2.6,avenida.chain(420),avenida.chain(446.5))
 marca(avenida,0,.12,1.66,3.16,avenida.chain(450.48),avenida.chain(463.88))
 marca(rio,0)
 marca(rio,-3.32)
 for(let s=.24;s<rio.length-1.05;s+=1.79)
   linea(rio.at(s,-3.51),rio.at(s+.94,-5.07),.36)
 // Las tres bandas transversales solo cubren el carril entrante.
 for(const [r,z,d] of [[rio,478.09,-3.12],[avenida,452.82,3.12]]){
   for(const u of [-1.03,0,1.03]){
     const s=r.chain(z+u)
     linea(r.at(s,d),r.at(s,d*.069),.414)
   }
 }
}
