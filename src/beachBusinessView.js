import {box,seto,tube,ball} from './art.js'
import {offset} from './ratlla.js'
import {counters} from './shopStands.js'

const white='#fbfaf3',iron='#42403c',sky='#245489',bronze='#764638'
const navy='#253556',cream='#ead4ba',aqua='#427576',green='#508049',sand='#d6b98a',lime='#9baf50'
const half=Math.PI/2

function decking({plan:{stops},height,batch}){
 for(const [j,{q:[x,z,a],w,l,top,slope}] of stops.deck.entries()){
   const h=Math.max(.24,top-height(x,z)+.13)
   batch.add(box,j===0?'#d8c6ae':j<=10?'#d9cdbf':j===11?'#d8d0c0':j===12?'#b98e62':'#bc9c78',x,top-h/2,z,w,h,l,a,0,Math.atan(slope))
   if(j===0||j>10){
     const n=Math.floor(w/(j===0||j===13?.81:.269))
     for(let i=0;i<n;i++){
       const d=(i+.5-n/2)*w/n
       batch.add(box,j===0?'#b9a694':j===11?'#c3b9a7':j===12?'#9a7354':'#a7846f',x+d*Math.cos(a),top+.003+d*slope,z-d*Math.sin(a),.019,.009,l,a)
     }
   }
 }
}
export function terraceTable(v,p,x,z,y,palette){
 const {local}=v
 const [seat,frame,top]=palette
 const b=(...args)=>local(p,box,...args)
 b(top,x,z,y+.784,.848,.087,.838)
 local(p,tube,frame,x,z,y+.416,.052,.708,.052)
 local(p,tube,frame,x,z,y+.094,.304,.083,.304)
 for(const k of [-1,1]){
   const t=z+k*.747
   b(seat,x,t,y+.479,.517,.077,.496)
   for(const side of [-.21,.21]){
     b(frame,x+side,t+k*.206,y+.483,.038,.904,.042)
     b(frame,x+side,t-k*.19,y+.237,.039,.452,.042)
   }
   for(let j=0;j<3;j++)b(seat,x,t+k*.224,y+.711+j*.083,.48,.071,.055)
 }
}
function pizzeria(v){
 const {plan:{stops:{dining:p}},local,letter,plants}=v
 const b=(...args)=>local(p,box,...args)
 for(const k of [-1,1]){
   for(const z of [-4.6,-1.617,1.617,4.6]){
     const x=4.71+2.108*k
     terraceTable(v,p,x,z,.745,[white,white,cream])
     local(p,tube,white,x,z,1.623,.073,.165,.073)
     local(p,ball,lime,x,z,1.788,.124,.116,.135)
   }
   for(let j=0;j<4;j++){
     const x=.59+j*2.844
     b(white,x,6.58*k,2.218,.111,3.126,.115)
     b(white,x,0,3.672,.093,.132,13.284)
   }
   b(white,4.84,6.58*k,3.627,8.94,.188,.18)
   for(let j=0;j<5;j++)b('#faf3e6',4.864,6.43*k-j*k*.157,3.654,8.645,.218,.173)
   for(let i=0;i<9;i++){
     b(white,4.727,k*(.311+i*.73),3.716,9.197,.153,.107)
   }
   b('#e9e3da',5.376,6.632*k,1.094,7.166,.717,.184)
   // The ceramic lanterns at both ends of the white return.
   b(white,9.084,6.402*k,.97,.439,2.04,.522)
   for(let j=0;j<8;j++)b('#cccbb8',9.307,6.4*k,.234+j*.203,.018,.018,.504)
   b(green,9.08,6.4*k,1.926,.51,.171,.57)
   local(p,tube,white,9.086,6.398*k,2.106,.108,.26,.108)
   local(p,ball,white,9.086,6.398*k,2.381,.152,.213,.152)
   local(p,tube,iron,9.086,6.398*k,2.597,.192,.094,.192)
   // Slim sloping handrails keep each of the two stair flights open.
   b('#8c8d89',10.038,6.038*k,1.301,2.012,.059,.054,0,0,-.377)
   for(const i of [9.381,10.782])b('#8d8a81',i,6.038*k,.733-(i-9.4)*.391,.038,1.435,.041)
 }
 b(white,9.068,0,.739,.599,1.491,6.47)
 for(let j=0;j<36;j++)b('#964735',9.091,(j-17.5)*.178,1.909,.037,.953,.039)
 b('#8b4937',9.091,0,2.386,.053,.077,6.418)
 for(let j=-4;j<=4;j++)local(p,plants.Seto,'#83a448',9.07,j*.692,1.558,.695,.287,.61,.387*j)
 b(white,9.098,0,3.641,.163,.189,13.185)
 for(const x of [1.315,7.221])for(const z of [-5.712,-2.61,0,2.61,5.712]){
   local(p,tube,'#dbad78',x,z,3.47,.169,.264,.17)
   local(p,ball,cream,x,z,3.338,.093,.11,.093)
 }
 letter('Pizzería  Arrocería  2000',offset(p,9.516,.19),.957,5.462,.574,half,white,navy)
 letter('Tasca   EL POLLO',offset(p,9.515,.2),.386,4.499,.508,half,white,'#aa4b35')
 letter('TASCA    EL POLLO',offset(p,9.214,-4.88),3.663,3.484,.493,half,white,'#90483e')
 const sign=offset(p,8.954,4.651)
 local(sign,box,white,0,0,4.29,.127,1.172,2.646)
 letter('Pizzería',offset(sign,.083,0),4.576,2.549,.486,half,white,navy)
 letter('2000',offset(sign,.084,0),4.063,2.549,.617,half,white,navy)
}

function columbretes({plan:{stops:{columbretes:p}},local,letter}){
 const b=(...args)=>local(p,box,...args)
 for(const x of [.88,5.06,9.509]){
   for(const k of [-1,1]){
     b(white,x,3.108*k,1.651,.144,3.127,.146)
     b(white,x,2.705*k,2.666,.126,1.056,.111,0,0,-k*.735)
     b(white,x,1.591*k,3.563,.176,.169,3.346,0,k*.246)
   }
   b(white,x,0,3.118,.163,.192,6.22)
   b(white,x,0,3.54,.145,.849,.149)
 }
 for(const k of [-1,1]){
   b(white,5.195,k*3.108,3.147,8.833,.183,.143)
   b(white,5.161,k*1.599,3.571,8.864,.099,3.401,0,k*.24)
   for(const x of [2.41,5.25,8.096]){
     const z=k*1.819
     b('#dbab72',x,z,.862,.809,.073,.796)
     local(p,tube,iron,x,z,.514,.058,.714,.058)
     local(p,tube,iron,x,z,.226,.286,.066,.286)
     for(const side of [-1,1]){
       b('#627664',x+side*.69,z,.61,.493,.075,.481)
       for(const u of [-1,1]){
         b(iron,x+side*.46,z+.21*u,.403,.043,.402,.044)
         b(iron,x+side*.92,z+.21*u,.661,.043,.922,.044)
         b('#5d735f',x+side*.92,z+.098*u,.946,.049,.374,.112)
       }
       b('#5d735f',x+side*.92,z,1.128,.074,.082,.496)
     }
     local(p,tube,bronze,x,z,3.285,.017,.879,.018)
     // Woven pendants in alternating rows of straw and dark cane.
     for(let j=0;j<5;j++){
       const r=.161+j*.057
       local(p,tube,j%2?'#805535':'#b5864d',x,z,2.891-j*.058,r,.056,r)
     }
     local(p,ball,'#ffe9b9',x,z,2.608,.091,.114,.091)
   }
 }
 // La caseta da la espalda al paseo: tablas blancas y zócalo de madera, estimado.
 const [cx,cz,ca]=counters.columbretes,caseta=[cx,cz,half-ca]
 for(const [x,z,w,l] of [[-4.04,0,.07,5.14],[-2,2.54,4.1,.07],[-2,-2.54,4.1,.07]]){
   local(caseta,box,white,x,z,1.96,w,2.9,l)
   local(caseta,box,'#dbab72',x,z,.27,w+.02,.6,l+.02)
   for(const y of [1.1,1.7,2.3,2.9])local(caseta,box,'#cfd6d6',x,z,y,w+.02,.03,l+.02)
 }
 for(const x of [9.603,.788]){
   letter('Columbretes',offset(p,x,0),3.282,4.246,.618,x>5?half:-half,white,sky)
   // La viga tapa la mitad del reverso: por dentro de la terraza lleva su propio rótulo.
   letter('Columbretes',offset(p,x>5?9.415:.974,0),3.282,4.246,.618,x>5?-half:half,white,sky)
 }
}

function estoril({plan:{at,stops:{orange:p}},local,letter,plants,palm}){
 const b=(...args)=>local(p,box,...args)
 // The bridge slopes down to the road above the leafy forecourt.
 for(const k of [-1,1]){
   const z=.157+k*1.748
   for(let j=0;j<=76;j++){
     const x=1.078+.177*j
     b(white,x,z,.866-.023*x,.024,1.121,.036)
   }
   for(const y of [.377,1.423])b(white,7.83,z,y-.18,13.59,.062,.07,0,0,-.023)
 }
 const deck=at(2793.26,-6.199)
 for(let j=-5;j<=5;j++){
   local(deck,box,j%2?'#d9b786':'#ceb094',0,j,.377,.409,.832,1.008)
   local(deck,box,'#b28265',0,j,.827,.439,.081,1.01)
 }
 for(const z of [-5.68,6.874]){
   b('#7b934a',7.9,z,-.139,12.9,.197,7.098,0,0,-.017)
   for(let j=0;j<7;j++)local(p,plants.Seto,j%3?'#74914a':'#567b37',13.37,z-2.85+j,.937,1.02,1.015,1.1,.089*j)
 }
 for(const z of [-11.78,-8.12,8.243]){
   const q=offset(p,8.65,z);palm(q[0],q[1],6.99+Math.cos(z))
 }
 const ad=offset(p,14.297,-3.358)
 local(ad,box,aqua,0,0,1.443,.098,1.636,2.273)
 letter('apartamentos',offset(ad,.061,0),1.972,2.157,.43,half,'#93b7b0','#9b4143')
 letter('ESTORIL',offset(ad,.06,0),1.535,2.159,.545,half,'#93b7b0','#ed6c2f')
 letter('I  y  II',offset(ad,.064,0),1.061,2.169,.475,half,'#93b7b0','#8c3532')
 const q=at(2800.7,-5.7)
 local(q,tube,sky,0,0,1.733,.103,3.456,.104)
 for(const k of [-1,1]){
   local(q,box,sky,0,0,3.371+k*.374,1.588,.727,.178)
   letter('ORANGE',offset(q,0,k*.093),3.372+k*.374,1.516,.572,k>0?0:Math.PI,sky,white)
 }
}
function italian(v){
 const {plan:{stops},local,letter}=v
 const {tartufo:p,sara:s}=stops
 for(const {p:o,w,d,c} of stops.awnings){
   const b=(...args)=>local(o,box,...args)
   const top=o===p?3.075:3.37
   const frames=o===p?5:3
   for(let i=0;i<=frames;i++){
     const z=i*(w-.24)/frames-(w-.24)*.5
     b(white,d*.5,z,top-.24,d,.106,.106,0,0,-.087)
     if(!i||i===frames)b(o===p?iron:bronze,d-.19,z,1.311,.116,2.748,.116)
   }
   b(c,d*.5,0,top-.15,d,.116,w,0,0,-.087)
   b(c,d-.01,0,top-.501,.128,.344,w+.092)
   for(let i=0;i<frames;i++)if(o===p)
     letter('Il Tartufo',offset(o,d+.064,w*(i+.5)/frames-w/2),top-.503,2.14,.322,half,iron,white)
   if(o===s){
     b('#b94756',d,0,3.281,.094,.711,w)
     letter('Sara Tiendas',offset(s,d+.085,1.926),3.278,3.681,.657,half,'#b94756',white)
     letter('Paellas   ·   Pescados   ·   Mariscos',offset(s,d+.087,-1.947),3.428,3.775,.31,half,'#b94756',white)
     letter('Comidas para llevar    ·    Prensa',offset(s,d+.086,-1.947),3.146,3.775,.254,half,'#b94756',white)
     b(iron,d+.136,-.188,2.194,.118,1.691,.823)
     letter('PAELLAS',offset(s,d+.204,-.188),2.869,.847,.278,half,iron,white)
     for(let i=0;i<7;i++){
       local(s,ball,sand,d+.209,-.443,2.621-i*.18,.022,.068,.071)
       b(cream,d+.209,-.105,2.625-i*.18,.036,.035,.339+i%2*.122)
     }
   }
 }
 for(const z of [-5,-2.36,2.36,5]){
   terraceTable(v,p,3.603,z,.096,[white,iron,white])
   // Green-and-white check runner and a pair of white plates.
   for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++)
     local(p,box,(i+j)%2?'#62966c':'#f3edda',3.603+i*.116,z+j*.079,.931,.116,.017,.079)
   for(const k of [-1,1])local(p,tube,white,3.603,z+k*.269,.941,.137,.018,.137)
 }
 const o=stops.portal
 for(let i=0;i<11;i++){
   const h=.14+.083*i
   local(o,box,i%2?'#b07651':'#b87852',3.42-i*.711,0,h*.5-.035,.723,h+.08,5.51)
 }
 for(const k of [-1,1]){
   local(o,seto,'#82a665',0,k*2.844,.881,7.83,1.768,.226)
   local(o,box,white,0,k*2.844,1.79,7.886,.112,.257)
   local(o,tube,bronze,-1.652,k*2.692,2.013,.064,4.027,.064)
   for(const j of [-1,1]){
     local(o,box,bronze,-1.652,k*2.692+j*.245,3.984,.056,.076,.577)
     local(o,ball,white,-1.652,k*2.692+j*.503,4.197,.209,.204,.209)
   }
 }
 for(let i=-8;i<=8;i++)local(o,box,white,3.575+i*.002,i*.315,1.289,.083,2.516,.046)
 for(const y of [.216,2.412])local(o,box,white,3.561,0,y,.11,.086,5.664)
}
function fences({plan:{stops:{panels}},local}){
 for(const {q,l,style} of panels){
   const greenTrim=style==='green',main=greenTrim?white:'#612f38'
   local(q,box,greenTrim?white:'#dbbb99',0,0,.233,.297,.583,l)
   for(const s of [-1,1]){
     local(q,box,greenTrim?white:'#dfc39f',0,(l*.5-.11)*s,.649,.312,1.434,.282)
     local(q,box,greenTrim?'#82a967':'#ab8f66',0,(l*.5-.11)*s,1.393,.354,.065,.336)
   }
   for(const y of [.57,1.272])local(q,box,main,0,0,y,.077,.068,l)
   const n=Math.floor(l/.211)
   for(let j=1;j<n;j++){
     const z=j*l/n-l*.5
     local(q,box,main,.037,z,.738,.036,.347,.032,0,0,-.313)
     local(q,box,main,.039,z,1.092,.036,.412,.032,0,0,.273)
   }
 }
}
export function beachBusinessView(v){
 decking(v)
 pizzeria(v)
 columbretes(v)
 estoril(v)
 italian(v)
 fences(v)
}
