import * as T from 'three'

// Piezas de un local en su propio marco: u a la derecha, y hacia arriba, v
// hacia la calle, en metros. Se guardan en milímetros enteros para que quepa
// toda la calle en unos pocos megas; la matriz de cada local las devuelve.
export const clases={pintura:0,ladrillo:1,losa:2,madera:3,lamas:4,liso:5,tela:6,granito:7,luz:8,hoja:9,producto:10,suelo:11,ropa:12,pantalla:13,envase:14,laja:15}
export const oficio={ // rugosidad, metal
 pintura:[.9,0],ladrillo:[.92,0],laja:[.9,0],losa:[.72,0],madera:[.55,0],lamas:[.5,.25],liso:[.36,0],tela:[.95,0],granito:[.5,0],luz:[.6,0],producto:[.8,0],suelo:[.7,0],ropa:[.9,0],pantalla:[.3,0],hoja:[.75,0],
 inox:[.28,.92],hierro:[.5,.6],goma:[.8,0]
}
const rgb=new Map()
export function rgbDe(c){
 let q=rgb.get(c)
 if(!q){const n=parseInt(c.slice(1,7),16);rgb.set(c,q=[n>>16,n>>8&255,n&255])}
 return q
}
export const tono=(c,f)=>'#'+rgbDe(c).map(v=>Math.max(0,Math.min(255,Math.round(v*f))).toString(16).padStart(2,'0')).join('')
export const mezcla=(a,b,t)=>{const p=rgbDe(a),q=rgbDe(b);return '#'+p.map((v,i)=>Math.round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('')}
export const claridad=c=>{const [r,g,b]=rgbDe(c);return (r*.3+g*.59+b*.11)/255}
export const viveza=c=>{const q=rgbDe(c);return (Math.max(...q)-Math.min(...q))/255}

export class Taller{
 constructor({fino=true,lejos,ambiente,W,H}){
   Object.assign(this,{fino,lejos,ambiente,W,H});this.lotes=new Map();this.triangulos=0;this.vano=[0,0,0,0]
 }
 lote(m){
   let l=this.lotes.get(m)
   if(!l)this.lotes.set(m,l={p:[],n:[],t:[],c:[],f:[],w:[],i:[],total:0})
   return l
 }
 // Hueco por el que entra el sol hasta lo que se dibuje a continuación.
 hueco(l,r,b,t){const {W,H}=this;this.vano=l===undefined?[0,0,0,0]:[(l/W+.5)*255,(r/W+.5)*255,b/H*255,t/H*255].map(v=>Math.max(0,Math.min(255,Math.round(v))))}
 vertice(l,x,y,z,nx,ny,nz,s,t,c,f,a){
   l.p.push(Math.round(x*1000),Math.round(y*1000),Math.round(z*1000),0)
   l.n.push(Math.round(nx*127),Math.round(ny*127),Math.round(nz*127),0)
   l.t.push(s,t);l.c.push(c[0],c[1],c[2],Math.max(0,Math.min(255,Math.round(a*255))));l.f.push(...f);l.w.push(...this.vano)
   return l.total++
 }
 mano(m,o){
   if(o.letra)return o.letra
   const k=o.de??'pintura',q=typeof k==='string'?oficio[k]??oficio.liso:k
   return m==='fondo'?[Math.round((o.dia??1)*255),Math.round((o.luz??0)*255),clases[o.clase]??clases.liso,o.dato??0]:[Math.round(q[0]*255),Math.round(q[1]*255),o.clase!==undefined?clases[o.clase]:clases[k]??clases.liso,o.dato??0]
 }
 // Dentro del local cada vértice lleva la luz que le dan sus lámparas.
 bano(m,f,...q){
   if(m!=='fondo'||!this.lamparas)return f
   const [dia,luz]=this.lamparas(...q)
   return [Math.min(255,Math.round(dia*f[0])),Math.min(255,Math.round(luz*255)),f[2],f[3]]
 }
 // Cuatro puntos en sentido antihorario vistos desde fuera.
 cara(m,q,o={}){
   const [A,B,C,D]=q
   let ux=C[0]-A[0],uy=C[1]-A[1],uz=C[2]-A[2],wx=D[0]-B[0],wy=D[1]-B[1],wz=D[2]-B[2]
   let nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx
   const k=Math.hypot(nx,ny,nz)
   if(k<1e-9)return
   nx/=k;ny/=k;nz/=k
   const l=this.lote(m),c=rgbDe(o.c??'#ffffff'),f=this.mano(m,o),e=Math.abs(nz)>.6?0:Math.abs(nx)>.6?1:2,esc=o.uv?1:400,id=[]
   const N=o.n
   for(let i=0;i<4;i++){
     const p=q[i],s=o.uv?o.uv[i][0]:(e===1?p[2]:p[0]),t=o.uv?o.uv[i][1]:(e===2?p[2]:p[1]-(o.base||0))
     const [mx,my,mz]=N?N[i]:[nx,ny,nz]
     const luz=m==='fondo'?1:o.a===undefined?this.ambiente(p[0],p[1],p[2],mx,my,mz,m,o):typeof o.a==='number'?o.a:o.a[i]
     id.push(this.vertice(l,p[0],p[1],p[2],mx,my,mz,Math.round(s*esc),Math.round(t*esc),c,this.bano(m,f,p[0],p[1],p[2],mx,my,mz),m==='fondo'?o.a??1:luz))
   }
   l.i.push(id[0],id[1],id[2],id[0],id[2],id[3]);this.triangulos+=2
 }
 // Prisma de v0 a v1 con las aristas de delante matadas. `sin` quita caras: a arriba, b abajo, l y r.
 caja(m,{u,y,w,h,v0=0,v1,b=0,o={},sin='',fondo=false}){
   if(this.poda&&m==='fondo'&&Math.max(w,h,v1-v0)<this.poda)return
   if(!this.fino)b=0
   const l=u-w/2,r=u+w/2,t=y+h,k=v1-b
   if(b){
     const n=.707
     this.cara(m,[[l+b,y+b,v1],[r-b,y+b,v1],[r-b,t-b,v1],[l+b,t-b,v1]],o)
     this.cara(m,[[l,y,k],[r,y,k],[r-b,y+b,v1],[l+b,y+b,v1]],o)
     this.cara(m,[[r,y,k],[r,t,k],[r-b,t-b,v1],[r-b,y+b,v1]],o)
     this.cara(m,[[r,t,k],[l,t,k],[l+b,t-b,v1],[r-b,t-b,v1]],o)
     this.cara(m,[[l,t,k],[l,y,k],[l+b,y+b,v1],[l+b,t-b,v1]],o)
   }else this.cara(m,[[l,y,v1],[r,y,v1],[r,t,v1],[l,t,v1]],o)
   if(!this.fino&&k-v0<.025)return
   if(!sin.includes('b'))this.cara(m,[[l,y,v0],[r,y,v0],[r,y,k],[l,y,k]],o)
   if(!sin.includes('a'))this.cara(m,[[l,t,k],[r,t,k],[r,t,v0],[l,t,v0]],o)
   if(!sin.includes('l'))this.cara(m,[[l,y,v0],[l,y,k],[l,t,k],[l,t,v0]],o)
   if(!sin.includes('r'))this.cara(m,[[r,y,k],[r,y,v0],[r,t,v0],[r,t,k]],o)
   if(fondo)this.cara(m,[[r,y,v0],[l,y,v0],[l,t,v0],[r,t,v0]],o)
 }
 // Moldura corrida: perfil [v,y] de abajo arriba.
 moldura(m,l,r,perfil,o={},puntas=true){
   for(let i=1;i<perfil.length;i++){
     const [a,b]=perfil[i-1],[c,d]=perfil[i]
     this.cara(m,[[l,b,a],[r,b,a],[r,d,c],[l,d,c]],o)
   }
   if(puntas){
     const y0=perfil[0][1],y1=perfil.at(-1)[1],z=Math.min(perfil[0][0],perfil.at(-1)[0])
     for(let i=1;i<perfil.length;i++){
       const [a,b]=perfil[i-1],[c,d]=perfil[i]
       this.cara(m,[[l,b,z],[l,b,a],[l,d,c],[l,d,z]],o);this.cara(m,[[r,b,a],[r,b,z],[r,d,z],[r,d,c]],o)
     }
   }
 }
 // Tubo por una lista de puntos, con normales suaves.
 tubo(m,ps,r,o={},lados=6){
   if(!this.fino)lados=3
   const l=this.lote(m),c=rgbDe(o.c??'#ffffff'),f=this.mano(m,o),n=ps.length,base=l.total
   for(let i=0;i<n;i++){
     const p=ps[i],s=ps[Math.min(n-1,i+1)],q=ps[Math.max(0,i-1)]
     let dx=s[0]-q[0],dy=s[1]-q[1],dz=s[2]-q[2],k=Math.hypot(dx,dy,dz)||1
     dx/=k;dy/=k;dz/=k
     let [x,y,z]=Math.abs(dy)>.9?[0,-dz,dy]:[dz,0,-dx]
     k=Math.hypot(x,y,z)||1;x/=k;y/=k;z/=k
     const X=dy*z-dz*y,Y=dz*x-dx*z,Z=dx*y-dy*x,R=Array.isArray(r)?r[i]:r
     const luz=o.a??(m==='fondo'?1:this.ambiente(p[0],p[1],p[2],0,0,1,m,o))
     for(let j=0;j<lados;j++){
       const g=j/lados*2*Math.PI,co=Math.cos(g),si=Math.sin(g),nx=x*co+X*si,ny=y*co+Y*si,nz=z*co+Z*si
       this.vertice(l,p[0]+nx*R,p[1]+ny*R,p[2]+nz*R,nx,ny,nz,Math.round(j/lados*400),i*100,c,this.bano(m,f,p[0]+nx*R,p[1]+ny*R,p[2]+nz*R,nx,ny,nz),luz)
     }
   }
   for(let i=0;i<n-1;i++)for(let j=0;j<lados;j++){
     const A=base+i*lados+j,B=base+i*lados+(j+1)%lados
     l.i.push(A,B,B+lados,A,B+lados,A+lados)
   }
   this.triangulos+=2*lados*(n-1)
 }
 // Cuerpo de revolución de eje vertical: perfil [radio,y].
 torno(m,u,v,perfil,o={},lados=10,sx=1,sz=1){
   if(this.poda&&m==='fondo'&&Math.max(...perfil.map(q=>2*q[0]),perfil.at(-1)[1]-perfil[0][1])<this.poda)return
   if(!this.fino)lados=Math.min(lados,this.lejos?4:5)
   const l=this.lote(m),c=rgbDe(o.c??'#ffffff'),f=this.mano(m,o),base=l.total,n=perfil.length
   for(let i=0;i<n;i++){
     const [r,y]=perfil[i],[r0,y0]=perfil[Math.max(0,i-1)],[r1,y1]=perfil[Math.min(n-1,i+1)]
     let a=y1-y0,b=r0-r1;const k=Math.hypot(a,b)||1;a/=k;b/=k
     for(let j=0;j<=lados;j++){
       const g=j/lados*2*Math.PI,co=Math.cos(g),si=Math.sin(g),x=u+co*r*sx,z=v+si*r*sz
       this.vertice(l,x,y,z,co*a,b,si*a,Math.round(j/lados*400),Math.round(y*400),c,this.bano(m,f,x,y,z,co*a,b,si*a),o.a??(m==='fondo'?1:this.ambiente(x,y,z,co*a,b,si*a,m,o)))
     }
   }
   const q=lados+1
   for(let i=0;i<n-1;i++)for(let j=0;j<lados;j++){
     const A=base+i*q+j,B=A+1
     l.i.push(A,A+q,B+q,A,B+q,B)
   }
   this.triangulos+=2*lados*(n-1)
 }
 // Disco o elipse mirando a la calle.
 disco(m,u,y,v,a,b,o={},n=18){
   if(!this.fino)n=8
   const l=this.lote(m),c=rgbDe(o.c??'#ffffff'),f=this.mano(m,o),luz=o.a??(m==='fondo'?1:this.ambiente(u,y,v,0,0,1,m,o)),base=l.total,g0=this.bano(m,f,u,y,v,0,0,1)
   this.vertice(l,u,y,v,0,0,1,0,0,c,g0,luz)
   for(let j=0;j<n;j++){const g=j/n*2*Math.PI;this.vertice(l,u+Math.cos(g)*a,y+Math.sin(g)*b,v,0,0,1,0,0,c,g0,luz)}
   for(let j=0;j<n;j++)l.i.push(base,base+1+j,base+1+(j+1)%n)
   this.triangulos+=n
 }
 geometrias(){
   return Object.fromEntries([...this.lotes].filter(([,l])=>l.i.length).map(([k,l])=>{
     const g=new T.BufferGeometry(),letras=k==='letras'
     const clava=(n,A,a,s,norma)=>g.setAttribute(n,new T.BufferAttribute(new A(a),s,norma))
     clava('position',Int16Array,l.p,4,false);clava('normal',Int8Array,l.n,4,true)
     clava('trama',letras?Uint16Array:Int16Array,l.t,2,letras)
     clava('tono',Uint8Array,l.c,4,true);clava('oficio',Uint8Array,l.f,4,true);clava('vano',Uint8Array,l.w,4,true)
     g.setIndex(new T.BufferAttribute(new Uint32Array(l.i),1))
     return [k,g]
   }))
 }
}
export {T}

// Cuánto cielo ve un punto de la fachada: rayos fijos contra los vuelos
// (toldo, rótulo, balcón). Dentro de un hueco, contra el propio muro.
const rayos=Array.from({length:18},(_,i)=>{
 const y=1-2*(i+.5)/18,a=i*2.399963,r=Math.sqrt(1-y*y)
 return [r*Math.cos(a),y,r*Math.sin(a)]
})
export function luzAmbiente(huecos,vuelos){
 const visto=new Map()
 return (px,py,pz,nx,ny,nz)=>{
   const clave=(Math.round(px*7)+400)*1e9+(Math.round(py*7)+100)*1e5+(Math.round(pz*14)+60)*300+Math.round(nx*1.4+2)*36+Math.round(ny*1.4+2)*6+Math.round(nz*1.4+2)
   const antes=visto.get(clave)
   if(antes!==undefined)return antes
   let suma=0,ve=0
   for(const [dx,dy,dz] of rayos){
     const peso=dx*nx+dy*ny+dz*nz
     if(peso<=.02)continue
     suma+=peso
     let libre=dz>-.05||pz>.12
     if(libre&&pz<.04){
       if(dz<=.02)libre=false
       else{const t=(.07-pz)/dz,u=px+dx*t,y=py+dy*t;libre=huecos.some(h=>u>h.l&&u<h.r&&y>h.b&&y<h.t)}
     }
     if(libre)for(const [l,r,b,t,v0,v] of vuelos){
       if(px>l-.03&&px<r+.03&&py>b-.03&&py<t+.03&&pz>v0-.03&&pz<v+.03)continue
       let lo=.012,hi=2.6
       for(const [p,d,a,b1] of [[px,dx,l,r],[py,dy,b,t],[pz,dz,v0,v]]){
         if(Math.abs(d)<1e-5){if(p<a||p>b1)hi=-1;continue}
         const A=(a-p)/d,B=(b1-p)/d;lo=Math.max(lo,Math.min(A,B));hi=Math.min(hi,Math.max(A,B))
       }
       if(hi>lo){libre=false;break}
     }
     if(libre)ve+=peso*(dy<0?.72:1)
   }
   const r=suma?.1+.9*Math.min(1,ve/suma*1.12):1
   visto.set(clave,r)
   return r
 }
}
