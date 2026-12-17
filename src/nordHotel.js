import {TorusGeometry} from 'three'
import {kit,ivory,white,ink,wood,green,light,clay} from './hotelGardens.js'
import {nordSites as sites} from './nord.js'
import {offset} from './ratlla.js'
const pale='#f5ecd9',blue='#22538a',aquamarine='#3a94a5',ochre='#bf976e',rose='#cb568d'
const cream='#f1d7b6',iron='#42524a',half=Math.PI/2

function mast(k,i){
 const {t,b,o}=k
 const colors=[
   ['#f5da36','#dc4846','#f5da36'],['#dc4846','#f2ca26','#dc4846'],
   [blue,blue,blue],['#f5da36','#df5f47','#f5da36'],[white,white,aquamarine]
 ][i]
 t(white,0,0,3.376,.043,6.753,.052)
 o('#d9b677',0,0,6.772,.081,.099,.085)
 for(let j=0;j<3;j++)for(let u=0;u<8;u++){
   const a=(u+.5)*.212,z=Math.sin(a*4.066+i*.65)*.136
   b(colors[j],a,z,6.542-j*.35-a*.059,.251,.356,.049,-Math.cos(a*4.066+i*.65)*.521,0,-.061)
 }
 if(i===2)for(let j=0;j<12;j++){
   const a=j*Math.PI/6,x=.868+.329*Math.sin(a),z=Math.sin(x*4.066+i*.65)*.136
   o('#ffd739',x,z+.029,6.151+.34*Math.cos(a),.044,.053,.044)
 }
}
// One low-poly tyre, instanced at the hotel, pool and bike rental.
const tyre=new TorusGeometry(.312,.028,5,20)
export function bikeRack(k){
 const {b,t,o,instance}=k
 for(let j=0;j<3;j++){
   const u=(j-1)*.774,c=[blue,'#b63939',ink][j]
   for(const z of [-.516,.516]){
     instance(tyre,ink,u,z,.385,1,1,1,half)
     for(let q=0;q<7;q++)b('#afb5ac',u,z,.385,.013,.599,.013,0,q*Math.PI/7)
     t(ink,u,z,.385,.049,.112,.049,0,0,half)
   }
   b(c,u,0,.441,.049,.083,.933)
   b(c,u,-.259,.627,.064,.651,.047,0,.687)
   b(c,u,.078,.678,.062,.574,.042,0,-.68)
   b(c,u,.489,.677,.058,.69,.059,0,-.084)
   b(c,u,.122,.844,.041,.046,.75)
   b(ink,u,.464,1.035,.584,.054,.064)
   o(ink,u,-.163,.949,.131,.071,.204)
 }
}
function entrance(view){
 const k=kit(view,sites.camping),{b,t,sign,o}=k
 const navy='#266398'
 for(const s of [-1,1]){
   b(white,s*5.055,0,2.44,1.087,5.373,1.239)
   b(blue,s*5.056,0,.494,1.107,1.101,1.288)
   b(pale,s*5.055,0,4.212,1.261,.211,1.435)
   for(let j=0;j<4;j++)b(white,s*(5.2-.113*j),-.026,4.354+j*.283,1.428,.337,1.319)
   b(white,s*5.061,0,5.799,1.381,.39,1.488)
   o(pale,s*5.061,0,6.216,.223,.334,.228)
   // Dos palmeras en azul a cada lado del nombre.
   for(const a of [-1,1]){
     const x=5.041*s+.14*a,h=a<0?.505:.62
     b(navy,x,.642,3.415,.071,h,.051,0,0,-a*.278)
     for(let i=-2;i<=2;i++)o(navy,x+.131*Math.sin(i*.731),.681,3.665+.109*Math.cos(i*.816),.051,.174,.039,0,0,-i*.828)
   }
   for(let i=0;i<5;i++)b(i%2?navy:aquamarine,s*5.051,.684,2.667+i*.074,.836,.033,.036,0,0,.051*(i-2))
 }
 const height=x=>6.854-.0674*x*x
 for(let j=0;j<31;j++){
   const x=(j-15)*.303,y=height(x),a=Math.atan(-.1348*x)
   b(white,x,0,y,.404,1.51,1.086,0,0,a)
   b(navy,x,0,y+.794,.413,.109,1.207,0,0,a)
   b(aquamarine,x,0,y-.769,.382,.097,1.134,0,0,a)
 }
 sign('CAMPING',0,.589,7.143,3.526,.472,white,blue)
 sign('AZAHAR',0,.619,6.494,4.79,.713,white,navy)
 sign('BENICÀSSIM',0,-.579,6.917,4.866,.703,white,navy,Math.PI)
 for(let i=0;i<5;i++)mast(kit(view,offset(sites.camping,4.483,-3.3-i*2.159)),i)
 for(let j=0;j<3;j++){
   const a=kit(view,offset(sites.camping,-2.116,5.301-j*2.186))
   a.floor('#efefe4',0,0,.112,1.369,.089)
 }
 const pool=kit(view,offset(sites.camping,16.477,-81.407))
 for(let i=0;i<5;i++)pool.b(ivory,.843+i*.164,-.557,.067*i+.098,.417,.218+i*.097,2.279,-.347)
 for(const z of [-1.62,.572])pool.b(white,1.234,z,1.047,2.284,.07,.07,-.347,0,.221)
}
export function campGround(view){
 entrance(view)
 const {b,sign,t,o,floor}=kit(view,sites.azahar)
 floor('#c48058',-1.947,.549,15.804,1.179,.047)
 sign('RECEPCIÓN',1.117,1.548,3.014,3.724,.521,'#38645b',white)
 bikeRack(kit(view,offset(sites.azahar,-8.431,.324)))
 for(let j=0;j<5;j++)b(j%2?cream:white,0,-1.685,3.492+j*.102,12.873-.393*j,.109,5.541-.356*j)
 b(clay,0,-1.766,3.938,13.292,.257,5.927)
 for(const x of [-4.791,4.738]){
   t('#b96143',x,.535,.33,.348,.711,.47)
   o(green,x,.616,.989,.479,.561,.462)
 }
 const k=kit(view,sites.barAzahar)
 k.floor('#ce8d62',1.662,2.859,23.48,5.971,.06,'#d99b6f')
 k.floor('#c9875b',-3.148,7.252,3.944,3.233,.043)
 for(const [x,w] of [[-7.582,4.732],[6.281,14.479]]){
   const n=Math.ceil(w/.327)
   for(let j=0;j<n;j++){
     const u=x+w*((j+.5)/n-.5)
     k.t(white,u,5.8,.661,.119,.349,.052)
     k.t(ivory,u,5.8,.928,.075,.216,.122)
   }
   k.b(pale,x,5.81,1.098,w,.139,.302)
 }
 for(const x of [-5.205,-1.011]){
   k.b(white,x,5.748,1.371,.451,2.798,.536)
   k.b(cream,x,5.748,2.501,.573,.174,.631)
   k.b(iron,x,5.721,3.34,.413,.088,.411)
   k.b('#ffe4a1',x,5.743,3.118,.331,.422,.352)
 }
 for(let j=0;j<23;j++){
   const a=(j+.5)*Math.PI/23
   k.b(white,-3.104+2.106*Math.cos(a),5.752,2.435+1.655*Math.sin(a),.458,.347,.554,0,0,-Math.atan2(1.655*Math.cos(a),2.106*Math.sin(a)))
 }
 k.sign('AZAHAR',-3.104,6.065,3.991,2.216,.516,blue,ivory)
 k.sign('BAR',-1.004,6.061,2.114,.695,.392,blue,white)
 for(let j=0;j<6;j++){
   const x=-8.99+j*4.168
   k.b('#b58762',x,.062,3.473,4.142,.159,1.115,0,.099)
 }
}

export function viaduct(view){
 const {b,t,o,sign,seto,floor}=kit(view,sites.via)
 const acero='#6a7561',musgo='#4b5a40',sillar='#cebc9b'
 // El ramal de la carretera y el giro al Voramar quedan por debajo.
 // Ambas vigas se apoyan a la misma cota aunque cambie la rasante.
 b('#97917e',0,0,5.578,27.038,.311,5.221)
 for(const s of [-1,1]){
   const x=13.046*s
   b('#a28f79',x,0,2.573,2.703,5.992,5.419)
   b(sillar,x,0,5.383,3.015,.567,5.746)
   b('#ad9b7c',x,0,.276,3.03,1.526,5.583)
   b('#aa987f',19.778*s,.273,2.42,10.937,5.854,5.757)
   b('#cdbfa3',19.778*s,.273,5.451,11.071,.597,5.791)
   for(let j=0;j<11;j++){
     const y=.412+j*.443
     for(let i=0;i<5;i++){
       const z=-2.039+i*1.005-(j%2?.162:-.162)
       b((j+i)%3?sillar:'#c1ac89',11.684*s,z,y,.089,.415,.977)
     }
     for(const side of [-1,1])for(let i=0;i<14;i++){
       const u=(12.178+i*.947-(j%2?.226:0))*s
       b((i+j)%3?'#bdad90':sillar,u,(i<3?2.728:2.908)*side+(i<3?0:.274),y,.919,.421,.078)
     }
   }
   for(const side of [-1,1]){
     const z=side*2.569
     b(sillar,s*19.236,z,6.109,12.133,.737,.362)
     b('#dfd1b3',s*19.236,z,6.498,12.344,.116,.449)
   }
   const z=s*2.446
   b(acero,0,z,5.751,27.683,1.031,.118)
   for(const y of [5.201,6.282])b(musgo,0,z,y,27.78,.107,.342)
   for(let j=-10;j<=10;j++){
     const u=j*1.346
     b(acero,u,z+s*.082,5.733,.103,1.091,.191)
     for(const y of [5.449,5.997])o('#96a091',u,z+s*.191,y,.048,.045,.054)
   }
   for(let j=-41;j<=41;j++)t(acero,j*.329,z,6.565,.026,.713,.026)
   b(musgo,0,z,6.951,27.167,.092,.127)
   b(acero,0,z,6.492,27.171,.043,.069)
 }
 for(let i=0;i<3;i++){
   for(const s of [-1,1]){
     const x=s*(25.294+i*.941),y=4.131-1.446*i
     b('#bdad8e',x,0,y*.5,.983,y,5.318)
     for(const z of [-1.76,1.74])seto(green,x,z,y-.266,1.933,1.419,2.017)
   }
 }
 // Franja de sombra bajo el antiguo tablero ferroviario.
 floor('#646562',0,0,8.059,4.818,.044)
 sign('VIA VERDA',-12.946,2.857,3.708,2.433,.55,musgo,pale)
}

function climbing(k,x,z,y,w){
 const {o,t,seto}=k
 for(let j=0;j<w*3.79;j++){
   const h=Math.sin(j*.72)*.32,u=x-w*.5+j*.264,a=j*2.431
   seto(j%3?green:light,u,z+.253*Math.sin(a),y+h,.681,.936,.629)
   for(let i=0;i<3;i++)o(i%2?rose:'#ba2960',u+.177*Math.cos(a+i),z+.233+i*.097,y+h+.207*Math.sin(j+i*2),.156,.158,.118)
 }
}
export function spa(view){
 const k=kit(view,sites.entrada)
 const {b,t,o,sign,floor}=k
 const piedra='#ba9880',pardo='#b08870',verde='#23554e'
 floor('#ceb99d',5.495,-8.139,4.712,7.618,.049)
 floor('#dbb899',2.45,5.757,7.191,4.075,.055)
 floor('#dbc9aa',-4.414,-22.818,15.331,24.423,.04,'#dec7a3')
 for(let j=0;j<8;j++){
   const x=3.571+.548*j
   b('#b18f75',x,-6.431,.093,.474,.094,2.173)
 }
 for(const x of [3.458,7.832]){
   b(piedra,x,-5.844,1.346,.738,2.789,.828)
   b(ivory,x,-5.844,2.704,.837,.191,.913)
   b(ink,x,-5.844,2.892,.493,.246,.515)
   o('#efe4cf',x,-5.834,3.218,.198,.33,.198)
   for(let j=0;j<15;j++){
     t('#3c4242',x,-5.957-j*.249,1.141,.036,2.296,.036)
     o(ink,x,-5.957-j*.249,2.321,.063,.151,.062)
   }
 }
 b('#8d715b',.276,-5.683,.934,5.564,2.036,.711)
 for(let row=0;row<7;row++)for(let j=0;j<11;j++){
   const x=-2.117+j*.497-row%2*.105
   b((j*11+row)%3?piedra:'#c5aa93',x,-5.293,.163+row*.268,.478,.258,.153)
 }
 b(pale,.268,-5.683,1.973,5.745,.182,.871)
 sign('PALASIET',.279,-5.168,1.091,4.317,.799,piedra,verde)
 sign('THALASSO CLINIC & HOTEL',.279,-5.165,.543,3.83,.288,piedra,verde)
 b(verde,8.976,-5.088,1.33,1.315,1.948,.268)
 for(let j=0;j<4;j++)b(j%2?ivory:cream,8.973,-4.922,.737+j*.372,1.052,.32,.073)
 sign('PALASIET',8.95,-4.881,2.081,1.143,.291,verde,white)
 climbing(k,-4.795,-5.503,2.29,5.216)
 climbing(k,10.883,-5.686,2.511,4.521)
 climbing(k,-30.188,-5.549,2.366,9.561)
 for(let j=0;j<12;j++){
   const x=-4.042-4.416*j,z=4.032+Math.max(0,33+x)*.008
   b(pardo,x,z-.104,1.939,4.48,3.969,.249,.007)
   b(white,x,z-.275,2.063,2.258,1.456,.172,.007)
   b('#765f4f',x,z-.368,2.061,1.997,1.263,.084,.007)
   for(let i=0;i<12;i++)b(i%2?cream:'#d4b28e',x,z-.436,1.501+.098*i,1.948,.084,.066,.007)
   b(pale,x,z-.105,3.902,4.491,.16,.431,.007)
 }
 for(let i=0;i<9;i++){
   const x=4.591+i*.481
   b('#8b573e',x,8.101-(x-6.657)*.14,.985,.096,2.165,.16,.141)
 }
 const lobby=kit(view,sites.hotel)
 lobby.floor('#dec7a1',4.548,5.922,17.521,11.215,.051,'#dbbf9c')
 lobby.floor('#dec7a1',11.833,7.022,24.816,7.11,.051,'#e1c9a9')
 lobby.b(white,0,1.441,3.057,6.067,.257,3.532)
 for(const x of [-2.594,2.612]){
   lobby.b(ivory,x,3,1.88,.162,2.241,.163)
   lobby.b(verde,x,1.423,3.285,.124,.21,3.449)
 }
 lobby.sign('PALASIET',0,3.324,3.071,5.921,.485,ivory,verde)
 for(let j=0;j<4;j++){
   const x=5.571+j*4.181
   lobby.t('#b37658',x,2.743,.416,.45,.856,.588)
   lobby.seto(green,x,2.743,.952,1.373,1.761,1.431)
 }
 const restaurant=kit(view,sites.natural)
 restaurant.floor('#e3d1b2',0,3.096,19.536,6.349,.05,'#ecd9b4')
 restaurant.floor('#d2b798',0,9.507,3.776,6.819,.033)
 restaurant.sign('N A T U R A L',0,1.511,3.171,6.716,.674,pale,verde)
 for(const x of [-5.457,5.816]){
   for(let i=0;i<12;i++){
     restaurant.seto(green,x-3.368+.611*i,5.342,.547,.714,.473,.585)
     restaurant.o('#f7ecd9',x-3.368+i*.611,5.551,.796,.096,.088,.086)
   }
 }
 const clinic=kit(view,sites.clinica)
 clinic.floor('#e4d8c0',0,3.53,18.384,7.218,.051,'#ddc6a9')
 clinic.floor('#d8b792',0,9.455,3.114,4.955,.054)
 for(let j=0;j<6;j++){
   const x=-5.515+j*2.212
   clinic.b(piedra,x,.293,3.426,2.198,.271,.816)
 }
 const club=kit(view,sites.club)
 club.floor('#ceb39b',0,2.041,5.125,4.319,.069,'#bf9c8b')
 club.b(pale,0,.19,3.623,5.422,.183,.637)
 for(const x of [-2.217,2.219])club.b(pardo,x,.128,1.753,.192,3.461,.323)
}
