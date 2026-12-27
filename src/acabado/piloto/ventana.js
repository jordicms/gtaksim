import * as T from 'three'
import {recortar} from './recorte.js'
import {turnos} from './obra.js'

// Mapa en planta que sigue al jugador. Es un cuadrado de losas que da la vuelta
// sobre sí mismo: al avanzar solo se rehace la fila que entra, que cae donde
// estaba la que sale. Pesa lo mismo con una calle que con cien.
//   paso     metros por punto · puntos  puntos por losa · losas  impar
//   llenar   (datos, x, z) escribe una losa; si devuelve false, queda a cero
const mod=(a,n)=>(a%n+n)%n
export class Ventana{
 constructor({paso,puntos,losas,llenar,media=false,canales=4,nombre}){
   Object.assign(this,{paso,puntos,losas,llenar,canales})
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
 }
 // Lo que haya en ese trozo ha cambiado y hay que rehacerlo.
 rehacer({x0,x1,z0,z1}){
   const {lado:L,losas:n}=this
   this.puestas.forEach((p,k)=>{if(p&&p[0]*L<x1&&p[0]*L+L>x0&&p[1]*L<z1&&p[1]*L+L>z0)this.puestas[k]=null})
   this.i=NaN
 }
 // `turno`: con qué nombre espera su vez. Si falta algo de más adentro que las dos
 // filas del borde, no espera.
 seguir(x,z,limite=1,turno=null){
   const {lado:L,losas:n}=this,i=Math.floor(x/L),j=Math.floor(z/L)
   // El centro solo decide dónde se apaga el borde, en 48 metros: de medio en medio
   // metro no se nota, y no hay que mandarlo en cada cuadro a cada sombreador.
   this.sitio.set(Math.round(x*2)/2,Math.round(z*2)/2,this.sitio.z,this.radio)
   if(i!==this.i||j!==this.j){
     this.i=i;this.j=j;this.cola=[]
     const r=(n-1)/2
     for(let b=j-r;b<=j+r;b++)for(let a=i-r;a<=i+r;a++){
       const p=this.puestas[mod(a,n)+mod(b,n)*n]
       if(!p||p[0]!==a||p[1]!==b)this.cola.push([a,b,Math.max(Math.abs(a-i),Math.abs(b-j))])
     }
     this.cola.sort((a,b)=>b[2]-a[2])
   }
   if(!this.cola.length)return true
   const llena=ms=>{const fin=performance.now()+ms;do this.poner(...this.cola.pop());while(this.cola.length&&performance.now()<fin)}
   if(turno)turnos.trabaja(turno,limite,llena,this.cola.at(-1)[2]<(n-1)/2-1);else llena(limite)
   return !this.cola.length
 }
 poner(a,b){
   const {lado:L,losas:n,puntos:q,canales:c,losa,datos,textura}=this,k=mod(a,n)+mod(b,n)*n
   losa.fill(0)
   const hay=this.llenar(losa,a*L,b*L)!==false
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
