import {trazado,perfil} from '../carretera/trazado.js'
import {explanacion} from '../carretera/explanacion.js'
import {tramo} from '../d1/rasante.js'

// La Carrerassa de la Parreta cruza por encima de la autopista. Planta del mapa y
// cotas del MDT05 del IGN llevadas al relieve del juego: el terraplén sube seis
// metros por el este y baja por el oeste antes del cruce de los caminos.
export const ejeAP=trazado([[-2027.6,2325],[-2059.1,2467],[-2086.5,2610.6],[-2099,2688.8],[-2110.3,2772.8],[-2119.5,2860.9],[-2128.9,2996.6],[-2144.8,3428.6],[-2154.2,3592.9],[-2155.4,3609]])
// La otra calzada va a unos 15 m, hacia el mar.
export const ejeAPN=trazado([[-2140.2,3609],[-2139.1,3593.4],[-2130.1,3431.1],[-2113.9,2996],[-2104.7,2862.6],[-2095.3,2772.7],[-2083.9,2687.7],[-2071.9,2610.8],[-2044.8,2471.2],[-2012.7,2325]])
// Media del relieve del juego en la mediana, cada 40 m de Z. Plataforma horizontal.
export const cotaAP=perfil([[2330,47.76],[2370,49.53],[2410,50.88],[2450,51.7],[2490,52.03],[2530,51.96],[2570,51.55],[2610,50.91],[2650,50.29],[2690,49.9],[2730,49.91],[2770,50.29],[2810,50.83],[2850,51.38],[2890,51.85],[2930,52.22],[2970,52.49],[3010,52.69],[3050,52.82],[3090,52.87],[3130,52.73],[3170,52.24],[3210,51.41],[3250,50.4],[3290,49.47],[3330,48.85],[3370,48.63],[3410,48.63],[3450,48.5],[3490,48.03],[3530,47.16],[3570,46.07],[3610,45.08]])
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
const este=suave(-1868,-1895),oeste=suave(-2264,-2238),norte=suave(2342,2390),sur=suave(3598,3550)
export const obraAP=explanacion([
 {nombre:'autopista',eje:ejeAP,semi:[21.6,7.6],talud:.45,manda:true,cota:s=>cotaAP(ejeAP.at(s)[1]),
   fuerza:s=>{const z=ejeAP.at(s)[1];return norte(z)*sur(z)}},
 {nombre:'Carrerassa',eje,semi:[5,5],talud:.6,cota:s=>cotaParreta(eje.at(s)[0]),fuerza:s=>{const x=eje.at(s)[0];return este(x)*oeste(x)},
   vale:(x,z)=>!enVano(x,z),muro:(x,z)=>Math.max(0,Math.min(6,(vano+10-Math.abs(portal(x,z)))*.65))}
])
export const cercaAP=(x,z,r=0)=>z>2340-r&&z<3600+r&&(x> -2200-r&&x< -1985+r||z>3190&&z<3310&&x> -2275-r&&x< -1860+r)
