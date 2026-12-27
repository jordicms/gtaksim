import {Taller,luzAmbiente,mezcla,tono,claridad,viveza} from './taller.js'
import {disponiendo} from './trazo.js'
import {interior,familia} from './interior.js'
import {LIGERO,cabeEn} from './ranuras.js'
import {propias} from './fichas.js'
import {bandera,banderaDe,repetido} from './bandera.js'

// Levanta un bajo comercial a partir de su dibujo y de sus medidas. Con `portal`
// es una entrada de vecinos, un garaje o una vivienda: zaguán y sin horario.
const MURO=.07,VIDRIO=-.115
export const azarDe=s=>{
 let h=2166136261
 for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)
 const f=()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return (h>>>0)/4294967296}
 f();f.fijo=f()
 return f
}
// Franja horaria por oficio, en horas; [abre,cierra,abre,cierra].
export function horario(trade,azar){
 const k=Math.floor(azar()*3)*.25
 if(trade==='hotel')return [0,24]
 if(trade==='banco')return [8.5,14.5]
 if(trade==='pub')return [18+k,27]
 if(['bar','restaurante','pizza'].includes(trade))return [9+k,25]
 if(['cafe','helados'].includes(trade))return [8+k,23.5+k]
 if(['panaderia'].includes(trade))return [7,21.5]
 if(['oficina','clinica','servicio'].includes(trade))return [9,14,16+k,20+k]
 if(trade==='farmacia')return [9,22]
 return [9.25+k,21.25+k]
}
export const abierto=(h,t)=>{for(let i=0;i<h.length;i+=2)if(t>=h[i]&&t<h[i+1]||t+24>=h[i]&&t+24<h[i+1])return true;return false}

const memoria=new Map()
export function modelo(id){const g=modelando(id);for(;;){const r=g.next();if(r.done)return r.value}}
function* modelando(id){
 let m=memoria.get(id)
 if(!m){m=yield* disponiendo(id);propias.modelo[id]?.(m);memoria.set(id,m);yield}
 return m
}
// Resta huecos a un rectángulo [l,r,b,t].
function resta(r,huecos){
 let l=[r]
 for(const h of huecos)l=l.flatMap(([a,b,c,d])=>{
   if(h.l>=b||h.r<=a||h.b>=d||h.t<=c)return [[a,b,c,d]]
   const x0=Math.max(a,h.l),x1=Math.min(b,h.r),o=[]
   if(h.b>c)o.push([x0,x1,c,h.b])
   if(h.t<d)o.push([x0,x1,h.t,d])
   if(a<x0)o.push([a,x0,c,d])
   if(b>x1)o.push([x1,b,c,d])
   return o
 })
 return l.filter(([a,b,c,d])=>b-a>.004&&d-c>.004)
}

// `aparte` deja el interior para otro momento: lo devuelve en `sala`. `lejos`
// quita del interior las caras tumbadas, que a más de 20 m no se ven.
export function levantar(...todo){
 const pasos=levantando(...todo)
 let r;do r=pasos.next();while(!r.done)
 return r.value
}
// Lo mismo, a pasos cortos.
export function* levantando({store,panel,W,H,alto=H,vuelos:piezas,portal},letra,fino,{aparte,lejos}={}){
 const m=yield* modelando(panel),azar=azarDe(panel),X=x=>(x/512-.5)*W,Y=y=>(1-y/256)*alto,px=W/512,py=alto/256
 const huecos=m.huecos.map(h=>({h,l:Math.max(-W/2+.03,X(h.x)),r:Math.min(W/2-.03,X(h.x+h.w)),b:h.y+h.h>=247?0:Y(h.y+h.h),t:Math.min(H-.05,Y(h.y))})).filter(o=>o.r-o.l>.18&&o.t-o.b>.18)
 const vuelos=[],salientes=[],volada=banderaDe(store,W),sobra=repetido(volada,m)
 const t=new Taller({fino,W,H,ambiente:null}),dibujo=[]
 const mira=(u,y)=>{let v=MURO;for(const [l,r,b,s,z] of salientes)if(u>l&&u<r&&y>b&&y<s&&z>v)v=z;return v}

 // Toldo y rótulos hacen sombra: se conocen antes de dar luz a cada vértice.
 const toldos=m.toldos===false?[]:leeToldos(piezas,W,alto)
 for(const q of toldos)vuelos.push([q.u-q.w/2,q.u+q.w/2,q.y0-.18,q.y1,.1,q.v])
 const planos=m.planos.filter(q=>!sobra(q)).map(q=>({q,l:Math.max(-W/2,X(q.x)),r:Math.min(W/2,X(q.x+q.w)),b:Math.max(0,Y(q.y+q.h)),t:Math.min(H,Y(q.y))})).filter(o=>o.r>o.l&&o.t>o.b)
 // Un texto pintado sobre el cristal puede estar en un rótulo que lo cruza.
 // Y si la placa se dibujó después del cristal, lo tapa: el texto va en ella.
 const enRotulo=(x,h)=>m.planos.some(q=>(q.w>40&&q.h>14&&q.h<60||q.i>h.i&&q.i<x.i)&&x.x>q.x&&x.x<q.x+q.w&&x.y>q.y&&x.y<q.y+q.h)
 const textos=[...m.textos.filter(x=>!sobra(x)),...m.huecos.flatMap(h=>(h.vinilos??[]).filter(x=>enRotulo(x,h)))]
 for(const p of planos){
   const {q}=p,ancho=p.r-p.l,alto=p.t-p.b
   p.corta=huecos.filter(o=>o.h.i>q.i&&o.l<p.r-.02&&o.r>p.l+.02&&o.b<p.t-.02&&o.t>p.b+.02)
   p.rotulo=!p.corta.length&&ancho>.32*W&&alto>.22&&alto<1&&p.b>H*.6&&(q.relieve||textos.some(o=>o.x>q.x&&o.x<q.x+q.w&&o.y>q.y&&o.y<q.y+q.h))
   if(p.rotulo)vuelos.push([p.l,p.r,p.b,p.t,MURO,MURO+.11])
 }
 // Una banda pintada de lado a lado con el nombre también es un rótulo.
 const bandas=m.muro.map((q,i)=>({q,i,b:Math.max(0,Y(q.y+q.h)),t:Math.min(H,Y(q.y))}))
 for(const p of bandas)if(p.i&&p.t-p.b>.25&&p.t-p.b<1.05&&p.b>H*.6&&!planos.some(o=>o.rotulo&&o.b<p.t&&o.t>p.b)&&!huecos.some(o=>o.t>p.b+.05)){p.rotulo=true;vuelos.push([-W/2,W/2,p.b,p.t,MURO,MURO+.09])}
 t.ambiente=luzAmbiente(huecos,vuelos)

 // Muro. Se trocea para que la sombra del toldo y del rótulo se lea en él.
 const paso=fino?.62:9
 const pano=(r,v,o)=>{
   const nx=Math.max(1,Math.round((r[1]-r[0])/paso)),ny=Math.max(1,Math.round((r[3]-r[2])/paso))
   for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
     const a=r[0]+(r[1]-r[0])*i/nx,b=r[0]+(r[1]-r[0])*(i+1)/nx,c=r[2]+(r[3]-r[2])*j/ny,d=r[2]+(r[3]-r[2])*(j+1)/ny
     t.cara('obra',[[a,c,v],[b,c,v],[b,d,v],[a,d,v]],o)
   }
 }
 const despiece=m.trama&&(m.trama.dy<15?'ladrillo':m.trama.dy>=18&&m.trama.dx?'losa':null),muroC=mate(m.muro[0]?.c??store.palette[0])
 const claseMuro=m.laja?'laja':despiece??(claridad(muroC)<.3?'liso':'pintura')
 const conTrama=(r,v,c,de)=>{
   if(de!=='losa')return pano(r,v,{c,de})
   // La celda del aplacado sigue el despiece dibujado.
   const cx=m.trama.dx*px,cy=m.trama.dy*py,uv=(u,y)=>[u/cx*200,(H-y)/cy*200],[a,b,d,e]=r
   t.cara('obra',[[a,d,v],[b,d,v],[b,e,v],[a,e,v]],{c,de,dato:azar.fijo>.5?1:0,uv:[uv(a,d),uv(b,d),uv(b,e),uv(a,e)]})
 }
 bandas.forEach((p,i)=>{
   if(p.rotulo)return
   const tapado=bandas.slice(i+1).filter(o=>!o.rotulo).map(o=>({l:-W,r:W,b:o.b,t:o.t}))
   const base=i===0?-.42:p.b
   const r=[-W/2,W/2,p.b<.02?-.42:base,i===0?H:p.t],c=mate(p.q.c),zocalo=i>0&&p.b<.02
   const v=MURO+(zocalo?.022:0)
   for(const q of resta(r,[...huecos,...tapado]))conTrama(q,v,c,zocalo&&!despiece?'granito':despiece&&i&&!zocalo?'liso':claseMuro)
   if(zocalo)for(const q of resta([-W/2,W/2,p.t,p.t+.03],huecos))t.caja('obra',{u:(q[0]+q[1])/2,y:p.t,w:q[1]-q[0],h:.03,v0:MURO,v1:MURO+.035,b:.004,o:{c:tono(c,1.08),de:'losa'},sin:'lr'})
 })
 // Cantos del local contra sus vecinos.
 for(const k of [-1,1]){const u=k*W/2,q=[[u,-.42,-.02],[u,-.42,MURO],[u,H,MURO],[u,H,-.02]];t.cara('obra',k<0?q:q.reverse(),{c:muroC,de:'pintura'})}

 // Huecos: jambas, dintel, carpintería, vidrio, hojas y persiana recogida.
 const cierres=[],ventanas=[]
 let entrada=null
 for(const o of huecos){
   yield
   const {h,l,r,b,t:s}=o,w=r-l,u=(l+r)/2
   const c=marcoDe(h.marco,store),metal=!['madera'].includes(c.de),mc={c:c.c,de:c.de,dato:1}
   t.hueco(l,r,b,s)
   const jamba={c:mezcla(muroC,'#8f877b',.12),de:claseMuro==='ladrillo'||claseMuro==='laja'?'pintura':claseMuro==='losa'?'liso':claseMuro}
   t.cara('obra',[[l,b,MURO],[l,b,VIDRIO-.05],[l,s,VIDRIO-.05],[l,s,MURO]],jamba);t.cara('obra',[[r,b,VIDRIO-.05],[r,b,MURO],[r,s,MURO],[r,s,VIDRIO-.05]],jamba)
   t.cara('obra',[[l,s,VIDRIO-.05],[r,s,VIDRIO-.05],[r,s,MURO],[l,s,MURO]],jamba)
   if(b>.04)t.caja('obra',{u,y:b-.035,w:w+.05,h:.04,v0:VIDRIO-.03,v1:MURO+.035,b:.006,o:{c:mezcla(muroC,'#d8d2c6',.5),de:'losa'}})
   else t.caja('obra',{u,y:-.12,w,h:.14,v0:VIDRIO-.08,v1:MURO+.012,b:.006,o:{c:'#9d968b',de:'granito'}})
   const g=.052,z0=VIDRIO-.03,z1=VIDRIO+.035,y0=b>.04?b+.005:.02
   const barra=(x,y,a,d,k=z1)=>t.caja('obra',{u:x,y,w:a,h:d,v0:z0,v1:k,b:.006,o:mc})
   // Ranura de la persiana y sus guías.
   if(fino&&s-y0>1.4&&!h.arco&&!h.ojo){
     t.cara('obra',[[l,s-.004,VIDRIO+.06],[r,s-.004,VIDRIO+.06],[r,s-.004,.02],[l,s-.004,.02]],{c:'#15171a',de:'liso',a:.2})
     for(const k of [l+.018,r-.018])t.caja('obra',{u:k,y:y0,w:.036,h:s-y0,v0:-.045,v1:-.005,o:{c:'#8f9496',de:'inox'},sin:'ab'})
     t.caja('obra',{u,y:s-.055,w:w-.08,h:.055,v0:-.04,v1:-.012,b:.004,o:{c:'#7c8284',de:'inox'}})
   }
   barra(l+g/2,y0,g,s-y0);barra(r-g/2,y0,g,s-y0);barra(u,s-g,w-2*g,g)
   if(h.arco||h.ojo)esquinas(t,h,o,X,Y,muroC,claseMuro,mc,g,m.muro)
   // Hojas de la puerta: dónde están y cuántas.
   const cortes=[l+g,...h.montantes.map(X).filter(x=>x>l+.2&&x<r-.2),r-g]
   const tramos=cortes.slice(1).map((x,i)=>[cortes[i],x])
   let hojas=[]
   if(h.puerta&&b<.45){
     if(h.hojas)hojas=h.hojas.map(q=>[Math.max(l+g,X(q.x)),Math.min(r-g,X(q.x+q.w))])
     else if(w<2.15)hojas=w<1.35||tramos.length!==2?tramos.length>3?[[l+g,r-g]]:tramos.length===2||tramos.length===3?[[l+g,r-g]]:tramos:tramos
     else{
       const cerca=h.tiros?.length?tramos.filter(q=>h.tiros.some(x=>X(x)>q[0]-.05&&X(x)<q[1]+.05)):[]
       hojas=(cerca.length?cerca:[...tramos].sort((p,q)=>Math.abs(p[1]-p[0]-1.05)-Math.abs(q[1]-q[0]-1.05)).slice(0,1))
     }
     hojas=hojas.slice(0,2).map(([p,q])=>q-p>2.3?[q-1.05,q]:[p,q])
   }
   const altoP=Math.min(s-g,Math.max(2.08,Math.min(2.5,(s-y0)*.86))),fijo=s-altoP>.3
   for(const [p,q] of hojas){
     const n=q-p>1.32?2:1
     entrada??=(p+q)/2
     if(fijo)barra((p+q)/2,altoP,q-p,.045)
     for(const k of [p,q])if(k>l+g+.05&&k<r-g-.05)barra(k,y0,.05,s-g-y0)
     for(let i=0;i<n;i++){
       const a=p+(q-p)*i/n+.008,e=p+(q-p)*(i+1)/n-.008,top=(fijo?altoP:s-g)-.012,ms=.072,zc=z1+.012
       for(const k of [a+ms/2,e-ms/2])t.caja('obra',{u:k,y:.035,w:ms,h:top-.035,v0:z0,v1:zc,b:.006,o:mc})
       t.caja('obra',{u:(a+e)/2,y:top-ms,w:e-a-2*ms,h:ms,v0:z0,v1:zc,b:.006,o:mc,sin:'lr'})
       const ciega=b>.04?.12:c.de==='madera'?.42:.17
       t.caja('obra',{u:(a+e)/2,y:.035,w:e-a-2*ms,h:ciega,v0:z0,v1:zc-.01,b:.01,o:mc,sin:'lr'})
       if(c.de==='madera'&&fino)t.caja('obra',{u:(a+e)/2,y:.12,w:e-a-2*ms-.1,h:ciega-.14,v0:zc-.01,v1:zc+.004,b:.008,o:mc})
       // Tirador recto por fuera, con sus dos apoyos.
       const x=n===2?(i?a+ms/2:e-ms/2):(azar.fijo>.5?e-ms/2:a+ms/2),hy=c.de==='madera'?.22:.42
       if(fino){
         const T={c:c.de==='madera'?'#b99a5c':'#d4d6d5',de:'inox'}
         t.tubo('obra',[[x,1.05-hy,zc+.045],[x,1.05+hy,zc+.045]],.013,T,8)
         for(const k of [-1,1])t.tubo('obra',[[x,1.05+k*(hy-.06),zc],[x,1.05+k*(hy-.06),zc+.045]],.009,T,5)
       }
     }
   }
   // Montantes fijos y travesaños en lo que no es puerta.
   for(const x of cortes.slice(1,-1))if(!hojas.some(q=>x>q[0]-.03&&x<q[1]+.03))barra(x,y0,.046,s-g-y0)
   for(const y of h.peinazos){const Q=Y(y);if(Q>y0+.12&&Q<s-.15)for(const [p,q] of resta([l+g,r-g,Q-.02,Q+.02],hojas.map(q=>({l:q[0],r:q[1],b:0,t:9}))))barra((p+q)/2,Q-.02,q-p,.04)}
   // Escaparates sin puerta: zócalo de la carpintería.
   for(const [p,q] of resta([l+g,r-g,y0,y0+.07],hojas.map(q=>({l:q[0],r:q[1],b:-1,t:9})))){barra((p+q)/2,y0,q-p,.07);ventanas.push([(p+q)/2,q-p,Math.max(0,y0-.02)])}
   // Luna: un solo paño, con más o menos tinte según el local.
   const tinte=h.vidrios.length?'#26343a':'#20282c'
   t.cara('vidrio',[[l+g,y0+.03,VIDRIO],[r-g,y0+.03,VIDRIO],[r-g,s-g,VIDRIO],[l+g,s-g,VIDRIO]],{c:tinte,de:[.05,0],a:.07})
   // Bandas y carteles puestos por dentro del cristal.
   for(const q of h.bandas.slice(0,3)){
     const a=Math.max(l+g,X(q.x)),e=Math.min(r-g,X(q.x+q.w)),lo=Math.max(y0+.05,Y(q.y+q.h)),hi=Math.min(s-g,Y(q.y))
     if(hi-lo<.05||hi-lo>.62||q.a<.75||claridad(q.c)<.16)continue
     t.cara('obra',[[a,lo,VIDRIO+.004],[e,lo,VIDRIO+.004],[e,hi,VIDRIO+.004],[a,hi,VIDRIO+.004]],{c:mate(q.c),de:'liso'})
   }
   for(const k of h.carteles.slice(0,4)){
     const a=X(k.x),e=X(k.x+k.w),lo=Math.max(b,Y(k.y+k.h)),hi=Y(k.y),cw=Math.min(e-a,.95),cu=Math.min(r-g-cw/2,Math.max(l+g+cw/2,(a+e)/2)),ch=Math.min(hi-lo,1.05),cy=(lo+hi)/2
     t.caja('obra',{u:cu,y:cy-ch/2,w:cw,h:ch,v0:VIDRIO-.035,v1:VIDRIO-.022,o:{c:mate(k.c),de:'liso',a:1}})
     for(const x of k.textos)dibujo.push({...x,X:cu+(X(x.x)-(a+e)/2)*cw/(e-a),y:cy+(Y(x.y)-(lo+hi)/2)*ch/(hi-lo),v:VIDRIO-.02,ancho:cw*.88,plano:true})
   }
   // Vinilos: caben enteros bajo el marco, bajan juntos y esquivan el larguero de la puerta.
   const vinilos=(h.vinilos??[]).filter(x=>!enRotulo(x,h)&&!sobra(x)),medio=x=>x.z*py*.5,techo=s-g-.03
   const baja=Math.max(0,...vinilos.map(x=>Y(x.y)+medio(x)*1.2-techo))
   for(const x of vinilos){
     const cruza=y=>hojas.length&&fijo&&Math.abs(y-altoP-.02)<medio(x)+.03
     let y=Math.max(y0+medio(x)*1.2,Y(x.y)-(Y(x.y)>(y0+s)/2?baja:0))
     if(cruza(y))y=Math.min(techo-medio(x),altoP+.05+medio(x))
     dibujo.push({...x,X:X(x.x),y,v:VIDRIO+(cruza(y)?.055:.006),ancho:Math.min(x.max*px,(r-l)*.9),plano:true})
   }
   cierres.push({l,r,b:y0,t:s-.03})
   t.hueco()
 }

 // Interior: una sola sala tras todos los cristales.
 const grandes=huecos.filter(o=>o.t-o.b>.6)
 let ti=new Taller({fino,lejos,W,H})
 const amueblar=()=>{
   const azar=azarDe(panel+'sala'),l=Math.max(-W/2+.06,Math.min(...grandes.map(o=>o.l))-.35),r=Math.min(W/2-.06,Math.max(...grandes.map(o=>o.r))+.35)
   ti.hueco(Math.min(...grandes.map(o=>o.l)),Math.max(...grandes.map(o=>o.r)),Math.min(...grandes.map(o=>o.b)),Math.max(...grandes.map(o=>o.t)))
   // Tras un portal o la ventana de una casa no hay tienda: un zaguán en penumbra.
   const sala=portal?{D:2.5,tipo:'zaguan',oficio:'zaguan',tonos:[],acento:'#cfc6b6'}:{D:Math.min(4.6,2.9+azar()*1.2+(W>6?.5:0)),tipo:familia(store.trade),oficio:store.trade,
     tonos:[...new Set(m.huecos.flatMap(h=>h.tonos))],kit:propias.kits[panel]??propias.kits[store.id],acento:mate(propias.acento[store.id]??[m.muro.at(-1)?.c,store.palette[2],store.palette[0]].filter(Boolean).sort((a,b)=>viveza(b)-viveza(a))[0]??'#8c7a62')}
   interior(ti,{l,r,H:Math.max(...grandes.map(o=>o.t))+.45,...sala,azar,fino,lejos,puerta:entrada,
     ventanas:ventanas.filter(v=>v[1]>.45)})
   return ti.geometrias().fondo
 }
 // Un local muy ancho no cabe con todo su género: se quitan primero las piezas
 // más menudas, hasta que entra en una ranura o en lo que pesa la versión ligera.
 const salas=function*(obra,otros=0){
   if(!grandes.length)return null
   for(const poda of [0,.16,.24,.32,.42,.55,.75]){
     yield
     ti=new Taller({fino,lejos,W,H});ti.poda=poda
     const l=ti.lote('fondo'),f=amueblar()
     if(fino?cabeEn(l.total,l.i.length,obra):ti.triangulos+otros<=LIGERO)return f
     if(poda===.75)return f
   }
 }
 const sala=obra=>{const pasos=salas(obra);let r;do r=pasos.next();while(!r.done);return r.value}

 // Piezas pintadas que ahora sobresalen: pilastras, tablas, placas y rótulos.
 let capa=0
 const cuantos=planos.length
 for(const p of planos){
   yield
   const {q,l,r,b,t:s,corta}=p,w=r-l,h=s-b,u=(l+r)/2,y=b
   if(q.a<.6)continue
   const c=mate(q.c),de=q.lamas?'lamas':esMadera(c)?'madera':'liso'
   if(p.rotulo){
     // Marco y panel del mismo rótulo: el de encima, un poco por delante.
     const v=MURO+.11+.012*planos.filter(o=>o.rotulo&&o.q.i<p.q.i&&o.l<r&&o.r>l&&o.b<s&&o.t>b).length
     caja_rotulo(t,l,r,b,s,MURO,v,c,de,fino);salientes.push([l,r,b,s,v]);continue
   }
   const base=mira(u,y+h/2)
   if(corta.length||w>.8*W&&h>1||h>1.9&&w>.5&&!q.hoja&&!q.lamas){
     // Color de fondo que rodea un hueco: no sobresale más que un revoco.
     const v=MURO+.006+.002*(capa++%6)
     for(const z of resta([l,r,b<.03?-.42:b,s],huecos))t.cara('obra',[[z[0],z[2],v],[z[1],z[2],v],[z[1],z[3],v],[z[0],z[3],v]],{c,de:de==='liso'&&w>1?'pintura':de})
     continue
   }
   if(!fino&&(w<.12||h<.06||cuantos>24&&w<.3))continue
   // Señal en bandera: si la pieza volada está, sobra su dibujo en la pared.
   if(w<1&&h<1&&piezas.some(o=>o.z>.5&&o.w<.5&&o.t>.1&&o.y>1.9&&Math.abs(o.u-u)<.14&&Math.abs(o.y-(p.b+p.t)/2)<.4&&Math.abs(o.a)<.05))continue
   if(q.hoja){
     t.caja('obra',{u,y:.02,w,h:s-.02,v0:0,v1:MURO+.02,b:.008,o:{c,de,dato:1}})
     for(let i=0;i<3&&fino;i++)t.caja('obra',{u,y:.16+(s-.3)*i/3,w:w*.72,h:(s-.3)/3-.1,v0:MURO+.02,v1:MURO+.034,b:.012,o:{c:tono(c,1.05),de,dato:1}})
     if(fino)t.tubo('obra',[[u+w*.41,.95,MURO+.07],[u+w*.41,1.2,MURO+.07]],.012,{c:'#c9cbca',de:'inox'},6)
     salientes.push([l,r,b,s,MURO+.03]);continue
   }
   const e=q.lamas?.02:Math.min(w,h)<.07?.02:q.relieve?.05:.028
   t.caja('obra',{u,y:q.lamas&&b<.05?0:y,w,h:q.lamas&&b<.05?s:h,v0:base-.01,v1:base+e,b:Math.min(.006,w/5,h/5),o:{c,de,dato:h>w?1:0}})
   salientes.push([l,r,b,s,base+e])
 }
 for(const p of bandas)if(p.rotulo){const c=mate(p.q.c);caja_rotulo(t,-W/2,W/2,p.b,p.t,MURO,MURO+.09,c,esMadera(c)?'madera':'liso',fino);salientes.push([-W/2,W/2,p.b,p.t,MURO+.09])}

 // Dibujos del rótulo: óvalos, trazos y siluetas en chapa fina.
 let trazos=0
 for(const f of m.figuras){
   if(f.a<.5||sobra(f)||++trazos>(m.trazos?.[fino?0:1]??(fino?90:14)))continue
   const c=mate(f.c,.9)
   // El lienzo recortaba lo que se salía; aquí se ciñe al ancho del local.
   if(f.p)f.p=f.p.map(q=>[Math.max(1,Math.min(511,q[0])),Math.max(1,Math.min(255,q[1]))])
   if(f.t==='oval'){
     if(f.x-f.rx<0||f.x+f.rx>512||f.y-f.ry<0||f.y+f.ry>256)continue
     const u=X(f.x),y=Y(f.y),v=mira(u,y)+.012,k=Math.abs(f.rx-f.ry)<1.5?Math.min(px,py):null
     t.disco('obra',u,y,v,f.rx*(k??px),f.ry*(k??py),{c,de:'liso'},20)
     salientes.push([u-f.rx*px,u+f.rx*px,y-f.ry*py,y+f.ry*py,v])
   }else if(f.t==='linea'){
     const g=Math.max(.008,f.g*(px+py)/2),P=f.p.map(q=>[X(q[0]),Y(q[1])]),v=mira(P[0][0],P[0][1])+.008
     for(let i=1;i<P.length;i++){
       if(!fino&&i%3)continue
       const A=fino?P[i-1]:P[Math.max(0,i-3)],B=P[i],dx=B[0]-A[0],dy=B[1]-A[1],k=Math.hypot(dx,dy)
       if(k<.004)continue
       const nx=-dy/k*g/2,ny=dx/k*g/2
       t.cara('obra',[[A[0]-nx,A[1]-ny,v],[B[0]-nx,B[1]-ny,v],[B[0]+nx,B[1]+ny,v],[A[0]+nx,A[1]+ny,v]],{c,de:'liso'})
     }
   }else{
     const P=f.p.map(q=>[X(q[0]),Y(q[1])]),cx=P.reduce((q,p)=>q+p[0],0)/P.length,cy=P.reduce((q,p)=>q+p[1],0)/P.length,v=mira(cx,cy)+.01
     const giro=P.reduce((q,p,i)=>{const n=P[(i+1)%P.length];return q+p[0]*n[1]-n[0]*p[1]},0)
     for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],[A,B]=giro>0?[a,b]:[b,a];t.cara('obra',[[cx,cy,v],[A[0],A[1],v],[B[0],B[1],v],[cx+1e-4,cy+1e-4,v]],{c,de:'liso'})}
   }
 }
 for(const k of m.macetas)if(fino){
   const u=X(k.x),y=Math.max(0,Y(k.y)-.1),v=k.h?-.45:.3
   if(!k.h)maceta(t,u,Math.max(0,y>.6?0:y),v,azar)
 }

 // Rótulos: cada texto a su tamaño, sin deformar la letra.
 for(const x of textos)dibujo.push({...x,X:X(x.x),y:Y(x.y),v:mira(X(x.x),Y(x.y)),ancho:x.max*px})
 // Los textos de una misma línea no se pisan entre sí.
 for(const x of dibujo){
   if(!fino&&(x.plano||x.z*py<.09))continue
   yield
   rotula(t,x,letra,py,W,fino,dibujo)
 }

 yield
 for(const q of toldos)toldo(t,q,store,fino)
 piezasSueltas(t,piezas,toldos,fino,W,H)
 if(volada)bandera(t,volada,letra,fino)
 const cierre=new Taller({fino,W,H,ambiente:()=>.75}),perfora=azar()<.5
 for(const c of cierres){
   cierre.hueco(c.l,c.r,c.b-.02,c.t)
   cierre.cara('obra',[[c.l,c.b,-.02],[c.r,c.b,-.02],[c.r,c.t,-.02],[c.l,c.t,-.02]],{c:perfora?'#a4a8a8':'#8f9698',de:'lamas',dato:perfora?1:0})
   cierre.caja('obra',{u:(c.l+c.r)/2,y:c.b,w:c.r-c.l-.03,h:.07,v0:-.03,v1:-.004,b:fino?.005:0,o:{c:'#7d8385',de:'inox'}})
 }
 // Luz que sale a la acera.
 if(fino&&!portal&&grandes.length){const l=Math.min(...grandes.map(o=>o.l)),r=Math.max(...grandes.map(o=>o.r));t.cara('letras',[[l-.5,.035,2.4],[r+.5,.035,2.4],[r+.5,.035,.09],[l-.5,.035,.09]],{c:'#ffd7a0',de:[.9,0],dato:255,uv:[[0,65535],[65535,65535],[65535,0],[0,0]],a:1})}
 yield
 const geometrias=t.geometrias()
 if(!aparte){const f=yield* salas(geometrias.obra,t.triangulos);if(f)geometrias.fondo=f}
 return {geometrias,sala:aparte&&grandes.length?()=>sala(geometrias.obra):null,triangulos:t.triangulos+ti.triangulos,cierre:cierres.length?cierre.geometrias().obra:null,entrada,cierra:!portal&&!['banco','farmacia','hotel','clinica','oficina','servicio'].includes(store.trade)&&azar()<.8,enciende:!portal&&(textos.some(o=>o.luce)||m.faroles.length>0||piezas.some(o=>o.c==='#fff4bb'))}
}

// Los colores del dibujo son de tinta: en obra pierden un poco de fuerza.
const mate=(c,k=.86)=>{const g=claridad(c),n=Math.round(Math.min(.86,Math.max(.1,g))*255).toString(16).padStart(2,'0');return mezcla('#'+n+n+n,c,k)}
const esMadera=c=>{const n=parseInt(c.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;return r>g*1.18&&g>b*1.12&&r-b>32&&r-b<115&&r<205}
function marcoDe(c,store){
 if(esMadera(c))return {c:mezcla(c,'#7b5435',.2),de:'madera'}
 const g=claridad(c)
 if(viveza(c)<.13&&g>.55&&g<.8)return {c:'#aeb3b4',de:[.38,.75]}
 return {c:mate(c),de:[g<.3?.42:.4,g<.3?.35:.05]}
}
function caja_rotulo(t,l,r,b,s,v0,v1,c,de,fino){
 const u=(l+r)/2,w=r-l,h=s-b
 t.caja('obra',{u,y:b,w,h,v0,v1,b:.01,o:{c,de,dato:de==='liso'?255:0}})
 if(!fino)return
 // Perfil de remate, arriba y abajo.
 const k={c:tono(c,claridad(c)<.25?1.6:.8),de:'liso'}
 t.caja('obra',{u,y:s-.012,w:w+.012,h:.02,v0,v1:v1+.012,b:.003,o:k});t.caja('obra',{u,y:b-.008,w:w+.012,h:.018,v0,v1:v1+.008,b:.003,o:k})
}
function rotula(t,x,letra,py,W,fino,todos){
 const f=letra.pide(x.s,x.fuente,x.z*py>.3?1.25:1),alto=x.z*py
 let k=alto*(x.plano?.8:1),ancho=(f.ancho+.02)*k
 // Sitio disponible: el del local y el del vecino de su misma línea.
 let libre=Math.min(x.ancho||9,2*(W/2-Math.abs(x.X))-.08)
 for(const o of todos)if(o!==x&&!x.plano&&!o.plano&&Math.abs(o.y-x.y)<.35*alto&&Math.abs(o.X-x.X)>.05){const d=Math.abs(o.X-x.X),wo=o.s.length*o.z*py*.55,wx=x.s.length*x.z*py*.55;libre=Math.min(libre,d*2*wx/(wo+wx)*.96)}
 if(ancho>libre){const s=Math.max(.72,libre/ancho);k*=s;ancho*=s}
 const cond=Math.min(1,libre/ancho),grueso=x.plano||alto<.1?0:Math.min(.032,.009+alto*.055)
 const w=(f.ancho+2*f.margen)*k*cond/2,h=(f.alto+2*f.margen)*k/2,cy=x.y+f.centro*k,v=x.v+.004+grueso,g=-(x.giro||0),co=Math.cos(g),si=Math.sin(g)
 const [u0,v0,u1,v1]=letra.uv(f),P=(a,b)=>[x.X+a*co-b*si,cy+a*si+b*co,v],q=n=>Math.round(n*65535)
 const c=claridad(x.c)>.93?'#f6f2e8':x.c
 t.cara('letras',[P(-w,-h),P(w,-h),P(w,h),P(-w,h)],{c,a:x.plano?1:undefined,uv:[[u0,v1],[u1,v1],[u1,v0],[u0,v0]].map(e=>[q(e[0]),q(e[1])]),letra:[Math.round((x.plano?.7:.42)*255),Math.round(grueso/.2*255),x.luce?255:x.plano?20:90,0]})
}
// Contornos de arco u óvalo dentro de su hueco rectangular.
function esquinas(t,h,o,X,Y,c,de,mc,g,muro){
 const n=t.fino?14:6,{l,r,b,t:s}=o
 const techo=[],suelo=[]
 for(let i=0;i<=n;i++){
   const q=i/n
   if(h.ojo){const a=Math.PI*(1-q),k=(s-b)/2;techo.push([(l+r)/2+Math.cos(a)*(r-l)/2,(s+b)/2+Math.sin(a)*k]);suelo.push([(l+r)/2+Math.cos(a)*(r-l)/2,(s+b)/2-Math.sin(a)*k])}
   else{const p=1-q,C=h.arco,x=p*p*p*C[0][0]+3*p*p*q*C[1][0]+3*p*q*q*C[2][0]+q*q*q*C[3][0],y=p*p*p*C[0][1]+3*p*p*q*C[1][1]+3*p*q*q*C[2][1]+q*q*q*C[3][1];techo.push([Math.max(l,Math.min(r,X(x))),Math.min(s,Y(y))])}
 }
 if(techo[0][0]>techo.at(-1)[0])techo.reverse()
 const tira=(P,borde)=>{
   for(let i=1;i<P.length;i++){
     const [a,ya]=P[i-1],[e,ye]=P[i]
     if(Math.abs(e-a)<1e-3)continue
     const arriba=borde>ya
     t.cara('obra',arriba?[[a,ya,.07],[e,ye,.07],[e,borde,.07],[a,borde,.07]]:[[a,borde,.07],[e,borde,.07],[e,ye,.07],[a,ya,.07]],{c,de})
     const q=[[a,ya,-.16],[e,ye,-.16],[e,ye,.07],[a,ya,.07]]
     t.cara('obra',arriba?q:q.reverse(),{c,de:'pintura'})
     const k=arriba?-g:g,z=-.08
     const m=[[a,ya+k,z],[e,ye+k,z],[e,ye,z],[a,ya,z]]
     t.cara('obra',arriba?m:[m[3],m[2],m[1],m[0]],mc)
   }
   const [x0,y0]=P[0],[x1,y1]=P.at(-1)
   for(const [a,e,y] of [[Math.min(x0,l),Math.max(x0,l),y0],[Math.min(x1,r),Math.max(x1,r),y1]])if(e-a>.01)t.cara('obra',borde>y?[[a,y,.07],[e,y,.07],[e,borde,.07],[a,borde,.07]]:[[a,borde,.07],[e,borde,.07],[e,y,.07],[a,y,.07]],{c,de})
 }
 tira(techo,s);if(h.ojo)tira(suelo,b)
}
// Toldos que el juego ya ponía, con sus medidas y colores.
function leeToldos(P,W,H){
 const out=[]
 for(const o of P)if(Math.abs(o.d)>=.5&&o.w>1&&o.t<.12&&o.y>1.9){
   const k=o.d/2*Math.cos(o.a),dy=o.d/2*Math.sin(Math.abs(o.a)),v=o.z+k
   if(v<.55)continue
   const frente=P.find(q=>q!==o&&Math.abs(q.z-v)<.12&&Math.abs(q.w-o.w)<.2&&q.y<o.y+.05&&q.d<.12&&q.t<.35)
   let y1=Math.min(H-.03,o.y+dy+(Math.abs(o.a)<.05?.12:.02))
   let y0=Math.min(o.y-dy,y1-.24)
   if(Math.abs(o.a)<.05)y0=Math.max(2.2,o.y-.24)
   // En los patios bajos el faldón queda por encima de la cabeza.
   if(v>.6){y0=Math.max(y0,1.99+(Math.abs(o.a)>.05?.13:.19));y1=Math.max(y1,Math.min(H-.03,y0+.1))}
   out.push({u:o.u,w:Math.min(o.w,W-.04),y1,y0,v,c:o.c,borde:frente?.c??o.c,pieza:o})
 }
 return out.slice(0,3)
}
function toldo(t,q,store,fino){
 const {u,w,y0,y1,v,c}=q,l=u-w/2,r=u+w/2,n=fino?5:1,rayas=store.awning==='stripe',caida=Math.abs(q.pieza.a)>.05?.13:.19
 const lona=mezcla(c,'#cfc4b0',.1),v0=.13,panos=fino?Math.max(2,Math.round(w/(rayas?.22:1.15))):rayas?8:1
 // Cae entre la barra y la pared con una leve panza.
 const curva=i=>{const s=i/n;return [v0+(v-v0)*s,y1-.05-(y1-.05-y0)*s-Math.sin(s*Math.PI)*.035]}
 for(let j=0;j<panos;j++){
   const a=l+w*j/panos,e=l+w*(j+1)/panos,k={c:rayas&&j%2?'#f1e9da':lona,de:'tela'}
   for(let i=0;i<n;i++){
     const [z0,h0]=curva(i),[z1,h1]=curva(i+1)
     t.cara('obra',[[a,h1,z1],[e,h1,z1],[e,h0,z0],[a,h0,z0]],{...k,a:1})
     t.cara('obra',[[a,h0-.006,z0],[e,h0-.006,z0],[e,h1-.006,z1],[a,h1-.006,z1]],{...k,a:.62})
     if(fino&&!rayas&&j)t.cara('obra',[[a-.008,h1+.002,z1],[a+.008,h1+.002,z1],[a+.008,h0+.002,z0],[a-.008,h0+.002,z0]],{c:tono(lona,.86),de:'tela',a:1})
   }
   // Faldón con ondas cortas.
   const f=fino?Math.max(2,Math.round((e-a)/.2)):1
   for(let i=0;i<f;i++){
     const p=a+(e-a)*i/f,s=a+(e-a)*(i+1)/f,m=(p+s)/2,b=y0-caida,z=v+.012,kk={...k,c:rayas?k.c:mezcla(lona,q.borde,.85),a:1}
     t.cara('obra',[[p,b+.03,z],[m,b,z+.006],[m,y0,z],[p,y0,z]],kk);t.cara('obra',[[m,b,z+.006],[s,b+.03,z],[s,y0,z],[m,y0,z]],kk)
     t.cara('obra',[[s,b+.03,z-.004],[p,b+.03,z-.004],[p,y0,z-.004],[s,y0,z-.004]],{...kk,a:.6})
   }
 }
 const M={c:'#d9d8d2',de:'liso'}
 t.caja('obra',{u,y:y1-.09,w:w+.04,h:.13,v0:.05,v1:.2,b:.02,o:M});t.caja('obra',{u,y:y0-.02,w,h:.045,v0:v-.04,v1:v+.008,b:.008,o:M})
 if(fino)for(const k of [l+.12,r-.12]){
   const codo=[k+(k<u?.28:-.28),(y0+y1)/2-.12,(v+v0)/2-.05]
   t.tubo('obra',[[k,y1-.08,.16],codo],.017,M,6);t.tubo('obra',[codo,[k,y0-.005,v-.03]],.015,M,6);t.torno('obra',codo[0],codo[2],[[0,codo[1]-.03],[.026,codo[1]-.02],[.026,codo[1]+.02],[0,codo[1]+.03]],M,8)
 }
}
// Apliques, cruces y banderolas: lo que ya colgaba de la fachada.
function piezasSueltas(t,P,toldos,fino,W,H){
 // Las ondas del faldón antiguo se van con su toldo: el nuevo trae las suyas.
 const onda=(o,q)=>o.w<.5&&o.t<.06&&o.d<.06&&Math.abs(o.z-q.v)<.2&&Math.abs(o.y-q.pieza.y)<.3
 const lejos=P.filter(o=>!toldos.some(q=>q.pieza===o||onda(o,q)||Math.abs(o.z+o.d/2-q.v)<.2&&o.w>.8||Math.abs(o.a)>.05&&Math.abs(o.d-q.pieza.d)<.35))
 for(const o of lejos){
   if(o.z+o.d/2<.36||Math.abs(o.a)>.05)continue
   if(o.c==='#fff4bb'){
     // Foco sobre brazo curvo.
     const y=Math.min(H-.06,o.y),v=o.z+.04
     if(!fino){t.caja('obra',{u:o.u,y:y-.03,w:.1,h:.05,v0:v-.05,v1:v+.05,o:{c:'#ffe2ae',de:'luz'}});continue}
     const K={c:'#3a3d3f',de:'hierro'}
     t.tubo('obra',[[o.u,y+.0,.08],[o.u,y+.07,.16],[o.u,y+.08,v-.05],[o.u,y+.035,v]],.009,K,6)
     t.torno('obra',o.u,v,[[.062,y-.045],[.05,y],[.022,y+.03],[0,y+.034]],K,10)
     t.cara('obra',[[o.u-.045,y-.04,v-.045],[o.u+.045,y-.04,v-.045],[o.u+.045,y-.04,v+.045],[o.u-.045,y-.04,v+.045]],{c:'#ffe2ae',de:'luz',a:1})
     continue
   }
   if(P.some(q=>q.c==='#fff4bb'&&Math.abs(q.u-o.u)<.03&&Math.abs(q.y-o.y)<.12&&o.w<.2))continue
   const menuda=o.w<.45&&o.t<.25
   if(menuda&&!fino)continue
   // De un balaustre, de lejos, solo se ve el frente.
   const barrote=o.w<.13&&o.t<1&&o.d<.13
   if(barrote&&!fino){
     const l=o.u-o.w/2,r=o.u+o.w/2,a=o.y-o.t/2,b=o.y+o.t/2,v=o.z+o.d/2
     t.cara('obra',[[l,a,v],[r,a,v],[r,b,v],[l,b,v]],{c:mate(o.c),de:'liso',a:.9});continue
   }
   t.caja('obra',{u:o.u,y:o.y-o.t/2,w:o.w,h:o.t,v0:Math.max(.05,o.z-o.d/2),v1:o.z+o.d/2,b:menuda||barrote?0:Math.min(.006,o.w/5,o.t/5),o:{c:mate(o.c),de:'liso'},fondo:true})
 }
}
function maceta(t,u,y,v,azar){
 t.torno('obra',u,v,[[.13,y],[.18,y+.3],[.19,y+.33],[.16,y+.33],[0,y+.3]],{c:'#a9633f',de:'pintura'},12)
 for(let i=0;i<16;i++){
   const a=i*2.4,R=.16+.16*azar(),h=.5+.45*azar(),x=Math.cos(a),z=Math.sin(a),c=['#4b6b3e','#5d7c48','#3e5a38'][i%3],Y=y+.3
   const q=[[u,Y,v],[u+x*R*.6-z*.05,Y+h*.62,v+z*R*.6+x*.05],[u+x*R,Y+h*.8,v+z*R],[u+x*R*.6+z*.05,Y+h*.55,v+z*R*.6-x*.05]]
   t.cara('obra',q,{c,de:'hoja',a:.9});t.cara('obra',[...q].reverse(),{c:tono(c,.8),de:'hoja',a:.7})
 }
}
