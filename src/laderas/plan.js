import * as montornes from './montornes.js'
import * as parreta from './parreta.js'
import * as refugi from './refugi.js'
import * as montemolino from './montemolino.js'
import * as termalisme from './termalisme.js'

// Bancales y sendas de las urbanizaciones en cuesta. El mismo plan sirve para
// dibujarlos y para chocar con ellos; la altura sale del terreno al dibujar.
const lee=t=>t?t.split('\n').map(l=>l.split(' ').map(v=>v/10)):[]
const guardado=new WeakMap()
const vacio={muros:[],sendas:[],solidos:[]}
export function laderas(map){
 // Nunca en los mapas pequeños de las pruebas.
 if(map.buildings?.[20861]?.p[0].join()!=='-1007.7,-242')return vacio
 if(guardado.has(map))return guardado.get(map)
 const zonas=[montornes,parreta,refugi,montemolino,termalisme]
 const tramo=([x,z,X,Z,f=0])=>{const l=Math.hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l;return {x,z,l,u,v,f,encima:(a,b)=>{const s=(a-x)*u+(b-z)*v,d=(b-z)*u-(a-x)*v;return s>.3&&s<l-.3&&d>.5&&d<f},medio:[(x+X)/2,(z+Z)/2],punto:(s,d=0)=>[x+u*s-v*d,z+v*s+u*d]}}
 const muros=zonas.flatMap(q=>lee(q.muros)).map(tramo),sendas=zonas.flatMap(q=>lee(q.sendas)).map(tramo)
 const plan={muros,sendas,solidos:muros.map(t=>({p:[t.punto(0),t.punto(t.l),t.punto(t.l,t.f),t.punto(0,t.f)],bancal:true}))}
 guardado.set(map,plan);return plan
}
