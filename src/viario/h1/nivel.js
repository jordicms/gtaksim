import {trazado,perfil} from '../carretera/trazado.js'
import {tramo} from '../d1/rasante.js'

// La Carrerassa de la Parreta cruza por encima de la autopista. Planta del mapa y
// cotas del MDT05 del IGN llevadas al relieve del juego: el terraplén sube seis
// metros por el este y baja por el oeste antes del cruce de los caminos. La
// autopista y las tierras de las dos están en \`ap7/nivel.js\`.
export const eje=trazado([[-1866,3277.7],[-1880.8,3277.4],[-1895.4,3275.3],[-1912.7,3270.5],[-2046,3232.1],[-2072.2,3231.2],[-2096.9,3236.7],[-2171.1,3257.9],[-2200.4,3265.1],[-2241.9,3266.3],[-2272,3263.7]])
// Por −X, que crece a lo largo de la calle.
const cotaP=perfil([[1866,40.2],[1880,40.75],[1905,41.8],[1931,43.6],[1960,46],[1988,48.3],[2017,50.6],[2046,52.8],[2072,54.9],[2097,56.5],[2115,57],[2133,57.25],[2150,57.35],[2171,57.2],[2185,56.8],[2200,56.2],[2217,55.6],[2233,55.3],[2249,55.5],[2272,56.3]])
export const cotaParreta=x=>cotaP(-x)

const a=[-2096.9,3236.7],b=[-2171.1,3257.9]
export const semi=4.3,vano=18.5
// Distancia al centro de la autopista, a través: crece hacia el monte.
export const portal=(x,z)=>-(x+2130.5)-.037*(z-3246)
export const paso={...tramo(...a,...b,semi,-vano,vano,portal),ancho:semi+.2}
export const cotaPuente=s=>cotaParreta(paso.at(s,0)[0])
export const enVano=(x,z)=>Math.abs(portal(x,z))<vano&&Math.abs(paso.d(x,z))<semi+3
const suave=(a,b)=>t=>{const f=Math.max(0,Math.min(1,(t-a)/(b-a)));return f*f*(3-2*f)}
const este=suave(-1868,-1895),oeste=suave(-2264,-2238)
export const carrerassa={nombre:'Carrerassa',eje,semi:[5,5],talud:.6,cota:s=>cotaParreta(eje.at(s)[0]),fuerza:s=>{const x=eje.at(s)[0];return este(x)*oeste(x)},
 vale:(x,z)=>!enVano(x,z),muro:(x,z)=>Math.max(0,Math.min(6,(vano+10-Math.abs(portal(x,z)))*.65))}
// Terraplén del puente: ni farolas ni pinos junto al quitamiedos.
export const cercaPuente=(x,z)=>z>3190&&z<3310&&x> -2275&&x< -1905
