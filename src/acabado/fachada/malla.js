import * as T from 'three'
import {recortar} from '../piloto/recorte.js'

// Sitio que se presta y se devuelve, en una sola dimensión: vértices, índices
// o columnas de la lámina de huellas. Los huecos vecinos se vuelven a juntar.
export class Tramos{
 constructor(n){this.total=n;this.libres=[[0,n]]}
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
 get ocupado(){return this.total-this.libres.reduce((t,h)=>t+h[1],0)}
}

// Un lote de Three de tamaño fijo del que se puede quitar lo que queda lejos y
// volver a usar su sitio. BatchedMesh solo sabe crecer o rehacerse entero.
export class MallaViva extends T.BatchedMesh{
 constructor(piezas,vertices,indices,material){
   super(piezas,vertices,indices,material)
   this.sitioV=new Tramos(vertices);this.sitioI=new Tramos(indices);this.fichas=new Map()
 }
 _initializeGeometry(g){
   const nueva=!this._geometryInitialized
   super._initializeGeometry(g)
   // La cuarta cifra de la posición también se usa: el mismo búfer, con dos nombres.
   if(nueva&&g.attributes.sitio)this.geometry.setAttribute('sitio',this.geometry.attributes.position)
 }
 // Devuelve la pieza, o -1 si no cabe. nv y ni reservan de más, para cambiarla
 // luego por otra en el mismo sitio.
 poner(g,matriz,nv=g.attributes.position.count,ni=g.index.count){
   if(this.fichas.size>=this.maxInstanceCount)return -1
   const v=this.sitioV.pedir(nv)
   if(v<0)return -1
   const i=this.sitioI.pedir(ni)
   if(i<0){this.sitioV.soltar(v,nv);return -1}
   this._nextVertexStart=v;this._nextIndexStart=i
   const forma=this.addGeometry(g,nv,ni),id=this.addInstance(forma)
   this.setMatrixAt(id,matriz);this.setVisibleAt(id,false)
   this.fichas.set(id,[forma,v,nv,i,ni])
   return id
 }
 quitar(id){
   const [forma,v,nv,i,ni]=this.fichas.get(id)
   this.fichas.delete(id);this.deleteGeometry(forma)
   this.sitioV.soltar(v,nv);this.sitioI.soltar(i,ni)
 }
 get bytes(){
   let t=this.geometry.index?.array.byteLength??0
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
export class Hojas{
 constructor(piezas,[vertices,indices],cuenta,nueva){
   Object.assign(this,{piezas,vertices,indices,cuenta,nueva,hojas:[]})
   this.peso=vertices*20+indices*(vertices>65535?4:2)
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
   for(const m of this.hojas){const id=m.poner(g,matriz);if(id>=0){m.vacia=0;return [m,id]}}
   if(!this.cabe()||g.attributes.position.count>this.vertices||g.index.count>this.indices)return null
   const m=this.abrir(),id=m.poner(g,matriz)
   return id<0?null:[m,id]
 }
 // Se cierran las que llevan un rato vacías; con `ya`, todas las vacías.
 repasar(cuadro,ya=false){
   let algo=false
   for(let i=this.hojas.length-1;i>0;i--){
     const m=this.hojas[i]
     if(m.fichas.size){m.vacia=0;continue}
     m.vacia||=cuadro
     if(!ya&&cuadro-m.vacia<VACIA)continue
     this.hojas.splice(i,1);this.cuenta.usado-=this.peso;m.removeFromParent();m.dispose();algo=true
   }
   return algo
 }
 get bytes(){return this.hojas.reduce((t,m)=>t+m.bytes,0)}
}

// Cómo se guarda cada coordenada de dibujo en 16 bits: metros en milímetros;
// en «vario», la clase de trama y sus vueltas; en los muros, la lámina.
export const trama={vario:[1,100],muro:[32767,32767],metros:[1000,1000]}
const escalaDe=n=>n==='vario'?trama.vario:n==='revoco'||n==='ladrillo'?trama.muro:trama.metros
// 20 bytes por vértice en vez de 30: posición en décimas de milímetro desde el
// centro de la pieza, y con ella la rugosidad y el metal; normal, trama y tono.
// `menudo` quita lo que de lejos no llega a un punto de la pantalla.
export function compactar(nombre,g,menudo=0){
 const {position:p,normal,uv,tono,oficio}=g.attributes,n=p.count,min=[1e9,1e9,1e9],max=[-1e9,-1e9,-1e9],a=p.array
 let ind=g.index.array,van
 if(menudo){
   const q=[],nuevo=new Int32Array(n).fill(-1);van=[]
   for(let i=0;i<ind.length;i+=6){
     const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9]
     for(let j=0;j<6;j++)for(let e=0;e<3;e++){const x=a[ind[i+j]*3+e];if(x<lo[e])lo[e]=x;if(x>hi[e])hi[e]=x}
     const llano=Math.hypot(hi[0]-lo[0],hi[2]-lo[2]),alto=hi[1]-lo[1],otro=alto<.01?Math.min(hi[0]-lo[0],hi[2]-lo[2]):alto
     if(Math.max(llano,alto)<menudo||Math.min(llano,Math.max(alto,otro))<menudo*.4)continue
     for(let j=0;j<6;j++){const v=ind[i+j];if(nuevo[v]<0){nuevo[v]=van.length;van.push(v)}q.push(nuevo[v])}
   }
   if(!van.length)return null
   ind=q
 }
 const m=van?van.length:n,de=van?i=>van[i]:i=>i
 for(let i=0;i<m;i++)for(let e=0;e<3;e++){const x=a[de(i)*3+e];if(x<min[e])min[e]=x;if(x>max[e])max[e]=x}
 const c=min.map((v,e)=>(v+max[e])/2),escala=Math.max(1e-4,Math.max(...min.map((v,e)=>max[e]-v))/65000),[su,sv]=escalaDe(nombre)
 const P=new Int16Array(m*4),N=new Int8Array(m*4),U=new Int16Array(m*2),C=new Uint8Array(m*4),corto=v=>Math.max(-32767,Math.min(32767,Math.round(v)))
 for(let i=0;i<m;i++){
   const j=de(i)
   for(let e=0;e<3;e++){P[i*4+e]=corto((a[j*3+e]-c[e])/escala);N[i*4+e]=normal.array[j*4+e]}
   P[i*4+3]=oficio.array[j*2]+oficio.array[j*2+1]*256-32768
   U[i*2]=corto(uv.array[j*2]*su);U[i*2+1]=corto(uv.array[j*2+1]*sv)
   for(let e=0;e<4;e++)C[i*4+e]=tono.array[j*4+e]
 }
 const out=new T.BufferGeometry(),pos=new T.BufferAttribute(P,4)
 out.setAttribute('position',pos);out.setAttribute('sitio',pos)
 out.setAttribute('normal',new T.BufferAttribute(N,4,true));out.setAttribute('uv',new T.BufferAttribute(U,2));out.setAttribute('tono',new T.BufferAttribute(C,4,true))
 out.setIndex(new T.BufferAttribute(ind instanceof Uint32Array?ind:new Uint32Array(ind),1))
 return {geometria:out,matriz:new T.Matrix4().makeScale(escala,escala,escala).setPosition(...c)}
}
// Lámina con la huella de cada muro: luz, churretes, humedad y desconchones.
// Cada una ocupa lo que pide su tamaño, a 5 puntos por metro; de lejos, menos.
const ANCHO=1024,FILAS=[72,36]
export class Lamina{
 // filas: cuántas tiras de 72 y de 36 puntos de alto.
 constructor(filas){
   let y=0
   this.tiras=FILAS.flatMap((alto,k)=>Array.from({length:filas[k]},()=>{const t={y,alto,sitio:new Tramos(ANCHO)};y+=alto;return t}))
   this.alto=y;this.datos=new Uint8Array(ANCHO*y*4)
   const t=this.textura=new T.DataTexture(this.datos,ANCHO,y)
   t.minFilter=t.magFilter=T.LinearFilter;t.name='Fachadas · huellas';t.needsUpdate=true
 }
 pedir(largo,alto,lejos){
   const w=Math.max(8,Math.min(48,Math.ceil(largo*(lejos?3:5)/4)*4)),h=lejos||alto<6?36:72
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
   for(let f=0;f<h;f++){
     const i=((tira.y+f)*ANCHO+x)*4
     this.datos.set(px.subarray(f*w*4,(f+1)*w*4),i)
   }
   recortar(this.textura,x,tira.y,w,h,px)
 }
 soltar({x,w,tira}){tira.sitio.soltar(x,w)}
 get bytes(){return this.datos.byteLength}
}
