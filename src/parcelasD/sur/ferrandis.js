import {limitesDSur} from './cierres.js'
import {limitesENorte} from '../../parcelasE/norte/cierres.js'

// La avenida suponía una tapia detrás de cada acera. Donde ya hay un cierre
// medido de su finca, esa tapia no se dibuja ni choca. Vale para D sur y para
// E norte, que sigue la avenida hasta Eivissa.
const eje=[[900,-133],[1045,-134],[1260,-156],[1449,-175.9]],fin=1449
const x=z=>{const i=z<1045?0:z<1262?1:2,[a,b]=[eje[i],eje[i+1]];return a[1]+(b[1]-a[1])*(z-a[0])/(b[0]-a[0])}
const limites=[...limitesDSur,...limitesENorte]
const tramos=limites.filter(({a,b})=>Math.abs(b[1]-a[1])>2*Math.abs(b[0]-a[0])).map(({a,b})=>{
 const z=(a[1]+b[1])/2,d=(a[0]+b[0])/2-x(z)
 return {lado:Math.sign(d),lejos:Math.abs(d),de:Math.min(a[1],b[1])-.4,a:Math.max(a[1],b[1])+.4}
}).filter(t=>t.lejos>(t.de>1262?2:5)&&t.lejos<13&&t.de<fin)
// Entre dos cierres de la playa puede quedar la propia casa a línea de calle.
for(const t of tramos)if(t.lado>0){const n=tramos.filter(o=>o.lado>0&&o.de>t.a).sort((p,q)=>p.de-q.de)[0];if(n&&n.de-t.a<7.4&&(t.a<1010||t.a>1040))t.a=n.de}
export const bordesDSur=lado=>tramos.filter(t=>t.lado===lado).flatMap(t=>[t.de,t.a])
export const medidoDSur=(lado,z)=>z>=900&&z<fin&&tramos.some(t=>t.lado===lado&&z>t.de&&z<t.a)
// Frentes de la avenida con cierre medido que no sustituye a ningún jardín
// deducido: ahí scripts/retranqueos.mjs no tiene que deducir otro.
const propios=limites.filter(r=>r.yard==null)
export const frenteDSur=([px,z])=>z>=900&&z<fin&&Math.abs(px-x(z))<13&&propios.some(({a,b})=>{
 const l=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l,u=(px-a[0])*dx+(z-a[1])*dz
 return u>-.4&&u<l+.4&&Math.abs((px-a[0])*dz-(z-a[1])*dx)<2
})
