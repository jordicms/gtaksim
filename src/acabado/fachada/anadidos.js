import {opening,rows} from '../../parcelasA/relieve.js'
import {PIEDRA,REVOCO,VARIO,MADERA,VIDRIO,ventana} from './carpinteria.js'
import {mezcla} from './piezas.js'

// Piezas sueltas del registro que solo lleva alguna casa: remates de azulejo,
// tejadillos sobre la puerta, pérgolas, pavés, aparatos y el mirador de madera.
// Las medidas son las del registro; el despiece fino es estimado.
const barro=['#b5673f','#a85a38','#c27a4f','#9c5a3d']
export const fondoDe=spec=>Math.max(0,...(spec.hoods||[]).map(q=>q[3]),spec.units?spec.units[1]+.2:0,spec.pergola?spec.pergola[2]:0,spec.gate?.32:0,spec.tiles?.32:0,spec.glassReturn?.33:0)
export const sobreDe=spec=>spec.glassReturn?.6:spec.pergola?.4:spec.crown?spec.crown[1]+.12:0

// Tejas árabes a lo largo de una faja, con caída hacia la calle.
function tejas(k,l,r,y,sube,d){
 if(!k.fino)return k.cara(VARIO,[[l,y,d],[r,y,d],[r,y+sube,.01],[l,y+sube,.01]],{c:'#ab6440',de:'barro'})
 const n=Math.max(2,Math.round((r-l)/.2)),w=(r-l)/n*.42,P=4
 k.cara(VARIO,[[l,y,d-.02],[r,y,d-.02],[r,y+sube,.01],[l,y+sube,.01]],{c:'#8d4f33',de:'barro'})
 for(let j=0;j<n;j++){
   const u=l+(r-l)*(j+.5)/n,o={c:barro[(j*7)%4],de:'barro'},p=(g,z)=>[u+Math.cos(g)*w,(z?y+sube:y)+Math.sin(g)*w*.72,z?.01:d+.015]
   for(let s=0;s<P;s++){
     const a=Math.PI*(1-s/P),b=Math.PI*(1-(s+1)/P)
     k.cara(VARIO,[p(a,0),p(b,0),p(b,1),p(a,1)],o)
   }
   k.cara(VARIO,[[u-w,y,d],[u+w,y,d],[u+w*.6,y+w*.6,d],[u-w*.6,y+w*.6,d]],{...o,a:.2})
 }
}

export function anadidos(k,spec,m,r){
 const {a,mitad}=m,{at,level,levels,height}=a,trim=spec.trim??'#fff7e7',caja=(mat,u,y,w,h,v1,c,de,v0=0)=>k.caja(mat,{u,y,w,h,v0,v1,b:k.fino?.008:0,o:{c,...de?{de}:{}},fondo:v0>.05})
 // Azulejo sobre los huecos, con dos piezas a cada lado y una hilada de teja.
 if(spec.tiles)for(let n=m.tienda?1:0;n<levels;n++)for(const s of n?rows(spec,n):spec.ground||[]){
   const {x,w,y,h,name}=opening(s,a,n,spec),t=y+h
   if(name==='portal'||w<.12)continue
   caja(PIEDRA,x,t+.055,w+.216,.079,.19,spec.tiles)
   for(const q of [-1,1]){
     caja(PIEDRA,x+q*(w/2+.088),t-.35,.09,.422,.19,spec.tiles)
     caja(PIEDRA,x+q*(w/2+.189),t-.245,.106,.147,.2,spec.tiles)
   }
   tejas(k,x-w/2-.146,x+w/2+.146,t+.14,.075,.27)
 }
 for(const [t,w,y,d,sube=.331,c='#50342c',tirantes=true] of spec.hoods||[]){
   const x=at(t),o={c,de:'lacado',veta:'y'}
   tejas(k,x-w/2,x+w/2,y,sube,d)
   k.caja(MADERA,{u:x,y:y-.08,w,h:.08,v0:d-.17,v1:d,b:.006,o:{c,de:'lacado'},fondo:true})
   if(tirantes)for(const s of [-1,1]){
     const u=x+s*(w/2-.185)
     k.caja(MADERA,{u,y:y-.79,w:.08,h:.76,v1:.12,b:.006,o})
     k.tubo(VARIO,[[u,y-.66,.08],[u,y-.1,d-.12]],.034,{c,de:'lacado',lados:4})
   }
 }
 // Aparato de aire en su bancada, con la rejilla del ventilador.
 if(spec.units){
   const [t,d,desde=1,hasta=levels-1]=spec.units
   for(let n=desde;n<=hasta;n++){
     const x=at(t),y=level*n+.11
     k.caja(VARIO,{u:x,y,w:.72,h:.51,v0:Math.max(.02,d-.15),v1:d+.15,b:.012,o:{c:'#e3dfd1',de:'plastico'},fondo:true})
     if(k.fino)for(let j=0;j<6;j++)k.caja(VARIO,{u:x-.086,y:y+.09+j*.066,w:.43,h:.02,v0:d+.15,v1:d+.162,b:0,o:{c:'#77756d',de:'plastico'}})
     for(const s of [-1,1])k.caja(VARIO,{u:x+s*.27,y:y-.05,w:.04,h:.04,v1:d+.14,b:0,o:{c:'#8d8b84',de:'zinc'}})
   }
 }
 if(spec.pergola){
   const [t,w,d,n]=spec.pergola,x=at(t),y=height+.05
   k.caja(REVOCO,{u:x,y,w,h:.14,v0:d-.06,v1:d+.06,b:.01,o:{c:trim},fondo:true})
   for(let j=0;j<n;j++)k.caja(REVOCO,{u:x+(j/(n-1)-.5)*w,y:y+.14,w:.094,h:.1,v1:d+.06,b:0,o:{c:trim}})
   for(const s of [-1,1])k.caja(REVOCO,{u:x+s*(w/2-.114),y:y-level,w:.09,h:level,v0:d-.12,v1:d-.03,b:0,o:{c:trim},fondo:true})
 }
 // El frente de Colom que baja con la calle lleva el zócalo en rampa, gris y arena.
 // Las cotas son las de parcelasB4/frenteColon.js.
 if(spec.colon==='colon'){
   const L=2*mitad,z=u=>.764-2.188*u/L,junta=28.036,pie=m.pie??m.bajo
   let q=[[0,junta,'#908d8e'],[junta,L,'#c6aa91']]
   for(const h of m.huecos)if(h.b<z(h.x+mitad))q=q.flatMap(([l,r,c])=>r<=h.l+mitad||l>=h.r+mitad?[[l,r,c]]:[[l,h.l+mitad,c],[h.r+mitad,r,c]]).filter(([l,r])=>r-l>.04)
   for(const [l,r,c] of q)k.cara(PIEDRA,[[l-mitad,pie,.018],[r-mitad,pie,.018],[r-mitad,z(r),.018],[l-mitad,z(l),.018]],{c})
 }
 // Pavés: piezas de vidrio en su retícula de mortero.
 for(const [t,w,y,h] of spec.paves||[]){
   const x=at(t),nx=Math.max(2,Math.round(w/.241)),ny=Math.round(h*nx/w)
   k.cara(VARIO,[[x-w/2,y,.012],[x+w/2,y,.012],[x+w/2,y+h,.012],[x-w/2,y+h,.012]],{c:'#b9b8b0',de:'yeso'})
   if(k.fino)for(let j=0;j<ny;j++)for(let q=0;q<nx;q++)
     k.caja(VARIO,{u:x+w*((q+.5)/nx-.5),y:y+j*h/ny+.01,w:w/nx-.02,h:h/ny-.02,v1:.04,b:.014,o:{c:['#8fa3a1','#a9b7b3','#7d908e','#98a8a2'][(j+q*3+j*q)%4],de:'lacado'}})
 }
 // Muro cortina: paños de vidrio de suelo a cubierta entre montantes.
 if(spec.glassReturn){
   const [columnas,peto,entrada]=spec.glassReturn,L=2*mitad,b=entrada?2.99:Math.max(m.bajo,0)+peto,t=height+.52,filas=Math.max(1,Math.round((t-b)/1.71)),alto=(t-b)/filas,an=L/columnas,marco={c:'#303537',de:'lacado'}
   k.cara(VARIO,[[-mitad,b,.02],[mitad,b,.02],[mitad,t,.02],[-mitad,t,.02]],{c:'#39434a',de:'yeso',a:.5})
   k.cara(VIDRIO,[[-mitad,b,.055],[mitad,b,.055],[mitad,t,.055],[-mitad,t,.055]],{a:1})
   k.cara(VARIO,[[mitad,height-.1,-.1],[-mitad,height-.1,-.1],[-mitad,t,-.1],[mitad,t,-.1]],{c:'#718ea0',de:'lacado'})
   if(b>m.bajo+.1&&!entrada)k.caja(VARIO,{u:0,y:m.bajo,w:L,h:b-m.bajo-.03,v1:.03,b:0,o:{c:'#44513b',de:'lacado'}})
   // Estores a distinta altura detrás de algunos paños.
   if(k.fino)for(let j=0;j<filas;j++)for(let i=0;i<columnas;i++)if(r()<.45){
     const u=-mitad+an*i+.04,h=alto*(.25+r()*.5),y=b+alto*(j+1)-.03
     k.cara(VARIO,[[u,y-h,.035],[u+an-.08,y-h,.035],[u+an-.08,y,.035],[u,y,.035]],{c:'#b8b6aa',de:'tela'})
   }
   for(let j=0;j<=filas;j++)k.caja(VARIO,{u:0,y:b+alto*j-.03,w:L,h:.055,v1:.085,b:0,o:marco})
   for(let i=0;i<=columnas;i++)k.caja(VARIO,{u:Math.max(-mitad+.02,Math.min(mitad-.02,-mitad+an*i)),y:b,w:.04,h:t-b,v1:.08,b:0,o:{...marco,veta:'y'}})
   if(entrada){
     k.caja(VARIO,{u:0,y:2.83,w:L-.16,h:.13,v1:.33,b:.01,o:{c:'#717778',de:'lacado'}})
     ventana(k,{x:0,w:L-.42,b:.04,h:2.74,v:.06,name:'vitrinas',puerta:true,r,cortina:false})
   }
 }
 if(spec.gate){
   const [t,w,h,c]=spec.gate,x=at(t),n=Math.round(w/.13),b=m.bajo
   for(const y of [b+.08,b+.4,h-.1])caja(VARIO,x,y,w,.05,.25,c,'hierro',.2)
   for(let j=0;j<=n;j++)k.caja(VARIO,{u:x+(j/n-.5)*w,y:b+.06,w:j%Math.round(n/2)?.022:.07,h:h-b+(j%2?.02:.1),v0:.205,v1:.24,b:0,o:{c,de:'hierro'}})
 }
 if(spec.crown){
   const [w,sube,c=trim]=spec.crown
   k.cara(REVOCO,[[-w/2,height-.02,.02],[w/2,height-.02,.02],[0,height+sube,.02]].concat([[-w/2,height+.05,.02]]),{c})
   for(const s of [-1,1])k.tubo(VARIO,[[s*w/2,height+.05,.06],[0,height+sube,.06]],.05,{c:trim,de:'yeso',lados:4})
 }
 // Discos pintados o colgados en la pared: redondos vistos de frente.
 for(const [t,h,r,c] of spec.disks||[]){
   const x=at(t),n=k.fino?20:10,p=j=>[x+r*Math.cos(j*2*Math.PI/n),h+r*Math.sin(j*2*Math.PI/n),.03]
   for(let j=0;j<n;j+=2)k.cara(VARIO,[[x,h,.03],p(j),p(j+1),p(j+2)],{c,de:'yeso'})
 }
 // Rueda de carro colgada en la pared.
 if(spec.wheel&&k.fino){
   const [t,y,r]=spec.wheel,x=at(t),c='#743628',v=.1
   k.tubo(VARIO,Array.from({length:20},(_,j)=>[x+Math.cos(j*Math.PI/10)*r,y+Math.sin(j*Math.PI/10)*r,v]),.032,{c,de:'lacado',cerrado:true})
   for(let j=0;j<10;j++)k.tubo(VARIO,[[x,y,v],[x+Math.cos(j*Math.PI/5)*r,y+Math.sin(j*Math.PI/5)*r,v]],.014,{c:'#e8dcc4',de:'lacado',lados:4})
 }
}

// Mirador corrido de carpintería: dos cuerpos de siete hojas sobre dos filas
// de cuarterones, entre pies derechos.
export function solana(k,{x,y,w,d,c,level},r,encendida){
 const osc=mezcla(c,.72),o={c,de:'lacado'},v={...o,veta:'y'},b=y+level*.32,t=y+level*.9,L=x-w/2,R=x+w/2
 const listo=(u,yy,an,al,v1,op=o,v0=0)=>k.caja(MADERA,{u,y:yy,w:an,h:al,v0,v1,b:k.fino?.008:0,o:op,fondo:v0>.05})
 k.caja(MADERA,{u:x,y:y-.05,w,h:b-y+.05,v1:d-.04,b:0,o})
 k.caja(MADERA,{u:x,y:t,w,h:y+level-t-.02,v1:d-.04,b:0,o})
 for(const [yy,h] of [[y-.07,.09],[b-.03,.07],[t-.02,.08],[y+level-.1,.09]])listo(x,yy,w+.05,h,d+.03)
 for(const u of [L+.06,x,R-.06])listo(u,y,.12,level-.1,d+.015,v,d-.1)
 const dentro={c:encendida?'#8a7c69':'#4a443d',de:encendida?'encendido':'yeso',a:.3}
 k.cara(VARIO,[[L+.05,b,.03],[R-.05,b,.03],[R-.05,t,.03],[L+.05,t,.03]],dentro)
 for(const s of [-1,1]){
   const u=x+s*(w/2-.02),z=[d-.1,.02],q=[[u,b,z[s>0?0:1]],[u,b,z[s>0?1:0]],[u,t,z[s>0?1:0]],[u,t,z[s>0?0:1]]]
   k.cara(VIDRIO,q,{a:1})
 }
 for(const s of [-1,1]){
   const l=s<0?L+.12:x+.06,an=w/2-.18,n=k.fino?7:3,p=an/n
   k.cara(VIDRIO,[[l,b,d-.05],[l+an,b,d-.05],[l+an,t,d-.05],[l,t,d-.05]],{a:1})
   for(let j=0;j<=n;j++)k.caja(MADERA,{u:l+j*p,y:b,w:.05,h:t-b,v0:d-.08,v1:d-.015,b:0,o:v})
   if(!k.fino)continue
   for(let j=1;j<4;j++)k.caja(MADERA,{u:l+an/2,y:b+(t-b)*j/4,w:an,h:.028,v0:d-.07,v1:d-.025,b:0,o:{c:osc,de:'lacado'}})
   // Cuarterones del antepecho.
   for(let j=0;j<6;j++)for(let f=0;f<2;f++){
     const q=an/6,alto=(b-y-.1)/2,u=l+q*(j+.5),yy=y+.05+f*alto
     k.caja(MADERA,{u,y:yy,w:q-.05,h:alto-.05,v0:d-.04,v1:d-.012,b:.012,o:{c:osc,de:'lacado'}})
     k.caja(MADERA,{u,y:yy+.06,w:q-.17,h:alto-.17,v0:d-.012,v1:d+.008,b:.02,o})
   }
 }
}
