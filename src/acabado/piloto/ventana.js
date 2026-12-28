import * as T from 'three'
import {recortar} from './recorte.js'
import {turnos} from './obra.js'

// Mapa en planta que sigue al jugador. Es un cuadrado de losas que da la vuelta
// sobre sí mismo: al avanzar solo se rehace la fila que entra, que cae donde
// estaba la que sale. Pesa lo mismo con una calle que con cien.
//   paso     metros por punto · puntos  puntos por losa · losas  impar
//   llenar   (datos, x, z) escribe una losa; si devuelve false, queda a cero.
//            Puede ir por pasos (function*), para no gastar un cuadro entero en una
//   guarda   cuántas losas hechas se recuerdan, para no repetirlas al volver
const mod=(a,n)=>(a%n+n)%n
export class Ventana{
 constructor({paso,puntos,losas,llenar,media=false,canales=4,nombre,guarda=0}){
   Object.assign(this,{paso,puntos,losas,llenar,canales,guarda})
   this.lado=paso*puntos
   // Metros a la redonda que siempre están hechos, esté donde esté el centro.
   this.radio=(losas-1)/2*this.lado
   const n=puntos*losas,tipo=media?Uint16Array:Uint8Array
   this.datos=new tipo(n*n*canales);this.losa=new tipo(puntos*puntos*canales)
   const t=this.textura=new T.DataTexture(this.datos,n,n,canales===2?T.RGFormat:T.RGBAFormat,media?T.HalfFloatType:T.UnsignedByteType)
   t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=t.magFilter=T.LinearFilter;t.name=nombre;t.needsUpdate=true
   // Lo lee el sombreador: centro, vueltas por metro y alcance.
   this.sitio=new T.Vector4(0,0,1/(this.lado*losas),0)
   this.puestas=Array(losas*losas).fill(null);this.vacias=Array(losas*losas).fill(true);this.cola=[];this.i=this.j=NaN
   // La que está a medias: su sitio, su anillo y lo que le queda.
   this.medio=null;this.hechas=new Map()
 }
 // Lo que haya en ese trozo ha cambiado y hay que rehacerlo.
 rehacer({x0,x1,z0,z1}){
   const {lado:L,losas:n}=this
   this.puestas.forEach((p,k)=>{if(p&&p[0]*L<x1&&p[0]*L+L>x0&&p[1]*L<z1&&p[1]*L+L>z0)this.puestas[k]=null})
   this.i=NaN;this.medio=null;this.hechas.clear()
 }
 // `turno`: con qué nombre espera su vez. Si falta algo de más adentro que las dos
 // filas del borde, no espera.
 // Al abrir se completan los anillos imprescindibles antes del primer dibujo.
 // Con el valor por defecto, toda la cola se reparte como de costumbre.
 seguir(x,z,limite=1,turno=null,anillos=-1){
   const {lado:L,losas:n}=this,i=Math.floor(x/L),j=Math.floor(z/L)
   // El centro solo decide dónde se apaga el borde, en 48 metros: de medio en medio
   // metro no se nota, y no hay que mandarlo en cada cuadro a cada sombreador.
   this.sitio.set(Math.round(x*2)/2,Math.round(z*2)/2,this.sitio.z,this.radio)
   if(i!==this.i||j!==this.j){
     this.i=i;this.j=j;this.cola=[]
     const r=(n-1)/2,m=this.medio
     if(m){m[2]=Math.max(Math.abs(m[0]-i),Math.abs(m[1]-j));if(m[2]>r)this.medio=null}
     for(let b=j-r;b<=j+r;b++)for(let a=i-r;a<=i+r;a++){
       const p=this.puestas[mod(a,n)+mod(b,n)*n]
       if(this.medio?.[0]===a&&this.medio[1]===b)continue
       if(!p||p[0]!==a||p[1]!==b)this.cola.push([a,b,Math.max(Math.abs(a-i),Math.abs(b-j))])
     }
     this.cola.sort((a,b)=>b[2]-a[2])
   }
   const falta=()=>this.medio||this.cola.length
   if(!falta())return true
   const siguiente=()=>(this.medio??this.cola.at(-1))[2]
   const llena=ms=>{
     const fin=performance.now()+ms
     do{
       if(!this.medio){const q=this.cola.pop();this.medio=[...q,this.poner(q[0],q[1])]}
       if(this.medio[3].next().done)this.medio=null
     }while(falta()&&(anillos>=0&&siguiente()<=anillos||performance.now()<fin))
   }
   if(turno)turnos.trabaja(turno,limite,llena,siguiente()<=anillos||siguiente()<(n-1)/2-1);else llena(limite)
   return !falta()
 }
 *poner(a,b){
   const {lado:L,losas:n,puntos:q,canales:c,losa,datos,textura,hechas}=this,k=mod(a,n)+mod(b,n)*n,cual=a+','+b
   let hay
   if(hechas.has(cual)){const v=hechas.get(cual);hechas.delete(cual);hechas.set(cual,v);if(hay=!!v)losa.set(v);else losa.fill(0)}
   else{
     losa.fill(0)
     const r=this.llenar(losa,a*L,b*L)
     hay=(r?.next?yield* r:r)!==false
     if(this.guarda){hechas.set(cual,hay?losa.slice():null);if(hechas.size>this.guarda)hechas.delete(hechas.keys().next().value)}
   }
   this.puestas[k]=[a,b]
   if(!hay&&this.vacias[k])return
   this.vacias[k]=!hay
   const ancho=q*n*c,x=mod(a,n)*q*c
   for(let f=0;f<q;f++){
     const i=(mod(b,n)*q+f)*ancho+x
     datos.set(losa.subarray(f*q*c,(f+1)*q*c),i)
   }
   recortar(textura,mod(a,n)*q,mod(b,n)*q,q,q,losa)
 }
}
