// Retoques de los locales de la avenida de Castelló (los cuatro tramos) para
// src/acabado/locales/. Medidas del dibujo: 512 × 256 por local.
const blanco='#fbfaf3',ladrillo='#ac4935'
// Los arcos se pintan como un óvalo entero con la puerta encima. En volumen la
// mitad de abajo quedaba delante de la puerta: se deja solo el medio punto.
const medios=m=>{m.figuras=m.figuras.map(o=>{
 if(o.t!=='oval'||o.rx<17||o.ry<38)return o
 const p=Array.from({length:19},(_,i)=>{const a=Math.PI*i/18;return [o.x-o.rx*Math.cos(a),o.y-o.ry*Math.sin(a)]})
 return {...o,t:'poli',p,oval:undefined}
})}
const lajas=m=>{
 let n=0
 const fuera=new Set(['#50453d','#50433a','#655548','#6f6155'])
 m.planos=m.planos.filter(q=>!(q.h<6.5&&q.w<44&&(fuera.has(q.c)||q.y<50||m.huecos.some(h=>q.x>=h.x-2&&q.x+q.w<=h.x+h.w+2&&q.y>=h.y-1&&q.y+q.h<=h.y+h.h+1)||n++%2<1)))
}
const poli=(c,p)=>({t:'poli',c,a:1,i:0,p})
export const modelo={
 // Pérgola: tablas verticales, celosía roja sobre el murete y la puerta en arco.
 nibu(m){
   medios(m)
   for(const q of m.planos)if(q.hoja){q.hoja=q.c==='#956849';q.entrada=q.hoja}
   const obra=[]
   for(const [x,w] of [[5,69],[171,205]]){
     for(let u=x+2,i=0;u<x+w-9;u+=16,i++)obra.push(poli(i%2?'#8a5f41':'#c79f6d',[[u,54],[u+9,54],[u+9,163],[u,163]]))
     for(let u=x+1;u<x+w-11;u+=12.6)obra.push(poli(ladrillo,[[u,186],[u+6.1,168],[u+12.2,186],[u+6.1,204]]))
   }
   m.figuras=[...obra,...m.figuras];m.trazos=[110,12]
   // La viga de la pérgola cortaba el nombre.
   for(const o of m.textos)if(o.y<30){o.y=33;o.z=17}
 },
 'mara-brasa':medios,'kids-us':medios,
 // El rótulo verde va colgado delante del cristal, bajo una guirnalda de flores.
 aura(m){
   for(const h of m.huecos)for(const k of h.carteles.splice(0)){
     m.planos.push({t:'rect',c:k.c,a:1,x:k.x,y:k.y,w:k.w,h:k.h,i:1e6,relieve:true});m.textos.push(...k.textos)
   }
   // De cada flor, una hoja, un botón blanco y el centro.
   let n=0
   m.figuras=m.figuras.filter(o=>o.rx!==3.7||n++%5===0).map(o=>o.rx===3.7?{...o,rx:6.4,ry:6.6}:o);m.trazos=[76,24]
 },
 // Dos molduras rojas se leían como toldos y tapaban el rótulo.
 mapfre(m){m.toldos=false},
 // Aplacado de lajas: las del color del fondo ya las pone el muro.
 kinesis:lajas,'kinesis-stone':lajas,
 // Las pizzas llevan menos trocitos: así entran todas las fotos del rótulo.
 istanbul(m){let n=0;m.figuras=m.figuras.filter(o=>!(o.rx<5)||n++%2===0);m.trazos=[84,14]},
 // El toldo tapaba las letras.
 abella(m){for(const o of m.textos)o.y-=15}
}
export const kits={'joyeria-alvaro':'collares','soul-feet':'zapatos','atmosfera-sport':'ropa','bessones-patch':'telas',claudio:'peluqueria','cristobal-floro':'electro',reber:'clima',
 dormoa:'camas','colchon-side':'camas'}
// Géneros que no había en interior.js. Reciben sus herramientas.
export const generos=({t,m,l,r,W,D,B,y0,fino,lado,libre,de,caja,estante,lateral,mostrador,escaparate,cuadro})=>{
 const zapato=(u,y,v,c)=>{
   if(!fino)return caja(u,y,v,.25,.08,.085,c)
   caja(u,y,v,.25,.022,.085,'#e9e2d4');caja(u+.07,y+.022,v,.1,.085,.075,c);caja(u-.05,y+.022,v,.15,.045,.08,c)
 }
 const bolso=(u,y,v,c)=>{
   caja(u,y,v,.28,.19,.11,c,'ropa')
   if(fino)t.tubo(m,[[u-.09,y0+y+.18,v],[u-.06,y0+y+.31,v],[u+.06,y0+y+.31,v],[u+.09,y0+y+.18,v]],.009,{c},4)
 }
 const cuero=()=>de('#7a4a2f','#2f2a28','#b98556','#8f2f2c','#d8c7ab','#3f4f63','#c9a08c','#5d6b4e')
 const lavadora=(u,v,c='#eef0ef')=>{
   caja(u,0,v,.6,.85,.58,c);caja(u,.73,v+.005,.58,.1,.585,'#d9dddd');caja(u-.17,.755,v+.01,.16,.05,.59,'#b9bfc0')
   const z=v+.3;t.disco(m,u,y0+.4,z,.19,.19,{c:'#b4babc'});t.disco(m,u,y0+.4,z+.006,.145,.145,{c:'#2b3338'})
 }
 const nevera=(u,v,h=1.85,c='#d7dbdb')=>{caja(u,0,v,.6,h,.6,c);caja(u,h*.64,v+.004,.6,.012,.6,'#7d8486');for(const y of [.4,.7])caja(u-.25,h*y,v+.03,.02,.32,.6,'#8b9294')}
 // Busto de escaparate con su collar.
 const busto=(u,y,v,h=.36)=>{
   t.torno(m,u,v,[[.085,y0+y],[.1,y0+y+h*.3],[.075,y0+y+h*.62],[.03,y0+y+h*.76],[.034,y0+y+h],[0,y0+y+h+.004]],{c:'#f2eee4'},fino?12:7,1,.6)
   if(fino){t.tubo(m,[[u-.034,y0+y+h*.78,v+.03],[u-.03,y0+y+h*.55,v+.056],[u,y0+y+h*.36,v+.07],[u+.03,y0+y+h*.55,v+.056],[u+.034,y0+y+h*.78,v+.03]],.004,{c:'#d9ad4e'},4);t.disco(m,u,y0+y+h*.33,v+.074,.014,.018,{c:'#d9ad4e'},8)}
 }
 return {
   collares(){
     // Vitrinas forradas de oscuro, con luz arriba y el género en bandejas.
     caja(l+W/2,0,B+.16,W-.3,.78,.32,'#4a372a','madera');caja(l+W/2,.78,B+.04,W-.3,1.4,.04,'#2b2a2e')
     for(let i=0;i<3;i++){const y=.8+i*.46;caja(l+W/2,y-.02,B+.18,W-.34,.02,.3,'#cfd8d8');const n=Math.max(3,Math.floor((W-.4)/.3));for(let j=0;j<n;j++){const x=l+.2+(W-.4)*(j+.5)/n;(i+j)%2?busto(x,y,B+.18,.28):caja(x,y,B+.2,.2,.05,.16,de('#7c2f35','#33302e','#ece6da'))}}
     mostrador(libre,B+1.15,1.2,{c:'#4d3c30',tapa:'#cfd8d8'})
     escaparate((u,w,b)=>{const h=Math.max(.5,b);caja(u,0,-.5,w,h,.46,'#8a6442','madera');const n=Math.max(3,Math.round(w/.36));for(let i=0;i<n;i++){const x=u-w/2+w*(i+.5)/n,k=i%2?.16:0;if(k)caja(x,h,-.56,.22,k,.2,'#ece6da');busto(x,h+k,i%2?-.56:-.44,.4);if(fino&&!k)caja(x+.14,h,-.36,.09,.035,.09,'#7c2f35')}})
   },
   zapatos(){
     for(let i=0;i<5;i++){
       const y=.4+i*.4;caja(l+W/2,y,B+.17,W-.4,.028,.3,'#a87a4c','madera')
       const n=Math.max(2,Math.floor((W-.5)/(fino?.34:.7)));for(let j=0;j<n;j++){const x=l+.3+(W-.6)*(j+.5)/n;i===4?bolso(x,y+.03,B+.17,cuero()):zapato(x,y+.03,B+.17,cuero())}
     }
     lateral(-lado,-1.3,B+.5,{n:5,c:'#b98c5c',dato:60});mostrador(libre,B+1.15,1.3);caja(l+W/2,0,-D*.5,1.1,.42,.42,'#8a6a5a','ropa')
     escaparate((u,w,b)=>{for(let k=0;k<3;k++){
       const h=Math.max(.2,b)+k*.34,v=-.4-k*.2,n=Math.max(1,Math.round(w/.42))
       caja(u,0,v,w,h,.2,'#c8a27a','madera');for(let i=0;i<n;i++){const x=u-w/2+w*(i+.5)/n;(i+k)%3===2?bolso(x,h,v,cuero()):zapato(x,h,v,cuero())}
     }})
   },
   camas(){
     const cama=(u,v,L=1.95,c='#e9e4da')=>{
       caja(u,0,v,L,.3,1,'#7b6656','ropa');caja(u,.3,v,L,.24,1,'#f6f4ee','ropa');caja(u+.22,.54,v,L-.5,.05,1.02,c,'ropa')
       caja(u-L/2-.04,0,v,.08,1.08,1.1,'#8c7a6b','ropa');for(const k of [-.24,.24])caja(u-L/2+.27,.54,v+k,.36,.13,.42,'#ffffff','ropa')
     }
     const n=Math.max(1,Math.floor(W/2.9));for(let i=0;i<n;i++)cama(l+W*(i+.5)/n,B+1,1.95,de('#7f93a8','#c9b59a','#a9b3a2','#b98f86'))
     // Colchones de pie contra la pared.
     for(let i=0;i<Math.floor(W/1.6);i++)caja(l+.8+i*1.6,0,B+.14,1.4,1.95,.24,i%2?'#eef0f2':'#dfe5ea','ropa')
     escaparate((u,w,b)=>{const k=Math.max(1,Math.floor(w/2.5));for(let i=0;i<k;i++)cama(u-w/2+w*(i+.5)/k,-.85,Math.min(1.95,w/k-.35),de('#31486b','#c9b59a','#9aa8b5'))})
   },
   electro(){
     const n=Math.floor((W-.3)/.68);for(let i=0;i<n;i++){const x=l+.15+(W-.3)*(i+.5)/n;i%3===1?nevera(x,B+.35):(lavadora(x,B+.35),i%3?caja(x,.87,B+.35,.56,.42,.5,'#2f3437'):lavadora(x,B+.35))}
     mostrador(libre,B+1.5,1.3,{c:'#e4e6e6',clase:'liso'})
     escaparate((u,w)=>{const k=Math.max(1,Math.floor(w/.7));for(let i=0;i<k;i++){const x=u-w/2+w*(i+.5)/k;lavadora(x,-.62);caja(x,.86,-.62,.3+.12*(i%2),.24,.3,de('#b8342b','#2d3134','#e7e2d6','#8fa3ad'))}})
   },
   clima(){
     const split=(u,y,v)=>{caja(u,y,v,.84,.28,.2,'#f4f5f3');caja(u,y+.02,v+.012,.76,.045,.2,'#c3c9ca');caja(u+.3,y+.17,v+.008,.08,.03,.2,'#5fa06a')}
     caja(l+W/2,.3,B+.05,W-.3,2,.04,'#d9e0e2');for(let i=0,n=Math.max(1,Math.floor((W-.3)/1.1));i<n;i++)for(let j=0;j<3;j++)split(l+.15+(W-.3)*(i+.5)/n,.8+j*.5,B+.16)
     mostrador(libre,B+1.3,1.4,{c:'#2f3c4d',clase:'liso'})
     escaparate((u,w,b)=>{const n=Math.max(1,Math.floor(w/1.05));for(let i=0;i<n;i++){const x=u-w/2+w*(i+.5)/n;caja(x,Math.max(.1,b),-.62,.95,1.75,.04,'#e7ebec');for(let j=0;j<2;j++)split(x,Math.max(.1,b)+.55+j*.62,-.5)}})
   },
   telas(){
     const rollo=()=>de('#c7566b','#e0a7b4','#5f8fa3','#e3c667','#8a6fa0','#86a977','#d9824f','#f0e6d8','#4d6a8c')
     for(let i=0;i<5;i++){
       const y=.3+i*.42;caja(l+W/2,y-.03,B+.2,W-.3,.03,.4,'#ece4d6')
       const n=Math.floor((W-.4)/(fino?.13:.4));for(let j=0;j<n;j++)caja(l+.2+(W-.4)*(j+.5)/n,y,B+.2,(W-.4)/n*.9,.34,.34,rollo(),'ropa')
     }
     lateral(-lado,-1.2,B+.6,{n:5,c:'#ece4d6',dato:50});caja(l+W/2,0,-D*.52,1.5,.86,.75,'#e6dccb','madera');for(let i=0;i<4;i++)caja(l+W/2-.5+i*.33,.86,-D*.52,.26,.09,.55,rollo(),'ropa')
     mostrador(libre,B+1.15,1.1)
     escaparate((u,w,b)=>{const h=Math.max(.35,b+.05);caja(u,0,-.5,w,h,.46,'#ece4d6');const n=Math.max(2,Math.round(w/.2));for(let i=0;i<n;i++){const k=.45+.35*((i*7)%5)/5;caja(u-w/2+w*(i+.5)/n,h,-.56,.13,k,.13,rollo(),'ropa')}if(w>1.6)cuadro(u,h+1,.9,.6,'#e0a7b4',-.66,'#f4efe6')})
   }
 }
}
