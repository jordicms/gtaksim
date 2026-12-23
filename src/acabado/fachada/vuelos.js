import {mezcla,aro} from './piezas.js'
import {MADERA,PIEDRA,REVOCO,LADRILLO,VARIO,VIDRIO,MATE,ventana,tipos,enrollable} from './carpinteria.js'

// Barandilla a lo largo de un camino [u,v], del muro al muro.
export function baranda(k,camino,y,h,kind,c){
 const o={c,de:'hierro'},linea=(yy,r)=>k.tubo(VARIO,camino.map(([u,v])=>[u,yy,v]),r,o)
 if(kind==='mate'){
   for(let i=1;i<camino.length;i++){
     const [a,b]=[camino[i-1],camino[i]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/1.38))
     for(let j=0;j<n;j++){
       const p=f=>[a[0]+(b[0]-a[0])*(j+f)/n,a[1]+(b[1]-a[1])*(j+f)/n],[q,s]=[p(.02),p(.98)]
       k.cara(MATE,[[q[0],y+.09,q[1]],[s[0],y+.09,s[1]],[s[0],y+h-.03,s[1]],[q[0],y+h-.03,q[1]]],{c,de:'lacado'})
       const e=p(0);k.tubo(VARIO,[[e[0],y,e[1]],[e[0],y+h,e[1]]],.016,{c:'#8b9294',de:'zinc'})
     }
   }
   k.tubo(VARIO,camino.map(([u,v])=>[u,y+h,v]),.024,{c:'#8b9294',de:'zinc',lados:6})
   return k.tubo(VARIO,camino.map(([u,v])=>[u,y+.07,v]),.014,{c:'#8b9294',de:'zinc'})
 }
 linea(y+h,.02);linea(y+.09,.011)
 if(kind==='forja'){linea(y+.27,.008);linea(y+h-.18,.008)}
 for(let i=1;i<camino.length;i++){
   const [a,b]=[camino[i-1],camino[i]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/(kind==='forja'?.112:.118))),frente=Math.abs(b[1]-a[1])<.02
   for(let j=i>1?0:1;j<n;j++){
     const f=j/n,u=a[0]+(b[0]-a[0])*f,v=a[1]+(b[1]-a[1])*f
     k.tubo(VARIO,[[u,y+.02,v],[u,y+h,v]],j||camino.length>6?.0075:.012,{...o,lados:4})
   }
   if(kind==='forja'&&frente&&k.fino)for(let j=0;j<n;j++){
     const u=a[0]+(b[0]-a[0])*(j+.5)/n,g=Math.abs(b[0]-a[0])/n
     k.tubo(VARIO,aro(u,y+h*.545,a[1],g*.47,.13),.0055,{...o,lados:3,cerrado:true})
     k.tubo(VARIO,aro(u,y+h-.09,a[1],.036,.036,8),.005,{...o,lados:3,cerrado:true})
     k.tubo(VARIO,aro(u,y+.18,a[1],.036,.036,8),.005,{...o,lados:3,cerrado:true})
   }
 }
}
export function balcon(k,{x,w,d,y,kind,c,losa,h=1,plantas},r){
 const L=x-w/2,R=x+w/2,o={c:losa}
 const canto=k.fino?[[d-.045,y-.12],[d-.012,y-.1],[d-.018,y-.055],[d+.006,y-.03],[d+.006,y+.04]]:[[d,y-.12],[d,y+.04]]
 for(let j=1;j<canto.length;j++){
   const [a,b]=canto[j-1],[q,e]=canto[j],i=a-d,s=q-d
   k.cara(PIEDRA,[[L-i,b,a],[R+i,b,a],[R+s,e,q],[L-s,e,q]],o)
   k.cara(PIEDRA,[[L-i,b,0],[L-i,b,a],[L-s,e,q],[L-s,e,0]],o)
   k.cara(PIEDRA,[[R+i,b,a],[R+i,b,0],[R+s,e,0],[R+s,e,q]],o)
 }
 const i=k.fino?.045:0
 k.cara(PIEDRA,[[L+i,y-.12,0],[R-i,y-.12,0],[R-i,y-.12,d-i],[L+i,y-.12,d-i]],o)
 k.cara(PIEDRA,[[L,y+.04,d],[R,y+.04,d],[R,y+.04,0],[L,y+.04,0]],{c:'#a88672'})
 if(kind==='peto'){
   for(const s of [-1,1])k.caja(REVOCO,{u:x+s*(w/2-.05),y:y+.04,w:.1,h:h-.02,v0:0,v1:d-.1,o:{c,...liso}})
   k.caja(REVOCO,{u:x,y:y+.04,w,h:h-.02,v0:d-.11,v1:d,b:.008,o:{c,...liso},fondo:true})
   k.caja(PIEDRA,{u:x,y:y+h+.01,w:w+.05,h:.05,v0:d-.135,v1:d+.03,b:.01,o,fondo:true})
 }else{
   const z=d-.035,A=L+.035,B=R-.035
   baranda(k,d>.2?[[A,0],[A,z],[B,z],[B,0]]:[[A,.01],[A,z],[B,z],[B,.01]],y+.03,h,kind,c)
 }
 if(k.fino)for(const m of plantas||[]){
   if(Array.isArray(m))maceta(k,x+(m[0]-.5)*w,y+m[2]-.09,d+.09,m[1],r,1)
   else maceta(k,x+(m-.5)*w,y+.05,d-.17,'#b0653f',r,1.5)
 }
}
export const liso={uv:[[-1,-1],[-1,-1],[-1,-1],[-1,-1]]}
// Balcones de planta curva: ladrillo con baranda, corte recto o peto en arco.
export function curvo(k,{x,y,w,d,curve,kind,c,losa}){
 const n=k.fino?12:6,z=j=>d-curve*(2*j/n-1)**2,u=j=>x+(j/n-.5)*w,o={c:losa},h=1.08
 for(let j=0;j<n;j++){
   const a=u(j),b=u(j+1),p=z(j),q=z(j+1),banda=(l0,l1,r0,r1,m,e,f=0)=>k.cara(m,[[a,y+l0,p-f],[b,y+r0,q-f],[b,y+r1,q-f],[a,y+l1,p-f]],e)
   banda(-.13,.09,-.13,.09,PIEDRA,o)
   k.cara(PIEDRA,[[a,y-.13,0],[b,y-.13,0],[b,y-.13,q],[a,y-.13,p]],o)
   k.cara(PIEDRA,[[a,y+.09,p],[b,y+.09,q],[b,y+.09,0],[a,y+.09,0]],{c:'#a88672'})
   if(kind==='ladrillo'){
     const t=j<n/4||j>=n*3/4?.79:.446
     banda(.09,t,.09,t,LADRILLO,o)
     k.cara(PIEDRA,[[a,y+t,p],[b,y+t,q],[b,y+t,q-.11],[a,y+t,p-.11]],o)
     k.cara(LADRILLO,[[b,y+.09,q-.11],[a,y+.09,p-.11],[a,y+t,p-.11],[b,y+t,q-.11]],o)
   }else if(kind==='arco'){
     const f=j=>.98-.76*Math.sqrt(Math.max(0,1-(2*j/n-1)**2))
     banda(.09,f(j),.09,f(j+1),REVOCO,{...o,...liso});banda(f(j),f(j)+.06,f(j+1),f(j+1)+.06,PIEDRA,{c:'#fff7e7'},-.01)
   }
 }
 for(const s of [0,n])k.cara(PIEDRA,s?[[u(s),y-.13,z(s)],[u(s),y-.13,0],[u(s),y+.09,0],[u(s),y+.09,z(s)]]:[[u(s),y-.13,0],[u(s),y-.13,z(s)],[u(s),y+.09,z(s)],[u(s),y+.09,0]],o)
 const camino=[[u(0),0],...Array.from({length:n+1},(_,j)=>[u(j),z(j)-.02]),[u(n),0]]
 baranda(k,camino,y+.03,h,'barras',c)
}
// Mirador cerrado: antepecho, machones, cristalera con persianas y costados.
export function mirador(k,{x,y,w,d,c,level,kind='galeria',span,border,trim,n},r,encendida){
 const o={c,...liso},b=y+.6,t=y+level-.51,a=span??w-.26,mach=Math.max(.05,(w-a)/2),mm=border?LADRILLO:REVOCO,mo=border?{c:border}:o,z=d-.075,e=tipos[kind]??tipos.media
 k.caja(REVOCO,{u:x,y:y-.09,w,h:.69,v1:d,b:.012,o})
 k.caja(REVOCO,{u:x,y:t,w,h:.42,v1:d,b:.012,o})
 for(const s of [-1,1]){
   k.caja(mm,{u:x+s*(w/2-mach/2),y:b,w:mach,h:t-b,v0:d-Math.max(.1,mach*.6),v1:d,b:.008,o:mo})
   k.caja(REVOCO,{u:x+s*(w/2-.05),y:b,w:.1,h:t-b,v0:0,v1:.14,o})
   // Costado de cristal con su persiana al mismo aire que el frente.
   const u=x+s*(w/2-.035),v0=.14,v1=d-Math.max(.1,mach*.6)
   if(v1-v0>.12){
     const q=(l,h2,m,op,f=0)=>k.cara(m,s>0?[[u+f,l,v1],[u+f,l,v0],[u+f,h2,v0],[u+f,h2,v1]]:[[u-f,l,v0],[u-f,l,v1],[u-f,h2,v1],[u-f,h2,v0]],op)
     q(b,t,VIDRIO,{a:1});q(t-(t-b)*Math.min(.97,e.baja*.9),t,VARIO,{c:e.lama,de:'plastico'},.012)
     for(const v of [v0+.02,v1-.02])k.caja(VARIO,{u,y:b,w:.05,h:t-b,v0:v-.02,v1:v+.02,o:{c:e.marco,de:'lacado'}})
     for(const yy of [b,t-.04])k.caja(VARIO,{u,y:yy,w:.05,h:.04,v0,v1,o:{c:e.marco,de:'lacado'}})
   }
 }
 k.caja(PIEDRA,{u:x,y:b-.05,w:w+.07,h:.065,v1:d+.05,b:.012,o:{c:trim}})
 k.moldura(PIEDRA,x-w/2-.02,x+w/2+.02,[[d,t+.31],[d+.03,t+.33],[d+.045,t+.4],[d+.01,t+.43]],{c:trim})
 const dentro={c:encendida?'#8a7c69':'#55514b',de:encendida?'encendido':'yeso',a:.3}
 k.cara(VARIO,[[x-w/2+.05,b,.03],[x+w/2-.05,b,.03],[x+w/2-.05,t,.03],[x-w/2+.05,t,.03]],dentro)
 ventana(k,{x,w:a,b:b+.015,h:t-b-.015,v:z,name:kind,r,encendida})
}
export function maceta(k,x,y,v,color,r,s=1){
 const n=8,anillo=(ra,yy)=>Array.from({length:n+1},(_,j)=>[x+Math.cos(j/n*2*Math.PI)*ra*s,y+yy*s,v-Math.sin(j/n*2*Math.PI)*ra*s])
 const [a,b,c,d]=[anillo(.062,0),anillo(.085,.14),anillo(.097,.14),anillo(.097,.175)],o={c:color,de:'barro'}
 for(let j=0;j<n;j++)for(const [p,q] of [[a,b],[c,d]])k.cara(VARIO,[p[j],p[j+1],q[j+1],q[j]],o)
 const flor=['#c8354a','#d9577c','#e08a3c','#4f7a38'][Math.floor(r()*4)]
 for(let j=0;j<34;j++){
   const g=r()*6.28,e=Math.sqrt(r())*.15*s,yy=y+(.17+r()*.17-(e>.1?r()*.13:0))*s,px=x+Math.cos(g)*e,pz=v+Math.sin(g)*e*.8,l=(.036+r()*.022)*s
   const t=r()*6.28,q=[Math.cos(t)*l,l*.5,Math.sin(t)*l]
   k.cara(VARIO,[[px-q[0],yy-q[1],pz-q[2]],[px+l*.5,yy-l*.35,pz+l*.6],[px+q[0],yy+q[1],pz+q[2]],[px-l*.5,yy+l*.5,pz+l*.2]],{c:j<26?['#4f7a38','#3f6a31','#6a8f45'][j%3]:flor,de:'hoja'})
 }
}
// Bocas de teja árabe y tablero volado.
export function alero(k,mitad,height,vuelo,r){
 const y=height-.02
 k.caja(PIEDRA,{u:0,y,w:2*mitad,h:.035,v1:vuelo-.05,o:{c:'#b98a66'}})
 if(!k.fino)return k.cara(VARIO,[[-mitad,y+.05,vuelo],[mitad,y+.05,vuelo],[mitad,y+.09+(vuelo+.12)*.27,-.12],[-mitad,y+.09+(vuelo+.12)*.27,-.12]],{c:'#ab6440',de:'barro'})
 const n=Math.round(2*mitad/.215)
 for(let j=0;j<n;j++){
   const u=-mitad+(j+.5)/n*2*mitad,w=.083,c=['#b5673f','#a85a38','#c27a4f','#9c5a3d','#b98058'][Math.floor(r()*5)],fin=vuelo+r()*.025
   const arco=(g,ra,v)=>[u+Math.cos(g)*ra,y+.04+Math.sin(g)*ra*.72+(vuelo-v)*.27,v],P=4
   for(let s=0;s<P;s++){
     const p=Math.PI*(1-s/P),q=Math.PI*(1-(s+1)/P),o={c,de:'barro'}
     k.cara(VARIO,[arco(p,w,fin),arco(q,w,fin),arco(q,w,-.12),arco(p,w,-.12)],o)
     k.cara(VARIO,[arco(p,w-.014,fin),arco(q,w-.014,fin),arco(q,w,fin),arco(p,w,fin)],o)
     k.cara(VARIO,[arco(q,w-.014,fin),arco(p,w-.014,fin),arco(p,w-.014,.05),arco(q,w-.014,.05)],{...o,a:.22})
   }
 }
}
