import {finca,marquesina,vanos,lotes} from './taller.js'
// Casilla -3,4 · Hileras de adosados y el bloque de Vila-real 16D.
const F='Catastro, foto de fachada de abril y mayo de 2017'

// Vila-real 16 a 26: siete casas blancas. Bajo con celosía de ranuras y
// tejadillo, y dos terrazas corridas de baranda verde.
const VERDE='#2f6f57',OSCURO='#33423c'
const casa=(cp,{hierro=VERDE,hoja='nogal',b='D.95 L2.6#blanco',extra}={})=>finca(cp,F,{tone:'#f4f2ea',trim:'#e6e1d3',azotea:'#b9795c',v:'#7a4d33',hoja,puerta:hoja,d:'#efeee8',baranda:'barras',hierro,bw:2.2,vuelo:.12,
 teja:'ridge',caida:.12,alero:.2,barro:'#b5a48f',hilera:180,aire:.6,...extra,
 lados:{
  s:(r,v)=>r.length<2?{b:'',a:''}:v.levels===1?{b,extra:{eave:.36,teja:true}}:v.levels===2?{b:'',a:vanos('Q',r,5,.12),extra:{rails:[[.5,r.length-.12,.1,'barras',hierro,1,1]]}}:{b:'',a:['',vanos('H',r,3.4,1.4)]},
  n:{b:'~V1.1x1 P.95',a:'~V1.2 V.8x.9'},e:(r,v)=>({b:'',a:v.levels>2?'':''}),o:{b:'',a:''}}, 
 vol:Object.fromEntries((lotes.get(cp)??[]).filter(v=>v.levels===2).map(v=>[v.bu,{teja:undefined,azotea:'#b9795c',remate:['barras',.95,2,hierro]}]))})
casa(5164,{b:'D.95 R2.2#blanco'})
casa(5165,{b:'P.95#8a5a3a L1.4#blanco V1.4#7a4d33'})
casa(5166,{b:'P.95#aeb3b0 L1.1#blanco R1.6#negro'})
casa(5167,{hierro:OSCURO,b:'P.95#8a5a3a R2.2#d9c9a0'})
casa(5168,{hierro:OSCURO,b:'N.95 R2.6#blanco'})
casa(5169,{hierro:OSCURO,b:'P.95#blanco L3#blanco'})
finca(5170,F,{tone:'#f1f0ea',trim:'#e4e1d6',teja:'hip',caida:.12,barro:'#c98d6a',lados:{n:{b:'R1.4#gris',a:''},s:{b:'V1.2#blanco',a:''},o:{b:'R1.3#gris',a:''},e:{b:'',a:''}}})
// Centro de transformación con puertas grises de rejilla
finca(5171,F,{tone:'#f1f0ea',trim:'#e4e1d6',azotea:'#b8b3a8',lados:{s:{b:'P1.6#8f9593 _2',a:'L1#8f9593'},o:{b:'P1#blanco',a:''},n:{b:''},e:{b:'',a:''}}})

// Vila-real 16D: bloque tostado con mallorquinas blancas
finca(5163,F,{tone:'#c79a6c',trim:'#b98c60',azotea:'#a9835e',liso:true,v:'blanco',hoja:'mallorquina',baranda:'mate',hierro:'#f4f2ea',puerta:'mallorquina',bw:2.4,
 lados:{n:{b:'~V1.1 V.7x.9',a:'~V1.1 V.7x.9'},s:{b:'~V1.1 P1.1#blanco V.7x.9',a:'~V1.1 V.7x.9'},o:{b:'V1 V1 V1',a:'V1 V.8x1.1 V1'},e:r=>({b:'~N3',a:vanos('B',r,5)})},
 vol:Object.fromEntries([18040,18041,18042].map(b=>[b,{lados:{n:'',s:'P.9#gris',e:'',o:''}}]))})

// Cervantes 23: tres plantas, casas alternas en crema y amarillo con terraza
// corrida en la primera, petos de obra y barandas blancas.
const alternas=r=>{const n=Math.round(r.length/5.9);return Array.from({length:n>>1},(_,i)=>[(2*i+1.5)/n,r.length/n,'#f5ecc9'])}
const fila=(r,v)=>r.length<9?{b:'',a:r.length>3?'V1.1#blanco':''}:
 v.levels>2?{b:'',a:['','~V1.4#blanco H1.1#blanco'],extra:{strips:alternas(r)}}:
 {b:'~P1#blanco R1.9#blanco',a:'~V1.9#4b5a57 Q1.6#blanco',extra:{strips:alternas(r)}}
finca(5172,F,{tone:'#ecc877',trim:'blanco',marco:'blanco',azotea:'#b9795c',baranda:'balaustre',hierro:'blanco',hoja:'persiana',teja:'ridge',caida:.13,alero:.3,barro:'#c69a74',tejas:[18073,18076],aire:.9,bw:1.2,vuelo:.4,
 lados:{n:fila,s:fila,e:fila,o:fila},salta:[18065,18066],
 vol:{...Object.fromEntries([18071,18072,18074,18075].map(b=>[b,{teja:undefined,remate:['barras',.9,2,'blanco']}])),
  ...Object.fromEntries([18067,18068,18069,18070].map(b=>[b,{tone:'#f3ead0',teja:'hip',tejas:[18067,18068,18069,18070],lados:{o:{b:'P1.1#gris'},n:{b:''},s:{b:''},e:{b:'v.6'}}}]))}})
marquesina(5172,F,[18065,18066],{losa:'#8d8a80',poste:'#5d625f'})

// Jaume I 194-196 y Cervantes 25: la misma promoción, crema con teja, terraza
// ondulada sobre el porche y baranda de tubos.
const ola=(r,v)=>v.levels>1?r.length<2.2?{b:'',a:''}:r.from||r.c==='t'?{b:'',a:'~H1.9 V1.1'}:{b:'~V1.2 D.9',a:'~V1.2 V.7x.9'}:
 r.length<1.6?{b:''}:{b:'~N1.35',aire:.3,extra:{cap:['barras',Math.max(2,Math.round(r.length/1.6)),.95,r.hierro]}}
const promo=(cp,hierro,rumbos,s={})=>finca(cp,F,{tone:'#eadfc6',trim:'#f1e9d5',azotea:'#c9b592',teja:'ridge',caida:.2,alero:.22,barro:'#c4a183',v:'#5f7387',hoja:'media',baranda:'barras',hierro,
 lados:Object.fromEntries('neso'.split('').map(k=>[k,(r,v)=>ola({...r,hierro},v)])),
 vol:Object.fromEntries(lotes.get(cp).map(v=>{const h=rumbos.find(([l,t,r,b])=>v.ring[0][0]>l&&v.ring[0][0]<r&&v.ring[0][1]>t&&v.ring[0][1]<b)
  return [v.bu,v.levels>1?{hilera:h?.[4]??85}:{teja:undefined}]})),...s})
const N=[[-469,810,-444,834,0]]
promo(4995,'#7d8c99',N)
promo(5002,'#4a4d4f',[])

// Jaume I 200: dúplex mostaza con molduras blancas y cubierta plana
finca(5000,F,{tone:'#c88a34',trim:'blanco',marco:'blanco',azotea:'#b9674b',zocalo:['#f4f2ea',.35],remate:['ático',.5,undefined,'#c88a34'],v:'blanco',hoja:'persiana',d:'#d9dad8',
 lados:Object.fromEntries('neso'.split('').map(k=>[k,(r,v)=>r.length<2.4?{b:'',a:''}:v.levels>1?{b:r.length>5?'P1.1#blanco V2':'V1.6',a:r.length>5?'V1.5x.8 V1.7x.9':'V1.4x.8'}:{b:r.length>4?'S2.6#blanco P.9#blanco':'S2.4#blanco'}]))})
