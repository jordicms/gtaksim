import {box} from '../art.js'
import {BufferGeometry,Float32BufferAttribute} from 'three'
import {sidePoint} from '../desert.js'

// Paneles azules de curva de la carretera del Desert, por fuera de las curvas cerradas.
// Cuáles los llevan es estimado: aquí, las que giran más de 70° con menos de 36 m de radio.
const giro=(a,b)=>Math.atan2(a[0]*b[1]-a[1]*b[0],a[0]*b[0]+a[1]*b[1])
export function curvas(corredor){
 const p=corredor?.profiles?.find(q=>q.kind==='desert')
 if(!p)return []
 const {points:l,half}=p,r=[]
 const rumbo=i=>{const a=l[Math.max(0,i-1)],b=l[Math.min(l.length-1,i+1)],d=Math.hypot(b.x-a.x,b.z-a.z)||1;return [(b.x-a.x)/d,(b.z-a.z)/d]}
 // Giro en los quince metros de alrededor de cada punto.
 const vira=l.map((q,i)=>{let a=i,b=i;while(a>0&&q.s-l[a].s<7.5)a--;while(b<l.length-1&&l[b].s-q.s<7.5)b++;return giro(rumbo(a),rumbo(b))/Math.max(1,l[b].s-l[a].s)})
 for(let i=0;i<l.length;){
   const k=Math.sign(vira[i])
   if(Math.abs(vira[i])<1/36){i++;continue}
   let j=i;while(j+1<l.length&&Math.sign(vira[j+1])===k&&Math.abs(vira[j+1])>=1/36)j++
   const s0=l[i].s,s1=l[j].s
   if(Math.abs(giro(rumbo(i),rumbo(j)))>1.22){
     const medio=(s0+s1)/2,n=Math.min(5,Math.max(3,Math.round((s1-s0)/9)))
     for(let q=0;q<n;q++){
       const s=medio+(q-(n-1)/2)*Math.min(8,(s1-s0)/n);let m=i;while(m<j&&l[m].s<s)m++
       const t=l[m]
       if(!p.clear(t))continue
       // El borde de fuera es el contrario al centro de la curva.
       const fuera=[-1,1].map(z=>sidePoint(t,z*(half+1.25))).sort((a,b)=>lejos(b,l[i],l[j])-lejos(a,l[i],l[j]))[0],[u,v]=rumbo(m)
       const dentro=(t.x-fuera[0])*-v+(t.z-fuera[2])*u
       r.push({x:fuera[0],z:fuera[2],y:t.y,a:-Math.atan2(u,-v),k:dentro>0?1:-1})
     }
   }
   i=j+1
 }
 return r
}
const lejos=(p,a,b)=>Math.hypot(p[0]-(a.x+b.x)/2,p[2]-(a.z+b.z)/2)
let punta
// Galón hacia +X, visible por las dos caras.
const galon=()=>{
 if(punta)return punta
 const p=[],cara=(...q)=>{for(const [x,y] of q)p.push(x,y,.034);for(const [x,y] of q.reverse())p.push(x,y,-.034)}
 for(const k of [-1,1]){const l=[[-.2,.32*k],[.02,.32*k],[.22,0],[0,0]];if(k<0)l.reverse();cara(l[2],l[1],l[0]);cara(l[3],l[2],l[0])}
 punta=new BufferGeometry();punta.setAttribute('position',new Float32BufferAttribute(p,3));punta.computeVertexNormals();return punta
}
export function panelCurva(batch,{x,z,y,a,k}){
 batch.add(box,'#8f9597',x,y+.5,z,.07,1.1,.07,a)
 batch.add(box,'#1b4f9e',x,y+1.35,z,.62,.8,.05,a)
 batch.add(galon(),'#f4f5f1',x,y+1.35,z,1,1,1,a+(k<0?Math.PI:0))
}
