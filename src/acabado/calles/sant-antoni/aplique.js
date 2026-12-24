import {Pieza,tinta} from '../../suelo/piezas.js'

// Farol de pared. En los datos de Sant Antoni no hay ninguna farola y la acera
// no deja sitio para un poste: forma, separación y casas elegidas son estimadas.
// El origen está al pie del muro y el brazo sale hacia +X.
const {PI,cos,sin,hypot}=Math
const hierro=tinta('#1f2624',.5),claro=tinta('#343d3a',.45),X=.62,y0=3.72,y1=4.16
export function aplique(lejos){
 const p=new Pieza(),b=lejos?0:.006
 p.caja(.03,.52,.12,hierro,{x:.012,y:3.62,b})
 p.tubo([[.02,3.8,0],[.2,3.66,0],[.44,3.6,0],[X,3.68,0]],.016,hierro,lejos?3:8,lejos?4:16)
 if(!lejos){
   // Voluta bajo el brazo y dos pernos.
   p.tubo([[.02,3.42,0],[.13,3.46,0],[.24,3.56,0],[.28,3.63,0],[.22,3.655,0],[.185,3.6,0]],.01,hierro,6,20)
   for(const y of [3.42,3.82])p.caja(.016,.02,.02,claro,{x:.034,y,b:.003})
 }
 p.torno([[.03,y0-.05],[.05,y0-.03],[.1,y0-.012],[0,y0-.01]],lejos?5:12,hierro,{x:X})
 const abajo=.095,arriba=.15
 p.caja(.22,.024,.22,hierro,{x:X,y:y0,b});p.caja(.34,.03,.34,hierro,{x:X,y:y1,b})
 for(const a of [-1,1])for(const c of [-1,1])
   p.caja(.015,hypot(y1-y0,arriba-abajo)+.02,.015,hierro,{x:X+a*(abajo+arriba)/2,y:(y0+y1)/2,z:c*(abajo+arriba)/2,rz:-a*.124,rx:c*.124,b:lejos?0:.003})
 p.torno([[.24,y1+.015],[.19,y1+.07],[.1,y1+.13],[.07,y1+.16]],4,hierro,{giro:PI/4,x:X})
 p.torno([[.07,y1+.155],[.075,y1+.19],[.025,y1+.23],[.028,y1+.26],[0,y1+.31]],lejos?5:10,claro,{x:X})
 return p.geometria('Farol de pared')
}
export function vidrioAplique(){
 const p=new Pieza(),abajo=.089,arriba=.144
 for(let k=0;k<4;k++){
   const a=k*PI/2,q=(u,r,y)=>({x:X+r*cos(a)-u*r*sin(a),y,z:r*sin(a)+u*r*cos(a)})
   p.cara([q(-1,abajo,y0+.01),q(-1,arriba,y1-.01),q(1,arriba,y1-.01),q(1,abajo,y0+.01)],{x:cos(a),y:-.12,z:sin(a)},[1,1,1,1])
 }
 return p.geometria('Vidrio de farol de pared',true)
}
// Cada farol: [x, z, rumbo hacia la calle, bombillas]. Salen de un repaso de las
// fachadas medidas que evita huecos, balcones y miradores. Los cuatro del cruce con
// Moscatell alumbran el doble, porque allí no hay pared más cerca.
export const sitios=[
 [-895.36,-525.34,2.151],[-913.62,-525.75,-.983],[-924.47,-532.91,-.987,2],[-940.92,-555.64,2.185,2],[-954.4,-552.33,-.983],
 [-918.67,-545.4,2.198,2],[-937.17,-557.69,2.226,2],
 [-960.61,-568.46,2.144],[-983.47,-571.41,-.992],[-998.78,-593.62,2.159],[-1017.11,-593.93,-.975],[-1024.61,-610.77,2.163],[-1043.32,-611.41,-.983]]
// Para cualquier calle sin farolas: los sitios los busca scripts/acabado/faroles.mjs.
export const faroles=lista=>({
 muebles:{formas:{aplique:[()=>aplique(),()=>aplique(true)]},vidrios:{aplique:vidrioAplique},
   sitios:(_,dentro)=>lista.map(([x,z,a])=>({tipo:'aplique',p:[x,z],a,luz:true})).filter(t=>dentro(t.p))},
 luces:()=>lista.flatMap(([x,z,a,n=1])=>Array(n).fill([x+X*cos(a),4,z+X*sin(a),'farol']))
})
export const {muebles,luces}=faroles(sitios)
