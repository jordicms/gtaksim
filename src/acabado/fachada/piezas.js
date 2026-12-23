import * as T from 'three'

// Piezas en el marco de la fachada: u hacia la derecha, y hacia arriba, v hacia
// la calle. Cada vértice lleva color, rugosidad, metal y luz ambiente.
export const acabados={
 //          rugosidad, metal
 piedra:[.86,0],hierro:[.46,.62],zinc:[.42,.68],plastico:[.55,0],barro:[.84,0],tela:[.95,0],yeso:[.92,0],goma:[.7,0],laton:[.3,.85],hoja:[.7,0],
 // Metal negativo: interior que se enciende al caer la noche.
 encendido:[.95,-1]
}
const V=(u,y,v)=>new T.Vector3(u,y,v),color=new T.Color()
export class Taller{
 constructor(punto,ambiente){this.punto=punto;this.ambiente=ambiente;this.mallas=new Map()}
 lote(m){
   if(!this.mallas.has(m))this.mallas.set(m,{p:[],n:[],uv:[],c:[],f:[],a:[]})
   return this.mallas.get(m)
 }
 vertice(l,p,n,uv,c,f,a){
   const q=this.punto(p.x,p.y,p.z),o=this.punto(0,0,0),d=this.punto(n.x,n.y,n.z)
   l.p.push(...q);l.n.push(d[0]-o[0],d[1]-o[1],d[2]-o[2]);l.uv.push(...uv);l.c.push(c.r,c.g,c.b);l.f.push(...f);l.a.push(a)
 }
 // Cuatro puntos en sentido antihorario vistos desde fuera.
 cara(m,ps,{c='#ffffff',de='piedra',uv,veta='u',a}={}){
   const l=this.lote(m),[A,B,C,D]=ps.map(p=>V(...p)),n=B.clone().sub(A).cross(D.clone().sub(A))
   if(n.lengthSq()<1e-12)n.copy(C).sub(B).cross(D.clone().sub(B))
   n.normalize();color.set(c)
   const f=acabados[de],q=[A,B,C,D],t=q.map((p,i)=>uv?uv[i]:Math.abs(n.z)>.6?(veta==='u'?[p.x,p.y]:[p.y,p.x]):Math.abs(n.x)>.6?(veta==='u'?[p.z,p.y]:[p.y,p.z]):(veta==='u'?[p.x,p.z]:[p.z,p.x]))
   const s=q.map(p=>a??this.ambiente(p,n))
   for(const i of [0,1,2,0,2,3])this.vertice(l,q[i],n,t[i],color,f,s[i])
 }
 // Prisma con las aristas de delante matadas: es donde brilla el canto.
 caja(m,{u,y,w,h,v0=0,v1,b=0,o={},fondo=false}){
   const l=u-w/2,r=u+w/2,t=y+h,k=v1-b
   this.cara(m,[[l+b,y+b,v1],[r-b,y+b,v1],[r-b,t-b,v1],[l+b,t-b,v1]],o)
   if(b){
     this.cara(m,[[l,y,k],[r,y,k],[r-b,y+b,v1],[l+b,y+b,v1]],o)
     this.cara(m,[[r,y,k],[r,t,k],[r-b,t-b,v1],[r-b,y+b,v1]],o)
     this.cara(m,[[r,t,k],[l,t,k],[l+b,t-b,v1],[r-b,t-b,v1]],o)
     this.cara(m,[[l,t,k],[l,y,k],[l+b,y+b,v1],[l+b,t-b,v1]],o)
   }
   this.cara(m,[[l,y,v0],[r,y,v0],[r,y,k],[l,y,k]],o)
   this.cara(m,[[l,t,k],[r,t,k],[r,t,v0],[l,t,v0]],o)
   this.cara(m,[[l,y,v0],[l,y,k],[l,t,k],[l,t,v0]],o)
   this.cara(m,[[r,y,k],[r,y,v0],[r,t,v0],[r,t,k]],o)
   if(fondo)this.cara(m,[[r,y,v0],[l,y,v0],[l,t,v0],[r,t,v0]],o)
 }
 // Moldura corrida: perfil [v,y] de abajo arriba.
 moldura(m,l,r,perfil,o={}){
   for(let i=1;i<perfil.length;i++){
     const [a,b]=perfil[i-1],[c,d]=perfil[i]
     this.cara(m,[[l,b,a],[r,b,a],[r,d,c],[l,d,c]],o)
   }
   for(const [x,s] of [[l,-1],[r,1]])for(let i=1;i<perfil.length;i++){
     const [a,b]=perfil[i-1],[c,d]=perfil[i],q=[[x,b,0],[x,b,a],[x,d,c],[x,d,0]]
     this.cara(m,s<0?q:q.reverse(),o)
   }
 }
 // Tubo por una lista de puntos, con normales suaves.
 tubo(m,ps,r,{lados=6,c='#ffffff',de='hierro',a,cerrado=false}={}){
   const l=this.lote(m),q=ps.map(p=>V(...p)),n=q.length;color.set(c)
   const f=acabados[de],anillos=q.map((p,i)=>{
     const d=q[cerrado?(i+1)%n:Math.min(n-1,i+1)].clone().sub(q[cerrado?(i+n-1)%n:Math.max(0,i-1)]).normalize()
     const x=(Math.abs(d.y)>.9?V(1,0,0):V(0,1,0)).cross(d).normalize(),y=d.clone().cross(x),s=a??this.ambiente(p,V(0,0,1))
     return Array.from({length:lados+1},(_,k)=>{
       const g=k/lados*2*Math.PI,nn=x.clone().multiplyScalar(Math.cos(g)).addScaledVector(y,Math.sin(g))
       return [p.clone().addScaledVector(nn,r),nn,[k/lados,i],color,f,s]
     })
   })
   for(let i=1;i<(cerrado?n+1:n);i++)for(let k=0;k<lados;k++){
     const A=anillos[i-1][k],B=anillos[i-1][k+1],C=anillos[i%n][k+1],D=anillos[i%n][k]
     for(const x of [A,B,C,A,C,D])this.vertice(l,...x)
   }
 }
 geometrias(){
   return Object.fromEntries([...this.mallas].map(([k,l])=>{
     const g=new T.BufferGeometry()
     for(const [n,v,s] of [['position',l.p,3],['normal',l.n,3],['uv',l.uv,2],['color',l.c,3],['oficio',l.f,2],['ambiente',l.a,1]])
       g.setAttribute(n,new T.Float32BufferAttribute(v,s))
     g.computeBoundingSphere();g.computeBoundingBox();g.name='Fachada · '+k
     return [k,g]
   }))
 }
}

// Cuánto cielo y calle ve un punto. Rayos fijos contra los vuelos y, si el
// punto está dentro de un hueco, contra el propio muro.
const rayos=Array.from({length:26},(_,i)=>{
 const y=1-2*(i+.5)/26,a=i*2.399963,r=Math.sqrt(1-y*y)
 return V(r*Math.cos(a),y,r*Math.sin(a))
})
export function luzAmbiente(huecos,vuelos){
 return (p,n)=>{
   let suma=0,ve=0
   for(const d of rayos){
     const peso=d.dot(n)
     if(peso<=.02)continue
     suma+=peso
     let libre=d.z>-.05||p.z>.01
     if(libre&&p.z<-.004){
       if(d.z<=.02)libre=false
       else{
         const t=-p.z/d.z,u=p.x+d.x*t,y=p.y+d.y*t
         libre=huecos.some(h=>u>h.l&&u<h.r&&y>h.b&&y<h.t)
       }
     }
     if(libre)for(const [l,r,b,t,v] of vuelos){
       // Caja pegada al muro: de v=0 a v.
       let lo=.012,hi=2.6
       for(const [o,k,a,z] of [[p.x,d.x,l,r],[p.y,d.y,b,t],[p.z,d.z,-.01,v]]){
         if(Math.abs(k)<1e-5){if(o<a||o>z)hi=-1;continue}
         const A=(a-o)/k,B=(z-o)/k
         lo=Math.max(lo,Math.min(A,B));hi=Math.min(hi,Math.max(A,B))
       }
       if(hi>lo){libre=false;break}
     }
     // El suelo devuelve menos luz que el cielo.
     if(libre)ve+=peso*(d.y<0?.72:1)
   }
   return suma?.1+.9*Math.min(1,ve/suma*1.12):1
 }
}
