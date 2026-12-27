import {elevationArt} from '../../elevationArt.js'

// Lee el dibujo de cada bajo comercial (512 × 256) sin pintarlo: anota cada
// trazo y deduce de ahí huecos, puertas, montantes, rótulos y colores.
// Así el volumen conserva la disposición que cada local ya tenía.
export function hex(c){
 if(typeof c!=='string'||c[0]!=='#')return null
 let s=c.slice(1)
 if(s.length<5)s=[...s].map(q=>q+q).join('')
 return {c:'#'+s.slice(0,6).toLowerCase(),a:s.length>6?parseInt(s.slice(6,8),16)/255:1}
}
export function trazar(id){
 const ops=[],pila=[]
 let e={m:[1,0,0,1,0,0],recorte:null},p=[],inicio=null
 const punto=(x,y)=>{const m=e.m;return [m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]]}
 const giro=()=>Math.atan2(e.m[1],e.m[0])
 const anota=o=>{ops.push({...o,clip:e.recorte});return o}
 const c={
   fillStyle:'#000',strokeStyle:'#000',lineWidth:1,font:'10px Arial',globalCompositeOperation:'source-over',
   save(){pila.push([{...e,m:e.m.slice()},{fillStyle:c.fillStyle,strokeStyle:c.strokeStyle,lineWidth:c.lineWidth,font:c.font,globalCompositeOperation:c.globalCompositeOperation}])},
   restore(){const q=pila.pop();if(q){e=q[0];Object.assign(c,q[1])}},
   translate(x,y){[e.m[4],e.m[5]]=punto(x,y)},
   scale(x,y){e.m[0]*=x;e.m[1]*=x;e.m[2]*=y;e.m[3]*=y},
   rotate(a){const [A,B,C,D]=e.m,s=Math.sin(a),k=Math.cos(a);e.m=[A*k+C*s,B*k+D*s,C*k-A*s,D*k-B*s,e.m[4],e.m[5]]},
   createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}}),
   measureText:s=>({width:s.length*parseFloat(/([\d.]+)px/.exec(c.font)[1])*.56}),
   fillRect(x,y,w,h){
     const gco=c.globalCompositeOperation
     if(gco==='destination-out'){if(c.fillStyle==='#000000a6')anota({t:'vidrio',x,y,w,h});return}
     const q=hex(c.fillStyle)
     if(!q)return
     let [X,Y]=punto(x,y),[R,B]=punto(x+w,y+h)
     if(X>R)[X,R]=[R,X]
     if(Y>B)[Y,B]=[B,Y]
     const k=e.recorte
     if(k&&!k.curva){X=Math.max(X,k.x);Y=Math.max(Y,k.y);R=Math.min(R,k.x+k.w);B=Math.min(B,k.y+k.h)}
     if(R>X&&B>Y)anota({t:'rect',...q,x:X,y:Y,w:R-X,h:B-Y})
   },
   strokeRect(x,y,w,h){const q=hex(c.strokeStyle);if(q)anota({t:'linea',...q,g:c.lineWidth,p:[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]].map(a=>punto(...a))})},
   beginPath(){p=[];inicio=null},closePath(){if(p.length)p.push(p[0])},
   moveTo(x,y){p.push(punto(x,y));inicio??=[x,y]},lineTo(x,y){p.push(punto(x,y))},
   bezierCurveTo(a,b,d,f,g,h){const A=punto(a,b);p.curva=[p.at(-1)??A,A,punto(d,f),punto(g,h)];for(let i=1;i<=10;i++)p.push(bezier(p.curva,i/10))},
   quadraticCurveTo(a,b,g,h){const A=punto(a,b),[x,y]=p.at(-1)??A,B=punto(g,h);for(let i=1;i<=6;i++){const t=i/6,q=1-t;p.push([q*q*x+2*q*t*A[0]+t*t*B[0],q*q*y+2*q*t*A[1]+t*t*B[1]])}},
   rect(x,y,w,h){p.push(punto(x,y),punto(x+w,y),punto(x+w,y+h),punto(x,y+h))},
   arc(x,y,r,a=0,b=6.2832){const n=14;for(let i=0;i<=n;i++){const g=a+(b-a)*i/n;p.push(punto(x+r*Math.cos(g),y+r*Math.sin(g)))}if(Math.abs(b-a)>6.2)p.oval=[...punto(x,y),r,r,0]},
   ellipse(x,y,w,h,r=0,a=0,b=6.2832){const n=14;for(let i=0;i<=n;i++){const g=a+(b-a)*i/n;p.push(punto(x+w*Math.cos(g),y+h*Math.sin(g)))}if(Math.abs(b-a)>6.2)p.oval=[...punto(x,y),w,h,r]},
   clip(){const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),x=Math.min(...xs),y=Math.min(...ys);e={...e,recorte:{x,y,w:Math.max(...xs)-x,h:Math.max(...ys)-y,curva:p.curva,oval:p.oval}}},
   fill(){const q=hex(c.fillStyle);if(!q||c.globalCompositeOperation==='destination-out')return
     // Un óvalo girado o estirado se queda con su contorno; los demás, con sus dos radios.
     const m=e.m,recto=Math.abs(m[0]-1)+Math.abs(m[1])+Math.abs(m[2])+Math.abs(m[3]-1)<.02
     if(p.oval&&!(recto&&(!p.oval[4]||p.oval[2]===p.oval[3])))anota({t:'poli',ovalo:true,...q,p:p.slice()})
     else if(p.oval)anota({t:'oval',...q,x:p.oval[0],y:p.oval[1],rx:p.oval[2],ry:p.oval[3]});else if(p.length>2)anota({t:'poli',...q,p:p.slice()})},
   stroke(){const q=hex(c.strokeStyle);if(q&&p.length>1&&c.globalCompositeOperation!=='destination-out')anota({t:'linea',...q,g:c.lineWidth,p:p.slice()})},
   strokeText(){},
   fillText(s,x,y,max=9999){
     const q=hex(c.fillStyle),luce=c.globalCompositeOperation==='destination-over'
     const [X,Y]=punto(x,y),z=parseFloat(/([\d.]+)px/.exec(c.font)?.[1]??12)
     if(c.globalCompositeOperation==='destination-out'){
       // Máscara de letra encendida: marca el rótulo ya escrito, si lo hay.
       const o=ops.findLast?.(o=>o.t==='texto'&&o.s===s)??[...ops].reverse().find(o=>o.t==='texto'&&o.s===s)
       if(o)o.luce=true
       return
     }
     if(q&&String(s).trim())anota({t:'texto',s:String(s),...q,x:X,y:Y,max,z,fuente:c.font,luce,giro:giro()})
   }
 }
 const nada=()=>{}
 elevationArt(new Proxy(c,{get:(o,k)=>k in o?o[k]:nada,set:(o,k,v)=>(o[k]=v,true)}),id)
 return ops
}
export function bezier([a,b,c,d],t){
 const q=1-t
 return [0,1].map(i=>q*q*q*a[i]+3*q*q*t*b[i]+3*q*t*t*c[i]+t*t*t*d[i])
}
const claro=c=>{const n=parseInt(c.slice(1),16);return ((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)/255}
const dentro=(o,x,y,m=0)=>x>o.x-m&&x<o.x+o.w+m&&y>o.y-m&&y<o.y+o.h+m
const caja=o=>o.t==='texto'?{x:o.x,y:o.y,w:0,h:0}:o.t==='oval'?{x:o.x-o.rx,y:o.y-o.ry,w:2*o.rx,h:2*o.ry}:o.p?(()=>{
 const xs=o.p.map(q=>q[0]),ys=o.p.map(q=>q[1]),x=Math.min(...xs),y=Math.min(...ys)
 return {x,y,w:Math.max(...xs)-x,h:Math.max(...ys)-y}})():o
const tiradores=['#92928a','#d0cfc3','#c6c7bd','#aeb5b0']

export function disponer(id){const g=disponiendo(id);for(;;){const r=g.next();if(r.done)return r.value}}
// Lo mismo a pasos: hay fachadas dibujadas con miles de trazos.
export function* disponiendo(id){
 const ops=trazar(id);ops.forEach((o,i)=>{o.i=i})
 yield
 // Vidrios con su marco: el último rectángulo opaco que los rodea de cerca.
 const huecos=[]
 for(const g of ops.filter(o=>o.t==='vidrio')){
   const m=ops.filter(o=>o.t==='rect'&&o.i<g.i&&o.a>.9&&o.x<=g.x+1&&o.y<=g.y+1&&o.x+o.w>=g.x+g.w-1&&o.y+o.h>=g.y+g.h-1&&g.x-o.x<14&&g.y-o.y<14&&o.x+o.w-g.x-g.w<14&&o.y+o.h-g.y-g.h<14).at(-1)
   const q=m&&huecos.find(h=>h.marcoI===m.i)
   if(q){q.vidrios.push(g);q.i=g.i;continue}
   const r=m??{x:g.x-4,y:g.y-4,w:g.w+8,h:g.h+8,c:'#3a3f43',i:g.i-.5}
   huecos.push({x:r.x,y:r.y,w:r.w,h:Math.min(r.h,256-r.y),marco:r.c,marcoI:r.i,i:g.i,vidrios:[g],montantes:[],peinazos:[],bandas:[],carteles:[],tonos:[],puerta:false,arco:g.clip?.curva,ojo:g.clip?.oval})
 }
 for(const h of huecos)if(h.vidrios.length>1){
   const xs=[...new Set(h.vidrios.flatMap(g=>[g.x,g.x+g.w]))].sort((a,b)=>a-b),ys=[...new Set(h.vidrios.flatMap(g=>[g.y,g.y+g.h]))].sort((a,b)=>a-b)
   for(let j=1;j<xs.length-1;j+=2)h.montantes.push((xs[j]+xs[j+1])/2)
   for(let j=1;j<ys.length-1;j+=2)h.peinazos.push((ys[j]+ys[j+1])/2)
 }
 // Vidrio dentro de otro vidrio: una vitrina, una hoja de puerta o un repaso.
 const vitrinas=[]
 for(const h of [...huecos].sort((a,b)=>b.i-a.i)){
   const s=(a,b)=>Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x))*Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y))
   const A=huecos.filter(o=>o!==h&&(o.w*o.h>h.w*h.h||o.w*o.h===h.w*h.h&&o.i<h.i)&&s(o,h)>.6*h.w*h.h).sort((a,b)=>b.w*b.h-a.w*a.h)[0]
   if(!A)continue
   huecos.splice(huecos.indexOf(h),1)
   if(h.y+h.h>236&&h.w>28&&h.w<.72*A.w&&h.h>90)(A.hojas??=[]).push(h)
   else if(h.marco==='#b5b4ab')(A.vitrinas??=[]).push({x:h.x,y:h.y,w:h.w,h:h.h})
   else if(h.w>.3*A.w&&h.h>.6*A.h)for(const x of [h.x,h.x+h.w])if(x>A.x+12&&x<A.x+A.w-12)A.montantes.push(x)
 }
 const m={id,huecos,muro:[],planos:[],textos:[],figuras:[],macetas:[],faroles:[],trama:null}
 const rayas=[],finos=[]
 let sombra=null
 for(const [n,o] of ops.entries()){
   if(n%400===399)yield
   if(o.t==='vidrio')continue
   const b=caja(o),cx=b.x+b.w/2,cy=b.y+b.h/2
   const h=huecos.filter(h=>h.i<o.i&&o.i!==h.marcoI&&dentro(h,cx,cy)&&(b.w<=h.w+10&&b.h<=h.h+14||o.t==='texto')).at(-1)
   if(huecos.some(h=>h.marcoI===o.i))continue
   // Maceta con hojas: siempre la misma firma.
   if(o.c==='#b26643'&&o.w===23){m.macetas.push({x:o.x+11,y:o.y+17,h:h&&o.y+17<h.y+h.h+3?h:null});continue}
   if(['#4a6446','#38583b','#d3926f'].includes(o.c)&&(o.t==='oval'||o.ovalo||o.w===25))continue
   if(o.c==='#fff0bc'&&o.w===6){m.faroles.push({x:o.x+3,y:o.y,h:!!h});continue}
   if(o.c==='#eec16a'&&o.rx===3)continue
   if(h){
     if(o.t==='rect'){
       if(o.a<.35)continue
       if(o.w<=6.5&&o.h>=.55*h.h&&(o.c===h.marco||o.h>=.9*(h.h-10))){h.montantes.push(cx);continue}
       if(tiradores.includes(o.c)&&o.w<=4&&o.h>12){h.puerta=true;(h.tiros??=[]).push(cx);continue}
       if(o.h<=9&&o.w>=.8*h.w&&(o.c===h.marco||o.w>h.w-14&&o.h<6&&claro(o.c)<.5)){h.peinazos.push(cy);continue}
       if(o.a>.6)h.tonos.push(o.c)
       if(o.h>=7&&o.h<=46&&o.w>=.84*h.w)h.bandas.push({...o})
       else if(o.w>20&&o.h>12&&o.a>.8)h.ultimo=o
     }else if(o.t==='texto'){
       const u=h.ultimo&&dentro(h.ultimo,o.x,o.y,2)&&h.ultimo.h<9*o.z&&h.ultimo.w<.75*h.w?h.ultimo:null
       if(u){
         const k=h.carteles.find(k=>k.i===u.i)
         if(k)k.textos.push(o);else h.carteles.push({x:u.x,y:u.y,w:u.w,h:u.h,c:u.c,i:u.i,textos:[o]})
       }else (h.vinilos??=[]).push(o)
     }else if(o.t==='oval'||o.ovalo){h.tonos.push(o.c);(h.discos??=[]).push(o)}
     continue
   }
   if(o.t==='texto'){m.textos.push(o);continue}
   if(o.t==='rect'){
     if(o.c==='#0e191d'||o.c==='#171d22'||o.c==='#13181d'){sombra=o;continue}
     if(o.w<2.6||o.h<2.6){(o.a<.9||Math.min(o.w,o.h)<2)?rayas.push(o):finos.push(o);if(o.a<.9)continue;if(Math.min(o.w,o.h)<1.8)continue}
     if(o.a<.6){rayas.push(o);continue}
     if(o.w>=500&&(o.h>=30||!m.muro.length)){m.muro=m.muro.filter(q=>q.y<o.y-1||q.y+q.h>o.y+o.h+1);m.muro.push(o);if(o.h<250&&o.y<8)m.planos.push({...o,relieve:true});continue}
     const relieve=sombra&&Math.abs(sombra.w-o.w)<2&&Math.abs(sombra.x-o.x)<4&&o.i-sombra.i===1
     m.planos.push({...o,relieve:!!relieve})
   }else if(o.t==='linea'&&o.clip&&!o.clip.curva)m.ballesta=true // reja plegable: de día está recogida
   else m.figuras.push(o)
 }
 yield
 // Un muro dibujado piedra a piedra se hace con el aparejo de laja, no con
 // cien siluetas sueltas.
 const lajas=m.figuras.filter(o=>o.t==='poli'&&!o.ovalo&&o.a>.9&&o.p.length>5)
 if(lajas.length>60){
   const suyas=new Set(lajas)
   m.figuras=m.figuras.filter(o=>!suyas.has(o)&&(o.t!=='linea'||o.a>.5));m.laja=true
 }
 // Despiece del muro: juntas horizontales y verticales repetidas.
 const hz=rayas.filter(o=>o.w>300&&o.h<3).map(o=>o.y).sort((a,b)=>a-b),pasos=hz.slice(1).map((y,i)=>y-hz[i]).filter(d=>d>4)
 if(pasos.length>3){
   const dy=pasos.sort((a,b)=>a-b)[pasos.length>>1],y=hz[2]
   const vs=rayas.filter(o=>o.w<3&&o.h>dy*.4&&Math.abs(o.y-y)<dy*.4).map(o=>o.x).sort((a,b)=>a-b),dx=vs.length>2?(vs.at(-1)-vs[0])/(vs.length-1):dy>17?dy*1.4:0
   m.trama={dy,dx,c:rayas.find(o=>o.w>300)?.c}
 }
 // Lo mismo con un muro pintado ladrillo a ladrillo: aparejo, no cien plaquitas.
 // Solo si es barro cocido; una pizarra a tiras se queda con sus piezas.
 const barro=c=>parseInt(c.slice(1,3),16)>1.4*parseInt(c.slice(3,5),16)
 const iguales=new Map()
 for(const q of m.planos)if(q.h<9&&q.w<40&&q.w>2*q.h&&barro(q.c)){const k=q.w+'|'+q.h,l=iguales.get(k);l?l.push(q):iguales.set(k,[q])}
 for(const l of iguales.values())if(l.length>150){
   const suyos=new Set(l),paso=k=>{const v=[...new Set(l.filter(q=>k==='y'||q.y===l[0].y).map(q=>q[k]))].sort((a,b)=>a-b);return v[1]-v[0]}
   m.planos=m.planos.filter(q=>!suyos.has(q));m.trama={dy:paso('y'),dx:paso('x'),c:m.muro[0]?.c}
 }
 yield
 // Lamas de persianas pintadas sobre un plano. Van por altura: hay dibujos con
 // miles de rayas y cientos de planos, y cada plano solo mira las de la suya.
 const tiras=[...rayas,...finos].filter(o=>o.h<3).sort((a,b)=>a.y-b.y)
 for(const q of m.planos){
   let i=0,n=0
   for(let j=tiras.length;i<j;){const k=i+j>>1;if(tiras[k].y>q.y-1)j=k;else i=k+1}
   for(let o;(o=tiras[i])&&o.y<q.y+q.h+1;i++)if(o.w>.8*q.w&&o.w<q.w+4&&dentro(q,o.x+o.w/2,o.y,1))n++
   if(n>5)q.lamas=q.h/(n>16?n/2:n)
 }
 // Por dónde se entra: una hoja con tirador, un paño estrecho hasta el suelo,
 // una puerta pintada o, si no hay nada de eso, una hoja en el paño mayor.
 for(const h of huecos)if(h.hojas)h.puerta=true
 if(!huecos.some(h=>h.puerta)){
   const suelo=huecos.filter(h=>h.y+h.h>228&&h.w>26),q=suelo.filter(h=>h.w<150).sort((a,b)=>a.w-b.w)[0]??suelo.sort((a,b)=>b.w-a.w)[0]
   if(q)q.puerta=true
 }
 for(const q of m.planos)if(q.w>34&&q.w<170&&q.h>120&&q.h<215&&q.y+q.h>238&&!q.lamas&&!huecos.some(h=>h.x<q.x+q.w-6&&h.x+h.w>q.x+6))q.hoja=true
 for(const h of huecos)h.montantes=[...new Set(h.montantes.map(Math.round))].filter(x=>x>h.x+9&&x<h.x+h.w-9).sort((a,b)=>a-b).filter((x,i,l)=>!i||x-l[i-1]>9)
 return m
}
