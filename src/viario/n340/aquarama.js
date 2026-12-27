import {bionda,solidoLineal} from '../carretera/barreras.js'
import {farola,pieFarola} from '../carretera/farola.js'
import {cortes} from '../carretera/vista.js'
import {ejeAquarama as eje,enZ} from './ejeAquarama.js'

// La N-340 entre las gasolineras y Aquarama (Z 966…1680): biondas, farolas altas a los dos
// lados, seto de adelfas a poniente, cipreses a levante. Visto en la calle en
// julio de 2025. La separación de las farolas es estimada. La pasarela está en `e5/pasarela.js`;
// las biondas se abren debajo, en Z 1478, por donde también cruza la senda.
const defensas=[[970,1322,1],[1336,1472,1],[1485,1674,1],[1002,1368,-1],[1450,1472,-1],[1497,1670,-1]]
const tramo=([a,b,k])=>[enZ(a),enZ(b),k*5.75,-k]
const farolas=()=>[1,-1].flatMap(k=>cortes(enZ(k>0?1010:1032),enZ(k>0?1322:1362),47).map(s=>({p:eje.at(s,k*7.6),a:eje.angle(s),lado:-k})))

export const solidosAquarama=()=>[...farolas().map(o=>pieFarola(o.p)),...defensas.map(tramo).flatMap(([desde,hasta,d])=>solidoLineal(eje,{desde,hasta,d,ancho:.26}))]

// `pisa` dice si un punto cae en alguna calzada: ahí no se planta.
export function dibujaAquarama(v,pisa){
 for(const o of defensas){const [desde,hasta,d,mira]=tramo(o);bionda(v,eje,{desde,hasta,d,mira,paso:6})}
 for(const {p,a,lado} of farolas())farola(v,{p,a,lados:[lado],brazo:1.6})
 const hilera=(tipo,z0,z1,d,cada,alto)=>{
   for(let s=enZ(z0),i=0;s<enZ(z1);s+=cada,i++){const q=Math.sin(i*2.3),p=eje.at(s+.4*q,d+.3*Math.sin(i*1.3));if(!pisa(...p,1.2))v.planta(tipo,...p,alto*(1+.12*q))}
 }
 hilera('adelfa',1192,1320,9.6,3.4,3)
 hilera('cipres',1016,1122,-9.4,4.6,6.6);hilera('cipres',1190,1356,-9.6,3.6,5.6)
}
