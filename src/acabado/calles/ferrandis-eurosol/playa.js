import {frontages} from '../../../eurosol.js'
import {offset} from '../../../ratlla.js'
import {OBRA as O} from '../ferrandis/obra.js'
import {murete,vallaMadera,pilar,tubos} from '../ferrandis/muros.js'

// Lado del mar entre el 135 y el 141: Villalmar, Belumar y la obra. Los sitios
// son los del juego; las formas y los colores, los que se ven en la calle. Las
// medidas menudas son estimadas.
const {PI,cos,sin,hypot,atan2,round,ceil}=Math
const lona='#f2eee3',blanco='#f1ede2',azul='#2f5f97',tinta='#1f2224'

// Toldo a dos aguas sobre bastidor, con faldilla recta al frente.
function carpa(o,q,x0,x1,z0,z1,bajo,alto,{c=lona,faldilla=.34}={}){
 const mz=(z0+z1)/2,mx=(x0+x1)/2,w=x1-x0,l=z1-z0,k=hypot(w/2,alto-bajo),a=atan2(alto-bajo,w/2)
 for(const s of [-1,1])o.caja(q,O.lona,c,mx+s*w/4,mz,(alto+bajo)/2,k+.02,.018,l-.03,{rz:-s*a})
 for(const z of [z0+.02,z1-.02]){o.caja(q,O.metal,'#dcd9cf',mx,z,bajo,w,.045,.045);for(const s of [-1,1])o.caja(q,O.metal,'#dcd9cf',mx+s*w/4,z,(alto+bajo)/2-.03,k,.035,.035,{rz:-s*a})}
 for(const x of [x0,x1])o.caja(q,O.metal,'#dcd9cf',x,mz,bajo,.05,.05,l)
 if(faldilla)o.caja(q,O.lona,c,x0-.015,mz,bajo-faldilla/2+.03,.012,faldilla,l-.02)
}
function villalmar({o,rotulos,quita,plantas,height,survey,offset}){
 const q=frontages.villalmar,plan=survey.eurosol
 // Todo el frente de terraza, menos los tejados de la casa.
 quita(offset(q,2.4,-10.1),6.6,23.6,.02,4.9);quita(offset(q,1.2,11.2),4.6,18.2,.02,5.2);quita(offset(q,0,3.1),1.6,5.2,.02,5.2)
 for(const {q:r,l,type} of plan.rails)if(type==='stone'){
   murete(o,r,l,.46,{c:'#c3ab8a',tapa:null,w:.34});const n=ceil(l/2.4)
   // Remate irregular: piedras sueltas de coronación.
   for(let i=0;i<l/.42;i++){const z=(i+.5)*.42-l/2;o.caja(r,O.mamposteria,i%3?'#cdb797':'#b9a07f',0,z,.47+.02*sin(i*7),.36+.03*cos(i*5),.12+.03*sin(i*3),.4,{bisel:.03})}
   vallaMadera(o,r,l,.5,1.14,{filas:3,paso:l/n})
 }
 // Machones de piedra y arco encalado con el nombre.
 for(const p of plan.arches){pilar(o,p,0,0,1.05,{w:.56,tipo:O.mamposteria,c:'#bfa582',tapa:'#e4d8c0'});o.caja(p,O.liso,blanco,0,0,1.75,.4,1.3,.4)}
 const zc=3.12,R=[1.36,1.86],N=22,P=(a,rr,x,y0=2.38)=>{const [X,Z]=offset(q,x,zc+rr*cos(a));return [X,height(q[0],q[1])+y0+rr*sin(a)*.86,Z]}
 for(let i=0;i<N;i++){
   const a=i/N*PI,b=(i+1)/N*PI,banda=a>PI*.17&&b<PI*.83
   for(const x of [-.2,.2])o.cara([P(a,R[0],x),P(b,R[0],x),P(b,R[1],x),P(a,R[1],x)],O.liso,blanco)
   for(const rr of R)o.cara([P(a,rr,-.2),P(b,rr,-.2),P(b,rr,.2),P(a,rr,.2)],O.liso,rr===R[0]?'#e2dccd':blanco)
   if(banda)o.cara([P(a,1.44,-.212),P(b,1.44,-.212),P(b,1.78,-.212),P(a,1.78,-.212)],O.liso,azul)
 }
 rotulos.pon(q,-.225,zc,3.93,2.2,.36,-PI/2,'VILLALMAR',{fondo:azul,tinta:'#fbf8ee',alto:.74})
 // Banderola azul, alta y estrecha.
 o.poste(q,O.metal,'#dfdcd2',-.02,5.1,0,2.5,.035);o.caja(q,O.liso,azul,0,5.1,3.45,.12,1.9,.5,{bisel:.01})
 for(const s of [-1,1])rotulos.pon(q,s*.066,5.1,3.45,.46,1.8,s*PI/2,'V\nI\nL\nL\nA\nL\nM\nA\nR',{fondo:azul,tinta:'#fbf8ee',letra:'bold 1em Arial',alto:.86})
 // Marquesina de lona a tramos, con los oficios en la faldilla.
 for(let i=0;i<4;i++)carpa(o,q,.42,4.9,-21.45+i*5.32,-16.13+i*5.32,2.98,3.72)
 carpa(o,q,.42,4.9,-.17,1.2,2.98,3.5)
 for(const [t,z,w] of [['PIZZERÍA',-18.8,3.2],['KEBAB',-14,2.2],['FRANKFURT',-9.4,3.4],['BOCATERÍA',-4.6,3.2]])rotulos.pon(q,.395,z,2.86,w,.26,-PI/2,t,{fondo:lona,tinta,alto:.86})
 for(const {q:p,kind} of plan.posts)if(kind==='villa')o.poste(p,O.metal,'#e6e3d9',0,0,0,2.98,.04,8)
 // Entrada con toldo recto y el rótulo grande.
 o.caja(q,O.lona,lona,2.6,-1.2,3.2,5.0,.05,2.2,{rz:.05});rotulos.pon(q,-.02,-1.35,3.2,4.2,.42,-PI/2,'RESTAURANTE',{fondo:lona,tinta,alto:.86});o.caja(q,O.metal,'#dcd9cf',.02,-1.35,3.2,.05,.46,4.3)
 // Adelfas tras el murete, donde había bolas.
 for(let i=0;i<13;i++){const [x,z]=offset(q,.75+.25*sin(i*2),6.6+i*1.02);plantas.lista.push({x,z,y:height(x,z)+.1,ancho:.62,alto:1.35+.4*sin(i*1.7)})}
}
function belumar({o,rotulos,quita,height,survey,offset}){
 const q=frontages.belumar,plan=survey.eurosol
 quita(offset(q,3.9,-3.7),7.0,24.4,.02,4.72);quita(offset(q,6.2,21.3),8.9,20.8,.02,4.72);quita(offset(q,7.35,.9),1.0,24,3.2,6.4)
 const negro='#2a2c2e'
 for(const {q:r,l,type} of plan.rails){
   if(type==='wave'){
     // Zócalo blanco con ola azul y reja negra entre machones.
     o.caja(r,O.liso,blanco,0,0,.33,.22,.78,l,{piso:.7});const m=ceil(l/.22)
     for(let j=0;j<m;j++){const y=k=>.36+.09*sin(((j+k)/m-.5)*l*2.3),P=(k,d,s=-.114)=>{const [X,Z]=offset(r,s,((j+k)/m-.5)*l);return [X,height(r[0],r[1])+y(k)+d,Z]};o.cara([P(0,-.13),P(1,-.13),P(1,.06),P(0,.06)],O.liso,'#3f7fb3');o.cara([P(0,.09,-.113),P(1,.09,-.113),P(1,.125,-.113),P(0,.125,-.113)],O.liso,'#8dbcd8')}
     o.caja(r,O.granito,'#e9e4d8',0,0,.745,.28,.05,l,{bisel:.012})
     const n=ceil(l/2.54);for(let i=0;i<=n;i++)pilar(o,r,0,(i/n-.5)*l,1.3,{w:.34,c:blanco,tapa:'#e9e4d8'})
     for(let i=0;i<n;i++){const z=((i+.5)/n-.5)*l,w=l/n-.36,k=offset(r,0,z);tubos(o,k,w,.8,1.18,negro,{barras:.12,postes:9,r:.014})}
   }else if(type==='slat'){
     o.caja(r,O.liso,blanco,0,0,.26,.22,.62,l,{piso:.7});o.caja(r,O.granito,'#e9e4d8',0,0,.6,.28,.05,l,{bisel:.012})
     const n=round(l/.17);for(let i=0;i<n;i++)o.caja(r,O.liso,blanco,0,((i+.5)/n-.5)*l,.93,.024,.62,.1,{sin:'b'});for(const y of [.74,1.16])o.caja(r,O.liso,blanco,.03,0,y,.03,.07,l)
   }
 }
 // Tres pérgolas de tubo blanco; unas con la lona echada y otras recogida.
 for(const [x0,x1,a,b,n,echadas] of [[1.147,7.3,-15.17,-1.82,3,[0,1,2]],[1.147,7.3,1.88,8.16,2,[1]],[2.18,10.06,11.61,31.09,4,[0,2,3]]]){
   for(let j=0;j<n;j++){const l=(b-a)/n;if(echadas.includes(j))carpa(o,q,x0,x1,a+j*l,a+(j+1)*l,2.95,3.95,{faldilla:.28});else{const mx=(x0+x1)/2;for(const z of [a+j*l+.02,a+(j+1)*l-.02])for(const s of [-1,1])o.caja(q,O.metal,'#e9e6dc',mx+s*(x1-x0)/4,z,3.45,hypot((x1-x0)/2,1),.05,.05,{rz:-s*atan2(1,(x1-x0)/2)});o.caja(q,O.lona,lona,mx,a+(j+.5)*l,3.93,.3,.16,l)}}
   for(const x of [x0,x1])o.caja(q,O.metal,'#e9e6dc',x,(a+b)/2,2.95,.06,.06,b-a)
 }
 for(const {q:p,kind} of plan.posts)if(kind!=='villa')o.poste(p,O.metal,kind==='blue'?'#e9e6dc':'#e9e6dc',0,0,0,2.95,.042,8)
 // Entrada: dos machones, cancela abierta y el nombre encima.
 for(const k of [-1,1]){pilar(o,q,1,1.33*k,1.9,{w:.36,c:blanco,tapa:'#e9e4d8'});o.poste(q,O.metal,azul,1.2,1.36*k,0,3.4,.05);for(let i=0;i<8;i++)o.caja(q,O.metal,negro,1.33+i*.17,k*1.32,.95,.016,1.35,.016,{sin:'tb'});for(const y of [.3,1.62])o.caja(q,O.metal,negro,1.92,k*1.32,y,1.3,.035,.03)}
 o.caja(q,O.liso,blanco,1.2,0,3.42,.1,.52,2.9,{bisel:.01});rotulos.pon(q,1.14,0,3.42,2.8,.46,-PI/2,'BELUMAR',{fondo:'#f4f1e8',tinta:azul,letra:'bold 1em Arial',alto:.84})
 for(const [t,z,w] of [['Restaurante',14.03,3.4],['Belumar',20.97,2.7],['Paellas',27.8,2.4]])rotulos.pon(q,2.14,z,2.83,w,.26,-PI/2,t,{fondo:lona,tinta:azul,letra:'italic bold 1em Georgia',alto:.95})
 // Paño azul de la sala con la ola blanca pintada.
 o.caja(q,O.liso,'#3b6f95',7.47,.932,4.75,.03,2.7,19.7)
 for(let i=0;i<60;i++){const f=i/60,g=(i+1)/60,y=t=>4.0+.42*cos(t*8.2)+.2*sin(t*5.1),P=(t,d)=>{const [X,Z]=offset(q,7.448,.932+(t-.5)*19.6);return [X,height(q[0],q[1])+y(t)+d,Z]};o.cara([P(f,-.55),P(g,-.55),P(g,0),P(f,0)],O.liso,'#cfe0e6');o.cara([P(f,.1),P(g,.1),P(g,.24),P(f,.24)],O.liso,'#cfe0e6')}
 o.caja(q,O.madera,'#8f5b38',7.42,.93,6.12,.2,.34,20.0,{bisel:.02})
}
// Valla de chapa ondulada de la obra del 135, sobre dados de hormigón.
function obra({o,rotulos,quita,survey,offset,height}){
 const {site}=survey.eurosol
 site.forEach((p,i)=>{
   const t=site[(i+1)%site.length],l=hypot(t[0]-p[0],t[1]-p[1]),q=[(p[0]+t[0])/2,(p[1]+t[1])/2,atan2(t[0]-p[0],t[1]-p[1])],n=round(l/2.52)
   quita(q,.7,l+.3,.02,2.6)
   for(let j=0;j<n;j++){
     const e=l/n,k=offset(q,0,(j+.5-n/2)*e),puerta=i===0&&j>=5&&j<=7
     o.caja(k,O.chapa,puerta?'#8a9aa0':j%5===3?'#b9beba':'#c6cac6',0,0,1.16,.03,2.02,e+.005,{piso:.8});o.caja(k,O.metal,'#8c928e',.045,-e/2,1.12,.06,2.24,.05);if(j%2)o.caja(k,O.hormigon,'#a9a59b',.16,-e/2,.13,.62,.26,.3,{bisel:.04})
     if(i===0&&(j===3||j===13||j===22)){o.caja(k,O.metal,'#e8e5da',-.03,0,1.35,.02,1.0,1.7);rotulos.pon(k,-.045,0,1.35,1.66,.96,-PI/2,'PROHIBIDO EL PASO\nA TODA PERSONA\nAJENA A LA OBRA',{fondo:'#f1eee3',tinta:'#a3271f',letra:'bold 1em Arial',alto:.62,borde:'#a3271f'})}
   }
 })
}
function pinguins({o,rotulos,quita,survey,offset}){
 const q=frontages.pinguins,plan=survey.eurosol
 for(const {q:r,l,type} of plan.rails)if(type==='timber'){quita(r,.4,l+.1,.02,1.3);murete(o,r,l,.46,{tipo:O.plaqueta,c:'#a4583c',w:.24,tapa:'#e6dcc6'});vallaMadera(o,r,l,.52,1.05,{filas:2,paso:1.4})}
}
// Boca Pez: tapia blanca y, encima, celosía de listón de barro oscuro.
function bocaPez({o,rotulos,quita,survey}){
 for(const {q,l,type} of survey.eurosol.runs)if(type==='bamboo'){
   quita(q,.6,l+.05,.66,2.2)
   // Los paños alternan, como en el juego: celosía y tablero con el nombre.
   const m=Math.max(2,round(l/3.6)),e=l/m
   for(let a=0;a<m;a++){
     const z=(a+.5-m/2)*e
     if(a%2){
       o.caja(q,O.liso,'#33262c',0,z,1.61,.1,.8,e-.04,{bisel:.012});o.caja(q,O.metal,'#8d6a3a',0,z,2.03,.12,.035,e-.04)
       rotulos.pon(q,-.056,z,1.62,e*.62,.42,-PI/2,'BOCA PEZ',{fondo:'#33262c',tinta:'#d9bd86',alto:.72});continue
     }
     for(const x of [-.03,.05])for(let j=0,n=round(e/.13);j<n;j++)o.caja(q,O.madera,x<0?'#6d4130':'#5a3527',x,z+((j+.5)/n-.5)*e,1.61+(j%3)*.015,.022,.8,.055,{sin:'b'})
     for(const y of [1.36,1.9])o.caja(q,O.madera,'#54311f',.01,z,y,.03,.07,e)
   }
 }
}
// Bombillas bajo los toldos. `luces` las pasa al mapa de farolas de la noche.
const tiras=[['villalmar',2.6,-20,1,6,2.86],['belumar',4.2,-14,8,6,2.84],['belumar',6,13,30,6,2.84]]
export const luces=()=>tiras.flatMap(([n,x,a,b,m,y])=>Array.from({length:m},(_,i)=>{const [X,Z]=offset(frontages[n],x,a+(b-a)*i/(m-1));return [X,y,Z,'terrace']}))
function guirnaldas({o,offset}){
 for(const [n,x,a,b,m,y] of tiras){
   const q=frontages[n];o.caja(q,O.metal,'#3a3a38',x,(a+b)/2,y+.06,.012,.012,b-a)
   for(let i=0,k=(m-1)*3;i<=k;i++)o.poste(q,O.bombilla,'#ffd9a0',x,a+(b-a)*i/k,y-.08,y+.03,.035,6,.02)
 }
}
// La esquina con la Punta: explanada de gres rojizo del bordillo a la escalera de
// los locales, con una hilera de bolardos. Los datos la dejaban en hierba. La
// rampa y la barandilla de la foto no caben: el terreno del juego es llano.
const orilla=[[-219.5,1945.45],[-216.3,1946.45],[-212,1946.85],[-209.3,1947.4]],fondo=[[-222.6,1956.9],[-219.95,1956.45],[-214.5,1954.95],[-210.1,1953.8]]
function explanada({o,height,small}){
 const m=4,en=(i,j)=>{const [a,b]=[orilla[i],fondo[i]],t=j/m,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;return [x,height(x,z)+.05,z]}
 for(let i=1;i<orilla.length;i++)for(let j=0;j<m;j++){
   const q=[en(i-1,j+1),en(i,j+1),en(i,j),en(i-1,j)]
   o.cara(q,O.gres,'#98644e',q.map(([x,,z])=>[x*.93+z*.37,z*.93-x*.37]),undefined,.3)
 }
 for(const [x,z] of [[-217.6,1947.5],[-215.4,1947.3],[-213.2,1947.5],[-211,1947.8]]){
   o.poste([x,z,0],O.metal,'#2c2f33',0,0,0,.76,.062,small?6:10);o.poste([x,z,0],O.metal,'#2c2f33',0,0,.76,.92,.088,small?6:10,.05)
 }
}
export function* propio(v){
 const {survey,duros,o,height}=v
 for(const f of survey.eurosol.floors){
   duros.push(f.p)
   const c=f.name==='villalmar'?'#c79a78':f.name==='belumar'?'#d9c4a8':'#a9704e',P=f.p.map(([x,z])=>[x,height(x,z)+.15,z]),l=f.l,w=f.w
   o.cara(P,f.name==='pinguins'?O.madera:O.gres,c,f.name==='pinguins'?[[0,0],[0,w],[l,w],[l,0]]:[[0,0],[w,0],[w,l],[0,l]],undefined,f.name==='pinguins'?.14:.33)
 }
 // Isleta del Palmeral: loseta gris con su borde granate, como las aceras.
 const nariz=[[2050,-3.18],[2054,-7.12],[2058,-10.67],[2062,-6.58],[2065,-3.51]],P=(t,d)=>{const [x,z]=v.plan.at(t,d);return [x,height(x,z)+.14,z]}
 for(let i=1;i<nariz.length;i++){const [a,b]=nariz[i-1],[c,d]=nariz[i];o.cara([P(a,-2.6),P(c,-2.6),P(c,d),P(a,b)],O.acera,'#ffffff',[[a,0],[c,0],[c,-2.6-d],[a,-2.6-b]],undefined,6)}
 explanada(v)
 for(const f of [villalmar,belumar,obra,pinguins,bocaPez,guirnaldas]){yield;f(v)}
}
