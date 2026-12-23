import {box,tube} from '../../art.js'
import {move,yaw} from '../../geo.js'

// Pasarela de madera sobre el barranco, detrás de Tramuntana 20 (vía
// 169409389). Ancho y largo de la ortofoto PNOA de 2024; tablones,
// largueros y pasamanos doble de la foto de agosto de 2022. El juego no
// hunde el cauce, así que el tablero solo se levanta lo justo sobre el agua.
const a=[-580.5,129],b=[-583.2,149.6],medio=1.06,alza=.3,rampa=2.2
const largo=Math.hypot(b[0]-a[0],b[1]-a[1]),rumbo=yaw(a,b)
const en=(s,d=0)=>move(a,rumbo,s,d)
const alto=s=>alza*Math.min(1,Math.max(0,Math.min(s,largo-s)/rampa))

export const barandas=[-1,1].map(k=>[en(.3,k*medio),en(largo-.3,k*medio),en(largo-.3,k*(medio+.12)),en(.3,k*(medio+.12))])

// El pie sube con el tablero.
export function pisaPuente(plan){
 const base=plan.pavement
 plan.pavement=(x,z)=>{
   const u=x-a[0],v=z-a[1],s=(u*(b[0]-a[0])+v*(b[1]-a[1]))/largo
   if(s<0||s>largo||Math.abs(u*(b[1]-a[1])-v*(b[0]-a[0]))/largo>medio+.12)return base(x,z)
   return alto(s)+.03
 }
}

export function puente({height,batch}){
 const cota=s=>height(...en(s))+alto(s)
 // Pieza a lo largo del tablero, inclinada con él.
 const barra=(s0,s1,d,y,w,h,c)=>{
   const p=en((s0+s1)/2,d),h0=cota(s0),h1=cota(s1),l=s1-s0
   batch.add(box,c,p[0],(h0+h1)/2+y,p[1],w,h,Math.hypot(l,h1-h0)+.01,-rumbo,Math.atan2(h1-h0,l),0)
 }
 const maderas=['#9a8a74','#a39480','#928370']
 const n=Math.round(largo/.29),paso=largo/n
 for(let i=0;i<n;i++)barra(i*paso,(i+1)*paso-.02,0,0,2*medio+.1,.06,maderas[(i*7)%3])
 const cortes=[.05,rampa,...[1,2,3,4,5,6].map(i=>rampa+(largo-2*rampa)*i/6),largo-.05]
 for(let i=1;i<cortes.length;i++)for(const k of [-1,1]){
   const [s0,s1]=[cortes[i-1],cortes[i]]
   barra(s0,s1,k*(medio+.06),-.13,.12,.3,'#75654f')
   for(const y of [.52,1.02])barra(s0,s1,k*(medio+.06),y,.05,.05,'#8d9395')
 }
 for(const s of cortes)for(const k of [-1,1]){
   const p=en(Math.min(largo-.3,Math.max(.3,s)),k*(medio+.06)),y=height(...p)+alto(s)
   batch.add(tube,'#7d8486',p[0],y+.5,p[1],.032,1.06,.032)
 }
}
