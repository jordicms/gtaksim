import {conjunto,hueco,libre} from './obra.js'
import {cal,nogal,persiana,porche,puerta,lama,vidrio,reja,garaje} from './estilo.js'

// CP 1554 a 1562 · urbanización de casas en hilera entre Manuel Sanchis
// Guarner, Dinamarca y Alger. Todas repiten el mismo tipo: cuerpo de dos
// plantas encalado a la tirolesa con un faldón de teja parda, y anejos de una
// planta con terraza, borde de teja y barandilla gris de tubo.
const parda='#c3c8cc',tubo='#9aa4aa',barro='#b9805f'
const tonos=[cal,cal,'#f7f3ea',cal,'#fbf6ec'],maderas=[nogal,nogal,nogal,'#7d5237',nogal,'#efece4']
const doble=(t,c)=>[hueco(t,1.35,'mallorquina',1.15,2.65,c),hueco(t,1.3,'mallorquina',.2,.8,c)]
function modulo(b,id){
 const c=maderas[id*7%maderas.length],tone=tonos[id%tonos.length],open=libre(b,2.3),caras={}
 if(b.levels===1){
   // La puerta va en el lado corto y las mallorquinas en el largo.
   const short=open.filter(f=>f.l<4)[0],[long,...rest]=open.filter(f=>f!==short)
   if(short)caras[short.i]={ground:[puerta(.5,1,c,'cerrada',2.3)],shades:[[.5,Math.min(1.9,short.l-.4),.85,barro,0,0]]}
   if(long)caras[long.i]=l=>({ground:l>5?[...doble(.3,c),...doble(.72,c)]:doble(.5,c)})
   for(const f of rest)caras[f.i]={ground:[lama(.5,1.1,1,2.2,c)]}
   return {tone,caras,hueco:undefined,bajo:undefined,cap:['barras',2,.85,tubo],ledges:undefined}
 }
 for(const f of open)caras[f.i]=l=>({ground:[...doble(.28,c),lama(.72,1.2,.9,2.2,c)]})
 const side=b.faces.filter(f=>f.l>4).sort((a,z)=>'SEON'.indexOf(a.side)-'SEON'.indexOf(z.side))[0]
 return {tone,caras,hueco:[1.15,'mallorquina',.9,2.2,c],bajo:[1.2,'mallorquina',.8,2.2,c],plain:false,eave:.35,techo:side&&['una',side.side,1.15,.4,id%6?parda:'#b9bab8'],
   ...(id%5===0?{flues:undefined}:{})}
}
const hilera=(cp,o)=>conjunto(cp,'F'+cp,{trim:cal,plain:true,roofTone:parda,paso:2.7,...o},modulo)
export const hileras=[1554,1555,1556,1557,1558,1559,1560,1561,1562].flatMap(cp=>hilera(cp))

// CP 1545 · chalés de color crema con teja y aleros anchos, de una y dos
// plantas, detrás del muro de bloque de Manuel Sanchis Guarner.
const arcilla='#d58a5e',cremas=['#f0dfc0','#efe2cc','#ecd6b0','#f3e8d4']
const chales=conjunto(1545,'F1545',{trim:'#f6efe0',plain:false,teja:true,eave:.55,roofTone:arcilla,paso:3.6,hueco:[1.3,'mallorquina',.9,2.2,'#7a4e38'],bajo:[1.5,'media',.8,2.2,'#ffffff',cal]},(b,id)=>{
 const tone=cremas[Math.floor(id/6)%4],open=libre(b,3.2),caras={}
 if(b.levels===1&&open[0])caras[open[0].i]=l=>l>4?{loggias:[porche(l,0,1.8,[[.3,1.8,.06,2.35,'galeria'],[.75,1,.06,2.3,'portal','#7a4e38']],{n:l>7?4:3,post:.26,inside:tone,lining:cal,guard:0})]}:{ground:[vidrio(.5,1.8,.06,2.35)]}
 if(b.levels===2&&open[0])caras[open[0].i]=l=>({rails:l>4?[[.3,Math.min(2.6,l*.4),.8,'barras','#4a3a30',1,1]]:undefined,upper:l>4?[vidrio(.3,1.6,.06,2.3),lama(.75,1.2,.9,2.2,'#7a4e38')]:[lama(.5,1.2,.9,2.2,'#7a4e38')]})
 return {tone,caras}
})
// CP 1547 y 1607 · pareadas blancas con paños de ladrillo, balcón metido
// entre pilares y teja a dos aguas.
const rojo='#a8573c',claro='#c08a63'
const pareada=(l,k,c,n=1)=>({ground:[garaje(.16,Math.min(2.4,l*.24),cal),puerta(.5,1,'#4a3a30','portal'),persiana(.82,1.5,.8,2.2)],
 upper:[persiana(.42,1.2),persiana(.58,1.2)],strips:[[.2,l*.3,c,'ladrillo',0,2],[.82,l*.3,c,'ladrillo',0,2]],
 rails:[[.2,l*.28,.7,'barras','#3a3431',1,1],[.82,l*.28,.7,'barras','#3a3431',1,1]],rows:[[persiana(.2,1.7,.06,2.3),persiana(.42,1),persiana(.6,1),persiana(.82,1.7,.06,2.3)]]})
const guarner=[...conjunto(1547,'F1547',{tone:cal,trim:cal,plain:false,teja:true,eave:.45,roofTone:arcilla,hueco:[1.2,'persiana',.9,2.2,'#fbfaf5'],paso:3.2},(b,id)=>({
  caras:{N:l=>pareada(l,id,claro)},techo:['cuatro','N',1.6,.45,arcilla]})),
 ...conjunto(1607,'F1607',{tone:cal,trim:cal,plain:false,teja:true,eave:.4,roofTone:arcilla,hueco:[1.2,'persiana',.9,2.2,'#fbfaf5'],paso:3},(b,id)=>{
  const front=libre(b,3,'N')[0],back=libre(b,3,'S')[0],caras={}
  if(front)caras[front.i]=l=>({strips:[[.12,.9,rojo,'ladrillo',0,2],[.88,.9,rojo,'ladrillo',0,2]],ground:[puerta(.3,1,'#3a3431','portal'),persiana(.68,1.3,.8,2.2)],
    rows:[[persiana(.3,1.4,.06,2.3),persiana(.7,1.2)]],rails:[[.34,l*.5,.6,'barras','#3a3431',1,1]]})
  if(back)caras[back.i]=l=>({ground:[vidrio(.35,2,.06,2.3),vidrio(.78,1.1)],rows:[[persiana(.3,1.6,.06,2.3),persiana(.75,1.2)]],rails:[[.3,l*.5,.8,'barras','#3a3431',1,1]],strips:[[.96,.5,rojo,'ladrillo',0,2]]})
  return {caras,...(b.p.length&&libre(b,8).length?{techo:undefined}:{})}
 })]
export const alzadosAdosados=[...hileras,...chales,...guarner]
