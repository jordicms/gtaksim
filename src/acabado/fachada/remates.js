import {mezcla,entre,pano} from './piezas.js'
import {MADERA,PIEDRA,REVOCO,LADRILLO,VARIO,ventana,portal,mallorquina,hojaLisa,reja} from './carpinteria.js'
import {baranda,balcon,liso} from './vuelos.js'

// Lo que corona o cuelga de una fachada fuera de sus huecos: antepechos,
// calados, cresterías, cejas, ménsulas, lamas, aspas, hastiales y toldos.
const bola=(k,u,y,v,s,c)=>k.torno(PIEDRA,u,y,v,[[.07*s,0],[.05*s,.05*s],[.1*s,.12*s],[.125*s,.22*s],[.1*s,.32*s],[.03*s,.4*s],[0,.42*s]],{c})
// Varias láminas iguales, una tras otra, dan grueso a un calado.
function calado(k,l,r,y,h,kind,c){
 const n=k.fino?5:2
 for(let j=0;j<n;j++){const v=-.055+.105*j/(n-1);pano(k,[l,y,v],[r,y,v],h,kind,c,j===n-1?undefined:.45)}
}
export function remate(k,{cap,mitad,height,trim,esq}){
 const [kind,n,h=.78,c=kind==='barras'?'#2b2d30':trim]=cap,ancho=2*mitad
 if(kind==='ático'){
   k.caja(REVOCO,{u:0,y:height-.02,w:ancho,h,v0:-.14,v1:.03,o:{c,...liso},fondo:true})
   k.moldura(PIEDRA,-mitad,mitad,[[.03,height+h-.07],[.085,height+h-.05],[.095,height+h],[.03,height+h+.03],[-.2,height+h+.03]],{c:mezcla(trim,1.02)},esq)
 }else if(kind==='barras'){
   baranda(k,[[-mitad+.03,0],[mitad-.03,0]],height+.05,h-.05,'barras',c)
   for(let j=0;j<=Math.round(ancho/1.6);j++){const u=(mitad-.04)*(2*j/Math.round(ancho/1.6)-1);k.caja(VARIO,{u,y:height,w:.035,h,v0:-.018,v1:.018,o:{c,de:'hierro'}})}
 }else if(kind==='remate'){
   k.caja(VARIO,{u:0,y:height+.02,w:ancho,h:.05,v0:-.02,v1:.03,o:{c,de:'hierro'}})
   for(const v of [0,.012])pano(k,[-mitad,height+.06,v],[mitad,height+.06,v],h-.1,'remate',c)
 }else{
   k.caja(PIEDRA,{u:0,y:height-.01,w:ancho,h:.1,v0:-.09,v1:.07,b:.012,o:{c},fondo:true})
   calado(k,-mitad,mitad,height+.09,h-.19,kind,c)
   k.moldura(PIEDRA,-mitad,mitad,[[-.075,height+h-.1],[.06,height+h-.1],[.09,height+h-.06],[.09,height+h-.01],[.05,height+h+.02],[-.09,height+h+.02]],{c:mezcla(c,1.03)},esq)
 }
 if(kind!=='ático'||n>2)for(let j=0;j<n;j++){
   const u=(ancho-.26)*(j/(n-1||1)-.5),y=height+h+.13
   k.caja(PIEDRA,{u,y:height-.02,w:.25,h:h+.15,v0:-.14,v1:.115,b:.014,o:{c:trim},fondo:true})
   if(kind==='calado'||kind==='remate'){
     k.caja(PIEDRA,{u,y,w:.34,h:.075,v0:-.185,v1:.16,b:.014,o:{c:trim},fondo:true})
     bola(k,u,y+.075,-.013,1,trim)
   }
 }
}
// Antepecho ondulado que tapa el tejado.
export function onda(k,{mitad,height,tono,trim}){
 const n=k.fino?28:10,y=j=>height+.763-.242*Math.cos(j/n*Math.PI*2),u=j=>-mitad+2*mitad*j/n
 for(let j=0;j<n;j++){
   const [a,b,p,q]=[u(j),u(j+1),y(j),y(j+1)]
   k.cara(REVOCO,[[a,height-.05,.017],[b,height-.05,.017],[b,q,.017],[a,p,.017]],{c:tono,...liso})
   k.cara(PIEDRA,[[a,p-.02,.06],[b,q-.02,.06],[b,q+.08,.06],[a,p+.08,.06]],{c:trim})
   k.cara(PIEDRA,[[a,p-.02,.017],[b,q-.02,.017],[b,q-.02,.06],[a,p-.02,.06]],{c:trim})
   k.cara(PIEDRA,[[a,p+.08,.06],[b,q+.08,.06],[b,q+.08,-.13],[a,p+.08,-.13]],{c:trim})
 }
}
// Antepecho de arcos rebajados con celosía de barro.
export function arcada(k,{spec:[bays,rise,shoulder,band,trim,clay],mitad,height}){
 const L=2*mitad,w=(L-.22)/bays,n=k.fino?14:6
 k.caja(PIEDRA,{u:0,y:height-.12,w:L,h:.18,v0:-.236,v1:.143,b:.014,o:{c:trim}})
 k.caja(PIEDRA,{u:0,y:height+rise,w:L,h:.11,v0:-.216,v1:.114,b:.014,o:{c:trim}})
 for(let i=0;i<=bays;i++)k.caja(REVOCO,{u:(i-bays/2)*w,y:height+.035,w:.216,h:rise,v0:-.156,v1:.068,o:{c:trim,...liso}})
 for(let i=0;i<bays;i++){
   const l=(i-bays/2)*w+.108,s=w-.216,y=t=>height+shoulder+4*t*(1-t)*band,top=height+rise
   for(let j=0;j<n;j++){
     const a=j/n,b=(j+1)/n,p=(t,yy,v)=>[l+s*t,yy,v]
     k.cara(REVOCO,[p(a,y(a),.063),p(b,y(b),.063),p(b,top,.063),p(a,top,.063)],{c:trim,...liso})
     k.cara(PIEDRA,[p(a,y(a),-.157),p(b,y(b),-.157),p(b,y(b),.063),p(a,y(a),.063)],{c:clay})
   }
   for(const v of [-.03,.01])pano(k,[l,height+.05,v],[l+s,height+.05,v],shoulder+band*.55,'tijera',clay)
 }
}
export function ceja(k,h,c){
 const n=k.fino?10:4,R=h.w/2
 for(let j=0;j<n;j++){
   const p=(q,g,v)=>{const a=Math.PI*q/n;return [h.x+(R*1.02+g)*Math.cos(a),h.t+.05+(.277+g)*Math.sin(a),v]}
   k.cara(PIEDRA,[p(j,0,.07),p(j,.12,.07),p(j+1,.12,.07),p(j+1,0,.07)],{c})
   k.cara(PIEDRA,[p(j,.12,.07),p(j,.12,0),p(j+1,.12,0),p(j+1,.12,.07)],{c})
   k.cara(PIEDRA,[p(j,0,0),p(j,0,.07),p(j+1,0,.07),p(j+1,0,0)],{c})
 }
}
export function aspas(k,[u,w,b,h,c,d=.106,medalla]){
 const o={c,de:'hierro',lados:4}
 for(const s of [-1,1]){
   k.caja(VARIO,{u:u+s*w*.495,y:b,w:.04,h,v0:d-.046,v1:d,o})
   k.tubo(VARIO,[[u-w/2,b+h*(.5-s*.5),d-.02],[u+w/2,b+h*(.5+s*.5),d-.02]],.016,o)
 }
 for(const v of [0,h])k.caja(VARIO,{u,y:b+v,w,h:.047,v0:d-.046,v1:d,o})
 if(!medalla)return
 k.caja(VARIO,{u,y:b-.796,w,h:.774,v0:d-.063,v1:d,o:{c,de:'lacado'}})
 k.torno(VARIO,u,b+h/2-.18,d,[[.05,0],[.15,.05],[.18,.18],[.15,.31],[.05,.36]],{c:medalla,de:'lacado'})
}
// Hastial de madera sobre la fachada, con sus faldones de teja.
export function hastial(k,{spec:[alto,fondo,plaster,rojo,viga],mitad,height}){
 const y=height-.195
 for(const s of [-1,1]){
   const p=(f,z,v)=>[mitad*f*s,y+alto*(1-f)+z,v],cara=(m,q,o)=>k.cara(m,s>0?q:q.map((_,i)=>q[(5-i)%4]),o)
   cara(REVOCO,[[0,y-.083,.048],[mitad*s,y-.083,.048],p(1,.01,.048),p(0,0,.048)],{c:plaster,...liso})
   cara(MADERA,[p(0,0,.429),p(1.069,0,.429),p(1.069,.131,.429),p(0,.131,.429)],{c:viga})
   cara(MADERA,[p(1.069,0,.429),p(0,0,.429),p(0,0,.04),p(1.069,0,.04)],{c:mezcla(viga,.8)})
   for(let i=0;i<4;i++){
     const f=.246+i*.231,h=alto*(1-f)
     k.caja(MADERA,{u:s*mitad*f,y:y-.08,w:.149,h:h+.06,v0:.047,v1:.092,o:{c:rojo,veta:'y'}})
     if(!(i%2))k.caja(MADERA,{u:s*mitad*f,y:y+h-.249,w:.107,h:.232,v0:.079,v1:.42,o:{c:viga}})
   }
   const n=k.fino?14:1
   for(let j=0;j<n;j++)cara(VARIO,[p(1.069*(j+1)/n,.14,.45),p(1.069*(j+1)/n,.14,-fondo),p(1.069*j/n,.2,-fondo),p(1.069*j/n,.2,.45)],{c:['#b5673f','#a85a38','#c27a4f','#9c5a3d'][j%4],de:'barro'})
 }
 k.caja(PIEDRA,{u:0,y:y-.173,w:2*mitad,h:.16,v1:.189,b:.012,o:{c:plaster}})
}
export function mensula(k,[u,y,d,c]){
 const o={c},n=k.fino?6:2
 k.caja(PIEDRA,{u,y:y-.142,w:.18,h:.142,v1:d,b:.012,o})
 for(let j=0;j<n;j++){
   const p=q=>[d*.92*Math.cos(q/n*Math.PI/2),y-.142-.5*Math.sin(q/n*Math.PI/2)],[a,b]=p(j),[e,f]=p(j+1),l=u-.075,r=u+.075
   k.cara(PIEDRA,[[l,f,e],[r,f,e],[r,b,a],[l,b,a]],o)
   k.cara(PIEDRA,[[l,f,0],[l,f,e],[l,b,a],[l,b,0]],o);k.cara(PIEDRA,[[r,f,e],[r,f,0],[r,b,0],[r,b,a]],o)
 }
}
export function toldo(k,{x,w,d,c,top,franjas=0},n0){
 const n=k.fino?Math.max(1,franjas):1,y=top-d*.38
 for(let j=0;j<n;j++){
   const l=x-w/2+w*j/n,r=l+w/n,o={c:franjas&&j%2?'#f6efdf':c,de:'tela'}
   k.cara(VARIO,[[l,y,d],[r,y,d],[r,top,.09],[l,top,.09]],o)
   k.cara(VARIO,[[l,y-.17,d],[r,y-.17,d],[r,y,d],[l,y,d]],o)
 }
 k.tubo(VARIO,[[x-w/2,y,d],[x+w/2,y,d]],.016,{c:'#d8d5cc',de:'zinc'})
 for(const s of [-1,1])k.tubo(VARIO,[[x+s*(w/2-.03),y-.02,d-.02],[x+s*(w/2-.03),y-.35,.03]],.012,{c:'#d8d5cc',de:'zinc'})
}
// Piezas sueltas del registro, con sus medidas tal cual.
export function sueltas(k,spec,m,r){
 const {a:{at,level,levels,height},mitad}=m,trim=spec.trim??'#fff7e7'
 for(const [t,w,y,h,d,c=trim,back=0] of spec.ledges||[]){
   const medio=Math.min(w,2*mitad)/2,u=Math.max(-mitad+medio,Math.min(mitad-medio,at(t)))
   k.caja(PIEDRA,{u,y,w:2*medio,h,v0:Math.min(0,back),v1:d,b:.012,o:{c},fondo:y>height-.1})
 }
 for(const t of spec.brackets||[])mensula(k,[at(t[0]),t[1],t[2],t[3]])
 for(const [t,...q] of spec.crosses||[])aspas(k,[at(t),...q])
 for(const [t,w,d,c='#2b2d30'] of spec.terrace||[])balcon(k,{x:at(t),w,d,y:height+.02,kind:'barras',c,losa:trim,h:.95},r)
 if(spec.fins){
   const [l,q,n,y,h,d,c,w=.073]=spec.fins,paso=k.fino?1:2
   for(let j=0;j<n;j+=paso)k.caja(VARIO,{u:at(l+(q-l)*j/(n-1)),y,w:w*paso**.5,h,v1:d,o:{c:mezcla(c,.93+.12*((j*7)%5)/4),de:'yeso'}})
 }
 if(spec.roofFrame){
   const [t,w,rise,d,c,vigas=3]=spec.roofFrame,x=at(t),o={c,de:'lacado'},p=q=>k.caja(VARIO,{...q,o,fondo:true})
   for(const s of [-1,1]){
     p({u:x+s*w/2,y:height,w:.12,h:rise,v0:-.063,v1:.055});p({u:x+s*w/2,y:height,w:.12,h:rise,v0:-d,v1:-d+.116})
     p({u:x+s*w/2,y:height+rise-.12,w:.13,h:.13,v0:-d,v1:.072})
   }
   for(let j=0;j<vigas;j++)p({u:x,y:height+rise-.15,w,h:.14,v0:-d*j/(vigas-1)-.064,v1:-d*j/(vigas-1)+.067})
 }
 for(const [t,w,b,h,z,name,c,paint] of spec.panels||[]){
   const x=at(t),o={c,de:'lacado'}
   for(const s of [-1,1])k.caja(VARIO,{u:x+s*(w/2-.07),y:b,w:.14,h,v1:z+.05,o})
   for(const y of [b,b+h-.14])k.caja(VARIO,{u:x,y,w,h:.14,v1:z+.05,o})
   k.cara(VARIO,[[x-w/2,b,.01],[x+w/2,b,.01],[x+w/2,b+h,.01],[x-w/2,b+h,.01]],{c:'#3b3f3e',de:'yeso',a:.35})
   ventana(k,{x,w:w-.28,b:b+.14,h:h-.28,v:z,name:'carbon',r})
   k.caja(PIEDRA,{u:x,y:b+h,w:w+.24,h:.14,v1:z+.233,b:.012,o:{c}})
 }
 for(const [t,w,d,c,lo=1,hi=levels,n] of spec.shades||[])for(let q=Math.max(lo,m.tienda?1:0);q<=Math.min(hi,levels-1);q++)toldo(k,{x:at(t),w,d,c,top:q*level+level-.26,franjas:n})
 if(spec.screen){
   // Peto o piso falso más alto que el tejado: costados, dorso y albardilla.
   const [n,d]=spec.screen,lo=height-n*level-.05,o={c:spec.tone,...liso}
   k.cara(REVOCO,[[mitad,lo,-d],[-mitad,lo,-d],[-mitad,height,-d],[mitad,height,-d]],o)
   k.cara(REVOCO,[[-mitad,lo,-d],[-mitad,lo,0],[-mitad,height,0],[-mitad,height,-d]],o)
   k.cara(REVOCO,[[mitad,lo,0],[mitad,lo,-d],[mitad,height,-d],[mitad,height,0]],o)
   k.caja(PIEDRA,{u:0,y:height-.01,w:2*mitad+.06,h:.07,v0:-d-.03,v1:.03,b:.01,o:{c:trim}})
 }
}
// El color de un hueco en arco es el de su madera o, si es claro, el del recerco.
const esMadera=c=>{if(!c||c[0]!=='#')return false;const [r,g,b]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return r>b*1.3&&r+g+b<400}
// Arco rebajado sobre un hueco de galería: enjutas del muro y moldura con salmer.
function arqueado(k,u,w,b,h,v,c,muro){
 const n=k.fino?10:4,y=f=>b+h-h*.09-w*.62*(f-.5)**2,g=.13,z=v+.05,x=f=>u-w/2+w*f
 for(let j=0;j<n;j++){
   const p=j/n,q=(j+1)/n
   k.cara(REVOCO,[[x(p),y(p),v],[x(q),y(q),v],[x(q),b+h,v],[x(p),b+h,v]],{c:muro,...liso,de:[0,0]})
   k.cara(PIEDRA,[[x(p),y(p),z],[x(q),y(q),z],[x(q),y(q)+g,z],[x(p),y(p)+g,z]],{c})
   k.cara(PIEDRA,[[x(p),y(p)+g,z],[x(q),y(q)+g,z],[x(q),y(q)+g,v-.05],[x(p),y(p)+g,v-.05]],{c})
   k.cara(PIEDRA,[[x(p),y(p),v-.05],[x(q),y(q),v-.05],[x(q),y(q),z],[x(p),y(p),z]],{c})
 }
 for(const s of [-1,1]){
   k.caja(PIEDRA,{u:u+s*(w/2+g/2),y:b,w:g,h:y(0)-b+.05,v0:v-.1,v1:z,o:{c}})
   k.caja(PIEDRA,{u:u+s*(w/2+g/2+.02),y:y(0)+.03,w:g+.09,h:.09,v0:v-.1,v1:z+.03,o:{c}})
 }
}
// Terrazas metidas en la fachada: suelo, techo, costados, fondo y barandilla.
export function logia(k,g,r,encendida){
 const {l,r:d,b,t,x,w,d:hondo,inside='#957662',lining='#b29480',kind='barras',rail='#353837',guard=1.02,wall=.13,trim,y,n}=g,o=c=>({c,...liso,de:[0,0]})
 const q=(ps,c)=>k.cara(REVOCO,ps,o(c))
 q([[l,b,0],[l,b,-hondo],[l,t,-hondo],[l,t,0]],lining);q([[d,b,-hondo],[d,b,0],[d,t,0],[d,t,-hondo]],lining)
 q([[l,t,-hondo],[d,t,-hondo],[d,t,0],[l,t,0]],'#d8cdba')
 k.cara(PIEDRA,[[l,b,0],[d,b,0],[d,b,-hondo],[l,b,-hondo]],{c:'#a88672'})
 q([[l,b,-hondo],[d,b,-hondo],[d,t,-hondo],[l,t,-hondo]],inside)
 const c0=g.corta0??0,c1=g.corta1??0,X=x+(c0-c1)/2,A=w-c0-c1
 const v=-hondo+.05,hay=g.slots?g.slots.map(([f,a,yy,h,name,paint,metal])=>[l+w*f,a,yy+(g.relative?y:0),h,name,paint,metal]):
   Array.from({length:g.bay??1},(_,j)=>[X+((j+.5)/(g.bay??1)-.5)*A,A/(g.bay??1)*.72,b+.05,t-b-.32,g.blinds?.[n-(g.from??1)]?.[j]??g.blind??'media'])
 for(const [u,a,yy,h,name,paint,metal] of hay){
   k.cara(VARIO,[[u-a/2,yy,-hondo+.004],[u+a/2,yy,-hondo+.004],[u+a/2,yy+h,-hondo+.004],[u-a/2,yy+h,-hondo+.004]],{c:encendida?'#8a7a66':'#3b3936',de:encendida?'encendido':'yeso',a:.3})
   const q={x:u,w:a,b:yy,h,v,name:name==='persiana'?'cerrada':name,paint,r,encendida,puerta:yy-y<.32},madera=esMadera(paint)
   if(name==='portal')portal(k,q)
   else if(name==='arco'){
     madera&&q.puerta?portal(k,q):ventana(k,{...q,name:madera?'nogal':'oscura',cortina:false})
     arqueado(k,u,a,yy,h,v+.05,madera?trim:paint??trim,inside)
   }else if(name==='mallorquina')mallorquina(k,{...q,v:v+.04,blanca:true})
   else if(name==='liston'||name==='seccional')hojaLisa(k,q)
   else ventana(k,q)
   // Recerco de obra en las casas bajas; en los bloques va enrasado. Si nadie ha
   // apuntado su color, apenas se aparta del muro: de lejos esa casa no lo lleva.
   if(g.casa&&name!=='arco'){
     const c=g.recerco??entre(lining,trim,.35)
     for(const s of [-1,1])k.caja(PIEDRA,{u:u+s*(a/2+.045),y:yy,w:.09,h,v0:-hondo,v1:v+.055,o:{c},sin:'at'})
     k.caja(PIEDRA,{u,y:yy+h,w:a+.18,h:.09,v0:-hondo,v1:v+.06,o:{c}})
   }
   if(metal)reja(k,{x:u,w:a,b:yy,t:yy+h},metal[0]==='#'?metal:undefined,'reja',v+.05)
 }
 for(const [f,p] of g.posts||[])k.caja(REVOCO,{u:l+w*f,y:b,w:p,h:t-b,v0:-p-.03,v1:-.03,o:{c:g.poste??trim,...liso},fondo:true})
 // Terraza cerrada con cristales: cuatro hojas detrás de la barandilla.
 if(g.glass?.includes(n))ventana(k,{x,w:w-.02,b,h:t-b,v:-.17,name:'acristalada',r,encendida,cortina:false})
 if(guard>wall)baranda(k,[[l+.01,-.06],[d-.01,-.06]],b+.02,y+guard-b-.02,kind,rail)
}
