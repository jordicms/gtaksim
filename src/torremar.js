import {footprint,offset} from './ratlla.js'

// Club de Tenis Torremar, CP 1637, entre el Puig y el Micalet. Pistas y
// pasillos medidos en la vista aérea; cierres, por las fotos de 2019 y 2024.
// Marco propio: v cruza las pistas hacia el Micalet y u las recorre a lo largo.
export const marco=[-229.7,-1302.1,81.2*Math.PI/180]
const en=(v,u,a=0)=>{const p=offset(marco,v,u);p[2]+=a;return p}
const tierra={paint:'#c26f4e',margin:'#bd6a49'}
const largo=31.2,ancho=15.9,verde='#3f6b50'
export const pistas=[[-25.9,-16.4],[-9.5,-16.4],[8.9,-16.4],[-9.6,17.1],[8.9,17.1]]
const pista=(way,sport,p,w,l,o={})=>[{way:'torremar-'+way,sport,torremar:true,...o},{p,w,l}]
export const canchas=[
 ...pistas.map(([v,u],i)=>pista(i+1,'tennis',en(v,u),ancho,largo,tierra)),
 // Pádel verde de cristal, corrido medio metro para dejar libre el camino.
 pista('padel','padel',en(22.5,-23.3),10,20,{paint:'#6f9a63'}),
 // Polideportiva: raya de tenis y dos porterías sobre el mismo suelo.
 pista('polideportiva','tennis',en(26.9,-47.8,-6.3*Math.PI/180),12.2,25.6,{paint:'#7f9d88',margin:'#a47a6e'}),
 pista('azul','pickleball',en(-27.8,11.7,41.6*Math.PI/180),11.4,16.4,{paint:'#5f93c9',margin:'#d8cdb6'})
]
// Paños rectos: a lo largo de u (de) o de v (a través). Alto: zócalo, lona y
// alambrada tras el fondo; bajo: zócalo y alambrada en los costados.
const paños=[]
const tramo=(fijo,desde,hasta,alo,tipo,huecos=[])=>{
 let a=desde
 for(const h of [...huecos,Infinity]){
   const b=Math.min(hasta,h-.7)
   if(b-a>.5)paños.push({fijo,a,b,alo,tipo})
   a=h+.7
 }
}
tramo(-32.2,-34.1,17,false,'fondo')
tramo(33,-17.6,16.9,false,'fondo')
for(const [v,o,u,t]of [[-34.1,-32.2,-.8,'bajo'],[-17.7,-32.2,-.8,'bajo'],[-1.3,-32.2,-.8,'bajo'],[.8,-32.2,-.8,'bajo'],[17,-32.2,-.8,'bajo'],
 [-17.7,1.4,33,'bajo'],[-1.4,1.4,33,'bajo'],[.8,1.4,33,'bajo'],[17,1.4,33,'bajo']])tramo(v,o,u,true,t)
// Las puertas de las cinco pistas dan al paso de hormigón del centro.
tramo(-.8,-34.1,-1.3,false,'medio',[-26,-9.5]);tramo(-.8,.8,17,false,'medio',[8.9])
tramo(1.4,-17.7,-1.4,false,'medio',[-9.5]);tramo(1.4,.8,17,false,'medio',[8.9])
const altos={fondo:3.9,medio:3.1,bajo:2.7}
// Postes blancos de hormigón en la acera del Micalet, junto al pádel. El primero sale de
// la foto; el segundo se ve al fondo y su sitio es estimado. Van a 2,1 m del eje.
const postes=[[27.92,-20.43],[32.7,-54]]
// Coches vistos en la fila del Micalet, de norte a sur; los del final se
// arriman a la pista porque ahí el camino del juego pasa más cerca.
const coches=[[20.6,-9],[20.4,-6.3],[20.5,-3.2],[20.9,8.8],[20.8,11.4],[20.7,13.8],[20.5,16.9],[20.3,19.7],[20.1,23.6],[20,26.5]]

export function torremar(obstacles,parked){
 const fixtures=[],reservas=[[[-8.6,.2],52,68],[[22.6,-23.3],10.4,20.6],[[-27.8,11.7],17,20],[[-49,-5],16,22]].map(([[v,u],w,l])=>footprint(en(v,u),w,l))
 reservas.push(footprint(en(26.9,-47.8,-.11),13,27))
 const pon=(kind,p,w,l,top,owner)=>{
   obstacles.push({p:footprint(p,w,l),sport:kind})
   fixtures.push({kind,p,w,l,top,owner})
 }
 for(const {fijo,a,b,alo,tipo}of paños){
   const n=Math.ceil((b-a)/6.4)
   for(let i=0;i<n;i++){
     const m=a+(i+.5)*(b-a)/n
     pon('malla',alo?en(fijo,m,Math.PI/2):en(m,fijo),(b-a)/n,.12,altos[tipo],tipo)
   }
 }
 // Los fondos de la pista azul llevan una pantalla verde.
 for(const k of [-1,1])pon('malla',offset(canchas[7][1].p,0,k*8.4),11.2,.12,3.1,'fondo')
 for(const k of [-1,1])pon('goal',offset(canchas[6][1].p,0,k*11.9),3.08,.12,2,'torremar')
 // Focos sobre los pasillos y los costados: dos por lado de cada pista.
 for(const v of [-34.4,-17.4,-.25,17.3])for(const u of [-24.3,-8.5])pon('lamp',en(v,u),.2,.2,7.2,'torremar')
 for(const v of [-18,-.3,17.3])for(const u of [9,25.2])pon('lamp',en(v,u),.2,.2,7.2,'torremar')
 for(const [v,u]of [[-17.3,-13.6],[-.2,18.8],[-18.4,12.9]])pon('sombrilla',en(v,u),.4,.4,2.3)
 pon('caseta',en(-40,6,41.6*Math.PI/180),2.6,3.6,2.3)
 pon('toldo',en(-48.3,-6),6.6,7,2.9)
 for(const [v,u]of [[-40.6,-2.6],[-55.6,-12.6]])pon('brezo',en(v,u),3.6,3.6,2.5)
 for(const [i,[v,u]]of [[-45.4,-4],[-45.6,-7.8],[-50.6,-4.6],[-50.8,-8.2],[-57.4,-11.4],[-55,-14.6]].entries())pon('velador',en(v,u,i*.7),1.5,.8,.75)
 for(const [v,u]of postes)pon('hormigon',en(v,u),.26,.26,8.2)
 for(const [i,[v,u]]of coches.entries()){
   const p=en(v,u,Math.PI/2)
   parked?.push({p:p.slice(0,2),a:Math.PI-p[2]+(i%3===1?Math.PI:0),v:0,parked:true,club:true,seed:((i*29+11)%97)/97})
   obstacles.push({p:footprint(p,1.88,4.29),parked:true,torremar:'coche'})
 }
 return {canchas,fixtures,reservas}
}
// Suelos: color, centro, medidas y altura sobre el terreno.
export const suelos=[
 ['#d6cbbb',-8.6,.3,51.2,2.2,.006],['#c8937f',-.25,-16.5,2,31.4,.006],['#c8937f',-.3,17.2,2.1,31.6,.006],
 ['#c7aa97',21.2,-3.6,7.8,15.4,.004],['#c7aa97',20.2,10.5,5.8,12.8,.004],['#c7aa97',19.4,24.9,4.2,16,.004],
 ['#c98e86',28.35,-23.3,1.1,21.4,.05],['#c98e86',17.35,-23.3,.6,20.6,.006],['#c98e86',22.5,-12.3,10.4,1.6,.006],['#c98e86',22.5,-34,10.4,1.3,.006],
 ['#d3c9b8',-44.7,-4.2,18.2,12.4,.004],['#d3c9b8',-58,-13.6,16.4,6.6,.004],['#d3c9b8',-40.2,4.9,4.6,5.8,.004]
]
export function dibuja(view,{kit}){
 const m=kit({...view,paving:view.gravel??view.paving},marco)
 for(const [c,v,u,w,l,y]of suelos)m.floor(c,v,u,w,l,y)
}
export function pieza(view,{kind,p,w,l,top:h,owner},{kit}){
 const {b,t}=kit(view,p),poste='#8c938f'
 if(kind==='malla'){
   const zocalo=owner==='fondo'?1.55:.95,lona=owner==='fondo'?1.15:0
   b(verde,0,0,zocalo/2-.14,w,zocalo+.28,.09)
   if(lona)b('#2c4239',0,-.03,zocalo+lona/2,w,lona,.03)
   for(let y=zocalo+lona+.36;y<h-.1;y+=.36)b('#a5aca8',0,0,y,w,.016,.016)
   b(poste,0,0,h,w,.045,.045)
   const n=Math.max(1,Math.round(w/3.1))
   for(let j=0;j<=n;j++)t(poste,(j/n-.5)*w,.05,h/2-.14,.032,h+.28,.032)
 }else if(kind==='sombrilla'){
   t('#c9ccca',0,0,h/2,.028,h,.028);t('#a9cfe0',0,0,h-.12,1.1,.14,1.1)
 }else if(kind==='caseta'){
   b('#3f7a55',0,0,h/2-.1,w-.3,h-.2,l-.3);b('#4d8f6a',0,0,h,w,.12,l)
   b('#e8e4d6',0,(l-.3)/2+.02,.95,.85,1.85,.04)
 }else if(kind==='toldo'){
   b('#f1efe8',0,0,h,w,.12,l)
   for(const i of [-1,1])for(const j of [-1,1])t('#e4e2da',i*(w/2-.15),j*(l/2-.15),h/2,.05,h,.05)
 }else if(kind==='brezo'){
   t('#5d4a39',0,0,h/2,.09,h,.09)
   b('#6d5a48',0,0,h,w,.16,l,.2)
 }else if(kind==='hormigon'){
   b('#dedad0',0,0,h/2,w,h,l);b('#b9b5ab',0,0,h-.45,.9,.08,.08)
 }else if(kind==='velador'){
   b('#efede6',0,0,h,.75,.04,.75);t('#a6abab',0,0,h/2,.03,h,.03)
   for(const k of [-1,1]){b('#30363a',k*.72,0,.44,.44,.05,.44);b('#30363a',k*.95,0,.68,.05,.46,.44);b('#b3b7b6',k*.72,0,.21,.36,.42,.36)}
 }else return false
 return true
}
