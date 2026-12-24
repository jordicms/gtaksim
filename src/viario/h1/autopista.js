import {vista,cierraObra} from '../carretera/vista.js'
import {franja} from '../carretera/calzada.js'
import {linea,paralela} from '../carretera/marcas.js'
import {bionda,barrera,barandilla,solidoLineal} from '../carretera/barreras.js'
import {muro} from '../carretera/muros.js'
import {tablero} from '../carretera/tablero.js'
import {trazado} from '../carretera/trazado.js'
import {ejeAP,ejeAPN,eje,paso,cotaPuente,cotaParreta,portal,semi,vano} from './nivel.js'

const enZ=(e,z)=>{let a=0,b=e.length;const sube=e.at(b)[1]>e.at(0)[1];for(let i=0;i<30;i++){const m=(a+b)/2;(e.at(m)[1]<z)===sube?a=m:b=m}return a}
const enX=x=>{let a=0,b=eje.length;for(let i=0;i<30;i++){const m=(a+b)/2;eje.at(m)[0]>x?a=m:b=m}return a}
const Z0=2341,Z1=3599
// Biondas: las dos orillas de la autopista y los terraplenes de la Carrerassa.
const A=[enZ(ejeAP,Z0+14),enZ(ejeAP,Z1-14)]
const defensas=[[ejeAP,...A,7.1,-1],[ejeAP,...A,-21.1,1],[ejeAP,...A,-4.6,1],[ejeAP,...A,-9.4,-1],
 ...[-1,1].flatMap(k=>[[eje,enX(-1975),enX(-2098),k*4.55,-k],[eje,enX(-2170),enX(-2212),k*4.55,-k]])]
const junto=(x,z)=>Math.abs(paso.s(x,z))<paso.l/2+1&&Math.abs(paso.d(x,z))<semi+2
export const solidosCruce=()=>defensas.flatMap(([e,desde,hasta,d])=>solidoLineal(e,{desde,hasta,d,ancho:.26,falta:junto}))

// Adelfas de la mediana: tramos leídos en la ortofoto, [distancia, Z, Z].
const setos=[[-5.3,2481,2581],[-5.3,2587,2683],[-5.3,2690,2884],[-5.4,2885,2988],[-8.8,2467,2486],[-8.8,2599,2610],[-8.8,2641,2650],[-8.9,2801,2820],
 [-9,3020,3093],[-5.6,3084,3146],[-9,3300,3348],[-5.2,3360,3464],[-9,3474,3568],[-5.3,2360,2440]]

export function dibujaCruce(base){
 if(!base.viario.runs.get(32790520))return
 const v=vista(base)
 // Mediana de tierra y arcenes de fuera.
 const de=enZ(ejeAP,Z0),a=enZ(ejeAP,Z1)
 franja(v,v.gravel,ejeAP,{desde:de,hasta:a,de:-10.7,a:-3.5,y:.004,color:'#c0ab8b',paso:6})
 for(const [d,e]of [[6.3,7.6],[-21.6,-20.3]])franja(v,v.gravel,ejeAP,{desde:de,hasta:a,de:d,a:e,y:.004,color:'#b8ab96',paso:6})
 // Dos carriles por calzada: eje discontinuo y los dos bordes.
 for(const [e,bordes,centro]of [[ejeAP,[-2.75,4.25],.75],[ejeAPN,[-3.2,3.8],.3]]){
   const [u,w]=[enZ(e,Z0+10),enZ(e,Z1-10)].sort((x,y)=>x-y)
   for(const d of bordes)linea(v,paralela(e,d,u,w,12),{ancho:.2})
   linea(v,paralela(e,centro,u,w,12),{ancho:.13,trazo:5,hueco:11})
 }
 for(const [d,u,w]of setos)for(let z=u,i=0;z<w;z+=2.6,i++){
   const [x,y]=ejeAP.at(enZ(ejeAP,z),d+.25*Math.sin(i*2.4))
   v.planta('adelfa',x,y,1.25+.45*Math.abs(Math.sin(i*1.7)),i)
 }
 for(const [e,desde,hasta,d,mira]of defensas)bionda(v,e,{desde,hasta,d,mira})

 // Tablero de losa con tres apoyos: la mediana y las dos orillas. El número y la
 // forma de las pilas son estimados: la ortofoto solo enseña el tablero.
 const alto=(x,z)=>Math.abs(paso.s(x,z))<=paso.l/2+.05&&Math.abs(paso.d(x,z))<semi+.7?cotaPuente(paso.s(x,z)):base.height(x,z)
 const n=vista(base,alto,v.obra),recto=trazado([paso.at(-paso.l/2,0),paso.at(paso.l/2,0)])
 const s=x=>{let p=-paso.l/2,q=paso.l/2;for(let i=0;i<30;i++){const m=(p+q)/2;portal(...paso.at(m,0))<x?p=m:q=m}return p}
 tablero(v,{paso,cota:cotaPuente,canto:1,vuelo:.12,suelo:v.height,pilas:[-13.6,.6,16.2].map(x=>({s:s(x),d:[-2.4,2.4],radio:.42,ancho:1}))})
 franja(n,n.asphalt,recto,{de:-semi+.3,a:semi-.3,y:.02})
 for(const k of [-1,1]){
   barrera(n,recto,{d:k*(semi-.17),alto:.62,recto:true})
   barandilla(n,recto,{d:k*(semi-.17),alto:1.05,base:.02,tubos:[.8,1.05],color:'#8f9797',paso:3})
   linea(n,paralela(recto,k*3.05,0,recto.length,6),{ancho:.13,y:.05})
   // Aletas de hormigón: retienen la tierra junto a cada estribo.
   const boca=h=>{const e=portal(...paso.at(1,0))-portal(...paso.at(0,0));return (h-portal(...paso.at(0,k*semi)))/e}
   for(const [desde,hasta]of [[boca(-vano)-11,boca(-vano)],[boca(vano),boca(vano)+11]])
     muro(v,{at:(s,d)=>paso.at(s,d)},{desde,hasta,d:k*(semi+.75),mira:k,obra:'hormigon',alto:x=>cotaParreta(x)+.05,
       pie:(x,z)=>base.height(...paso.at(paso.s(x,z),k*(semi+1.1)))})
 }
 linea(n,[recto.at(0),recto.at(recto.length)],{ancho:.12,y:.05})
 cierraObra(base,v.obra)
}
