import {marcasLote} from '../marcas.js'
import {trazos,firmeSinAcera} from '../trazos.js'
import {dibujaIsletas} from '../glorieta.js'
import {dibujaCruce} from './autopista.js'
import * as v from './secciones.js'

export function dibuja(view){
 if(!view.viario.runs.size)return
 marcasLote(view)
 firmeSinAcera(view)
 const {asphalt,height,strip,paint}=view
 // Asfalto de los cruces en triángulo y de la explanada de Cerves.
 const en=([x,z])=>[x,height(x,z)+.008,z],lado=(a,b,t)=>a.map((q,i)=>q+(b[i]-q)*t)
 for(const [a,b,c,d]of v.explanadas)for(let i=0;i<8;i++)for(let j=0;j<8;j++){
   const p=(m,n)=>en(lado(lado(a,b,m/8),lado(d,c,m/8),n/8))
   asphalt.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),'#ffffff')
 }
 dibujaIsletas(v.islas,view);dibujaIsletas(v.isletas,view)
 const {marca,orilla,ceda,alto,treinta,barra}=trazos(view)
 const linea=(p,q,w=.12)=>strip(paint,p,q,w,0,.041,'#f4f1e4')
 // Eje y bordes de las avenidas y de la Carrerassa.
 const discontinua={w:.11,trazo:3,paso:8}
 marca(v.parreta,.3,{w:.11});marca(v.cruce,.45,{...discontinua,a:0,b:22})
 marca(v.parreta,3.1,{w:.11,a:8,b:178});orilla(v.parreta,-1,4,170,{sep:.2,w:.11})
 // La Parreta hacia poniente: eje seguido, a trazos en la boca de la calle, bandas y 40.
 marca(v.parretaO,.1,{w:.11,a:4,b:44});marca(v.parretaO,.1,{...discontinua,a:44,b:74});marca(v.parretaO,.1,{w:.11,a:74,b:121.3})
 marca(v.parretaO,3,{w:.11,a:6,b:121.3,corta:1});orilla(v.parretaO,-1,6,121.3,{sep:.2,w:.11})
 for(const s of [42.2,43.7])barra(v.parretaO,s,-1.75,-.1,.4)
 treinta(v.parretaO,48.4,-.95,true,4)
 marca(v.palmes,.35,{w:.11,a:4,b:385});marca(v.palmes,.35,{...discontinua,a:385,b:394})
 for(const k of [-1,1])orilla(v.palmes,k,8,392,{sep:.25,w:.11})
 marca(v.rampa,0,{w:.12});marca(v.rampa,-3,{w:.13,a:0,b:82});marca(v.rampa,3.1,{w:.13,a:0,b:78});marca(v.rampa,3.1,{w:.13,trazo:1,paso:2,a:78,b:101})
 marca(v.carrerassa,.3,{w:.12,a:0,b:112});marca(v.carrerassa,3.3,{w:.13,a:14,b:112});marca(v.carrerassa,-2.3,{w:.13,trazo:1,paso:2,a:0,b:36});marca(v.carrerassa,-2.3,{w:.13,a:36,b:112})
 for(const [id,s,a,b]of v.resaltos)for(const d of [-.5,.5])barra(id,s+d,a,b,.42)
 treinta(v.palmes,354,1.8);treinta(v.huertos,2.5,-1.6,true)
 alto(v.palmesSale,13.5,.2,4);alto(v.llimeres,5.5,-2.2,.4,true)
 ceda(v.barranquet,5,-2.8,.1,true);ceda(v.huertos,24,-1.4,1.6,true);ceda(v.carrasca,70,.2,2.4)
 const t=v.isletas[0].p
 for(let i=0;i<3;i++)linea(t[i],t[(i+1)%3],.3)
 linea([-2405,3207],[-2387.5,3221],.25);linea([-2405,3207],[-2409.6,3215],.2)
 dibujaCruce(view)
}
