import {move,dist} from '../../geo.js'
import {tube,ball,box} from '../../art.js'
import {vista,cierraObra,cortes} from '../carretera/vista.js'
import {franja,cuna} from '../carretera/calzada.js'
import {linea,paralela,cebreado,flecha,ceda} from '../carretera/marcas.js'
import {calzadas} from '../carretera/tronco.js'
import {trazado} from '../carretera/trazado.js'
import {farola,pieFarola} from '../carretera/farola.js'
import {cartel,baliza} from '../carretera/senales.js'
import {bordillo,dibujaGlorietas,dibujaIsletas,cuerpos} from '../glorieta.js'
import * as s from './secciones.js'

const [H,P]=s.glorietas,verde='#5f9484',rojo='#b06a56'
// Isletas de entrada. Las pintadas (alto 0) se pueden pisar; las otras, no.
const isletas=[
 {p:[[-1174.6,3015.2],[-1168.2,3013.6],[-1165,3016.4],[-1165,3024.4]],relleno:verde,bordillo:'bicolor'},
 {p:[[-1122.1,2961.6],[-1125.8,2966],[-1121.9,2967.4]],relleno:'#c9c5b8',bordillo:'bicolor'},
 {p:[[-1106.4,2988.4],[-1105.4,2994.9],[-1098,2990.9]],relleno:'#b9b7a4',bordillo:'bicolor'},
 // Paella: isletas rojas entre los dos sentidos de cada brazo.
 {p:[[-1292.4,3554.4],[-1291.2,3557],[-1276.2,3558.6],[-1275.2,3557.2],[-1277,3554.8]],relleno:rojo,bordillo:'bicolor'},
 {p:[[-1252,3599.4],[-1244.8,3602.6],[-1252,3605.4]],relleno:rojo,bordillo:'bicolor'},
 {p:[[-1289.6,3632.4],[-1276.4,3631.4],[-1273.6,3633.6],[-1273.4,3636],[-1288.6,3637.4]],relleno:rojo,bordillo:'bicolor'}
]
const farolasR=[
 [[-1171.6,2991],0,[1]],[[-1157,2963.4],1.05,[1]],[[-1112.4,2970.6],2.4,[1]],[[-1104.4,3008.4],-2.7,[1]],[[-1149.6,3029.8],-1.5,[1]],[[-1188,3022.6],-1.15,[-1]],
 [[-1321.4,3561.4],-.75,[-1]],[[-1325.6,3600.6],-1.6,[1]],[[-1306.4,3629.8],-2.5,[1]],[[-1262.8,3626],2.3,[1]],[[-1250.2,3578.4],1.4,[1]],[[-1262.4,3556.6],.5,[1]]
]
// Mediana de tierra de la carretera de Castelló: farola doble cada 60 m.
const sur=trazado([[-1150.5,3080],[-1269.7,3552.5]]),norte=trazado([[-1165.3,3037.5],[-1174.7,3074.3],[-1296,3550]])
const mediana=cortes(30,440,58).map(t=>{const p=sur.at(t,-11.4);return [p,sur.angle(t),[1,-1]]})
export const solidosRotondas=()=>[...cuerpos(isletas),...[...farolasR,...mediana].map(([p])=>pieFarola(p))]

export function dibujaRotondas(base){
 const v=vista(base),{viario}=v,run=id=>viario.runs.get(id)
 dibujaGlorietas(s.glorietas,v)
 exterior(v)
 dibujaIsletas(isletas,v)
 paella(v)
 castello(v,run)
 // Cedas de quien entra, sobre el borde del anillo.
 for(const [id,g] of [[s.llegaParreta,H],[s.llegaFerrocarril,H],[s.llegaMohino,H],[s.llegaSur,H],[s.finPaella,P],[s.llegaCostera,P],[s.llegaCastello,P]]){
   const r=run(id);let t=r.length
   while(t>0&&dist(r.at(t),g.c)<g.fuera+.3)t-=.2
   const w=r.w/2-.4;ceda(v,r.at(t,-w),r.at(t,w))
 }
 for(const [g,l] of [[H,[2.2,3.9,5.4,.75]],[P,[.9,2.5,4.1,5.6]]])for(const a of l)flecha(v,move(g.c,a,(g.isla+g.fuera)/2),a-Math.PI/2,0,1.1)
 for(const [p,a,l] of [...farolasR,...mediana])farola(v,{p,a,lados:l,alto:9,brazo:1.6})
 bici(v)
 cartel(v,{p:[-1191.6,3008],a:1.15,ancho:2.6,libre:1.9,lineas:['↑ Heliòpolis','→ Castelló'],renglon:.46,tipo:'blanca'})
 cartel(v,{p:[-1132.6,3066],a:.24,ancho:2.6,libre:1.9,lineas:['← N-340','↑ Benicàssim'],renglon:.46})
 cartel(v,{p:[-1303.4,3532],a:Math.PI+.25,ancho:2.6,libre:1.9,lineas:['↑ Castelló','← Platges'],renglon:.46})
 cierraObra(base,v.obra)
}

// Borde exterior de los anillos entre brazos: bordillo y banda pavimentada.
// [rotonda, desde, hasta, ancho, color], rumbos desde el centro.
const bordes=[
 [H,-1.36,.18,7.5,'#d9d2c2'],[H,.68,1.2,2.4,'#dcd4c4'],[H,1.86,2.86,1.6,'#d6cebd'],[H,3.32,3.86,.9,'#cfc6b3'],
 [P,-2.62,-.36,2.2,rojo],[P,.52,1.42,2.2,rojo],[P,1.98,2.56,2.2,rojo],[P,3.05,3.3,2.2,rojo]
]
function exterior(v){
 for(const [g,a,b,ancho,color] of bordes){
   const n=Math.max(4,Math.ceil((b-a)*g.fuera/1.2)),en=(i,r)=>v.en(move(g.c,a+(b-a)*i/n,g.fuera+r),.13)
   for(let i=0;i<n;i++)for(let j=0;j<Math.ceil(ancho/3);j++){
     const k=Math.ceil(ancho/3),[p,q]=[.3+(ancho-.3)*j/k,.3+(ancho-.3)*(j+1)/k]
     v.paving.quad(en(i,p),en(i+1,p),en(i+1,q),en(i,q),color)
   }
   bordillo(v,Array.from({length:n+1},(_,i)=>move(g.c,a+(b-a)*i/n,g.fuera)),{tipo:'bicolor',dentro:1})
 }
}

// Plazoleta del centro: media luna roja con la paella y losa gris al sureste.
function paella(v){
 const {batch,paving}=v,c=[-1289.6,3589.8],a=.42,y=v.height(...c)+.45
 const p=(u,w,h=0)=>{const [x,z]=move(c,a,u,w);return [x,y+h,z]}
 for(let i=0;i<20;i++){
   const q=k=>p(5.4*Math.sin(k*Math.PI/20),-5.4*Math.cos(k*Math.PI/20))
   paving.tri(p(0,0),q(i),q(i+1),'#a4604f')
   const [r,t]=[q(i),q(i+1)]
   paving.quad([r[0],y-.4,r[2]],[t[0],y-.4,t[2]],t,r,'#cfc8b8')
 }
 paving.quad(p(0,-5.4),p(0,5.4),p(-5.6,5.4),p(-5.6,-5.4),'#c4c0b6')
 for(const [q,r] of [[p(0,-5.4),p(-5.6,-5.4)],[p(-5.6,-5.4),p(-5.6,5.4)],[p(-5.6,5.4),p(0,5.4)]])paving.quad([q[0],y-.4,q[2]],[r[0],y-.4,r[2]],r,q,'#cfc8b8')
 // La paella: sartén negra sobre tres patas, con su arroz y dos asas.
 const [x,h,z]=p(1.6,0)
 for(let i=0;i<3;i++){const [u,,w]=p(1.6+1.1*Math.cos(i*2.094),1.1*Math.sin(i*2.094));batch.add(tube,'#2b2d2e',u,h+.42,w,.06,.9,.06)}
 batch.add(tube,'#26292a',x,h+.98,z,2,.3,2);batch.add(tube,'#c98f35',x,h+1.12,z,1.84,.04,1.84)
 for(let i=0;i<9;i++){const [u,,w]=p(1.6+1.2*Math.cos(i*2.4)*(.4+.07*i),1.2*Math.sin(i*2.4)*(.4+.07*i));batch.add(ball,['#a63a22','#5d7a36','#8b5a2a'][i%3],u,h+1.16,w,.2,.07,.13,i)}
 for(const k of [-1,1]){const [u,,w]=p(1.6,k*2.2);batch.add(box,'#26292a',u,h+1.02,w,.5,.07,.8,-a)}
}

// Dos calzadas de dos carriles con mediana de tierra y matas a los lados.
function castello(v,run){
 for(const id of [s.haciaPaella,s.desdePaella,s.saleCastello,s.llegaCastello]){
   const r=run(id),k=id===s.haciaPaella||id===s.saleCastello?-1:1,a=id===s.haciaPaella?12:id===s.desdePaella?16:16,b=r.length-(id===s.llegaCastello?18:id===s.desdePaella?8:4),w=r.w/2-.55
   for(const d of [-w,w])linea(v,paralela(r,d,a,b,8),{ancho:.13})
   linea(v,paralela(r,0,a,b,8),{ancho:.12,trazo:2,hueco:3.5})
   for(const j of [-1,1])franja(v,v.gravel,r,{desde:a,hasta:b,de:j*(r.w/2)-.05,a:j*(r.w/2+.9),y:-.03,color:'#bfae92'})
   for(let t=30;t<b-14;t+=120)for(const j of [-1,1])flecha(v,r.at(t,j*r.w/4),r.angle(t),0,1.2)
   // Matas en hilera junto a la calzada, como en la ortofoto.
   for(let t=a+8;t<b-10;t+=6.5){
     const q=Math.sin(t*1.7+id%7),[x,z]=r.at(t,-(r.w/2+2+.3*q))
     if(q>-.55)v.planta('mata',x,z,.75+.3*q)
     if(k<0&&q>.2)v.planta('adelfa',...r.at(t+2,r.w/2+2.4),.9+.4*q)
   }
 }
 // Al sur de la Paella, setos recortados en la mediana.
 const l=run(s.llegaCastello)
 for(let t=16;t<l.length-24;t+=2.1)if(Math.floor(t/19)%3)v.planta('seto',...l.at(t,-(l.w/2+3)),1.15)
 cebreado(v,[[-1171.6,3007.6],[-1165.8,3007.4]],[[-1171.4,3007.2],[-1167,3003.2]],{paso:1.1,ancho:.4,avance:.5,espiga:false})
 // Zona cebreada donde la calzada norte se abre a la rotonda.
 cebreado(v,[[-1140.6,3041],[-1137.8,3027]],[[-1143.6,3041],[-1141,3027]],{paso:2.2,ancho:.45,espiga:false,avance:1})
}

// Carril bici verde con bordes blancos. Donde pisa una calzada pasa a rojo entre
// cuadros blancos.
function bici(v){
 const calles=calzadas([...s.anilloH,...s.brazosH,...s.anilloP,...s.brazosP,s.haciaPaella,s.desdePaella,s.finPaella].map(id=>v.viario.runs.get(id)))
 for(const id of [s.biciRotonda,s.biciCastello,s.biciPaella]){
   const e=trazado(v.viario.footpaths.get(id)),paso=.5,n=Math.floor(e.length/paso)
   const cruza=i=>calles(...e.at(i*paso),.15)
   for(let i=0;i<n;){
     const c=cruza(i+.5),a=i;while(i<n&&cruza(i+.5)===c)i++
     const [d,h]=[a*paso,i===n?e.length:i*paso]
     if(c){
       franja(v,v.paint,e,{desde:d,hasta:h,de:-1.2,a:1.2,y:.036,color:'#a4523f'})
       for(let t=d+.3;t<h-.4;t+=1)for(const k of [-1.55,1.55])v.strip(v.paint,e.at(t,k),e.at(t+.5,k),.45,0,.042,'#f4f1e4')
       continue
     }
     franja(v,v.asphalt,e,{desde:d,hasta:h,de:-1.25,a:1.25,y:.03,color:'#86a894'})
     for(const k of [-1.12,1.12])linea(v,paralela(e,k,d,h,4),{ancho:.09,y:.05})
     linea(v,paralela(e,0,d,h,4),{ancho:.08,trazo:1,hueco:2,y:.05})
   }
 }
}
