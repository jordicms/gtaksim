import {vista,cierraObra} from '../carretera/vista.js'
import {bionda,solidoLineal} from '../carretera/barreras.js'
import {farola,pieFarola} from '../carretera/farola.js'
import {trazado} from '../carretera/trazado.js'
import {move} from '../../geo.js'

// Carretera de Castelló, de la rotonda al límite del término: farolas altas de dos brazos en
// la mediana, matas de romero al pie y bionda por la mediana de la calzada que baja. El paso
// entre farolas y los extremos de la bionda son estimados.
const oeste=trazado([[-1281.2,3731],[-1209.3,4746.1],[-1195.4,4942.7]])
const este=trazado([[-1256,3806],[-1180,4874],[-1175,4941]])
const tramos=[[90,990],[1040,1195]],quitamiedos=[[110,960]]
const mediana=()=>{
 const r=[]
 for(const [a,b] of tramos)for(let s=a;s<=b;s+=45){
   const p=oeste.at(s),q=este.project(...p),o=este.at(q.s)
   r.push({p:[(p[0]+o[0])/2,(p[1]+o[1])/2],a:oeste.angle(s)})
 }
 return r
}
export const solidosCostera=()=>[...mediana().map(o=>pieFarola(o.p)),
 ...quitamiedos.flatMap(([desde,hasta])=>solidoLineal(oeste,{desde,hasta,d:-4.6,ancho:.26}))]
export function dibujaCostera(base){
 const v=vista(base,base.height)
 for(const {p,a} of mediana()){
   farola(v,{p,a,lados:[1,-1],brazo:2})
   for(const t of [-7,-2.6,2.4,6.8])v.planta('mata',...move(p,a,t,.3*Math.sin(t+p[1])),.8,1)
 }
 for(const [desde,hasta] of quitamiedos)bionda(v,oeste,{desde,hasta,d:-4.6,mira:1,paso:6})
 cierraObra(base,v.obra)
}
