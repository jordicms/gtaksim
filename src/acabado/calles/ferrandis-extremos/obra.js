import {offset,localPoint} from '../../../ratlla.js'
import {OBRA as O} from '../ferrandis/obra.js'
import {baldosa} from '../ferrandis/firme.js'
import {murete,tubos} from '../ferrandis/muros.js'
import {perfil} from '../../../viario/ferrandis-extremos/perfil.js'

// Lo que llevan los dos extremos de la avenida: suelo por bandas, losas del
// paseo, muro de la arena, farolas y cierres de parcela. La sección sale de
// src/viario/ferrandis-extremos; aquí solo se le pone material y volumen.
const {round,max,sin,cos,ceil,abs,PI,hypot,atan2}=Math
const TIPOS={acera:[O.acera,'#ffffff'],botones:[O.botones,'#a8584a'],rojo:[O.carril,'#ffffff'],gris:[O.gres,'#7d7f7e'],verde:[O.gres,'#74896a'],paseo:[O.granito,'#c9c4b7'],bordillo:[O.granito,'#c4c0b6'],teja:[O.granito,'#b79c8c'],mar:baldosa(0)}
export function plano({map},franja){
 const survey=map.street||map.inland,p=perfil(map,survey,franja)
 return {...p,*hacer(t){yield* suelo(t,p);yield* muro(t,p);yield* farolas(t,p,franja);yield* cierres(t,p)}}
}
function* suelo({o,height},{at,tramos}){
 let s=0,i=0
 const alta=t=>t?.L.find(q=>q[0]==='teja'&&q[3]>.2)
 for(const {a,b,L} of tramos){
   if(++i%14===0)yield
   const p=at(a,0),q=at(b,0),l=hypot(q[0]-p[0],q[1]-p[1]),S=s;s+=l
   const punto=(t,d,y)=>{const [x,z]=at(t,d);return [x,height(x,z)+y,z]}
   const par=d=>Array.isArray(d)?d:[d,d]
   // Testas del bordillo alto donde se corta en un paso.
   const testa=alta({L})
   if(testa)for(const [z,k,v] of [[a,0,tramos[i-2]],[b,1,tramos[i]]])if(!alta(v)){
     const A=par(testa[1])[k],B=par(testa[2])[k],l=[punto(z,A,.02),punto(z,B,.02),punto(z,B,testa[3]),punto(z,A,testa[3])]
     o.cara(k?l.reverse():l,O.granito,'#b79c8c')
   }
   // Donde dos bandas se tocan a distinta altura, el canto que las une.
   const bandas=L.filter(q=>q[0]!=='canto')
   for(const [,,d,y] of bandas)for(const [,e,,h] of bandas){
     const [A,B]=par(d),[C,D]=par(e);if(abs(y-h)<.004||abs(A-C)+abs(B-D)>.02)continue
     o.cara([punto(a,A,h),punto(b,B,h),punto(b,B,y),punto(a,A,y)],O.granito,'#b3afa6')
   }
   for(const [tipo,d0,d1,y] of L){
     const [A,B]=par(d0)
     if(tipo==='canto'){o.cara([punto(a,A,d1),punto(b,B,d1),punto(b,B,y),punto(a,A,y)],O.granito,'#b3afa6',[[S,0],[S+l,0],[S+l,y-d1],[S,y-d1]]);continue}
     const [C,D]=par(d1),w=abs((C+D-A-B)/2);if(w<.02)continue
     // Los paños de loseta se cuentan desde el bordillo, también en curva.
     const g=tipo==='acera'&&w<1.2?[O.granito,'#cdc8bb']:TIPOS[tipo],uv=[[S,0],[S+l,0],[S+l,abs(D-B)],[S,abs(C-A)]]
     if(tipo==='acera'&&a>4021&&b<4091&&C<0&&w>1.2){rosada(o,punto,a,b,[A,B],[C,D],y);continue}
     if(tipo==='paseo'){losas(o,punto,a,b,S,l,[A,B],[C,D],y);continue}
     o.cara([punto(a,A,y),punto(b,B,y),punto(b,D,y),punto(a,C,y)],g[0],g[1],uv,undefined,tipo==='bordillo'||tipo==='teja'||tipo==='botones'?0:w)
   }
 }
}
// Acera rosa con marcos y barras crema entre La Curva y Senillar, contados en la
// vista aérea: un marco y una barra cada 4,75 m de avenida.
function rosada(o,punto,a,b,[A,B],[C,D],y){
 const en=(t,v,h)=>{const f=(t-a)/(b-a),d0=A+(B-A)*f,d1=C+(D-C)*f;return punto(t,d0+(d1-d0)*v,h)}
 const pon=(t0,t1,v0,v1,c,h=y)=>{const p=max(a,t0),q=Math.min(b,t1);if(q-p>.01)o.cara([en(p,v0,h),en(q,v0,h),en(q,v1,h),en(p,v1,h)],O.granito,c,[[p,v0*1.9],[q,v0*1.9],[q,v1*1.9],[p,v1*1.9]])}
 pon(a,b,0,1,'#b98f86')
 for(let z=4021.1+4.75*Math.floor((a-4021.1)/4.75);z<b;z+=4.75)
   for(const [t0,t1,v0,v1] of [[0,3.3,.14,.32],[0,3.3,.7,.88],[0,.42,.32,.7],[2.88,3.3,.32,.7],[3.85,4.25,.14,.88]])pon(z+t0,z+t1,v0,v1,'#e2d6c1',y+.004)
}
// Paseo del sur: franja clara de los árboles, cinta y losa grande gris azulada,
// con una llaga clara a lo ancho cada ocho metros, como en la ortofoto.
function losas(o,punto,a,b,S,l,[A,B],[C,D],y){
 const F=(d0,d1,e0,e1,tipo,c,extra=0,h=y)=>o.cara([punto(a,d0,h),punto(b,d1,h),punto(b,e1,h),punto(a,e0,h)],tipo,c,[[S,0],[S+l,0],[S+l,e1-d1],[S,e0-d0]],undefined,extra)
 const m=[A+2.75,B+2.75]
 if(C-A<4){F(A,B,C,D,O.granito,'#c9c4b7');return}
 F(A,B,...m,O.granito,'#c9c1b0');F(...m,m[0]+.3,m[1]+.3,O.granito,'#e0dccf')
 F(m[0]+.3,m[1]+.3,C-.55,D-.55,O.gres,'#b9bdbb',.8);F(C-.55,D-.55,C,D,O.granito,'#d9d4c6')
 for(let k=ceil(S/4);k*4<S+l;k++){
   const f=(k*4-S)/l,z=a+(b-a)*f,n=k%2?.06:.17,d0=m[0]+(m[1]-m[0])*f+.3,d1=C+(D-C)*f-.55
   o.cara([punto(z-n,d0,y+.005),punto(z+n,d0,y+.005),punto(z+n,d1,y+.005),punto(z-n,d1,y+.005)],O.granito,k%2?'#8f9391':'#dcd8cc')
 }
}
const pieza=(at,a,b,d)=>{const u=at(a,d),v=at(b,d);return {q:[(u[0]+v[0])/2,(u[1]+v[1])/2,atan2(v[0]-u[0],v[1]-u[1])],l:hypot(v[0]-u[0],v[1]-u[1])+.012}}
function* muro({o,quita},{at,muro}){
 let i=0
 for(const [a,b,d] of muro){
   if(++i%30===0)yield
   const {q,l}=pieza(at,a,b,d)
   quita(q,.6,l+.3,.05,.75);murete(o,q,l,.585,{tipo:O.hormigon,c:'#bba98c',w:.37,tapa:'#e0d3ba',vuelo:.045,alto:.075})
 }
}
// Farolas en los sitios que ya alumbran. Se reconocen por su altura.
function* farolas({o,quita,height,tz,luces,small},{at},[z0,z1]){
 const n=small?6:10
 for(const [x,y,z] of luces){
   if(z<z0-30||z>z1+30)continue
   const [t,d]=tz(x,z),h=y-height(x,z);if(t<z0||t>=z1||abs(d)>9)continue
   const P=(q,u,v)=>{const [X,Z]=offset(q,u,0);return [X,height(q[0],q[1])+v,Z]}
   if(d>4&&h>4.2&&h<4.45){
     // Báculo del paseo: brazo en arco y farol colgado.
     const q=at(t,d-1.17),H=4.54;quita(at(t,d-.6),2.2,.6,.13,5.4)
     o.caja(q,O.granito,'#b7b1a3',0,0,.15,.36,.06,.36,{bisel:.015})
     o.poste(q,O.metal,'#27363a',0,0,.12,.74,.115,n,.09);o.poste(q,O.metal,'#2f4146',0,0,.74,H,.062,n,.046)
     for(const v of [.78,2.9])o.poste(q,O.metal,'#27363a',0,0,v,v+.06,.085,n)
     o.tubo(Array.from({length:small?6:11},(_,i,k=i/(small?5:10)*PI)=>P(q,.585*(1-cos(k)),H+.585*sin(k))),.036,O.metal,'#2f4146',6)
     o.tubo([P(q,1.17,H+.02),P(q,1.17,H-.1),P(q,1.17,H-.13)],[.05,.19,.21],O.metal,'#27363a',n);o.tubo([P(q,1.17,H-.13),P(q,1.17,H-.3),P(q,1.17,H-.42)],[.17,.18,.09],O.bombilla,'#efe8d4',n)
   }else if(d<-3&&h>6.3&&h<6.7){
     const q=at(t,d<-3.93?d-.55:d-.3);quita(at(t,d-.3),1.7,.6,.12,6.9)
     o.poste(q,O.metal,'#8d9592',0,0,.1,.5,.105,n,.1);o.poste(q,O.metal,'#9aa19e',0,0,.5,6.4,.075,n,.045)
     o.tubo([P(q,0,6.35),P(q,.06,6.5),P(q,.28,6.56),P(q,.5,6.57)],.032,O.metal,'#9aa19e',6);o.caja(q,O.metal,'#5d6665',.78,0,6.56,.7,.08,.25,{bisel:.03});o.caja(q,O.vidrio,'#d8d4c4',.78,0,6.512,.52,.02,.18)
   }
   yield
 }
}

// Cada estilo: base [alto, tipo, color], lo de encima y si lleva seto detrás.
const hierro='#3a4043',cal='#efeadd',barro='#cfae92'
const ESTILOS={
 // Entre la rotonda del Torreón y Z 397: los altos de src/corteView.js.
 'reja-corte':{base:[.77,O.liso,'#f1e6d2'],barras:[.86,1.71,'#6c7d7e']},'lamas-corte':{base:[1.13,O.liso,'#ae624e'],listones:[4,1.29,.166,'#844836']},
 'blanco-corte':{base:[.77,O.liso,cal],seto:1.75},'piedra-corte':{base:[.87,O.mamposteria,'#b57e63'],seto:1.85},
 stone:{base:[1.3,O.mamposteria,'#b59b80']},white:{base:[1.32,O.liso,cal],seto:1.95},garden:{base:[1.32,O.liso,cal],seto:2.4},hedge:{base:[.49,O.liso,cal],seto:1.8},
 timber:{base:[.71,O.mamposteria,'#b59b80'],listones:[4,.95,.225,'#82573a'],seto:1.95},scallop:{base:[.71,O.mamposteria,'#b59b80'],barras:[.8,1.75,hierro],seto:1.95},
 clay:{base:[.71,O.liso,barro],barras:[.8,1.75,'#d9bfa4']},peach:{base:[.71,O.liso,barro],barras:[.8,1.85,hierro],seto:1.95},iron:{base:[.71,O.liso,cal],barras:[.8,1.85,hierro],seto:1.95},picket:{base:[.71,O.liso,cal],tablas:[.8,1.85,'#f3f0e6'],seto:1.95},
 // Entre Z 432 y 476, al oeste: seto sobre un zócalo de ladrillo rosado.
 'zocalo-rosado':{base:[.71,O.plaqueta,'#c48a78'],seto:1.95},
 gate:{chapa:'#5f6468'},slats:{chapa:'#7d7f7f'},
 pantalla:{base:[.35,O.liso,'#d8d2c4'],panel:[.35,2.1,'#eceae2']},'celosia-roja':{base:[1,O.plaqueta,'#a8614a'],rejilla:'#f1ede2',seto:1.9},reja:{base:[.95,O.liso,'#dcc7a9'],barras:[1.02,2.1,hierro],seto:1.7},
 listones:{base:[.92,O.liso,'#d1b695'],listones:[7,1.1,.143,'#99523a']},mohino:{base:[.47,O.liso,'#b39c80'],listones:[9,.56,.118,'#f1ede2'],seto:1.6},seto:{base:[.92,O.liso,'#e9decb'],barras:[1,1.6,hierro],seto:1.8},
 recorte:{base:[.8,O.liso,'#ece7da'],seto:2.05},'recorte-ocre':{base:[.9,O.liso,'#d9b98a'],seto:2.05},'tapia-lisa':{base:[1.72,O.liso,cal]},
 'malla-verde':{base:[.82,O.liso,'#eeeae0'],barras:[.88,1.44,'#3f5a49'],seto:1.6},'muro-liso':{base:[1.2,O.liso,'#eeeae0'],seto:1.7},
 balaustres:{base:[.85,O.liso,'#e8d9c1'],balaustres:1.45,seto:1.75},ladrillo:{base:[.8,O.plaqueta,'#a85e42'],listones:[6,.95,.159,'#ece6d6'],seto:1.7},'reja-gris':{base:[.8,O.liso,'#e8d9c1'],barras:[.88,1.85,'#6c7d7e'],seto:1.7},'listones-seto':{base:[.8,O.liso,'#e8d9c1'],listones:[6,.95,.159,'#79543f'],seto:1.7}
}
function* cierres({o,quita,plantas,height,small},{at,cierres}){
 let i=0,antes
 for(const [a0,b0,d,lado,estilo] of cierres){
   const e=ESTILOS[estilo];if(!e)continue
   const n=max(1,ceil((b0-a0)/6))
   for(let j=0;j<n;j++){
     if(++i%5===0)yield
     const {q,l}=pieza(at,a0+(b0-a0)*j/n,a0+(b0-a0)*(j+1)/n,d)
     // Desde la acera hasta lo hondo del seto viejo.
     quita(offset(q,lado*.42,0),1.75,l+.24,.13,3.1)
     if(e.base){const [h,tipo,c]=e.base;murete(o,q,l,h,{tipo,c,w:.24,tapa:tipo===O.mamposteria?'#ded2ba':'#f1ebdc',vuelo:.045})}
     if(e.barras){const [y0,y1,c]=e.barras;tubos(o,q,l,y0,y1,c,{barras:small?.22:.13})}
     if(e.tablas){const [y0,y1,c]=e.tablas,m=round(l/.16);for(let k=0;k<m;k++)o.caja(q,O.liso,c,0,((k+.5)/m-.5)*l,(y0+y1)/2,.026,y1-y0,.09,{sin:'b'});for(const y of [y0+.16,y1-.25])o.caja(q,O.liso,c,.03,0,y,.03,.08,l)}
     if(e.listones){const [m,y,p,c]=e.listones;for(let k=0;k<m;k++)o.caja(q,O.madera,c,0,0,y+k*p,.03,p*.8,l,{sin:'b'});for(const z of [-l/2+.05,l/2-.05])o.caja(q,O.metal,'#5b544b',lado*.04,z,y+(m-1)*p/2,.05,m*p+.12,.05)}
     if(e.panel){const [y0,y1,c]=e.panel;o.caja(q,O.chapa,c,0,0,(y0+y1)/2,.08,y1-y0,l);o.caja(q,O.granito,'#bdbab2',0,0,y1+.03,.16,.07,l+.02,{bisel:.012})}
     if(e.rejilla){const c=e.rejilla;for(let k=0;k<5;k++)o.caja(q,O.madera,c,0,0,1.12+k*.2,.03,.05,l,{sin:'b'});const m=round(l/.2);for(let k=0;k<=m;k++)o.caja(q,O.madera,c,.02,(k/m-.5)*l,1.53,.02,.95,.045,{sin:'b'})}
     if(e.balaustres){const m=round(l/(small?.4:.26)),y1=e.balaustres,[H,R]=small?[[.89,1.06,1.38],[.045,.08,.04]]:[[.89,.96,1.07,1.22,1.38],[.055,.045,.077,.038,.052]];for(let k=0;k<m;k++){const z=((k+.5)/m-.5)*l,[x,v]=offset(q,0,z),y=height(q[0],q[1]);o.tubo(H.map(h=>[x,y+h,v]),R,O.liso,'#f5f1e6',small?4:6,false)}o.caja(q,O.granito,'#f3eee0',0,0,y1,.26,.11,l+.02,{bisel:.02})}
     if(e.chapa){o.caja(q,O.chapa,e.chapa,0,0,1.03,.07,1.86,l-.1);for(const z of [-l/2+.05,l/2-.05])o.caja(q,O.metal,'#3c4043',0,z,1.04,.1,2.02,.1)}
     // Machón donde empieza cada paño corrido.
     if(e.base&&antes!==estilo){o.caja(q,O.liso,e.base[1]===O.plaqueta?'#b06a50':cal,0,-l/2,.95,.32,1.96,.32,{bisel:.015});o.caja(q,O.granito,'#e3d9c4',0,-l/2,1.96,.42,.08,.42,{bisel:.02})}
     antes=estilo
     if(e.seto){
       const h=e.seto,c=offset(q,lado*.8,0);o.caja(c,O.seto,'#53682f',0,0,h*.42,.72,h*.84,l,{sin:'b'})
       const m=max(1,round(l/.95));for(let k=0;k<m;k++){const [x,z]=offset(q,lado*(.62+plantas.r()*.3),((k+.5)/m-.5)*l);plantas.lista.push({x,z,y:height(x,z)+h*.45,ancho:.5+plantas.r()*.1,alto:h*.5+plantas.r()*.28})}
     }
   }
 }
}
