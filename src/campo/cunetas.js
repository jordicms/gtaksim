import {trazado} from '../viario/carretera/trazado.js'
import {solidoLineal} from '../viario/carretera/barreras.js'
import * as p from './cunetasEjes.js'

// Lo que cierra un camino por fuera y no es la tapia de nadie: la roca cortada al abrir la
// calle, los bordillos altos de los caminos de huerta y el quitamiedos de la carretera del
// Desert. Visto en la calle, sin medir: los altos, los largos y las distancias son estimados.
const azar=(a,b,c=0)=>{const s=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return s-Math.floor(s)}
const eje={};for(const k in p)eje[k]=trazado(p[k])

// [vía, lado (1 derecha), desde, hasta, del eje al pie, alto, piedra]
const rodeno=['#a67b6a','#94685a','#b08a7a','#875b4e'],caliza=['#e6dfd2','#cfc8bb','#f1ebdf','#bdb6a8']
export const cortes=[
 ['desert',-1,206,256,4.5,1.5,rodeno],['desert',-1,326,406,4.5,3,rodeno],['desert',-1,476,604,4.5,2.5,rodeno],
 ['desert',-1,762,800,4.5,1.1,rodeno],['desert',-1,980,1008,4.5,1.5,rodeno],
 ['monasterio',1,84,106,3.7,2,caliza],['monasterio',1,160,220,3.7,2.3,caliza],
 ['montemolino',-1,300,348,3.9,1.7,caliza],['cerves',-1,134,194,5.5,1.5,caliza],
 ['andromeda',-1,184,203,4.8,1.3,rodeno]
]
// [vía, lado, desde, hasta, del eje al centro, alto, ancho, ¿lleva alambrada?, color]
export const bordillos=[
 // Bajada al convento: muro de rodeno en seco con malla verde.
 ['bajada',1,68,108,3.1,.8,.4,true,'#8f6d60'],
 ['norte',1,92,262,2.35,.28,.42],['este',1,22,80,2.3,.42,.2],['este',-1,24,78,2.3,.42,.2],['acacies',-1,34,108,8.3,.4,.22,true]
]
// [desde, hasta] del quitamiedos, siempre del lado del barranco. Se corta donde sale otro camino.
export const defensas=[[206,430],[470,610],[621,958]]
const FUERA=4.05

// El portón de la bajada al convento, abierto: una hoja verde de barrotes verdes y blancos,
// recogida a la izquierda del camino. En la foto está cerrada; aquí no puede cortar el paso.
// [vía, metro, del eje a la hoja, largo, alto]
export const porton=['bajada',52,-3.3,4.7,1.5]
export function hoja(){
 const [v,s,d,largo,alto]=porton
 return {a:eje[v].at(s,d),b:eje[v].at(s+largo,d),cierra:eje[v].at(s,-d-.1),largo,alto}
}

export const ejeDesert=eje.desert
export const biondas=()=>defensas.map(([desde,hasta])=>[eje.desert,desde,hasta,FUERA,-1])
export function solidos(){
 return [
   ...cortes.flatMap(([v,k,desde,hasta,d,alto])=>solidoLineal(eje[v],{desde:desde-.8,hasta:hasta+.8,d:k*(d+.45*alto),ancho:1.5+.6*alto,paso:3})),
   ...bordillos.filter(q=>q[7]).flatMap(([v,k,desde,hasta,d,,ancho])=>solidoLineal(eje[v],{desde,hasta,d:k*d,ancho})),
   ...solidoLineal(eje[porton[0]],{desde:porton[1],hasta:porton[1]+porton[3],d:porton[2],ancho:.14}),
   ...solidoLineal(eje[porton[0]],{desde:porton[1]-.1,hasta:porton[1]+.1,d:-porton[2]+.1,ancho:.2}),
   ...biondas().flatMap(([e,desde,hasta,d])=>solidoLineal(e,{desde,hasta,d,ancho:.26}))
 ].map(p=>({p,cuneta:true}))
}

// Bloques de cada corte: una fila al pie, otra encima algo metida y una tercera, más ancha,
// que une la roca con la ladera. `y` es el alto del centro sobre el suelo.
export function rocas(){
 const r=[]
 for(const [v,k,desde,hasta,d,alto,tonos] of cortes){
   const filas=alto>1.3?[[0,.3,.42],[.32,.66,.36],[.95,.74,.36]]:[[0,.4,.62],[.8,.5,.5]]
   filas.forEach(([mete,sube,mide],f)=>{
     const paso=1.35+.32*alto,n=Math.max(1,Math.round((hasta-desde)/paso))
     for(let i=0;i<=n;i++){
       const w=azar(desde+i,d,f),q=azar(i,desde,f+4),s=Math.min(hasta,Math.max(desde,desde+(hasta-desde)*(i+(f%2?.5:0)+.3*(w-.5))/n))
       // En las puntas la roca baja hasta el suelo.
       const punta=Math.min(1,.42+Math.min(s-desde,hasta-s)/6)
       const [x,z]=eje[v].at(s,k*(d+mete*alto+.45*(q-.5)))
       r.push({x,z,y:sube*alto*punta,w:paso*(.84+.25*q),h:mide*alto*punta*(.85+.4*w),f:(f===2?.62:.42)*alto*(.8+.4*q)+.3,
         giro:-eje[v].angle(s)+Math.PI/2+(w-.5)*.4,cae:(q-.5)*.24,color:tonos[Math.floor(w*3.99)],mata:f===2&&q>.66?.7+.8*w:0})
     }
   })
 }
 return r
}
// Tramos de tres metros como mucho, para que sigan la cuesta y la curva.
export function piezas(){
 const r=[]
 for(const [v,k,desde,hasta,d,alto,ancho,alambre,tono] of bordillos){
   const n=Math.ceil((hasta-desde)/3)
   for(let i=0;i<n;i++){
     const a=eje[v].at(desde+(hasta-desde)*i/n,k*d),b=eje[v].at(desde+(hasta-desde)*(i+1)/n,k*d)
     r.push({x:(a[0]+b[0])/2,z:(a[1]+b[1])/2,a,b,alto,ancho,alambre,tono})
   }
 }
 return r
}
