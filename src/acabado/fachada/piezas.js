import * as T from 'three'

// Piezas en el marco de la fachada: u hacia la derecha, y hacia arriba, v hacia
// la calle. Cada vértice lleva color y luz ambiente, y su rugosidad y metal.
export const acabados={
 //          rugosidad, metal
 piedra:[.86,0],hierro:[.46,.62],zinc:[.42,.68],plastico:[.55,0],lacado:[.38,0],barro:[.84,0],tela:[.95,0],yeso:[.92,0],goma:[.7,0],laton:[.3,.85],hoja:[.7,0],
 // Metal negativo: interior que se enciende al caer la noche.
 // `lejana` es la misma ventana en la versión ligera, sin cuarto detrás.
 encendido:[.95,-1],lejana:[.88,-1]
}
// Caras que el sombreador dibuja con relieve: persianas de lamas, libretes de
// mallorquina y pliegues de cortina. Se marcan en la primera coordenada.
export const LAMAS=1000,LIBRETE=2000,PLIEGUES=-1000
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
export function entre(a,b,f){
 const [n,m]=[a,b].map(h=>parseInt(h.slice(1),16))
 return '#'+[16,8,0].map(s=>Math.round((n>>s&255)*(1-f)+(m>>s&255)*f).toString(16).padStart(2,'0')).join('')
}
export function multiplica(a,b){
 const [n,m]=[a,b].map(h=>parseInt(h.slice(1),16))
 return '#'+[16,8,0].map(s=>Math.round((n>>s&255)*(m>>s&255)/255).toString(16).padStart(2,'0')).join('')
}
// Cuatro puntos de un perfil: las puntas y los dos que menos lo deforman. Vuela lo
// mismo que el entero, y al acercarse la cornisa no crece de golpe.
const resumidos=new Map()
export function resume(perfil){
 const clave=perfil.map(p=>[p[0].toFixed(3),(p[1]-perfil[0][1]).toFixed(3)]).join(';'),fin=perfil.length-1
 let par=resumidos.get(clave)
 if(!par){
   const lejos=([x,y],[a,b],[c,d])=>{const u=c-a,v=d-b,l=u*u+v*v,k=l?Math.max(0,Math.min(1,((x-a)*u+(y-b)*v)/l)):0;return Math.hypot(x-a-u*k,y-b-v*k)}
   const peor=(i,j)=>{let m=0;for(let k=i+1;k<j;k++)m=Math.max(m,lejos(perfil[k],perfil[i],perfil[j]));return m}
   let mejor=1e9
   for(let i=1;i<fin-1;i++)for(let j=i+1;j<fin;j++){const e=Math.max(peor(0,i),peor(i,j),peor(j,fin));if(e<mejor-1e-9){mejor=e;par=[i,j]}}
   resumidos.set(clave,par)
 }
 return [perfil[0],perfil[par[0]],perfil[par[1]],perfil[fin]]
}
export class Taller{
 constructor(punto,ambiente,fino=true,funde){
   this.funde=funde;this.ambiente=ambiente;this.fino=fino;this.mallas=new Map();this.triangulos=0
   const o=punto(0,0,0),e=[punto(1,0,0),punto(0,1,0),punto(0,0,1)].map(p=>p.map((v,i)=>v-o[i]))
   this.o=o;this.e=e
 }
 lote(m){
   // En el móvil unos cuantos materiales van juntos para ahorrar llamadas.
   m=this.funde?.[m]??m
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
   // Un trozo de muro que no diga dónde está su huella no lleva ninguna.
   if(!uv&&(m==='revoco'||m==='ladrillo'))uv=[[-1,-1],[-1,-1],[-1,-1],[-1,-1]]
   let ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],wx=D[0]-A[0],wy=D[1]-A[1],wz=D[2]-A[2]
   if(ux*ux+uy*uy+uz*uz<1e-10){ux=C[0]-D[0];uy=C[1]-D[1];uz=C[2]-D[2]}
   if(wx*wx+wy*wy+wz*wz<1e-10){wx=C[0]-B[0];wy=C[1]-B[1];wz=C[2]-B[2]}
   let nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx
   const k=Math.hypot(nx,ny,nz)
   if(k<1e-9)return
   nx/=k;ny/=k;nz/=k
   const l=this.lote(m),q=[A,B,C,D],f=typeof de==='string'?acabados[de]:de,col=lineal(c),e=nz>.6||nz<-.6?0:nx>.6||nx<-.6?1:2,id=[]
   const chica=Math.max(Math.abs(A[0]-C[0]),Math.abs(A[1]-C[1]),Math.abs(A[2]-C[2]))<.3
   // Una pieza empotrada recibe la luz de lo que asoma, no de lo que esconde.
   const zs=[A[2],B[2],C[2],D[2]],lo=Math.min(...zs),hi=Math.max(...zs),z=lo<-.004&&hi>.01?hi*.7:(lo+hi)/2
   const comun=a??(chica?this.ambiente((A[0]+C[0])/2,(A[1]+C[1])/2,z,nx,ny,nz):undefined)
   for(let i=0;i<4;i++){
     const p=q[i],s=e===1?p[2]:p[0],t=e===2?p[2]:p[1]
     id.push(this.vertice(l,p[0],p[1],p[2],nx,ny,nz,uv?uv[i][0]:veta==='u'?s:t,uv?uv[i][1]:veta==='u'?t:s,col,f,comun??this.ambiente(p[0],p[1],p[2],nx,ny,nz)))
   }
   l.i.push(id[0],id[1],id[2],id[0],id[2],id[3]);this.triangulos+=2
 }
 // Prisma con las aristas de delante matadas: es donde brilla el canto.
 // `sin` quita las caras que no se ven: a abajo, t arriba, i izquierda, d derecha.
 caja(m,{u,y,w,h,v0=0,v1,b=0,o={},fondo=false,sin=''}){
   if(!this.fino||b<.007)b=0
   const l=u-w/2,r=u+w/2,t=y+h,k=v1-b
   this.cara(m,[[l+b,y+b,v1],[r-b,y+b,v1],[r-b,t-b,v1],[l+b,t-b,v1]],o)
   if(b){
     this.cara(m,[[l,y,k],[r,y,k],[r-b,y+b,v1],[l+b,y+b,v1]],o)
     this.cara(m,[[r,y,k],[r,t,k],[r-b,t-b,v1],[r-b,y+b,v1]],o)
     this.cara(m,[[r,t,k],[l,t,k],[l+b,t-b,v1],[r-b,t-b,v1]],o)
     this.cara(m,[[l,t,k],[l,y,k],[l+b,y+b,v1],[l+b,t-b,v1]],o)
   }
   if(!this.fino&&k-v0<.065)return
   if(!sin.includes('a'))this.cara(m,[[l,y,v0],[r,y,v0],[r,y,k],[l,y,k]],o)
   if(!sin.includes('t'))this.cara(m,[[l,t,k],[r,t,k],[r,t,v0],[l,t,v0]],o)
   if(!sin.includes('i'))this.cara(m,[[l,y,v0],[l,y,k],[l,t,k],[l,t,v0]],o)
   if(!sin.includes('d'))this.cara(m,[[r,y,k],[r,y,v0],[r,t,v0],[r,t,k]],o)
   if(fondo)this.cara(m,[[r,y,v0],[l,y,v0],[l,t,v0],[r,t,v0]],o)
 }
 // Moldura corrida: perfil [v,y] de abajo arriba. `esq` alarga cada punta
 // según lo que vuela, para que dos fachadas se encuentren a inglete.
 moldura(m,l,r,perfil,o={},esq=[0,0]){
   const [kl,kr]=esq
   if(!this.fino&&perfil.length>4)perfil=resume(perfil)
   for(let i=1;i<perfil.length;i++){
     const [a,b]=perfil[i-1],[c,d]=perfil[i]
     this.cara(m,[[l-kl*a,b,a],[r+kr*a,b,a],[r+kr*c,d,c],[l-kl*c,d,c]],o)
     if(!kl)this.cara(m,[[l,b,0],[l,b,a],[l,d,c],[l,d,0]],o)
     if(!kr)this.cara(m,[[r,b,a],[r,b,0],[r,d,0],[r,d,c]],o)
   }
 }
 // Pieza torneada: perfil [radio,y] de abajo arriba.
 torno(m,u,y,v,perfil,o={},n=8){
   if(!this.fino)n=4
   const p=(j,[ra,h])=>[u+Math.cos(j/n*2*Math.PI)*ra,y+h,v-Math.sin(j/n*2*Math.PI)*ra]
   for(let i=1;i<perfil.length;i++)for(let j=0;j<n;j++)this.cara(m,[p(j,perfil[i-1]),p(j+1,perfil[i-1]),p(j+1,perfil[i]),p(j,perfil[i])],o)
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
   const n=ps.length,l=this.lote(m),f=acabados[de],col=lineal(c),base=l.total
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
 geometrias(){return Object.fromEntries([...this.mallas].map(([m,l])=>[m,geometria(l)]))}
}
function geometria(l){
 const g=new T.BufferGeometry()
 const p=new Float32Array(l.p),N=new Int8Array(l.n),uv=new Float32Array(l.uv),c=new Uint8ClampedArray(l.c),f=new Uint8ClampedArray(l.f),i=new Uint32Array(l.i)
 g.setAttribute('position',new T.BufferAttribute(p,3))
 g.setAttribute('normal',new T.BufferAttribute(N,4,true))
 g.setAttribute('uv',new T.BufferAttribute(uv,2))
 g.setAttribute('tono',new T.BufferAttribute(new Uint8Array(c.buffer),4,true))
 g.setAttribute('oficio',new T.BufferAttribute(new Uint8Array(f.buffer),2,true))
 g.setIndex(new T.BufferAttribute(i,1))
 return g
}
export const aro=(u,y,v,a,b,n=10)=>Array.from({length:n},(_,j)=>[u+Math.cos(j/n*2*Math.PI)*a,y+Math.sin(j/n*2*Math.PI)*b,v])

// Paño de hierro o de calado: un solo plano donde el sombreador recorta cada
// barrote con su grueso real, mire por donde se mire.
const patrones=['barras','forja','tijera','reja','anillas','baranda','madera','cancela','calado','celosia','remate','balaustre','rombos']
const parecidos={trama:'calado',liston:'madera',escocia:'forja',chapa:'celosia'}
export function pano(k,A,B,h,kind,c,a){
 const L=Math.hypot(B[0]-A[0],B[2]-A[2]),i=Math.max(0,patrones.indexOf(parecidos[kind]??kind)),paso=[.115,.115,.16,.125,.42,.95,.9,.14,.66,.4,.5,.2,.34][i]
 const n=Math.max(1,Math.round(L/paso))*paso
 k.cara('hierro',[A,B,[B[0],B[1]+h,B[2]],[A[0],A[1]+h,A[2]]],{c,a,de:[i/15,h-1],uv:[[0,0],[n,0],[n,h],[0,h]]})
}

// Cuánto cielo y calle ve un punto. Rayos fijos contra los vuelos y, si el
// punto está dentro de un hueco, contra el propio muro. Se recuerda por celdas.
const N=20,rayos=Array.from({length:N},(_,i)=>{
 const y=1-2*(i+.5)/N,a=i*2.399963,r=Math.sqrt(1-y*y)
 return [r*Math.cos(a),y,r*Math.sin(a)]
})
export function luzAmbiente(huecos,vuelos){
 const visto=new Map(),cerca=[]
 return (px,py,pz,nx,ny,nz)=>{
   const clave=(Math.round(px*9)+400)*1e9+(Math.round(py*9)+100)*1e5+(Math.round(pz*20)+60)*300+Math.round(nx*1.4+2)*36+Math.round(ny*1.4+2)*6+Math.round(nz*1.4+2)
   const antes=visto.get(clave)
   if(antes!==undefined)return antes
   let suma=0,ve=0
   // Sin listas de paso: se pregunta por cada punto de cada fachada.
   cerca.length=0
   for(let i=0;i<vuelos.length;i++){const q=vuelos[i];if(px>q[0]-2.6&&px<q[1]+2.6&&py>q[2]-2.6&&py<q[3]+2.6)cerca.push(q)}
   for(let i=0;i<N;i++){
     const dx=rayos[i][0],dy=rayos[i][1],dz=rayos[i][2],peso=dx*nx+dy*ny+dz*nz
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
     if(libre)for(let j=0;j<cerca.length;j++){
       const q=cerca[j],l=q[0],r=q[1],b=q[2],t=q[3],v=q[4]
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
