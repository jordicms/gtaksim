import * as T from 'three'
import {box,tube,texture,sceneSigns} from '../../art.js'
import {move} from '../../geo.js'

// Paneles de dirección de fondo blanco, con el reparto de los reales: renglones de distinto
// tamaño, rótulos verdes y rojos, símbolo, flecha dibujada y pestaña con la distancia.
// Cada panel es una sola imagen. Un renglón es un texto o un objeto:
//   '(sud)' entre paréntesis sale más pequeño · '#texto' va en blanco sobre verde
//   '~texto' en minúscula pequeña · '[N-340] texto' con la carretera en rojo o azul
const acero='#a3a9aa',dorso='#98a0a1',tinta='#16191b',papel='#f6f5ef',verde='#12724a',rojo='#b3202b',azul='#1c4f9c',marron='#6d3b26'

function pildora(c,t,x,y,r,fondo){
 const w=c.measureText(t).width+r*.36
 c.fillStyle=fondo;c.beginPath();c.roundRect(x,y-r*.42,w,r*.84,r*.1);c.fill()
 c.fillStyle='#fff';c.fillText(t,x+r*.18,y+r*.03);return w
}
const peso=t=>t[0]==='~'?.74:t[0]==='#'?.86:1
function renglon(c,t,x,y,r,ancho,color){
 const chico=t[0]==='~',verdes=t[0]==='#',texto=chico||verdes?t.slice(1):t
 c.textAlign='left';c.textBaseline='middle'
 let cuerpo=r*(chico?.8:.72)
 const pon=q=>{c.font=(chico?'600 ':'bold ')+q+'px Arial'}
 const trozos=texto.match(/\[[^\]]+\]|\([^)]*\)|[^[(]+/g)||[]
 const mide=()=>trozos.reduce((s,k)=>{pon(k[0]==='('?cuerpo*.72:cuerpo);return s+c.measureText(k.replace(/[[\]]/g,'')).width+(k[0]==='['?r*.5:0)},0)
 // Al encoger, el margen de las píldoras no encoge.
 const l=mide(),fijo=r*.5*trozos.filter(k=>k[0]==='[').length;if(l>ancho)cuerpo*=(ancho-fijo)/(l-fijo)
 if(verdes){pon(cuerpo*.92);pildora(c,texto,x,y,r,verde);return}
 for(const k of trozos){
   pon(k[0]==='('?cuerpo*.72:cuerpo)
   if(k[0]==='['){const n=k.slice(1,-1);x+=pildora(c,n,x,y,r,/^AP/.test(n)?azul:/^CV/.test(n)?'#e0a92c':rojo)+r*.14}
   else{c.fillStyle=color;c.fillText(k,x,y);x+=c.measureText(k).width}
 }
}
// Flecha de trazo recto. `giro` 0 mira arriba y crece hacia la derecha.
function flecha(c,x,y,l,giro,color=tinta){
 c.save();c.translate(x,y);c.rotate(giro);c.fillStyle=color;c.beginPath()
 for(const [u,v] of [[0,-.5],[.3,-.08],[.1,-.14],[.1,.5],[-.1,.5],[-.1,-.14],[-.3,-.08]])c.lineTo(u*l,v*l)
 c.closePath();c.fill();c.restore()
}
const simbolos={
 centro(c,x,y,r){c.strokeStyle=tinta;c.lineWidth=r*.16;c.beginPath();c.arc(x,y,r*.8,0,7);c.stroke();c.fillStyle=tinta;c.beginPath();c.arc(x,y,r*.34,0,7);c.fill()},
 playa(c,x,y,r){
   c.fillStyle=tinta;c.beginPath();c.arc(x,y-r*.1,r*.85,Math.PI*1.08,Math.PI*1.92);c.closePath();c.fill()
   c.fillRect(x-r*.05,y-r*.5,r*.1,r*1.2);c.fillRect(x-r,y+r*.66,r*2,r*.12)
 },
 // Panel marrón: silueta de sierra y mar en un recuadro claro.
 paisaje(c,x,y,r){
   c.fillStyle='#d9e4e6';c.fillRect(x-r,y-r*.8,r*2,r*1.6);c.fillStyle='#7d8f86';c.beginPath()
   for(const [u,v] of [[-1,.2],[-.5,-.4],[-.1,-.05],[.35,-.55],[1,.2]])c.lineTo(x+u*r,y+v*r)
   c.fill();c.fillStyle='#4f84a0';c.fillRect(x-r,y+r*.2,r*2,r*.6)
 }
}
function pinta({lineas=[],flecha:f,lado='der',simbolo,donde,tipo},c,W,H){
 const pardo=tipo==='marron',color=pardo?'#fff':tinta,m=H*.06
 c.fillStyle=pardo?marron:papel;c.fillRect(0,0,W,H)
 c.strokeStyle=color;c.lineWidth=Math.max(2,H*.014);c.beginPath();c.roundRect(H*.022,H*.022,W-H*.044,H*.956,H*.05);c.stroke()
 const hueco=f===undefined?0:Math.min(H*.42,W*.2),alto=H-2*m,suma=lineas.reduce((s,t)=>s+peso(t),0),izq=lado==='izq'?hueco:0
 if(simbolo==='paisaje'){
   simbolos.paisaje(c,W*.34,H*.3,H*.2)
   lineas.forEach((t,i)=>renglon(c,t,W*.1,H*(.64+.21*i),H*.2,W*.8,color))
   flecha(c,W*.78,H*.3,H*.36,f,color);return
 }
 let y=m
 for(const t of lineas){const r=alto*peso(t)/suma;renglon(c,t,izq+W*.035+(donde==='antes'?H*.3:0),y+r/2,Math.min(r,H*.3),W*.93-hueco-(donde==='antes'?H*.3:0),color);y+=r}
 if(simbolo){const [u,v]=donde==='antes'?[W*.03+H*.14,H*.5]:donde==='bajo'?[W*.09,H*.82]:[W-hueco-H*.16,H*.42];simbolos[simbolo](c,u,v,H*.095)}
 if(f!==undefined)flecha(c,lado==='izq'?hueco*.55:W-hueco*.55,H*.5,Math.min(hueco*.95,H*.6),f,color)
}
// Croquis de una glorieta: el conductor entra por abajo. `salidas` = [ángulo, textos, x, y].
function croquis({salidas},c,W,H){
 pinta({},c,W,H)
 const x=W*.47,y=H*.58,r=H*.12;c.strokeStyle=c.fillStyle=tinta;c.lineWidth=H*.045
 c.beginPath();c.arc(x,y,r,-Math.PI*.42,Math.PI*1.42);c.stroke()
 c.fillRect(x-H*.0225,y+r,H*.045,H*.25)
 for(const [giro,lineas,u,v,ancho=.95-u] of salidas){
   const a=giro-Math.PI/2;flecha(c,x+Math.cos(a)*r*1.95,y+Math.sin(a)*r*1.95,H*.2,giro)
   lineas.forEach((t,i)=>renglon(c,t,W*u,H*(v+.1*i),H*.1,W*ancho,tinta))
 }
}
const clave=o=>JSON.stringify(o)
function imagen(v,forma,ancho,alto,dibujo,k){
 const W=ancho>1.6?512:256,H=Math.max(64,Math.min(512,Math.round(W*alto/ancho))),paint=()=>texture((c,a,b)=>dibujo(c,a,b),W,H)
 const signs=sceneSigns.get(v.scene),mesh=new T.Mesh(forma,new T.MeshBasicMaterial({map:signs?null:paint()}))
 if(signs)signs.add(mesh,k,paint)
 return mesh
}
function coloca(v,mesh,p,y,a){const [x,z]=move(p,a,-.05);mesh.position.set(x,y,z);mesh.rotation.y=-a;v.scene.add(mesh)}

// Placa rectangular, con el borde de abajo a la cota `y`. Devuelve su alto.
export function placa(v,{p,a,y,ancho,alto,pestana,...o}){
 const [x,z]=p
 v.batch.add(box,dorso,x,y+alto/2,z,ancho,alto,.05,-a)
 coloca(v,imagen(v,new T.PlaneGeometry(ancho,alto),ancho,alto,(c,W,H)=>(o.salidas?croquis:pinta)(o,c,W,H),clave([ancho,alto,o])),p,y+alto/2,a)
 if(!pestana)return alto
 v.batch.add(box,dorso,x,y+alto+.24,z,1.3,.4,.05,-a)
 coloca(v,imagen(v,new T.PlaneGeometry(1.3,.4),1.3,.4,(c,W,H)=>{
   const pardo=o.tipo==='marron';c.fillStyle=pardo?marron:papel;c.fillRect(0,0,W,H);c.fillStyle=pardo?'#fff':tinta;c.textAlign='center';c.textBaseline='middle';c.font='bold '+H*.66+'px Arial';c.fillText(pestana,W/2,H*.54)
 },clave(['pestana',pestana,o.tipo])),p,y+alto+.24,a)
 return alto+.45
}
// Panel al borde sobre dos o tres postes.
export function mural(v,{p,a,libre=1.6,postes=2,...o}){
 const y=v.en(p)[1]+libre
 placa(v,{p,a,y,...o})
 for(let i=0;i<postes;i++){
   const [x,z]=move(p,a,.1,((i+.5)/postes-.5)*o.ancho*(postes>2?1.15:1.3)),b=v.en([x,z])[1],h=y+o.alto-b
   v.batch.add(box,acero,x,b+h/2-.1,z,.11,h+.1,.15,-a)
 }
}
// Placas colgadas de un brazo sobre el arcén. `d`, centro de cada una desde el fuste.
export function bandera(v,{p,a,brazo,libre=5.5,placas}){
 const [x,y,z]=v.en(p),alto=Math.max(...placas.map(q=>q.alto)),h=libre+alto*.8
 v.batch.add(tube,acero,x,y+h/2,z,.19,h,.19)
 v.batch.add(box,'#b9b4a6',x,y+.1,z,.9,.35,.9,-a)
 for(const k of [.28,.72]){const [u,w]=move(p,a,0,brazo/2);v.batch.add(box,acero,u,y+libre+alto*k,w,Math.abs(brazo),.15,.15,-a)}
 for(const {d,...o} of placas)placa(v,{...o,p:move(p,a,-.16,d),a,y:y+libre})
}
// Flechas de orientación: placas con la punta hacia `lado`, una bajo otra.
export function flechas(v,{p,a,libre=1.3,ancho=2,lado='der',fondo=papel,placas}){
 const k=lado==='der'?1:-1;let y=v.en(p)[1]+libre
 const base=y
 for(const {alto=.42,lineas} of [...placas].reverse()){
   const w=ancho/2,h=alto/2,t=Math.min(alto*.55,.4),pts=[[-w,-h],[w-t,-h],[w,0],[w-t,h],[-w,h]].map(([x,q])=>[x*k,q])
   const forma=new T.ShapeGeometry(new T.Shape(pts.map(q=>new T.Vector2(...q)))),{position,uv}=forma.attributes
   for(let i=0;i<position.count;i++)uv.setXY(i,position.getX(i)/ancho+.5,position.getY(i)/alto+.5)
   coloca(v,imagen(v,forma,ancho,alto,(c,W,H)=>{
     c.fillStyle=fondo;c.fillRect(0,0,W,H)
     lineas.forEach((l,i)=>renglon(c,l,W*(k>0?.04:.2),H*(i+.5)/lineas.length,H/lineas.length,W*.72,tinta))
     c.strokeStyle=tinta;c.lineWidth=H*.04;c.beginPath();for(const [x,q] of pts)c.lineTo((x/ancho*.985+.5)*W,(.5-q/alto*.94)*H);c.closePath();c.stroke()
   },clave(['flecha',ancho,alto,lado,fondo,lineas])),p,y+h,a)
   const e=([x,q])=>{const [u,z]=move(p,a,-.03,x);return [u,y+h+q,z]}
   for(let i=2;i<pts.length;i++)v.obra.tri(e(pts[0]),e(pts[i-1]),e(pts[i]),dorso)
   y+=alto+.07
 }
 for(const j of ancho>1.4?[-.3,.3]:[0]){
   const [x,z]=move(p,a,.05,j*ancho),b=v.en([x,z])[1]
   v.batch.add(box,acero,x,(b+y)/2-.1,z,.09,y-b+.1,.1,-a)
 }
 return y-base
}
// Triángulo de peligro: `glorieta` (tres flechas) o `bici`.
export function avisoPeligro(v,{p,a,tipo='glorieta',libre=1.7,lado=1.05}){
 const h=lado*.866,y=v.en(p)[1]+libre,pts=[[-lado/2,-h/2],[lado/2,-h/2],[0,h/2]]
 const cara=()=>{const g=new T.ShapeGeometry(new T.Shape(pts.map(q=>new T.Vector2(...q)))),{position,uv}=g.attributes;for(let i=0;i<position.count;i++)uv.setXY(i,position.getX(i)/lado+.5,position.getY(i)/h+.5);return g}
 coloca(v,imagen(v,cara(),lado,h,(c,W,H)=>{
   c.fillStyle='#c0202a';c.fillRect(0,0,W,H);c.fillStyle='#fdfdf8';c.beginPath()
   for(const [x,z] of [[.5,.2],[.845,.89],[.155,.89]])c.lineTo(W*x,H*z)
   c.closePath();c.fill();c.strokeStyle=c.fillStyle='#16191b';c.lineWidth=H*.06
   if(tipo==='bici'){
     const q=(x,z)=>[W*x,H*z],trazo=l=>{c.beginPath();l.forEach(t=>c.lineTo(...q(...t)));c.stroke()}
     c.lineWidth=H*.03
     for(const x of [.385,.615]){c.beginPath();c.arc(...q(x,.75),H*.1,0,7);c.stroke()}
     trazo([[.385,.75],[.45,.6],[.57,.6],[.5,.75],[.385,.75]]);trazo([[.5,.75],[.44,.56],[.41,.56],[.47,.56]]);trazo([[.615,.75],[.56,.54],[.61,.54]])
   }else for(let i=0;i<3;i++){
     const r=H*.15,x=W*.5,z=H*.66,b=i*Math.PI*2/3,f=b+.25
     c.beginPath();c.arc(x,z,r,b+.55,b+1.95);c.stroke()
     c.beginPath();c.moveTo(x+Math.cos(f)*r,z+Math.sin(f)*r);c.lineTo(x+Math.cos(f+.55)*r*1.5,z+Math.sin(f+.55)*r*1.5);c.lineTo(x+Math.cos(f+.55)*r*.5,z+Math.sin(f+.55)*r*.5);c.fill()
   }
 },'aviso '+tipo),p,y+h/2,a)
 const e=([x,q])=>{const [u,z]=move(p,a,-.03,x);return [u,y+h/2+q,z]}
 v.obra.tri(e(pts[0]),e(pts[2]),e(pts[1]),dorso)
 const [x,z]=move(p,a,.05),b=v.en([x,z])[1];v.batch.add(box,acero,x,(b+y+h*.7)/2,z,.07,y+h*.7-b,.07,-a)
}
