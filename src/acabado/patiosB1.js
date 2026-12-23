import {box,tube} from '../art.js'
import {yaw} from '../geo.js'

// Pistas del CEIP Santa Àgueda y sombra de CP 5656, de la ortofoto PNOA de
// julio de 2024. En la pista de levante se ven la pintura verde gastada, el
// perímetro y el área norte; el resto de líneas y la pista de poniente, que
// se ve gris y casi sin pintura, son estimados.
const levante=[[-1449,-216.6],[-1431.3,-206],[-1452.6,-169.9],[-1470.3,-180.5]]
const poniente=[[-1471.7,-231.6],[-1454,-220.6],[-1476.2,-185.1],[-1493.9,-196.1]]
export const pistas=[{p:levante,suelo:'#a3b8a9',linea:'#e6e9df'},{p:poniente,suelo:'#b9b4aa',linea:'#d9d9d0'}]

// Lona blanca junto a la casa de Montevideo. La altura es estimada.
export const lona=[[-1276.7,-266.2],[-1269,-263],[-1270.4,-259.5],[-1278.1,-262.7]]
const alto=2.55

const entre=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
const largo=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])

// Los postes de la lona no se atraviesan.
export const postesLona=lona.map(([x,z])=>[[x-.07,z-.07],[x+.07,z-.07],[x+.07,z+.07],[x-.07,z+.07]])

export function patiosB1({height,paving,batch}){
 const suelo=(p,h)=>[p[0],height(...p)+h,p[1]]
 for(const {p:[a,b,c,d],suelo:color,linea} of pistas){
   const W=largo(a,b),L=largo(a,d)
   // Metros desde la esquina norte de la pista.
   const en=(x,y,h)=>suelo(entre(entre(a,b,x/W),entre(d,c,x/W),y/L),h)
   const n=Math.ceil(L/3),m=Math.ceil(W/3)
   for(let i=0;i<n;i++)for(let j=0;j<m;j++)
     paving.quad(en(W*j/m,L*i/n,.07),en(W*j/m,L*(i+1)/n,.07),en(W*(j+1)/m,L*(i+1)/n,.07),en(W*(j+1)/m,L*i/n,.07),color)
   const raya=(x0,y0,x1,y1)=>{
     const l=Math.hypot(x1-x0,y1-y0),k=Math.ceil(l/3),u=(y1-y0)/l*.04,v=(x1-x0)/l*.04
     for(let i=0;i<k;i++){
       const q=t=>[x0+(x1-x0)*t/k,y0+(y1-y0)*t/k],[e,f]=q(i),[g,h]=q(i+1)
       paving.quad(en(e+u,f-v,.09),en(e-u,f+v,.09),en(g-u,h+v,.09),en(g+u,h-v,.09),linea)
     }
   }
   for(const x of [.1,W-.1])raya(x,.1,x,L-.1)
   for(const y of [.1,L/2,L-.1])raya(.1,y,W-.1,y)
   const arco=(x,y,r,desde,hasta)=>{
     const k=Math.ceil((hasta-desde)*r/.7),q=i=>[x+Math.cos(desde+(hasta-desde)*i/k)*r,y+Math.sin(desde+(hasta-desde)*i/k)*r]
     for(let i=0;i<k;i++)raya(...q(i),...q(i+1))
   }
   arco(W/2,L/2,3,0,2*Math.PI)
   arco(W/2,.1,6,0,Math.PI)
   arco(W/2,L-.1,6,Math.PI,2*Math.PI)
 }
 const base=Math.max(...lona.map(p=>height(...p)))+alto
 const c=entre(lona[0],lona[2],.5)
 batch.add(box,'#f4f3ee',c[0],base+.02,c[1],largo(lona[0],lona[3]),.05,largo(lona[0],lona[1]),-yaw(lona[0],lona[1]),0,0)
 lona.forEach((p,i)=>{
   const q=lona[(i+1)%4],h=height(...p),m=entre(p,q,.5)
   batch.add(tube,'#c9ccca',p[0],(h+base)/2,p[1],.045,base-h,.045)
   batch.add(box,'#e4e3dc',m[0],base,m[1],.06,.09,largo(p,q),-yaw(p,q),0,0)
 })
}
