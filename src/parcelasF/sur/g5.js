import {villa,hilera,lados,por,rumbo,F,E} from './taller.js'
// Grupo 5 · casilla 1,22: las hileras de Manuel de Falla, Sarasate y Turina.
const BLANCO='#f7f5ef',PARDO='#6b4430',NEGRO='#3b3a38',NARANJA='#cf9068',TOSTADO='#a88a78'
const de=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i)
// El cuerpo bajo de la entrada, de medio metro a metro y medio de fondo: puerta
// y ventana hacia la calle. `lado` es el rumbo de la calle.
const entrada=(cp,lado,max=6)=>Object.fromEntries(por(cp,v=>v.levels===1&&v.area<max).map(b=>[b,{teja:undefined,azotea:undefined,lados:lados(r=>rumbo(r.mira)===lado&&r.length>2.4?{b:'P.9 R1.2'}:{b:''})}]))
const casa=r=>r.length>5.6?{b:'R1.1 R1.1',a:'V1.1 V1.1'}:r.length>2.4?{b:'R1.1',a:'V1.1'}:{b:'',a:''}

// ── Manuel de Falla, lado norte: cubos de color con la barandilla de barras
// en la azotea, balcón corrido y visera de teja sobre la entrada.
const falla={3211:'#efe0a8',3212:'#dfa78c',3213:BLANCO,3214:'#eac193',3215:'#8a4640',3216:'#ecdfbc',3217:'#e3c78c',3218:'#8a4640',3219:'#d9b06a',
 3220:BLANCO,3221:'#cf8f7c',3222:'#f3ebd6',3223:'#ecc4a2',3224:'#e5ae82',3225:'#e5ae82'}
for(const [cp,tone]of Object.entries(falla)){
 const c=+cp
 villa(c,F,{tone,trim:tone,azotea:'#c9b8a2',franja:undefined,liso:true,puerta:'s',v:c===3213?'blanco':PARDO,hoja:'mallorquina',hierro:c===3213||c===3220?'blanco':NEGRO,lados:lados(casa),
   vol:{...entrada(c,'s'),...Object.fromEntries(por(c,v=>v.levels===2&&v.area>10&&v.area<22).map(b=>[b,{lados:lados(casa)}]))}})
}
// Bloque de la esquina del Serradal, de tejado a dos aguas y losas rojas.
villa(3210,F,{tone:'#dfb482',trim:'#a5483c',franja:'#a5483c',teja:'ridge',tejas:[7597,7598],barro:NARANJA,v:PARDO,hoja:'persiana',hierro:NEGRO,
 lados:lados(r=>r.length>7?{b:'~P1 R1.3',a:'~B1.8 V1.1'}:r.length>2.4?{b:'R1.1',a:'V1.1'}:{b:'',a:''})})

// ── Manuel de Falla, lado sur. El Catastro no tiene foto de estas casas: la forma
// es la medida y los colores salen de la ortofoto y de la casa 3243.
// Nueve casas de una planta, escalonadas, con la terraza delante.
hilera(de(3229,3237),E,{tone:'#f1e6cf',trim:BLANCO,teja:'ridge',caida:.18,barro:TOSTADO,v:PARDO,hoja:'persiana',puerta:'n',
 lados:lados(r=>r.length>5?{b:'P1 R1.3 R1.1'}:r.length>2.4?{b:'R1.2'}:{b:''})},
 Object.fromEntries(de(3229,3237).map(cp=>[cp,{vol:Object.fromEntries(por(cp,v=>v.area>14&&v.area<18||v.bu===7646).map(b=>[b,{teja:undefined,azotea:'#cbb09a',lados:lados(r=>r.length>2.4?{b:'R1.2'}:{b:''})}]))}])))
// Nueve casas de dos plantas con la torre de la escalera.
const escalera=cp=>Object.fromEntries(por(cp,v=>v.levels===2&&v.area>=7&&v.area<21).map(b=>[b,{lados:lados(r=>r.length>2.4?{b:'V.7x1.6',a:'V.7x1.6'}:{b:'',a:''})}]))
hilera(de(3238,3246),E,{tone:'#e6cfa0',trim:BLANCO,azotea:'#cbb09a',v:'blanco',hoja:'persiana',hierro:'blanco',lados:lados(casa)},
 Object.fromEntries(de(3238,3246).map(cp=>[cp,{vol:{...escalera(cp),...entrada(cp,'n')},...(cp===3243?{tone:BLANCO,trim:BLANCO}:{})}])))

// ── Joaquim Turina. Las hileras 3306 a 3321 (porchRows.js) y 3323 a 3338
// (patioRows.js) ya tenían su diseño. En la primera solo se hacen los cierres.
// Pareadas blancas de contraventana parda, al norte de Turina.
hilera(de(3349,3356),F,{tone:BLANCO,trim:BLANCO,teja:'ridge',caida:.22,barro:NARANJA,v:PARDO,hoja:'persiana',hierro:'blanco',puerta:'s',lados:lados(casa)},Object.fromEntries(de(3349,3356).map(cp=>[cp,{vol:entrada(cp,'s',9)}])))
// La casa grande de la galería de arcos.
villa(3347,F,{tone:BLANCO,trim:BLANCO,teja:'hip',barro:TOSTADO,puerta:'s',v:PARDO,hoja:'mallorquina',hierro:NEGRO,alta:'V1.2 V1.2',
 vol:{7908:{teja:undefined,azotea:'#cbb09a',lados:lados(r=>r.length>4?{b:'~A2#475057'}:{b:''})}}})
