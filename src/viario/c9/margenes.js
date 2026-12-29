import {box} from '../../art.js'
import {dist,move,segment,yaw} from '../../geo.js'

// V5 y V45–46. Remate de obra junto a la última batería. El hueco
// hasta el inicio del murete del paseo deja la bajada a la arena.
// V18–19. Zócalo de la acera de tierra, antes de la franja de cañas.
const lineas=[
 // Se conserva libre la salida de la terraza entre los paños.
 [[-11.31,-1691.14],[-11.72,-1689.01],.28,'balaustres'],
 [[-12.1,-1687.01],[-14.18,-1676.11],.28,'balaustres'],
 [[-14.18,-1676.11],[-14.73,-1672.78],.42,'banco'],
 [[63.81,-1788.19],[105.16,-1805.13],.19,'zocalo'],
 [[105.16,-1805.13],[157.1,-1826.32],.19,'zocalo'],
 [[157.1,-1826.32],[179.84,-1837.43],.19,'zocalo']
].map(([a,b,w,clase])=>({a,b,w,clase,t:yaw(a,b),l:dist(a,b)}))
export const pretiles=lineas.map(({a,b,t,w})=>[
 move(a,t,0,-w/2),move(a,t,0,w/2),move(b,t,0,w/2),move(b,t,0,-w/2)
])

// El pinar del lado del monte, tronco a tronco según la vista aérea: [x,z,alto].
export const pinar=[[42.5,-1808.4,7.4],[52.2,-1819,8.8],[68.1,-1816.4,9.6],[73,-1820.4,8.2],[79.6,-1821.7,9.9],[64.2,-1839.2,7.1],
 [67.6,-1833.5,8.5],[84,-1833.2,9.2],[91.8,-1829.2,10.3],[85,-1840.7,8.1],[97.9,-1826.7,7.7],[50.2,-1826.3,7.9]]
export const troncos=pinar.map(([x,z])=>[[x-.2,z-.2],[x+.2,z-.2],[x+.2,z+.2],[x-.2,z+.2]])
// Matorral seco entre el pinar y la senda, y el arcén de tierra clara.
function monte({viario,batch,props,plants,height,strip,gravel}){
 for(const [i,[x,z,h]] of pinar.entries()){
   const f=.72+.09*(i%4)
   batch.add(props.Pino,0xffffff,x,height(x,z)-.05,z,h*f,h,h*f,i*2.4)
 }
 const via=viario.links.find(o=>o.id===390463584)
 if(!via)return
 const tonos=['#e0c890','#d8bd84','#c2b682','#ecd9a4','#b9ad74']
 let n=0
 for(let i=1;i<via.p.length;i++){
   const a=via.p[i-1],b=via.p[i],t=yaw(a,b),l=dist(a,b)
   if(Math.min(a[0],b[0])<38||Math.max(a[0],b[0])>190)continue
   const k=move(a,t,0,1)[1]<a[1]?1:-1
   for(let s=0;s<l;s+=2.2)strip(gravel,move(a,t,s),move(a,t,Math.min(l,s+2.2)),1.7,k*(via.w/2+.87),.012,'#d6c8ad',.05)
   for(let s=.6;s<l;s+=1.7)for(let f=0;f<4;f++){
     const j=n++,[x,z]=move(a,t,s+.5*Math.sin(j*2.3),k*(via.w/2+2.5+f*1.75+.7*Math.sin(j*1.7)))
     if(j%5===3||pinar.some(p=>Math.hypot(p[0]-x,p[1]-z)<.7)||viario.links.some(o=>o!==via&&o.p.some((q,m)=>m&&segment(x,z,o.p[m-1],q).d<o.w/2+1)))continue
     const e=.42+.34*Math.abs(Math.sin(j*3.1))+f*.09
     batch.add(plants.Seto,tonos[j%5],x,height(x,z)+e*.3,z,e*1.45,e,e*1.35,j)
   }
 }
}
export function margenes(view){
 const {batch,plants,height,strip,paving,gravel}=view
 monte(view)
 for(const {a,t,l,clase,w} of lineas){
   const blanco='#ece3d1',mar=clase==='balaustres',base=clase==='zocalo'
   const n=Math.ceil(l/(base?2.45:1.88)),u=l/n
   for(let j=0;j<n;j++){
     const desde=move(a,t,u*j),hasta=move(a,t,u*(j+1)),p=move(a,t,u*(j+.5))
     const rx=Math.atan2(height(...hasta)-height(...desde),u)
     const pieza=(q,y,d,h,long,c,g=rx)=>batch.add(box,c,q[0],height(...q)+y,q[1],d,h,long,-t,g)
     if(mar){
       pieza(p,-.001,.256,.59,u+.012,'#d7c6a9')
       pieza(p,.946,.279,.134,u+.014,blanco)
       pieza(desde,.57,.27,.87,.234,'#e1d6be',0)
       for(let i=1;i<7;i++){
         const q=move(desde,t,u*i/7)
         pieza(q,.586,.083,.603,.083,'#e9dfcc',0)
         pieza(q,.471,.131,.217,.132,blanco,0)
         pieza(q,.805,.142,.094,.152,'#c7bfa9')
       }
     }else{
       pieza(p,.103,w,.83,u+.01,base?'#efe9db':'#beac8f')
       pieza(p,.548,w+.024,.081,u-.012,blanco)
     }
     if(!base)continue
     // Cañar discontinuo que sigue el pie de la vía. El inicio de
     // la senda queda a cielo abierto. Altura y especies aproximadas.
     const x=p[0]
     if(x<76||x>99&&x<104||x>143&&x<152||x>169)continue
     const q=move(p,t,0,.92),y=height(...q)
     batch.add(plants.Seto,j%3?'#8f9651':'#a3a861',q[0],y+.81,q[1],1.53,1.58,u*1.27,-t)
     for(let k=0;k<8;k++){
       const [x,z]=move(q,t,u*(k-3.5)/8,.182*Math.sin(j+k))
       const h=1.48+.38*Math.cos(x*13)+.58*(k%3)
       batch.add(box,k%3?'#81904c':'#bcac70',x,height(x,z)+h*.46,z,.054,h,.051,-t,.12*Math.sin(k))
     }
   }
 }
 // Firme continuo bajo los asientos, hasta el borde de la acera.
 strip(paving,[-14.24,-1808.58],[-7.36,-1805.26],2.08,0,.025,'#c6c2b9')
 // La explanada visible en el vuelo de 2024 es de tierra. No se
 // convierten los coches que allí aparecen en plazas pintadas.
 for(const [a,b,w] of [
   [[-61.02,-1822.21],[-12.21,-1801.18],8.31],
   [[-70.11,-1754.01],[-45.63,-1765.89],6.42]
 ]){
   const t=yaw(a,b),l=dist(a,b)
   for(let s=0;s<l;s+=2.21)strip(gravel,move(a,t,s),move(a,t,Math.min(l,s+2.21)),w,0,.011,'#bfac8a',.05)
 }
}
