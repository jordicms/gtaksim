import {access as bocaNorte,dropped,lo,hi,crossings as cruces} from '../../survey.js'
import {access as bocaSur,crossSection,crossings,mohinoFrontage} from '../../heliopolis.js'
import {bay,startBassot,endBassot,fences as cierresBassot} from '../../bassot.js'
import {blocks,fences as cierresRatlla,curbAt,cycleAt,inlandCurb,plazaStart} from '../../ratlla.js'
import {betweenRocas} from '../../estates.js'
import {turn,join,crossBike,curb,inlandCurb as bordeCorte,cycle as carrilCorte,verdeHasta,entrance,zebra} from '../../corte.js'

// Sección de Ferrandis Salvador fuera del tramo central: de Z 396,6 a 1045 y de
// Z 2805,5 a la rotonda. Los anchos son los que ya se pisan en el juego. Se han
// comprobado con la ortofoto enderezada del PNOA cada 60 m: se van 0,3 m como mucho.
// Distancias desde el eje, en metros: negativas hacia el pueblo.
export const corte=[152,join],norte=[396.6,1045],sur=[2805.5,4279.4]
const cerca=(l,z,r)=>l.some(v=>Math.abs(v-z)<r)

// Bandas del suelo a la altura z, de dentro afuera. Cada una: tipo, bordes y cota.
//   acera, mar (acera de la playa), botones (paso), rojo, verde y gris (carril), paseo,
//   bordillo, teja (el del carril); canto: cara vertical
function seccionNorte(z){
 const paso=dropped(z),L=[['rojo',3.27,5.5,.019]]
 for(const k of [-1,1]){
   if(k<0&&bocaNorte(z,-1))continue
   if(paso)L.push(['canto',k*5.5,0,.043],['botones',k*5.5,k*6.56,.043],['canto',k*6.56,.043,.121],[k>0?'mar':'acera',k*6.56,k*7.54,.121])
   else L.push(['canto',k*5.5,0,.124],['bordillo',k*5.5,k*5.67,.124],[k>0?'mar':'acera',k*5.67,k*7.54,.121])
 }
 return L
}
// De la rotonda del Torreón a Z 397: los bordes son los de src/corte.js, con el
// aparcamiento a los dos lados y el carril bici solo desde el cruce de la Corte.
function seccionCorte(a,b){
 const z=(a+b)/2,L=[],en=f=>[f(a),f(b)],paso=zebra(z)
 const acera=(f,k,bajo)=>{
   const h=bajo?.046:.128,d=n=>en(t=>f(t)+k*n)
   L.push(['canto',d(0),-.06,h],['bordillo',d(0),d(.18),h])
   // En el vado del 27 la acera baja sin botones.
   if(bajo&&!paso)L.push(['acera',d(.18),d(1.72),h])
   else if(bajo)L.push(['botones',d(.18),d(1.1),h],['acera',d(1.1),d(1.72),h]);else L.push(['acera',d(.18),d(1.72),h])
 }
 if(z<336&&!entrance(z)||z>387)acera(bordeCorte,-1,paso)
 acera(curb,1,paso||Math.abs(z-370)<2)
 if(z>crossBike)L.push([z<verdeHasta?'verde':'rojo',en(t=>carrilCorte(t)-1.15),en(curb),.019])
 return L
}
const estiloCorte={rail:'reja-corte',green:'hedge',slats:'lamas-corte',white:'blanco-corte',stone:'piedra-corte'}
// Bordillo del carril al sur: dos escalones de piedra rojiza, vistos en noviembre de
// 2024. En los pasos se queda en uno bajo.
export const escalon=[-.3,.42]
const doble=(L,borde,paso,h)=>paso?L.push(['canto',borde(-.1),0,h],['teja',borde(-.1),borde(.1),h]):
 L.push(['canto',borde(escalon[0]),0,.1],['teja',borde(escalon[0]),borde(.02),.1],['teja',borde(.02),borde(escalon[1]),.23])
// Junto a cada paso el carril va en rojo; el resto es hormigón gris.
const carril=(pasos,z)=>cerca(pasos,z,5)?'rojo':'gris'
function seccionMedia(a,b,pasos){
 const z=(a+b)/2,k=z<startBassot-1?[0,0]:[bay(a),bay(b)],paso=cerca(pasos,z,1.9)||cerca([3053.1,3077.5],z,2.06),L=[]
 if(!bocaSur(z)){
   L.push(['canto',-3.81,0,.121],['bordillo',-3.81,-4,.121])
   L.push(...paso?[['botones',-4,-4.98,.138],['acera',-4.98,-6.08,.118]]:[['acera',-4,-6.08,.118]])
 }
 // Los dos bordes siguen la isleta de la parada, como el suelo del juego.
 const orilla=d=>k.map(q=>2.28+1.86*q+d),dentro=d=>k.map(q=>2.28+3.99*q+d),paseo=d=>k.map(q=>4.8+3.99*q+d)
 // El primer trozo casa con el bordillo del tramo central.
 const bajo=paso||z<2808,e=bajo?.1:escalon[1];doble(L,orilla,bajo,.141)
 const franja=Math.min(...k)>.25
 if(franja)L.push(['acera',orilla(e),dentro(0),.112])
 L.push([carril(pasos,z),franja?dentro(0):orilla(e),paseo(-.1),.112],['bordillo',paseo(-.1),paseo(.1),.141])
 if(paso)L.push(['botones',paseo(.1),paseo(1),.15],['paseo',paseo(1),12.24,.132])
 else L.push(['paseo',paseo(.1),12.24,.132])
 return L
}
function seccionSur({a,b,near,side},z,pasos){
 const en=f=>[f(a),f(b)],L=[],lado=d=>en(t=>inlandCurb(t)+d),cota=near?.045:.125
 if(!side){
   L.push(['canto',lado(.005),0,cota],['bordillo',lado(.005),lado(-.18),cota])
   L.push(...near?[['botones',lado(-.18),-5.23,.042],['canto',-5.23,.042,.118],['acera',-5.23,-6.32,.118]]:[['acera',lado(-.18),-6.32,.118]])
 }
 const i=t=>cycleAt(t)-1.2,d=t=>cycleAt(t)+1.2
 const e=near?.1:escalon[1];doble(L,d=>en(t=>curbAt(t)+d),near,.127)
 // Donde el carril se pega al bordillo no queda franja de acera entre los dos.
 const franja=Math.min(i(a)-curbAt(a),i(b)-curbAt(b))>e+.02
 if(franja)L.push(['acera',en(t=>curbAt(t)+e),en(i),.112])
 L.push([carril(pasos,z),en(franja?i:t=>curbAt(t)+e),en(t=>d(t)-.08),.112],['bordillo',en(t=>d(t)-.08),en(t=>d(t)+.06),.139])
 if(near)L.push(['botones',en(t=>d(t)+.06),en(t=>d(t)+.86),.15],['paseo',en(t=>d(t)+.86),12.32,.132])
 else L.push(['paseo',en(t=>d(t)+.06),12.32,.132])
 return L
}

// Plano de un trozo de avenida: marco, bandas entre cada dos filas, muro del
// paseo y cierres de parcela [desde, hasta, distancia, lado, estilo].
export function perfil(map,survey,[z0,z1]){
 if(z1<=corte[1]){
   const plan=survey.corte,filas=[...new Set(plan.cuts)].filter(z=>z>=turn&&z<=join).sort((a,b)=>a-b).filter((z,i,l)=>!i||z-l[i-1]>.01)
   return {at:plan.at,pasos:[279.8],muro:[],
     tramos:filas.slice(1).map((b,i)=>({a:filas[i],b,L:seccionCorte(filas[i],b)})),
     cierres:plan.fences.map(({z,side,style})=>[z-1.175,Math.min(join,z+1.175),side>0?curb(z)+1.86:bordeCorte(z)-1.81,side,estiloCorte[style]])}
 }
 if(z1<=norte[1]){
   const at=(z,d=0)=>[survey.x(z)+d,z,-survey.angle(z)],cortes=[z0,z1]
   for(let z=lo;z<=hi;z+=1)cortes.push(z)
   for(const [x,z] of survey.road.p)cortes.push(z)
   for(let z=lo+.5;z<hi;z+=.5)if(dropped(z)!==dropped(z-.5)||bocaNorte(z,-1)!==bocaNorte(z-.5,-1)||dropped(z+.5)!==dropped(z))cortes.push(z)
   const filas=[...new Set(cortes)].filter(z=>z>=z0&&z<=z1).sort((a,b)=>a-b)
   return {at,tz:(x,z)=>[z,x-survey.x(z)],pasos:cruces.map(c=>c[1]),muro:[],
     tramos:filas.slice(1).map((b,i)=>({a:filas[i],b,L:seccionNorte((filas[i]+b)/2)})),
     cierres:survey.runs.filter(r=>r.b>z0&&r.a<z1&&(r.a+r.b)/2>=z0&&(r.a+r.b)/2<z1).map(({a,b,k,style})=>[a,b,7.42*k,k,k<0&&b<477&&style==='iron'?'zocalo-rosado':style])}
 }
 const at=crossSection(map),pasos=crossings(map),tramos=[],muro=[],dentro=(a,b)=>(a+b)/2>=z0&&(a+b)/2<z1
 for(let a=sur[0];a<endBassot;a+=1.5){
   const b=Math.min(a+1.5,endBassot),z=(a+b)/2;if(!dentro(a,b))continue
   tramos.push({a,b,L:seccionMedia(a,b,pasos)});if(!cerca(pasos,z,1.9)&&!cerca([3053.1,3077.5],z,2.06))muro.push([a,b,12.06])
 }
 for(const q of blocks(pasos))if(dentro(q.a,q.b)){tramos.push({a:q.a,b:q.b,L:seccionSur(q,q.z,pasos)});if(q.wall)muro.push([q.a,q.b,12.2])}
 const cierres=[]
 // Frente de los restaurantes y los bloques, con sus huecos.
 for(let z=2884;z<3137;z++){
   if(bocaSur(z)||Math.abs(z-3006)<1.75||Math.abs(z-3042)<1.9||z>=2909&&z<=2956||z>=3019&&z<=3026||betweenRocas(z))continue
   cierres.push([z-.5,z+.5,-6.08,-1,z<2964?'pantalla':z>3077?'celosia-roja':z>=3000&&z<3039?'recorte':z>=3039?'reja':'listones'])
 }
 for(const {a,b,z} of mohinoFrontage())cierres.push([a,b,-6.08,-1,z<3163?'tapia-lisa':z>3301&&z<3311?'recorte':'mohino'])
 for(const {a,b,style} of cierresBassot())cierres.push([a,b,-6.08,-1,{recorte:'recorte-ocre',hedge:'seto',balusters:'balaustres',malla:'malla-verde'}[style]])
 for(const {a,b,style} of cierresRatlla())cierres.push([a,b,-6.29,-1,{white:'balaustres',brick:'ladrillo',rail:'reja-gris',garden:'listones-seto',malla:'malla-verde',muro:'muro-liso'}[style]])
 return {at,pasos,tramos,muro,cierres:cierres.filter(([a,b])=>dentro(a,b))}
}
