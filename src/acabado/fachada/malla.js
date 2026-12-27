import * as T from 'three'
import {recortar} from '../piloto/recorte.js'

// Sitio que se presta y se devuelve, en una sola dimensión: vértices, índices
// o columnas de la lámina de huellas. Los huecos vecinos se vuelven a juntar.
export class Tramos{
 constructor(n){this.total=n;this.libres=[[0,n]]}
 // Otro igual, para probar si algo cabe sin tocar este.
 copia(){const t=new Tramos(this.total);t.libres=this.libres.map(h=>[...h]);return t}
 pedir(n){
   let mejor=-1
   for(let i=0;i<this.libres.length;i++){const l=this.libres[i][1];if(l>=n&&(mejor<0||l<this.libres[mejor][1]))mejor=i}
   if(mejor<0)return -1
   const h=this.libres[mejor],en=h[0]
   if(h[1]===n)this.libres.splice(mejor,1);else{h[0]+=n;h[1]-=n}
   return en
 }
 soltar(en,n){
   const l=this.libres
   let i=l.findIndex(h=>h[0]>en)
   if(i<0)i=l.length
   l.splice(i,0,[en,n])
   if(l[i+1]&&en+n===l[i+1][0]){l[i][1]+=l[i+1][1];l.splice(i+1,1)}
   if(i&&l[i-1][0]+l[i-1][1]===l[i][0]){l[i-1][1]+=l[i][1];l.splice(i,1)}
 }
 hay(n){return this.libres.some(h=>h[1]>=n)}
 get ocupado(){return this.total-this.libres.reduce((t,h)=>t+h[1],0)}
}

// Un lote de Three de tamaño fijo del que se puede quitar lo que queda lejos y
// volver a usar su sitio. BatchedMesh solo sabe crecer o rehacerse entero.
export class MallaViva extends T.BatchedMesh{
 // `comun`: los índices de caras de cuatro puntos, siempre iguales, que comparten
 // todas las hojas. Con ellos no hace falta guardar los de cada pieza.
 constructor(piezas,vertices,indices,material,comun){
   super(piezas,vertices,comun?vertices*1.5:indices,material)
   this.comun=comun;this.sitioV=new Tramos(vertices);this.sitioI=comun?null:new Tramos(indices);this.fichas=new Map();this.aLaVista=0;this.apartadas=new Map()
 }
 setVisibleAt(id,si){if(this.getVisibleAt(id)!==si)this.aLaVista+=si?1:-1;return super.setVisibleAt(id,si)}
 // Lo apartado no se manda en la vista de la cámara `principal`. Con 1 sigue dando
 // sombra y saliendo en el espejo, que se dibujan con otra cámara; con 2, solo sale
 // en el espejo. Con 0 vuelve a estar en todo.
 apartar(id,modo){
   if((this.apartadas.get(id)??0)===modo)return
   modo?this.apartadas.set(id,modo):this.apartadas.delete(id);this._visibilityChanged=true
 }
 onBeforeRender(renderer,scene,camera,...q){
   // A la sombra se llega sin escena.
   const corta=!this.apartadas.size?0:camera===this.principal?1:scene?0:2
   if(corta!==(this.corta??0)){this.corta=corta;this._visibilityChanged=true}
   if(!corta||!this._visibilityChanged)return super.onBeforeRender(renderer,scene,camera,...q)
   const quitadas=[]
   for(const [id,modo] of this.apartadas)if(modo>=corta){const s=this._instanceInfo[id];if(s.visible){s.visible=false;quitadas.push(s)}}
   super.onBeforeRender(renderer,scene,camera,...q)
   for(const s of quitadas)s.visible=true
 }
 _initializeGeometry(g){
   const nueva=!this._geometryInitialized
   super._initializeGeometry(g)
   // La cuarta cifra de la posición también se usa: el mismo búfer, con dos nombres.
   if(nueva&&g.attributes.sitio)this.geometry.setAttribute('sitio',this.geometry.attributes.position)
   if(nueva&&this.comun)this.geometry.setIndex(this.comun)
 }
 // Como la de Three, pero copia de golpe en vez de número a número.
 setGeometryAt(id,g){
   const s=this._geometryInfo[id],n=g.attributes.position.count,ind=g.index.array,suyo=this.geometry.index
   for(const [nombre,a] of Object.entries(this.geometry.attributes)){
     if(nombre==='sitio')continue
     a.array.set(g.attributes[nombre].array,s.vertexStart*a.itemSize)
     a.needsUpdate=true;a.addUpdateRange(s.vertexStart*a.itemSize,n*a.itemSize)
   }
   if(!this.comun){
     for(let i=0;i<ind.length;i++)suyo.array[s.indexStart+i]=s.vertexStart+ind[i]
     suyo.needsUpdate=true;suyo.addUpdateRange(s.indexStart,ind.length)
   }
   s.vertexCount=n;s.start=s.indexStart;s.count=s.indexCount=ind.length
   s.boundingBox=s.boundingSphere=null;this._visibilityChanged=true
   return id
 }
 // Devuelve la pieza, o -1 si no cabe. nv y ni reservan de más, para cambiarla
 // luego por otra en el mismo sitio.
 poner(g,matriz,nv=g.attributes.position.count,ni=g.index.count){
   if(this.fichas.size>=this.maxInstanceCount)return -1
   const v=this.sitioV.pedir(nv)
   if(v<0)return -1
   const i=this.comun?v*1.5:this.sitioI.pedir(ni)
   if(i<0){this.sitioV.soltar(v,nv);return -1}
   this._nextVertexStart=v;this._nextIndexStart=i
   const forma=this.addGeometry(g,nv,ni),id=this.addInstance(forma)
   this.aLaVista++
   this.setMatrixAt(id,matriz);this.setVisibleAt(id,false)
   this.fichas.set(id,[forma,v,nv,i,ni])
   return id
 }
 // Si cabría, sin ponerla.
 cabria(nv,ni){return this.fichas.size<this.maxInstanceCount&&this.sitioV.hay(nv)&&(!!this.comun||this.sitioI.hay(ni))}
 quitar(id){
   const [forma,v,nv,i,ni]=this.fichas.get(id)
   if(this.getVisibleAt(id))this.aLaVista--
   this.fichas.delete(id);this.apartadas.delete(id);this.deleteGeometry(forma)
   this.sitioV.soltar(v,nv);this.sitioI?.soltar(i,ni)
 }
 // La misma pieza que trajo `poner`, leída de esta hoja, para pasarla a otra.
 sacar(id){
   const [,v,nv,i,ni]=this.fichas.get(id),g=new T.BufferGeometry(),ya=new Map()
   for(const [k,a] of Object.entries(this.geometry.attributes)){
     if(!ya.has(a))ya.set(a,new T.BufferAttribute(a.array.subarray(v*a.itemSize,(v+nv)*a.itemSize),a.itemSize,a.normalized))
     g.setAttribute(k,ya.get(a))
   }
   const ind=this.geometry.index.array
   g.setIndex(new T.BufferAttribute(this.comun?ind.subarray(0,ni):ind.slice(i,i+ni).map(x=>x-v),1))
   return g
 }
 // Los índices comunes son de todas: al cerrar una hoja no se tiran.
 cerrar(){if(this.comun)this.geometry.index=null;this.removeFromParent();this.dispose()}
 get bytes(){
   let t=this.comun?0:this.geometry.index?.array.byteLength??0
   for(const a of new Set(Object.values(this.geometry.attributes)))t+=a.array.byteLength
   return t
 }
}

// El sitio de un material, en hojas que se piden cuando hacen falta y se devuelven
// al quedarse vacías. Casi toda la ciudad gasta menos que con una reserva fija, y
// donde se juntan muchas casas hay para todas. Con menos de 65.536 vértices por
// hoja, además, cada índice ocupa dos bytes en vez de cuatro.
// `cuenta` la comparten todos los materiales: {tope, usado}, en bytes.
const VACIA=600
export const carasDe=vertices=>{
 const a=new Uint16Array(vertices*1.5)
 for(let v=0,i=0;v<vertices;v+=4)for(const e of [0,1,2,0,2,3])a[i++]=v+e
 return new T.BufferAttribute(a,1)
}
// Una torre de 80 metros no cabe en ninguna hoja, y abrirlas todas a su medida
// gastaría sitio en cada calle. Todo son caras de cuatro puntos con los índices en
// el mismo orden: se parte entre dos caras y cada trozo va donde haya hueco.
export function trocear(g,tope=Infinity){
 const n=g.attributes.position.count
 if(n<=tope)return [g]
 const paso=Math.floor(tope/4)*4,out=[],ya=new Map()
 for(let v=0;v<n;v+=paso){
   const m=Math.min(paso,n-v),t=new T.BufferGeometry();ya.clear()
   for(const [k,a] of Object.entries(g.attributes)){
     if(!ya.has(a))ya.set(a,new T.BufferAttribute(a.array.subarray(v*a.itemSize,(v+m)*a.itemSize),a.itemSize,a.normalized))
     t.setAttribute(k,ya.get(a))
   }
   t.setIndex(new T.BufferAttribute(g.index.array.subarray(0,m*1.5),1));out.push(t)
 }
 return out
}
// Quien guarda la pieza se entera si cambia de hoja: es la misma pareja.
const apunta=(m,id)=>{const par=[m,id];m.fichas.get(id)[5]=par;return par}
export class Hojas{
 // `ancho`: bytes por vértice; `comun`: si los índices son los de todos.
 constructor(piezas,[vertices,indices],cuenta,nueva,ancho=20,comun=false){
   Object.assign(this,{piezas,vertices,indices:comun?vertices*1.5:indices,cuenta,nueva,hojas:[]})
   this.peso=vertices*ancho+(comun?0:indices*(vertices>65535?4:2))
   // Lo que pasa de media hoja se parte: así no deja medias hojas vacías.
   this.trozo=vertices>>1
   // La primera está siempre: así su sombreador se prepara al arrancar.
   this.abrir()
 }
 abrir(){
   const m=this.nueva(this.piezas,this.vertices,this.indices)
   m.lote=this;m.vacia=0;this.cuenta.usado+=this.peso;this.hojas.push(m);return m
 }
 cabe(){return this.cuenta.usado+this.peso<=this.cuenta.tope}
 // Devuelve [hoja, pieza], o null si no hay sitio ni se puede abrir otra.
 poner(g,matriz){
   for(const m of this.hojas){const id=m.poner(g,matriz);if(id>=0){m.vacia=0;return apunta(m,id)}}
   if(!this.cabe()||g.attributes.position.count>this.vertices||g.index.count>this.indices)return null
   const m=this.abrir(),id=m.poner(g,matriz)
   return id<0?null:apunta(m,id)
 }
 // Cada hoja se dibuja aparte, y al andar quedan varias a medias. Si todo cabe en
 // una menos, la más vacía pasa sus piezas a las demás y se cierra. Tiene que
 // sobrar algo de sitio, para no volver a abrirla enseguida.
 juntar(){
   if(this.hojas.length<2)return false
   const de=this.hojas.slice(1).reduce((a,b)=>b.sitioV.ocupado<a.sitioV.ocupado?b:a),otras=this.hojas.filter(m=>m!==de)
   if(de.sitioV.ocupado>otras.reduce((t,m)=>t+m.sitioV.total-m.sitioV.ocupado,0)-this.vertices*.12)return false
   const prueba=otras.map(m=>({m,v:m.sitioV.copia(),i:m.sitioI?.copia(),n:m.maxInstanceCount-m.fichas.size})),van=[]
   for(const [id,f] of [...de.fichas].sort((a,b)=>b[1][2]-a[1][2])){
     const [,,nv,,ni]=f,q=prueba.find(q=>{
       if(!q.n)return false
       const v=q.v.pedir(nv);if(v<0)return false
       if(q.i&&q.i.pedir(ni)<0){q.v.soltar(v,nv);return false}
       q.n--;return true
     })
     if(!q)return false
     van.push([id,q.m,f[5]])
   }
   const matriz=new T.Matrix4()
   for(const [id,m,par] of van){
     de.getMatrixAt(id,matriz)
     const n=m.poner(de.sacar(id),matriz)
     m.setVisibleAt(n,de.getVisibleAt(id));m.apartar(n,de.apartadas.get(id)??0);m.vacia=0
     par[0]=m;par[1]=n;m.fichas.get(n)[5]=par
     m.visible||=de.visible
   }
   this.hojas.splice(this.hojas.indexOf(de),1);this.cuenta.usado-=this.peso;de.cerrar()
   return true
 }
 // Se cierran las que llevan un rato vacías; con `ya`, todas las vacías.
 repasar(cuadro,ya=false){
   let algo=false
   for(let i=this.hojas.length-1;i>0;i--){
     const m=this.hojas[i]
     if(m.fichas.size){m.vacia=0;continue}
     m.vacia||=cuadro
     if(!ya&&cuadro-m.vacia<VACIA)continue
     this.hojas.splice(i,1);this.cuenta.usado-=this.peso;m.cerrar();algo=true
   }
   return algo
 }
 get bytes(){return this.hojas.reduce((t,m)=>t+m.bytes,0)}
}

// Cómo se guarda cada coordenada de dibujo en 16 bits: metros en milímetros;
// en «vario», la clase de trama y sus vueltas; en los muros, la lámina.
export const trama={vario:[1,100],muro:[32767,32767],metros:[1000,1000]}
const escalaDe=n=>n==='vario'?trama.vario:n==='revoco'||n==='ladrillo'?trama.muro:trama.metros
// Rugosidad y metal que usa cada material: nunca más de dieciséis parejas.
const paletas={}
export const paletaDe=n=>paletas[n]??=Object.assign(new Float32Array(32),{cuantos:0})
export function acabado(paleta,r,m){
 let mejor=0,d=1e9
 for(let i=0;i<paleta.cuantos;i++){const e=Math.abs(paleta[i*2]*255-r)+Math.abs(paleta[i*2+1]*255-m);if(e<d){d=e;mejor=i}}
 if(d>.5&&paleta.cuantos<16){mejor=paleta.cuantos++;paleta[mejor*2]=r/255;paleta[mejor*2+1]=m/255}
 return mejor
}
// Una dirección en doce bits, plegando las ocho caras de la esfera en un cuadrado
// de 61 por 61. Las que siguen los ejes de la fachada y las que van a 45 grados,
// casi todas, salen exactas; el resto, a menos de tres grados.
const signo=v=>v<0?-1:1
export function desplegar(a,b){
 let x=a/30-1,y=b/30-1;const z=1-Math.abs(x)-Math.abs(y),t=Math.max(0,-z)
 x-=signo(x)*t;y-=signo(y)*t
 const l=Math.hypot(x,y,z);return [x/l,y/l,z/l]
}
export function plegar(x,y,z){
 const s=Math.abs(x)+Math.abs(y)+Math.abs(z)||1;let u=x/s,v=y/s,mejor=0,nota=-2
 if(z<0)[u,v]=[(1-Math.abs(v))*signo(u),(1-Math.abs(u))*signo(v)]
 for(const a of [Math.floor(u*30+30),Math.ceil(u*30+30)])for(const b of [Math.floor(v*30+30),Math.ceil(v*30+30)]){
   const q=desplegar(a,b),n=q[0]*x+q[1]*y+q[2]*z
   if(n>nota+1e-7){nota=n;mejor=a+b*64}
 }
 return mejor
}
// El hierro lleva en la rugosidad su dibujo y su alto: no cabe en una paleta.
export const conNormal=nombre=>nombre==='hierro'
// 20 bytes por vértice en vez de 30: posición en décimas de milímetro desde el
// centro de la pieza, y con ella la rugosidad y el metal; normal, trama y tono.
// `menudo` quita lo que de lejos no llega a un punto de la pantalla.
// Con `eje`, hacia dónde corre la fachada en planta, son 16: la pieza se guarda
// girada, y junto a la posición van la normal, en doce bits, y su acabado, en cuatro.
// `cota`: de esa altura para arriba, sin las caras estrechas que miran al cielo ni los
// cantos laterales de menos de 3 cm. Desde la calle no se ven, y en una torre son muchas.
export function compactar(nombre,g,menudo=0,eje,cota=Infinity){
 if(conNormal(nombre))eje=null
 const {position:p,normal,uv,tono,oficio}=g.attributes,n=p.count,min=[1e9,1e9,1e9],max=[-1e9,-1e9,-1e9]
 let ind=g.index.array,van,a=p.array
 if(eje){
   a=new Float64Array(a)
   for(let i=0;i<a.length;i+=3){const x=a[i],z=a[i+2];a[i]=x*eje.x+z*eje.z;a[i+2]=z*eje.x-x*eje.z}
 }
 if(menudo||cota<1e9){
   const q=[],nuevo=new Int32Array(n).fill(-1);van=[]
   for(let i=0;i<ind.length;i+=6){
     const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9]
     for(let j=0;j<6;j++)for(let e=0;e<3;e++){const x=a[ind[i+j]*3+e];if(x<lo[e])lo[e]=x;if(x>hi[e])hi[e]=x}
     const llano=Math.hypot(hi[0]-lo[0],hi[2]-lo[2]),alto=hi[1]-lo[1],otro=alto<.01?Math.min(hi[0]-lo[0],hi[2]-lo[2]):alto
     if(Math.max(llano,alto)<menudo||Math.min(llano,Math.max(alto,otro))<menudo*.4)continue
     if(lo[1]>cota&&(alto<.01?otro<.12&&normal.array[ind[i]*4+1]>100:eje&&llano<.03&&Math.abs(normal.array[ind[i]*4]*eje.x+normal.array[ind[i]*4+2]*eje.z)>90))continue
     for(let j=0;j<6;j++){const v=ind[i+j];if(nuevo[v]<0){nuevo[v]=van.length;van.push(v)}q.push(nuevo[v])}
   }
   if(!van.length)return null
   ind=q
 }
 const m=van?van.length:n,de=van?i=>van[i]:i=>i
 for(let i=0;i<m;i++)for(let e=0;e<3;e++){const x=a[de(i)*3+e];if(x<min[e])min[e]=x;if(x>max[e])max[e]=x}
 const c=min.map((v,e)=>(v+max[e])/2),escala=Math.max(1e-4,Math.max(...min.map((v,e)=>max[e]-v))/65000),[su,sv]=escalaDe(nombre)
 const P=new Int16Array(m*4),N=eje?null:new Int8Array(m*4),paleta=eje&&paletaDe(nombre),U=new Int16Array(m*2),C=new Uint8Array(m*4),corto=v=>Math.max(-32767,Math.min(32767,Math.round(v)))
 let x0,y0,z0,o0,junto=0
 for(let i=0;i<m;i++){
   const j=de(i)
   for(let e=0;e<3;e++)P[i*4+e]=corto((a[j*3+e]-c[e])/escala)
   const o=oficio.array[j*2]+oficio.array[j*2+1]*256,x=normal.array[j*4],y=normal.array[j*4+1],z=normal.array[j*4+2]
   if(!eje){N[i*4]=x;N[i*4+1]=y;N[i*4+2]=z;junto=o}
   // Los cuatro puntos de una cara llevan lo mismo: se calcula una vez.
   else if(x!==x0||y!==y0||z!==z0||o!==o0){junto=acabado(paleta,oficio.array[j*2],oficio.array[j*2+1])+16*plegar(x*eje.x+z*eje.z,y,z*eje.x-x*eje.z);x0=x;y0=y;z0=z;o0=o}
   P[i*4+3]=junto-32768
   U[i*2]=corto(uv.array[j*2]*su);U[i*2+1]=corto(uv.array[j*2+1]*sv)
   for(let e=0;e<4;e++)C[i*4+e]=tono.array[j*4+e]
 }
 const out=new T.BufferGeometry(),pos=new T.BufferAttribute(P,4)
 out.setAttribute('position',pos);out.setAttribute('sitio',pos)
 if(!eje)out.setAttribute('normal',new T.BufferAttribute(N,4,true))
 out.setAttribute('uv',new T.BufferAttribute(U,2));out.setAttribute('tono',new T.BufferAttribute(C,4,true))
 out.setIndex(new T.BufferAttribute(ind instanceof Uint32Array?ind:new Uint32Array(ind),1))
 const matriz=new T.Matrix4().makeScale(escala,escala,escala).setPosition(...c)
 if(eje)matriz.premultiply(new T.Matrix4().set(eje.x,0,-eje.z,0,0,1,0,0,eje.z,0,eje.x,0,0,0,0,1))
 return {geometria:out,matriz,centro:c,escala}
}
// Lámina con la huella de cada muro: luz, churretes, humedad y desconchones.
// Cada una ocupa lo que pide su tamaño, a 5 puntos por metro; de lejos, menos.
// En compacto, dos bytes por punto: la luz en seis bits y, en cinco, lo manchado
// y lo caído. La humedad oscurece casi igual que media mancha, y va con ella.
export const MANCHA=1.33
const ANCHO=1024,FILAS=[72,36],SALTOS=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16)
export function enCorto(px,w,h){
 const out=new Uint16Array(w*h)
 for(let j=0,i=0;j<h;j++)for(let k=0;k<w;k++,i++){
   // Un poco de grano al redondear, para que no se vean escalones.
   const s=SALTOS[(j&3)*4+(k&3)],g=px[i*4+1]/255,b=px[i*4+2]/255,q=(v,n)=>Math.min(n,Math.floor(v*n+s))
   out[i]=q((g+b*.5-g*b*.18)/MANCHA,31)<<11|q(px[i*4]/255,63)<<5|q(1-px[i*4+3]/255,31)
 }
 return out
}
// Ancho y alto de la huella de un muro.
export const tallaDe=(largo,alto,lejos)=>[Math.max(8,Math.min(48,Math.ceil(largo*(lejos?3:5)/4)*4)),lejos||alto<6?36:72]
export class Lamina{
 // filas: cuántas tiras de 72 y de 36 puntos de alto.
 constructor(filas,corta=false){
   let y=0
   this.tiras=FILAS.flatMap((alto,k)=>Array.from({length:filas[k]},()=>{const t={y,alto,sitio:new Tramos(ANCHO)};y+=alto;return t}))
   this.alto=y;this.corta=corta;this.datos=corta?new Uint16Array(ANCHO*y):new Uint8Array(ANCHO*y*4)
   const t=this.textura=corta?new T.DataTexture(this.datos,ANCHO,y,T.RGBFormat,'UNSIGNED_SHORT_5_6_5'):new T.DataTexture(this.datos,ANCHO,y)
   if(corta)t.internalFormat='RGB565'
   t.minFilter=t.magFilter=T.LinearFilter;t.name='Fachadas · huellas';t.needsUpdate=true
 }
 pedir(largo,alto,lejos){
   const [w,h]=tallaDe(largo,alto,lejos)
   // Lo bajo también cabe en una tira alta; lo alto no se aprieta.
   for(const t of this.tiras){
     if(t.alto!==h&&!(h===36&&this.llenas))continue
     const x=t.sitio.pedir(w)
     if(x>=0)return {x,w,h,tira:t,u:(x+.5)/ANCHO,v:(t.y+.5)/this.alto,du:(w-1)/ANCHO,dv:(h-1)/this.alto}
   }
   if(h===36&&!this.llenas){this.llenas=true;const q=this.pedir(largo,alto,lejos);this.llenas=false;return q}
   return null
 }
 pintar({x,w,h,tira},px){
   const n=this.corta?1:4
   // Las montadas al compilar ya vienen en corto.
   if(this.corta&&px.BYTES_PER_ELEMENT===1)px=enCorto(px,w,h)
   for(let f=0;f<h;f++)this.datos.set(px.subarray(f*w*n,(f+1)*w*n),((tira.y+f)*ANCHO+x)*n)
   recortar(this.textura,x,tira.y,w,h,px)
 }
 soltar({x,w,tira}){tira.sitio.soltar(x,w)}
 get bytes(){return this.datos.byteLength}
}
