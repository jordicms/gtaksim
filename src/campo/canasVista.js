import {BufferGeometry,Float32BufferAttribute} from 'three'
import {Surface} from '../art.js'
import {random} from '../geo.js'
import {bordillo} from '../viario/glorieta.js'
import {borde,canas,rotondaSur} from './canas.js'

// Una mata de cañas de un metro de alto: tallos de un triángulo y cuatro plumeros.
let mata
function forma(){
 if(mata)return mata
 const r=random(77),p=[],c=[],cara=(q,t)=>{p.push(...q.flat());for(let i=0;i<3;i++)c.push(...t)}
 for(let i=0;i<14;i++){
   const a=i*2.4,d=.05+.4*r(),x=d*Math.cos(a),z=d*Math.sin(a),h=.6+.35*r(),w=.035+.03*r(),b=a+1.2,t=.75+.25*r()
   const punta=[x*1.5,h,z*1.5]
   cara([[x-w*Math.cos(b),0,z-w*Math.sin(b)],[x+w*Math.cos(b),0,z+w*Math.sin(b)],punta],[.8*t,.76*t,.5*t])
   if(i%4===0)for(const k of [-1,1])cara([punta,[punta[0]+k*.05,h+.09,punta[2]+.03],[punta[0],h+.22,punta[2]]],[.9,.84,.68])
 }
 mata=new BufferGeometry()
 mata.setAttribute('position',new Float32BufferAttribute(p,3));mata.setAttribute('color',new Float32BufferAttribute(c,3))
 mata.computeVertexNormals();return mata
}
const tonos=['#e6d9a8','#d8c890','#c9c08a','#efe2b8']
export function dibujaRotondaSur(batch,root,height,capa){
 const canto=new Surface(),{x,z}=rotondaSur,n=borde.length
 bordillo({paving:canto,height},borde,{tipo:'bicolor',alto:.17,cerrado:true,dentro:dentro(borde)})
 canto.flush(root)
 // Césped: tres anillos de unos tres metros hacia el centro.
 const en=(q,f,y=.15)=>{const u=x+(q[0]-x)*f,v=z+(q[1]-z)*f;return [u,height(u,v)+y,v]}
 const f=[.993,.92,.84,.76]
 for(let i=0;i<n;i++){
   const a=borde[i],b=borde[(i+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2]
   for(const [q,s] of [[a,m],[m,b]])for(let j=1;j<f.length;j++)
     capa.quad(en(q,f[j-1]),en(s,f[j-1]),en(s,f[j],j===3?.02:.15),en(q,f[j],j===3?.02:.15),j===3?'#95a05c':'#75994a')
 }
 for(const [u,v,h,a,t] of canas)batch.add(forma(),tonos[t],u,height(u,v)-.05,v,h*.8,h,h*.8,a)
}
const dentro=p=>p.reduce((s,q,i)=>{const r=p[(i+1)%p.length];return s+q[0]*r[1]-r[0]*q[1]},0)>0?1:-1
