import {vista,cierraObra} from '../carretera/vista.js'
import {bionda,solidoLineal} from '../carretera/barreras.js'
import {pasoSuperior} from '../carretera/pasoSuperior.js'
import {eje,paso,cotaPuente,cotaParreta,portal,semi,vano} from './nivel.js'

const enX=x=>{let a=0,b=eje.length;for(let i=0;i<30;i++){const m=(a+b)/2;eje.at(m)[0]>x?a=m:b=m}return a}
// Biondas de los terraplenes de la Carrerassa. Las de la autopista son del lote ap7.
const defensas=[-1,1].flatMap(k=>[[eje,enX(-1975),enX(-2098),k*4.55,-k],[eje,enX(-2170),enX(-2212),k*4.55,-k]])
const junto=(x,z)=>Math.abs(paso.s(x,z))<paso.l/2+1&&Math.abs(paso.d(x,z))<semi+2
export const solidosCruce=()=>defensas.flatMap(([e,desde,hasta,d])=>solidoLineal(e,{desde,hasta,d,ancho:.26,falta:junto}))

// Tablero de losa con tres apoyos: la mediana y las dos orillas. El número y la
// forma de las pilas son estimados: la ortofoto solo enseña el tablero.
export function dibujaCruce(base){
 if(!base.viario.runs.get(32790520))return
 const v=vista(base)
 for(const [e,desde,hasta,d,mira]of defensas)bionda(v,e,{desde,hasta,d,mira})
 pasoSuperior(base,v.obra,{paso,cota:cotaPuente,plataforma:x=>cotaParreta(x),portal,semi,vano,pilas:[-16.2,0,16.2]})
 cierraObra(base,v.obra)
}
