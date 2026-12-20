import {box} from '../../art.js'
import {dist,move,yaw} from '../../geo.js'

// Las tres parejas de cebras llegan a un refugio y una interrupción
// del seto. V18–V21 y V31. Extremos medidos en la ortofoto.
const setos=[
 [[-732.6,-1160.7],[-731.2,-1160.4]],
 [[-725.2,-1158.85],[-656.74,-1143.38]],
 [[-650.61,-1141.97],[-646.52,-1141.04]],
 [[-638.34,-1139.25],[-504.53,-1108.99]],
 [[-497.96,-1107.53],[-490.17,-1105.66]]
]
const punta=[[-477.34,-1104.83],[-474.45,-1104.43],[-470.58,-1105.52],[-475.1,-1100.54]]
const verde=[[-468.67,-1097.66],[-462.02,-1109.31],[-463.51,-1098.57]]
const jardin=[[-489.8,-1106.06],[-485.35,-1104.6],[-481.75,-1101.08],
 [-480.49,-1098.67],[-481.8,-1096.69],[-484.39,-1099.65],[-488.96,-1103.32]]
const hierba=[[-781.72,-1145.82],[-773.63,-1145.36],[-765.67,-1147.94],
 [-759.43,-1152.3],[-755.27,-1158.5],[-753.29,-1165.8],[-753.78,-1172.92],
 [-756.15,-1178.63],[-761.87,-1187.52],[-767.08,-1177.81],[-772.61,-1166.39]]
const mesas=[[-742.26,-1221.31,.53],[-739.07,-1226.69,.53]]
const origen=[-658.9,-1246.2]
const angulo=yaw(origen,[-716.2,-1283.5])
const barandillas=[[-2.79,18.2,25.29],[2.84,10.64,25.29]].map(([d,a,b])=>
 [move(origen,angulo,a,d),move(origen,angulo,b,d)])
const banda=(p,q,w)=>{
 const a=yaw(p,q)
 return [move(p,a,0,-w/2),move(q,a,0,-w/2),move(q,a,0,w/2),move(p,a,0,w/2)]
}
const mesa=([x,z,a])=>banda(move([x,z],a,-.93),move([x,z],a,.93),1.69)
export const islas=[punta,verde,hierba,jardin,...setos.map(([p,q])=>banda(p,q,1.34)),
 ...barandillas.map(([p,q])=>banda(p,q,.32)),...mesas.map(mesa)]
const interp=(a,b,t)=>a.map((x,j)=>x+(b[j]-x)*t)

// Se usa el mismo pie para la forma elevada, el seto y el obstáculo.
// Las superficies se subdividen para no volar sobre la pendiente.
export function medianas({height,batch,plants,asphalt,paving,gravel,paint,strip}){
 const at=([x,z],h)=>[x,height(x,z)+h,z]
 const tiza='#fffdf2',acero='#939da1'
 const bloque=(p,a,y,w,h,l,c,rx=0)=>batch.add(box,c,p[0],height(...p)+y,p[1],w,h,l,-a,rx,0)
 const suelo=(poly,c,color,contraste=false)=>{
   const acercar=(p,d)=>interp(p,c,d/dist(p,c))
   let paso=0
   for(let i=0;i<poly.length;i++){
     const a=poly[i],b=poly[(i+1)%poly.length],n=Math.ceil(dist(a,b)/1.07)
     for(let j=0;j<n;j++){
       const p=interp(a,b,j/n),q=interp(a,b,(j+1)/n)
       const u=acercar(p,.23),v=acercar(q,.23)
       const tono=contraste&&paso++%2?'#384043':'#ede7d6'
       paving.quad(at(p,.006),at(q,.006),at(q,.145),at(p,.145),tono)
       paving.quad(at(p,.145),at(q,.145),at(v,.145),at(u,.145),tono)
       const m=Math.ceil(dist(u,c)/2.3)
       for(let k=0;k<m;k++){
         const d=(x,s)=>at(interp(x,c,s/m),.14)
         if(k===m-1)gravel.tri(d(u,k),d(v,k),d(c,0),color)
         else gravel.quad(d(u,k),d(v,k),d(v,k+1),d(u,k+1),color)
       }
     }
   }
 }
 suelo(hierba,[-765,-1163],'#87a85b',true)
 suelo(jardin,[-484.61,-1101.8],'#83ad86',true)
 suelo(verde,[-464.75,-1101.83],'#8bba98',true)
 suelo(punta,[-474.64,-1103.33],'#d2cdbc')
 const rayas=(p,q,t)=>{
   asphalt.tri(at(p,.009),at(q,.009),at(t,.009),'#fff')
   for(const [u,v] of [[p,q],[q,t],[t,p]])strip(paint,u,v,.12,0,.033,tiza)
   for(let i=1;i<6;i++)strip(paint,interp(p,q,i/6),interp(p,t,(i+.45)/6),.24,0,.04,tiza)
 }
 rayas([-461.25,-1111.25],[-472.92,-1096.55],[-468.85,-1093.01])
 rayas([-478.41,-1105.73],[-469.43,-1106.5],[-475.09,-1099.18])
 for(const [p,q] of setos){
   const l=dist(p,q),a=yaw(p,q),n=Math.ceil(l/1.46)
   for(let i=0;i<n;i++){
     const m=interp(p,q,(i+.5)/n)
     bloque(m,a,.046,1.34,.192,l/n+.014,'#bbb69d')
     const scale=.88+.16*Math.cos(i*2.7)
     batch.add(plants.Seto,i%3?'#7b974f':'#729452',m[0],height(...m)+.46,m[1],
       1.14,scale,l/n*1.24,-a)
   }
 }
 // La conexión con la corona de Jaume I tiene un único fondo de
 // asfalto entre los ramales. No queda una banda de tierra entre cuñas.
 const relleno=(p,q,v,w)=>{
   const n=Math.ceil(Math.max(dist(p,q),dist(v,w))/1.61)
   for(let j=0;j<n;j++){
     const a=j/n,b=(j+1)/n
     asphalt.quad(at(interp(p,q,a),.003),at(interp(p,q,b),.003),
       at(interp(v,w,b),.003),at(interp(v,w,a),.003),'#fff')
   }
 }
 relleno([-482.25,-1107.03],[-481.36,-1087.12],[-460.14,-1112.85],[-463.21,-1084.67])
 relleno([-491.41,-1105.66],[-482.79,-1094.83],[-483.1,-1107.23],[-478.11,-1095.06])
 // Barreras de Vila-roig alto (V36–V37) hasta el corte con C7.
 for(const [p,q] of barandillas){
   const l=dist(p,q),a=yaw(p,q),n=Math.ceil(l/1.78)
   for(let i=0;i<n;i++){
     const m=interp(p,q,(i+.5)/n),h0=height(...interp(p,q,i/n)),h1=height(...interp(p,q,(i+1)/n))
     const t=Math.atan2(h1-h0,l/n)
     bloque(m,a,.182,.32,.45,l/n+.02,'#ae9983',t)
     for(const y of [.53,.79])bloque(m,a,y,.11,.102,l/n+.02,acero,t)
     bloque(m,a,.591,.085,.54,.081,acero)
   }
 }
 // Dos mesas abiertas de madera junto a la Vía Verde. V33 y V34.
 for(const [x,z,a] of mesas){
   const m=[x,z],oscuro='#63432e',madera='#946441'
   for(let j=-2;j<=2;j++)bloque(move(m,a,0,j*.159),a,.77,.15,.067,1.86,madera)
   for(const k of [-1,1]){
     bloque(move(m,a,0,k*.687),a,.44,.32,.068,1.86,madera)
     bloque(move(m,a,k*.68),a,.355,1.58,.108,.122,oscuro)
     for(const d of [-1,1])bloque(move(m,a,k*.68,d*.3),a,.34,.113,.783,.118,oscuro)
   }
 }
}
