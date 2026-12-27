import {box,ball,Surface} from '../art.js'
import {random} from '../geo.js'
import {bordillo} from '../viario/glorieta.js'
import {relleno} from './vista.js'
import {estribos,cespedes,pinosPont,setos,suelo,ALTO} from './pontFerro.js'

const centro=z=>-859.6+.06*(z+553)
const rojo='#8d3f33',hondo='#743328'

const claros=['#d6cbb4','#cbbfa7','#ddd3be','#c4b89f'],pies=['#c3a98a','#b99f80','#c9b496','#bda88c']
// Normal de una cara hacia fuera del estribo.
const fuera=(a,b,m)=>{
 const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l,(a[0]-b[0])/l],k=(a[0]-m[0])*n[0]+(a[1]-m[1])*n[1]>0?1:-1
 return [n[0]*k,n[1]*k]
}

export function dibujaPont(batch,root,height,capa,forest){
 const azar=random(343)
 const canto=new Surface()
 for(const p of cespedes){
   relleno(capa,height,p,'#6f9a45',.15)
   const area=p.reduce((s,q,i)=>{const r=p[(i+1)%p.length];return s+q[0]*r[1]-r[0]*q[1]},0)
   bordillo({paving:canto,height},p,{tipo:'bicolor',alto:.17,cerrado:true,dentro:area>0?1:-1})
 }
 canto.flush(root)
 for(const [x,z] of setos)batch.add(ball,'#3f6135',x,height(x,z)+1.3,z,2.1,2.7,2.1)
 for(const [x,z,h,w] of pinosPont)forest.add(x,height(x,z)-.1,z,h,'pine',w)
 const lisa=new Surface()
 for(const {p,acero} of estribos){
   const m=[0,1].map(k=>p.reduce((s,q)=>s+q[k],0)/p.length)
   p.forEach((a,i)=>{
     const b=p[(i+1)%p.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),hierro=acero.includes(i),alto=suelo+(hierro?ALTO-.45:ALTO)
     const pie=q=>height(q[0],q[1])-.3,muro=(c,u,v,y0,y1,sale,tono)=>{
       const q=(t,y)=>[a[0]+(b[0]-a[0])*t+n[0]*sale,y,a[1]+(b[1]-a[1])*t+n[1]*sale]
       c.quad(q(u,y0),q(v,y0),q(v,y1),q(u,y1),tono)
     },n=fuera(a,b,m)
     muro(lisa,0,1,Math.min(pie(a),pie(b)),alto,0,hierro?'#74452f':'#a89a80')
     // Sillares de medio metro, a rompejuntas, algo más oscuros y rojizos al pie.
     if(!hierro)for(let y=suelo-.1,f=0;y<alto-.1;y+=.58,f++)for(let t=f%2?-.55:0;t<l;){
       const w=.9+.5*azar(),c=Math.max(0,t)+.02,d=Math.min(l,t+w)-.02
       if(d>c+.05)muro(lisa,c/l,d/l,y+.02,Math.min(alto,y+.56),.03,(f<2?pies:claros)[Math.floor(azar()*4)])
       t+=w
     }
     lisa.tri([m[0],suelo+ALTO-.12,m[1]],[a[0],suelo+ALTO-.12,a[1]],[b[0],suelo+ALTO-.12,b[1]],'#a2957d')
     const giro=Math.atan2(b[0]-a[0],b[1]-a[1]),cx=(a[0]+b[0])/2,cz=(a[1]+b[1])/2
     if(hierro)for(let s=1.5;s<l-.4;s+=1.5)batch.add(box,'#4d2c20',a[0]+(b[0]-a[0])*s/l,(suelo+alto)/2,a[1]+(b[1]-a[1])*s/l,.07,alto-suelo,.05,giro)
     else batch.add(box,'#cfc4ad',cx,alto+.1,cz,.62,.3,l+.3,giro)
   })
 }
 lisa.flush(root,null,true)
 const barra=(a,b,w,h,c)=>{const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=Math.hypot(dx,dz);batch.add(box,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,w,h,Math.hypot(l,dy),Math.atan2(dx,dz),-Math.atan2(dy,l))}
 const abajo=suelo+ALTO-.35,arriba=abajo+3.1,P=5
 for(const [k,z0,z1] of [[1,-570,-549.4],[-1,-563.4,-542.8]]){
   const n=(i,y)=>{const z=z0+(z1-z0)*i/P;return [centro(z)+k*2.75,y,z]}
   barra(n(0,abajo),n(P,abajo),.42,.7,rojo);barra(n(1,arriba),n(P-1,arriba),.4,.36,rojo)
   barra(n(0,abajo),n(1,arriba),.38,.34,rojo);barra(n(P,abajo),n(P-1,arriba),.38,.34,rojo)
   for(let i=1;i<P;i++)barra(n(i,abajo),n(i,arriba),.24,.24,rojo)
   barra(n(1,arriba),n(2,abajo),.2,.16,hondo);barra(n(4,arriba),n(3,abajo),.2,.16,hondo);barra(n(2,abajo),n(3,arriba),.2,.16,hondo)
 }
 // Viguetas bajo el tablero, traviesas y carriles, que siguen sobre los estribos.
 for(let z=-564;z<-546;z+=2.2)barra([centro(z)-2.7,abajo-.12,z],[centro(z)+2.7,abajo-.12,z],.24,.36,hondo)
 for(let z=-579;z<-540;z+=1.15)barra([centro(z)-1.25,suelo+ALTO+.02,z],[centro(z)+1.25,suelo+ALTO+.02,z],.24,.16,'#5d4a3c')
 for(const d of [-.84,.84])barra([centro(-580)+d,suelo+ALTO+.16,-580],[centro(-540)+d,suelo+ALTO+.16,-540],.08,.14,'#6b4a3c')
}
