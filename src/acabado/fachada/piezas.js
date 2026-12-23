import * as T from 'three'

// Piezas en el marco de la fachada: u hacia la derecha, y hacia arriba, v hacia
// la calle. Cada vértice lleva color y luz ambiente, y su rugosidad y metal.
export const acabados={
 //          rugosidad, metal
 piedra:[.86,0],hierro:[.46,.62],zinc:[.42,.68],plastico:[.55,0],lacado:[.38,0],barro:[.84,0],tela:[.95,0],yeso:[.92,0],goma:[.7,0],laton:[.3,.85],hoja:[.7,0],
 // Metal negativo: interior que se enciende al caer la noche.
 encendido:[.95,-1]
}
const colores=new Map(),tinte=new T.Color()
function lineal(c){
 let q=colores.get(c)
 if(!q){tinte.set(c);q=[tinte.r*255,tinte.g*255,tinte.b*255];colores.set(c,q)}
 return q
}
export function mezcla(hex,f,cal=0){
 const n=parseInt(hex.slice(1),16),p=[n>>16,n>>8&255,n&255].map((v,i)=>Math.max(0,Math.min(255,Math.round(v*f*(1+cal*(1-i))))))
 return '#'+p.map(v=>v.toString(16).padStart(2,'0')).join('')
}
export function multiplica(a,b){
 const [n,m]=[a,b].map(h=>parseInt(h.slice(1),16))
 return '#'+[16,8,0].map(s=>Math.round((n>>s&255)*(m>>s&255)/255).toString(16).padStart(2,'0')).join('')
}
export class Taller{
 constructor(punto,ambiente,fino=true){
   this.ambiente=ambiente;this.fino=fino;this.mallas=new Map();this.triangulos=0
   const o=punto(0,0,0),e=[punto(1,0,0),punto(0,1,0),punto(0,0,1)].map(p=>p.map((v,i)=>v-o[i]))
   this.o=o;this.e=e
 }
 lote(m){
   let l=this.mallas.get(m)
   if(!l)this.mallas.set(m,l={p:[],n:[],uv:[],c:[],f:[],i:[],total:0})
   return l
 }
 vertice(l,x,y,z,nx,ny,nz,s,t,c,f,a){
   const {o,e}=this
   l.p.push(o[0]+e[0][0]*x+e[1][0]*y+e[2][0]*z,o[1]+e[0][1]*x+e[1][1]*y+e[2][1]*z,o[2]+e[0][2]*x+e[1][2]*y+e[2][2]*z)
   l.n.push(127*(e[0][0]*nx+e[1][0]*ny+e[2][0]*nz),127*(e[0][1]*nx+e[1][1]*ny+e[2][1]*nz),127*(e[0][2]*nx+e[1][2]*ny+e[2][2]*nz),0)
   l.uv.push(s,t);l.c.push(c[0],c[1],c[2],a*255);l.f.push(f[0]*255,(f[1]+1)*127.5)
   return l.total++
 }
 // Cuatro puntos en sentido antihorario vistos desde fuera.
 cara(m,[A,B,C,D],{c='#ffffff',de='piedra',uv,veta='u',a}={}){
   let ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],wx=D[0]-A[0],wy=D[1]-A[1],wz=D[2]-A[2]
   if(ux*ux+uy*uy+uz*uz<1e-10){ux=C[0]-D[0];uy=C[1]-D[1];uz=C[2]-D[2]}
   if(wx*wx+wy*wy+wz*wz<1e-10){wx=C[0]-B[0];wy=C[1]-B[1];wz=C[2]-B[2]}
   let nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx
   const k=Math.hypot(nx,ny,nz)
   if(k<1e-9)return
   nx/=k;ny/=k;nz/=k
   const l=this.lote(m),q=[A,B,C,D],f=typeof de==='string'?acabados[de]:de,col=lineal(c),e=nz>.6||nz<-.6?0:nx>.6||nx<-.6?1:2,id=[]
   const chica=Math.max(Math.abs(A[0]-C[0]),Math.abs(A[1]-C[1]),Math.abs(A[2]-C[2]))<.3
   const comun=a??(chica?this.ambiente((A[0]+C[0])/2,(A[1]+C[1])/2,(A[2]+C[2])/2,nx,ny,nz):undefined)
   for(let i=0;i<4;i++){
     const p=q[i],s=e===1?p[2]:p[0],t=e===2?p[2]:p[1]
     id.push(this.vertice(l,p[0],p[1],p[2],nx,ny,nz,uv?uv[i][0]:veta==='u'?s:t,uv?uv[i][1]:veta==='u'?t:s,col,f,comun??this.ambiente(p[0],p[1],p[2],nx,ny,nz)))
   }
   l.i.push(id[0],id[1],id[2],id[0],id[2],id[3]);this.triangulos+=2
 }
 // Prisma con las aristas de delante matadas: es donde brilla el canto.
 caja(m,{u,y,w,h,v0=0,v1,b=0,o={},fondo=false}){
   if(!this.fino)b=0
   const l=u-w/2,r=u+w/2,t=y+h,k=v1-b
   this.cara(m,[[l+b,y+b,v1],[r-b,y+b,v1],[r-b,t-b,v1],[l+b,t-b,v1]],o)
   if(b){
     this.cara(m,[[l,y,k],[r,y,k],[r-b,y+b,v1],[l+b,y+b,v1]],o)
     this.cara(m,[[r,y,k],[r,t,k],[r-b,t-b,v1],[r-b,y+b,v1]],o)
     this.cara(m,[[r,t,k],[l,t,k],[l+b,t-b,v1],[r-b,t-b,v1]],o)
     this.cara(m,[[l,t,k],[l,y,k],[l+b,y+b,v1],[l+b,t-b,v1]],o)
   }
   if(!this.fino&&k-v0<.03)return
   this.cara(m,[[l,y,v0],[r,y,v0],[r,y,k],[l,y,k]],o)
   this.cara(m,[[l,t,k],[r,t,k],[r,t,v0],[l,t,v0]],o)
   this.cara(m,[[l,y,v0],[l,y,k],[l,t,k],[l,t,v0]],o)
   this.cara(m,[[r,y,k],[r,y,v0],[r,t,v0],[r,t,k]],o)
   if(fondo)this.cara(m,[[r,y,v0],[l,y,v0],[l,t,v0],[r,t,v0]],o)
 }
 // Moldura corrida: perfil [v,y] de abajo arriba.
 moldura(m,l,r,perfil,o={}){
   if(!this.fino&&perfil.length>4){
     const v=Math.max(...perfil.map(p=>p[0])),y=perfil[0][1],t=perfil.at(-1)[1]
     return this.caja(m,{u:(l+r)/2,y,w:r-l,h:t-y,v1:v*.8,o})
   }
   for(let i=1;i<perfil.length;i++){
     const [a,b]=perfil[i-1],[c,d]=perfil[i]
     this.cara(m,[[l,b,a],[r,b,a],[r,d,c],[l,d,c]],o)
     this.cara(m,[[l,b,0],[l,b,a],[l,d,c],[l,d,0]],o)
     this.cara(m,[[r,b,a],[r,b,0],[r,d,0],[r,d,c]],o)
   }
 }
 // Tubo por una lista de puntos, con normales suaves. De lejos, una cinta.
 tubo(m,ps,r,{lados=5,c='#ffffff',de='hierro',a,cerrado=false}={}){
   if(!this.fino){
     if(r<.0068||cerrado)return
     for(let i=1;i<ps.length;i++){
       const A=ps[i-1],B=ps[i],alto=Math.abs(B[1]-A[1])>Math.abs(B[0]-A[0])
       const d=alto?[r,0]:[0,r]
       this.cara(m,alto?[[A[0]-r,A[1],A[2]],[A[0]+r,A[1],A[2]],[B[0]+r,B[1],B[2]],[B[0]-r,B[1],B[2]]]:[[A[0],A[1]-d[1],A[2]],[B[0],B[1]-d[1],B[2]],[B[0],B[1]+d[1],B[2]],[A[0],A[1]+d[1],A[2]]],{c,de,a})
     }
     return
   }
   const l=this.lote(m),n=ps.length,f=acabados[de],col=lineal(c),base=l.total
   for(let i=0;i<n;i++){
     const p=ps[i],s=ps[cerrado?(i+1)%n:Math.min(n-1,i+1)],q=ps[cerrado?(i+n-1)%n:Math.max(0,i-1)]
     let dx=s[0]-q[0],dy=s[1]-q[1],dz=s[2]-q[2],k=Math.hypot(dx,dy,dz)||1
     dx/=k;dy/=k;dz/=k
     let [x,y,z]=Math.abs(dy)>.9?[0,-dz,dy]:[dz,0,-dx]
     k=Math.hypot(x,y,z);x/=k;y/=k;z/=k
     const X=dy*z-dz*y,Y=dz*x-dx*z,Z=dx*y-dy*x,luz=a??this.ambiente(p[0],p[1],p[2],0,0,1)
     for(let j=0;j<lados;j++){
       const g=j/lados*2*Math.PI,co=Math.cos(g),si=Math.sin(g),nx=x*co+X*si,ny=y*co+Y*si,nz=z*co+Z*si
       this.vertice(l,p[0]+nx*r,p[1]+ny*r,p[2]+nz*r,nx,ny,nz,j/lados,i,col,f,luz)
     }
   }
   for(let i=0;i<(cerrado?n:n-1);i++)for(let j=0;j<lados;j++){
     const A=base+i*lados+j,B=base+i*lados+(j+1)%lados,C=base+(i+1)%n*lados+(j+1)%lados,D=base+(i+1)%n*lados+j
     l.i.push(A,B,C,A,C,D)
   }
   this.triangulos+=2*lados*(cerrado?n:n-1)
 }
 geometrias(){
   return Object.fromEntries([...this.mallas].map(([k,l])=>{
     const g=new T.BufferGeometry()
     g.setAttribute('position',new T.BufferAttribute(new Float32Array(l.p),3))
     g.setAttribute('normal',new T.BufferAttribute(new Int8Array(l.n),4,true))
     g.setAttribute('uv',new T.BufferAttribute(new Float32Array(l.uv),2))
     g.setAttribute('tono',new T.BufferAttribute(new Uint8Array(l.c.map(v=>Math.max(0,Math.min(255,Math.round(v))))),4,true))
     g.setAttribute('oficio',new T.BufferAttribute(new Uint8Array(l.f.map(Math.round)),2,true))
     g.setIndex(new T.BufferAttribute(new Uint32Array(l.i),1))
     return [k,g]
   }))
 }
}
export const aro=(u,y,v,a,b,n=10)=>Array.from({length:n},(_,j)=>[u+Math.cos(j/n*2*Math.PI)*a,y+Math.sin(j/n*2*Math.PI)*b,v])

// Cuánto cielo y calle ve un punto. Rayos fijos contra los vuelos y, si el
// punto está dentro de un hueco, contra el propio muro. Se recuerda por celdas.
const N=20,rayos=Array.from({length:N},(_,i)=>{
 const y=1-2*(i+.5)/N,a=i*2.399963,r=Math.sqrt(1-y*y)
 return [r*Math.cos(a),y,r*Math.sin(a)]
})
export function luzAmbiente(huecos,vuelos){
 const visto=new Map()
 return (px,py,pz,nx,ny,nz)=>{
   const clave=(Math.round(px*9)+400)*1e9+(Math.round(py*9)+100)*1e5+(Math.round(pz*20)+60)*300+Math.round(nx*1.4+2)*36+Math.round(ny*1.4+2)*6+Math.round(nz*1.4+2)
   const antes=visto.get(clave)
   if(antes!==undefined)return antes
   let suma=0,ve=0
   for(const [dx,dy,dz] of rayos){
     const peso=dx*nx+dy*ny+dz*nz
     if(peso<=.02)continue
     suma+=peso
     let libre=dz>-.05||pz>.01
     if(libre&&pz<-.004){
       if(dz<=.02)libre=false
       else{
         const t=-pz/dz,u=px+dx*t,y=py+dy*t
         libre=huecos.some(h=>u>h.l&&u<h.r&&y>h.b&&y<h.t)
       }
     }
     if(libre)for(const [l,r,b,t,v] of vuelos){
       // Caja pegada al muro, de v=0 a v. La propia no se tapa a sí misma.
       if(px>l-.03&&px<r+.03&&py>b-.03&&py<t+.03&&pz>-.01&&pz<v+.03)continue
       let lo=.012,hi=2.6
       if(Math.abs(dx)<1e-5){if(px<l||px>r)continue}else{const A=(l-px)/dx,B=(r-px)/dx;lo=Math.max(lo,Math.min(A,B));hi=Math.min(hi,Math.max(A,B))}
       if(hi<=lo)continue
       if(Math.abs(dy)<1e-5){if(py<b||py>t)continue}else{const A=(b-py)/dy,B=(t-py)/dy;lo=Math.max(lo,Math.min(A,B));hi=Math.min(hi,Math.max(A,B))}
       if(hi<=lo)continue
       if(Math.abs(dz)<1e-5){if(pz<-.01||pz>v)continue}else{const A=(-.01-pz)/dz,B=(v-pz)/dz;lo=Math.max(lo,Math.min(A,B));hi=Math.min(hi,Math.max(A,B))}
       if(hi>lo){libre=false;break}
     }
     // El suelo devuelve menos luz que el cielo.
     if(libre)ve+=peso*(dy<0?.72:1)
   }
   const r=suma?.1+.9*Math.min(1,ve/suma*1.12):1
   visto.set(clave,r)
   return r
 }
}
