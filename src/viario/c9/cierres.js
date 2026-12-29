import {pretiles,troncos} from './margenes.js'
import {box} from '../../art.js'
import {dist,move,yaw} from '../../geo.js'

// Bordes exteriores, en coordenadas del juego. En los dos refugios
// las líneas de paso quedan fuera de la parte elevada.
export const islas=[
 [[3.48,-1766.83],[5.49,-1767.38],[7.42,-1768.89],[10.68,-1765.68],
  [10.44,-1765.31],[8.65,-1764.91],[6.62,-1764.98],[4.57,-1765.51]],
 [[.15,-1804.83],[1.3,-1804.32],[5.49,-1800.88],[5.26,-1800.36]],
 [[-103.12,-1866.92],[-108.21,-1874.41],[-105.26,-1877.81],[-99.97,-1876.52],
  [-99.4,-1875.07],[-99.37,-1866.73],[-99.93,-1866.48]],
 [[-92.18,-1868.89],[-92.06,-1874.04],[-85.63,-1871.79],[-85.62,-1871.67]]
]
// Por el costado del mar, la barandilla se convierte en murete de
// mampostería. También la fábrica de la Pedrera cierra el desnivel
// con la parcela de aparcamiento. Sin prolongarla a través de la pista.
const costa=[[2.78,-1752.18],[10.77,-1756.01],[19.37,-1759.88],
 [27.78,-1763.84],[158.75,-1817.45],[179.87,-1827.78]]
const pedrera=[[-18.08,-1811.28],[-32.62,-1817.08],[-56.22,-1827.12],[-67.36,-1831.68]]
const tabiques=[]
for(const p of [costa,pedrera])for(let i=1;i<p.length;i++){
 const a=p[i-1],b=p[i],t=yaw(a,b),l=dist(a,b),baranda=p===costa&&i<4
 const w=baranda?.063:.153
 const huella=[move(a,t,0,-w),move(a,t,0,w),move(b,t,0,w),move(b,t,0,-w)]
 tabiques.push({a,b,t,l,huella,baranda})
}
export const solidos=[...pretiles,...troncos,...islas,...tabiques.map(o=>o.huella)]
export function cierres({height,batch,paving,gravel}){
 const punto=([x,z],h)=>[x,height(x,z)+h,z]
 for(const [i,p] of islas.entries()){
   const c=p.reduce(([x,z],[a,b])=>[x+a/p.length,z+b/p.length],[0,0])
   const borde=([x,z])=>[x*.89+c[0]*.11,z*.89+c[1]*.11]
   for(const [j,a] of p.entries()){
     const b=p[(j+1)%p.length],u=borde(a),v=borde(b)
     paving.quad(punto(a,.006),punto(b,.006),punto(b,.145),punto(a,.145),i>1?'#dcbe48':'#ada699')
     paving.quad(punto(a,.145),punto(b,.145),punto(v,.145),punto(u,.145),'#e1dacc')
     const piso=i>=2?gravel:paving
     piso.tri(punto(u,.141),punto(v,.141),punto(c,.141),i>1?'#b39a73':'#bcb7aa')
   }
 }
 const bloque=(p,a,y,w,h,l,c,rx=0)=>batch.add(box,c,p[0],height(...p)+y,p[1],w,h,l,-a,rx,0)
 for(const {a,t,l,baranda} of tabiques){
   const n=Math.ceil(l/(baranda?1.79:1.04)),len=l/n
   for(let j=0;j<n;j++){
     const u=move(a,t,len*j),v=move(a,t,len*(j+1)),p=move(a,t,len*(j+.5))
     const rx=Math.atan2(height(...v)-height(...u),len)
     if(baranda){
       bloque(u,t,.52,.085,1.04,.086,'#383f3d')
       for(const y of [.42,.97])bloque(p,t,y,.074,.059,len+.02,'#39413e',rx)
     }else{
       bloque(p,t,.065,.298,1.44,len+.025,'#a4927e',rx)
       bloque(p,t,.84,.334,.122,len-.009,'#d7c8b3',rx)
       for(let r=0;r<3;r++)for(const k of [-1,1]){
         const d=(j+r)%2?.14:-.09
         const q=move(p,t,d,k*.15)
         bloque(q,t,.19+.23*r,.019,.214,len*.65,['#93806d','#b3a087','#baaa92','#958972'][(j*3+r)%4],rx)
       }
     }
   }
 }
}
