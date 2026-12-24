import {solidoLineal} from '../carretera/barreras.js'
import {solidosAletas} from '../carretera/marco.js'
import {eje,seccion} from './trazas.js'
import {pasos,superiores} from './nivel.js'
import {lados,rampas} from './orillas.js'
import {solidosValla} from './vallado.js'

// Quitamiedos y sólidos de la autopista. En la ortofoto hay biondas en la mediana y
// en las orillas. Aquí las llevan los terraplenes de más de metro y medio y la
// llegada a cada puente. Donde la tierra queda a ras hay sitio para salir.
const orilla=seccion.bionda,centro=seccion.biondaM,L=eje.length
// Pasos de mediana, cerrados con poste y cadena en la real. Posición estimada.
const abiertos=[[1160,1200],[3560,3600],[5180,5220],[7480,7520]]
const medio=abiertos.concat([[L-6,L]]).map(([b],i)=>[i?abiertos[i-1][1]:6,b])
// {eje, desde, hasta, d, mira}: lo mismo se dibuja y se choca.
export const biondas=[
 ...lados.flatMap((l,i)=>l.map(([desde,hasta])=>({eje,desde,hasta,d:i?orilla:-orilla,mira:i?-1:1,larga:true}))),
 ...[-1,1].flatMap(k=>medio.map(([desde,hasta])=>({eje,desde,hasta,d:k*centro,mira:k,larga:true}))),
 ...rampas.map(([id,k,desde,hasta])=>{const p=superiores.find(p=>p.id===id);return {eje:p.eje,desde,hasta,d:k*(p.semi+.1),mira:-k}})
]
const enVano=(x,z)=>pasos.some(p=>Math.abs(p.paso.portal(x,z))<p.ancho/2+.6&&Math.abs(p.paso.d(x,z))<p.fondo+1)
// Sobre un paso los dos niveles comparten la planta: allí mandan las `bandas` de niveles.js.
export const solidosAP=()=>[
 ...biondas.flatMap(({eje,desde,hasta,d,larga})=>solidoLineal(eje,{desde,hasta,d,ancho:.26,falta:larga?enVano:undefined,paso:larga?6:4})),
 ...pasos.flatMap(p=>solidosAletas(p.paso,p.bajo,p.aleta)),
 ...solidosValla()
]
