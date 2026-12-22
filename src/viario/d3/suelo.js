import {dist,move,yaw} from '../../geo.js'
import {marcasLote} from '../marcas.js'
import {roadArrow} from '../markings.js'
import {boniche,mar,romerets,nou,tren,servicio,bateria,cremaller,martos,
 ensanche,avenida,sur,barranco,bici,ensanches} from './secciones.js'

const blanco='#f4f1e4',amarillo='#dcae45'
export function dibuja(view){
 const {viario:v,asphalt,paint,strip,gravel,height,batch,plants}=view
 const run=id=>v.runs.get(id)
 if(!run(boniche))return
 marcasLote(view)
 firme({run,asphalt,height})
 const linea=(p,q,w=.12,c=blanco,h=.041)=>strip(paint,p,q,w,0,h,c)
 const flecha=roadArrow(linea)
 // Un trazo por intervalo. No cruza las cebras ni las bocas indicadas.
 function marca(id,d,{w=.12,trazo=0,paso=2.4,a,b,corta=0,c}={}){
   const r=run(id),[lo,hi]=[r.chain(a),r.chain(b)].sort((x,y)=>x-y)
   for(let s=lo;s<hi-.05;s+=paso){
     const e=Math.min(hi,s+(trazo||paso)),m=(s+e)/2
     if(r.marks.some(t=>Math.abs(t.s-m)<2.3+(e-s)/2))continue
     if(corta&&r.openings.some(o=>(!o.k||o.k===corta)&&m>o.lo&&m<o.hi))continue
     linea(r.at(s,d),r.at(e,d),w,c)
   }
 }
 const barra=(id,n,a,b,w=.4,c)=>{const r=run(id),s=r.chain(n);linea(r.at(s,a),r.at(s,b),w,c)}
 const rumbo=(id,n,d,giro=0,vuelta=false)=>{
   const r=run(id),s=r.chain(n)
   flecha(r.at(s,d),r.angle(s)+(vuelta?Math.PI:0),giro,.95)
 }

 // Ferrocarril. Eje y bordes continuos, con la mediana sembrada.
 marca(tren,0,{a:487,b:400})
 for(const k of [-1,1])marca(tren,k*2.95,{a:486,b:402,corta:k})
 rumbo(tren,478,1.5);rumbo(tren,478,-1.5,0,true)
 mediana({run,gravel,height,batch,plants})
 // Batería junto a la vía: arcén a poniente y tres bandas de aviso.
 for(const d of [-2.15,1.12])marca(bateria,d,{a:540,b:499,trazo:1.8,paso:4.2})
 for(const z of [519.5,516,512.5])barra(bateria,z,-2,1.02,.5)
 rumbo(bateria,502,-.5)
 // Isla cebreada donde acaba la batería.
 const q=run(bateria)
 for(let i=0;i<4;i++){const s=q.chain(503-i*1.5);linea(q.at(s,1.35),q.at(s+.9,2.9-i*.3),.22)}

 // Boniche. Isla cebreada antes de Romerets y zigzag de los dos garajes.
 const b=run(boniche)
 for(let i=0;i<7;i++){const s=b.chain(-586+i*1.5);linea(b.at(s,-1.95),b.at(s+1.3,-3.5),.26)}
 rumbo(boniche,-580,0);rumbo(boniche,-487,0);rumbo(boniche,-731,0)
 const m=run(mar)
 for(const [k,fin] of [[-1,2.95],[1,3.55]])for(let x=-419;x<-407;x+=2.4){
   const p=(n,d)=>m.at(m.chain(n),k*d)
   linea(p(x,1.8),p(x+1.2,fin),.11,amarillo)
   linea(p(x+1.2,fin),p(x+2.4,1.8),.11,amarillo)
 }
 marca(mar,-3.45,{a:-391,b:-383,c:amarillo})
 rumbo(mar,-330,0);rumbo(mar,-240,0)

 // Romerets: tres bandas de aviso, flecha y ceda ante Boniche.
 for(const z of [442.5,444.6,446.4])barra(romerets,z,-1.85,1.85,.34)
 rumbo(romerets,456,0,1)
 const r=run(romerets),s=r.chain(464)
 for(let d=-1.6;d<1.7;d+=.72){
   linea(r.at(s-.55,d),r.at(s,d-.24),.12)
   linea(r.at(s-.55,d),r.at(s,d+.24),.12)
 }
 rumbo(nou,492,1.55);rumbo(cremaller,470,0)
 // Encintado rojo a los dos lados de Martos.
 const t=run(martos)
 for(let i=0;i<t.length;i+=3)for(const k of [-1,1])
   linea(t.at(i,k*2.18),t.at(Math.min(t.length,i+3),k*2.18),.16,'#9a5f4c',.05)

 // Gran Avinguda. Doble continua ante el cruce y carril de giro al norte.
 for(const d of [-.13,.13])marca(sur,d,{a:540,b:466,w:.1})
 barra(sur,467.6,.25,4.6,.42)
 rumbo(sur,474,3.3);rumbo(sur,474,1.5,-1);rumbo(sur,508,1.7)
 marca(sur,2.45,{a:480,b:469})
 marca(ensanche,1.65,{a:411,b:444,w:.14})
 marca(ensanche,-1.65,{a:411,b:444,trazo:1.8,paso:3.6})
 barra(ensanche,445,-4.7,1.5,.42)
 // La marcha hacia el cruce va contra el sentido almacenado del eje.
 for(const z of [417,428])rumbo(ensanche,z,-3.2,0,true)
 rumbo(ensanche,440,0,-1,true)
 rumbo(ensanche,424,3.3)
 marca(avenida,-1.65,{a:398,b:410,trazo:1.8,paso:3.6})
 // Zigzag amarillo de la parada junto al barranco.
 const g=run(barranco)
 for(let z=430;z<441;z+=2.4){
   const p=(n,d)=>g.at(g.chain(n),-d)
   linea(p(z,2.1),p(z+1.2,3.2),.11,amarillo)
   linea(p(z+1.2,3.2),p(z+2.4,2.1),.11,amarillo)
 }
 pista(v.footpaths.get(bici),{asphalt,strip,linea})
}

// Las vías sin acera no reciben el firme del ensanche en publicSurfaces.
function firme({run,asphalt,height}){
 const en=([x,z],h=.006)=>[x,height(x,z)+h,z]
 for(const [id,k,a,b,m] of ensanches){
   if(![servicio,bateria].includes(id))continue
   const r=run(id),[lo,hi]=[r.chain(a),r.chain(b)].sort((x,y)=>x-y),n=Math.ceil((hi-lo)/2.4)
   for(let i=0;i<n;i++){
     const p=(j,d)=>en(r.at(lo+(hi-lo)*j/n,k*d))
     asphalt.quad(p(i,r.w/2),p(i+1,r.w/2),p(i+1,r.w/2+m),p(i,r.w/2+m),'#ffffff')
   }
 }
}

// Hierba y matas entre la avenida y la vía de servicio.
function mediana({run,gravel,height,batch,plants}){
 const r=run(tren),lo=r.chain(485),hi=r.chain(405.5),[a,b]=[Math.min(lo,hi),Math.max(lo,hi)]
 const en=([x,z],h)=>[x,height(x,z)+h,z],n=Math.ceil((b-a)/3)
 for(let i=0;i<n;i++){
   const p=(j,d)=>en(r.at(a+(b-a)*j/n,d),.13)
   gravel.quad(p(i,3.5),p(i+1,3.5),p(i+1,4.4),p(i,4.4),'#8d9a5e')
 }
 for(let s=a+2,i=0;s<b-1;s+=2.6,i++){
   const q=r.at(s,3.95)
   batch.add(plants.Seto,i%3?'#7d8f4d':'#8c9a5a',q[0],height(...q)+.24,q[1],.62,.3+.05*(i%3),1.3,s)
 }
}

// La pista ciclista del Ferrocarril es de asfalto gris, con raya de borde.
function pista(p,{asphalt,strip,linea}){
 if(!p)return
 for(let i=1;i<p.length;i++){
   const a=p[i-1],b=p[i],g=yaw(a,b),l=dist(a,b)
   strip(asphalt,a,b,3,.1,.022,'#ffffff')
   for(let s=0;s<l;s+=6)for(const k of [-1,1])
     linea(move(a,g,s,k*1.38),move(a,g,Math.min(l,s+6),k*1.38),.09,blanco,.036)
   for(let s=1;s<l-1;s+=5)linea(move(a,g,s),move(a,g,s+1.4),.08,blanco,.036)
 }
}
