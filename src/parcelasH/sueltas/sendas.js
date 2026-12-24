import {trazado} from '../../viario/carretera/trazado.js'
import {vista,obraLarga} from '../../viario/carretera/vista.js'
import {franja} from '../../viario/carretera/calzada.js'
import {sendas} from './lindes.js'
// Caminos de tierra que llevan de la vía a cada casa suelta. Se dibujan con el lote de
// la autopista (viario/ap7/plan.js), que es el del campo.
const l=sendas.map(([cp,w,p])=>({cp,semi:w/2,eje:trazado(p),caja:[0,1].flatMap(k=>[Math.min(...p.map(q=>q[k]))-w,Math.max(...p.map(q=>q[k]))+w])}))
export function dibujaSendas(base){
 const v=vista(base,base.height,obraLarga())
 for(const {eje,semi} of l)franja(v,v.gravel,eje,{de:-semi,a:semi,y:-.03,color:'#c6a06c',paso:2.5})
}
// Ni árboles ni matas en medio del camino.
export const enSenda=(x,z,m=.8)=>l.some(({eje,semi,caja:[a,b,c,d]})=>{
 if(x<a-m||x>b+m||z<c-m||z>d+m)return false
 const q=eje.project(x,z)
 return Math.abs(q.d)<semi+m&&q.s>=0&&q.s<=eje.length
})
