import * as T from 'three'
import {random} from '../geo.js'
import {Malla,luzDeCopa,ponLamina} from './follaje.js'
import {lamina,hojas,reloj} from './lamina.js'

// Mata de caña común: tallos rectos de tres o cuatro metros, hojas largas que cuelgan a los
// dos lados y penachos pardos arriba. Un solo dibujo sirve de cerca y de lejos.
const {cos,sin,PI}=Math
export function dibujaCana(c,w,h){
 const r=random(7741),k=h/512
 c.clearRect(0,0,w,h);c.lineCap='round'
 const cana=(fondo)=>{
   const x=w*(.5+(r()+r()-1)*.4),alto=h*(.58+.38*r()),cae=(x/w-.5)*w*.22+(r()-.5)*24*k,luz=fondo?.62:.86+.3*r(),seca=r()<.16
   const en=t=>[x+cae*t*t,h-alto*t]
   c.strokeStyle=seca?`hsl(44 34% ${42*luz}%)`:`hsl(${64+14*r()} 30% ${38*luz}%)`;c.lineWidth=(3+1.6*r())*k
   c.beginPath();c.moveTo(...en(0));for(let i=1;i<=6;i++)c.lineTo(...en(i/6));c.stroke()
   for(let t=.12+.06*r();t<.97;t+=.055+.03*r()){
     const [X,Y]=en(t),s=r()<.5?-1:1,l=(46+52*r())*k*(1.15-.4*t),vieja=seca||t<.34&&r()<.5
     c.fillStyle=vieja?`hsl(${43+6*r()} 32% ${(44+12*r())*luz}%)`:`hsl(${76+20*r()} ${24+12*r()}% ${(27+15*r())*luz}%)`
     const sube=(.45+.5*r())*l*.6,ancho=(4.2+2.6*r())*k
     c.beginPath();c.moveTo(X,Y)
     c.quadraticCurveTo(X+s*l*.5,Y-sube-ancho,X+s*l,Y+l*(.05+.3*r()))
     c.quadraticCurveTo(X+s*l*.45,Y-sube+ancho,X,Y+ancho*.5);c.fill()
   }
   if(!fondo&&r()<.34){
     const [X,Y]=en(1)
     for(let i=0;i<16;i++){
       const a=-PI/2+(r()-.5)*1.1+cae/w,l=(16+24*r())*k,y=Y+26*k*r()
       c.strokeStyle=`hsl(${34+8*r()} 26% ${46+18*r()}%)`;c.lineWidth=1.7*k
       c.beginPath();c.moveTo(X,y);c.lineTo(X+cos(a)*l,y+sin(a)*l);c.stroke()
     }
   }
 }
 for(let i=0;i<30;i++)cana(true)
 for(let i=0;i<34;i++)cana(false)
}
let mapa
export const mapaCana=()=>{
 if(!mapa){mapa=lamina(dibujaCana,384,512);mapa.name='Cana';mapa.wrapS=mapa.wrapT=T.ClampToEdgeWrapping}
 return mapa
}
const viento=`float faseH=position.x*2.+position.z+sitio.x*.23+sitio.z*.17;
 float soplo=uv.y*uv.y*.03;
 transformed.x+=soplo*sin(faseH+reloj*1.3);transformed.z+=soplo*.7*cos(faseH*.6+reloj*1.8);`
// Mide 1 de alto. Láminas derechas que se cruzan, algo corridas del centro.
let forma
export function cana(){
 if(forma)return forma
 const m=new Malla(),r=random(93),V=(x,y,z)=>new T.Vector3(x,y,z),luz=luzDeCopa(V(0,-.2,0),V(.5,1.1,.5))
 for(let i=0;i<6;i++){
   const a=i*2.39996,d=i?.14+.05*r():0,alza=V(cos(a)*.08,1,sin(a)*.08).normalize()
   ponLamina(m,V(cos(a)*d,-.03,sin(a)*d),alza,.33+.05*r(),.88+.15*r(),luz,.92+.14*r(),r)
 }
 forma=m.geometria('Cana')
 const mat=hojas(new T.MeshLambertMaterial({map:mapaCana(),vertexColors:true,side:T.DoubleSide,alphaTest:.4}),'cana',viento,{fleco:.3})
 mat.name='Cana';mat.userData.breeze=reloj
 forma.userData.finishMaterial=mat
 return forma
}
