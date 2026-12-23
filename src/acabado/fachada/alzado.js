import {axes,opening,rows} from '../../parcelasA/relieve.js'
import {random} from '../../geo.js'
import {Taller,luzAmbiente,mezcla,aro} from './piezas.js'
import {PIEDRA,REVOCO,LADRILLO,VARIO,ventana,mallorquina,alicantina,portal,cancela,reja,enrollable,tipos} from './carpinteria.js'
import {balcon,curvo,mirador,alero,liso} from './vuelos.js'

// Levanta en volumen el mismo registro medido que hoy se pinta como láminas:
// huecos, zócalo, impostas, balcones, miradores, bajantes y alero. Lo que no
// está en el registro (molduras finas, cables, aparatos) es estimado.
const cable='#2b2a29',blanco='#fff7e7',acero='#282b2d',entre=(n,a=1,b=Infinity)=>n>=a&&n<=b
// Elementos del registro que este constructor todavía no sabe hacer.
const ajenos=['screen','storefront','colonnade','loggias','terraces','recesses','magna','wrap','drum','hall','lunas','continuation','rake','twin','vegas']
export const apta=(spec,a)=>a.length>2.2&&!ajenos.some(k=>spec[k])

function medidas(block,i,spec){
 const a=axes(block,i),{length,level,levels,height,at}=a,shop=block.fronts?.[i]
 const bajo=spec.ground||!shop?Math.max(-.75,(block.foot??block.base-3)-a.bottom):level
 const huecos=[],vuelos=[]
 for(let n=0;n<levels;n++)for(const slot of n?rows(spec,n):spec.ground||[]){
   const o=opening(slot,a,n,spec)
   huecos.push({...o,n,l:o.x-o.w/2,r:o.x+o.w/2,b:o.y,t:o.y+o.h,puerta:o.sill<.32})
 }
 const balcones=[],curvos=[],miradores=[],h=(spec.guard??.96)+.04,losa=spec.slab??spec.trim??blanco
 for(let n=0;n<levels;n++){
   const y=n*level
   for(const [t,w,d,kind='barras',c=acero,lo,hi,plantas] of spec.rails||[])if(entre(n,lo,hi))balcones.push({x:at(t),w,d:d+.036,y,kind,c,n,h,losa,plantas})
   for(const [t,w,d,curve,kind,lo,hi,c=acero] of spec.bows||[])if(entre(n,lo,hi))curvos.push({x:at(t),w,d,curve,kind,c,y,n,losa})
   for(const [t,w,d,c=spec.trim??blanco,lo,hi,kind,span,border] of spec.boxes||[])if(entre(n,lo,hi))miradores.push({x:at(t),w,d,c,y,n,level,kind,span,border,trim:spec.trim??blanco})
 }
 for(const b of [...balcones,...curvos])vuelos.push([b.x-b.w/2,b.x+b.w/2,b.y-.13,b.y+(b.kind==='peto'||b.kind==='ladrillo'?.7:.04),b.d])
 for(const b of miradores)vuelos.push([b.x-b.w/2,b.x+b.w/2,b.y-.09,b.y+level-.09,b.d])
 const mitad=length/2
 vuelos.push([-mitad-.3,mitad+.3,height-.17,height+.2,(spec.plain?.1:(spec.eave??.23)+.08)])
 return {a,mitad,bajo,huecos,balcones,curvos,miradores,vuelos,tienda:!spec.ground&&!!shop}
}

export function alzado(block,i,spec,vida={},fino=true,m=medidas(block,i,spec)){
 const {a,mitad,bajo,huecos,balcones,curvos,miradores,vuelos}=m,{length,level,levels,height,at}=a
 const semilla=Math.round(Math.abs(block.p[i][0]*71+block.p[i][1]*13)),r=random(semilla)
 const zocalo=spec.dado?.[1]??0,cal=spec.trim??blanco,tono=spec.tone??'#e8dcc4',ladrillo=spec.finish==='ladrillo'
 const luz=m.luz??=luzAmbiente(huecos,vuelos),k=new Taller(a.point,luz,fino)
 const bandas=(spec.strips||[]).map(([t,w,c,name,lo=1,hi=levels])=>({l:at(t)-w/2,r:at(t)+w/2,b:level*lo,t:Math.min(height,level*hi),c,ladrillo:name==='ladrillo'}))

 // Muro: rejilla con los cantos de cada hueco, y las jambas hacia dentro.
 const corta=(vs,lo,hi)=>[...new Set(vs.map(v=>+Math.max(lo,Math.min(hi,v)).toFixed(4)))].sort((x,y)=>x-y)
 const us=corta([-mitad,mitad,...[...huecos,...bandas].flatMap(h=>[h.l,h.r])],-mitad,mitad)
 const ys=corta([bajo,zocalo,height,...[...huecos,...bandas].flatMap(h=>[h.b,h.t])],bajo,height)
 for(let j=1;j<ys.length;j++)for(let q=1;q<us.length;q++){
   const x=(us[q]+us[q-1])/2,y=(ys[j]+ys[j-1])/2
   if(huecos.some(h=>x>h.l&&x<h.r&&y>h.b&&y<h.t))continue
   const p=[[us[q-1],ys[j-1],0],[us[q],ys[j-1],0],[us[q],ys[j],0],[us[q-1],ys[j],0]]
   const s=bandas.find(s=>x>s.l&&x<s.r&&y>s.b&&y<s.t)
   k.cara((s?s.ladrillo:ladrillo)?LADRILLO:REVOCO,p,{c:s?s.c:y<zocalo&&spec.dado?.[2]?'#8f897d':tono,de:[(vida.capa??0)/255,0],uv:p.map(([u,y])=>[(u+mitad)/length,(y-bajo)/(height-bajo)]),a:1})
 }
 for(const h of huecos){
   const d=-hondo(h)-.05,o={c:h.n||!vida.recerco?spec.frame&&h.n?spec.frame:tono:cal,de:[(vida.capa??0)/255,0],...liso}
   const w=ps=>k.cara(REVOCO,ps,o)
   w([[h.l,h.b,0],[h.l,h.b,d],[h.l,h.t,d],[h.l,h.t,0]]);w([[h.r,h.b,d],[h.r,h.b,0],[h.r,h.t,0],[h.r,h.t,d]])
   w([[h.l,h.t,d],[h.r,h.t,d],[h.r,h.t,0],[h.l,h.t,0]]);w([[h.l,h.b,0],[h.r,h.b,0],[h.r,h.b,d],[h.l,h.b,d]])
 }
 if(zocalo)basamento(k,{spec,zocalo,mitad,huecos,r,cal,bajo})
 // Aplacados y franjas del registro, partidos donde hay hueco.
 for(const [t,w,y,h,c] of spec.patches||[]){
   let trozos=[[Math.max(-mitad,at(t)-w/2),Math.min(mitad,at(t)+w/2)]]
   for(const q of huecos)if(q.b<y+h&&q.t>y)trozos=trozos.flatMap(([l,d])=>d<=q.l||l>=q.r?[[l,d]]:[[l,q.l],[q.r,d]]).filter(([l,d])=>d-l>.04)
   for(const [l,d] of trozos)k.caja(PIEDRA,{u:(l+d)/2,y,w:d-l,h,v1:.04,b:.01,o:{c}})
 }

 // Impostas en cada forjado y cornisa de coronación, con perfil de verdad.
 if(spec.belt)for(let n=1;n<levels;n++){
   const y=n*level-.06
   if(y<bajo-.1||Math.abs(y-zocalo)<.25&&zocalo>y)continue
   k.moldura(PIEDRA,-mitad,mitad,[[0,y],[.026,y+.006],[.03,y+.05],[.052,y+.075],[.055,y+.125],[.012,y+.16],[0,y+.165]],{c:mezcla(spec.belt,1.06)})
 }
 if(!spec.plain){
   const e=spec.eave??.23
   k.moldura(PIEDRA,-mitad,mitad,[[0,height-.36],[.028,height-.35],[.03,height-.27],[.075,height-.235],[.085,height-.175],[e*.65,height-.12],[e*.72,height-.05],[e*.72,height-.02]],{c:cal})
   if(spec.teja)alero(k,mitad,height,e+.08,r)
   else k.caja(PIEDRA,{u:0,y:height-.07,w:length,h:.085,v1:e+.02,b:.012,o:{c:cal},fondo:true})
   for(let j=0;j<(spec.dentils??0);j++)k.caja(PIEDRA,{u:at((j+.5)/spec.dentils),y:height-.4,w:.145,h:.215,v1:.2,b:.012,o:{c:cal}})
 }
 for(const t of spec.piers||[]){
   k.caja(REVOCO,{u:at(t),y:bajo,w:.186,h:height-bajo-.1,v1:.1,b:.01,o:{c:cal,...liso}})
   for(let n=1;n<=levels;n++)if(n*level-.35>bajo)k.caja(PIEDRA,{u:at(t),y:n*level-.35,w:.31,h:.16,v1:.2,b:.014,o:{c:cal}})
 }

 const encendidas=vida.encendidas??huecos.map(()=>r()<.38)
 huecos.forEach((h,j)=>hueco(k,h,{cal,r,balcon:balcones.find(b=>b.n===h.n&&Math.abs(b.x-h.x)<b.w/2),vida,spec,encendida:Array.isArray(vida.encendidas)?vida.encendidas.includes(h.n):encendidas[j]}))
 for(const b of balcones)balcon(k,{...b,kind:b.kind},r)
 for(const b of curvos)curvo(k,b)
 for(const b of miradores)mirador(k,b,r,r()<.45)
 for(const t of spec.pipes||[])bajante(k,at(t),height,bajo)
 detalles(k,m,vida,r)
 const marco={punto:a.point,mitad,bajo,height,length,level,tienda:m.tienda,fondo:Math.max(.5,...vuelos.map(v=>v[4]))+.14}
 return {geometrias:k.geometrias(),triangulos:k.triangulos,marco,huecos,balcones,curvos,miradores,
   get huella(){return huella(m,random(semilla+7),height)}}
}
export {medidas}
const hondo=h=>h.n?.17:.19

// Zócalo de sillares: cada pieza con su canto, su tono y su pequeño resalto.
function basamento(k,{spec,zocalo,mitad,huecos,r,cal,bajo}){
 const [c,,name]=spec.dado,recercos=huecos.filter(h=>h.b<zocalo).map(h=>({l:h.l-.16,r:h.r+.16,b:h.b-.1,t:h.t+.16}))
 const libres=(q,min)=>{for(const h of recercos)q=q.flatMap(([l,t,b,y])=>{
   if(t<=h.l||l>=h.r||y<=h.b||b>=h.t)return [[l,t,b,y]]
   return [[l,Math.min(t,h.l),b,y],[Math.max(l,h.r),t,b,y],[Math.max(l,h.l),Math.min(t,h.r),h.t,y]]
 }).filter(([l,t,b,y])=>t-l>min&&y-b>.05);return q}
 if(!name||!k.fino)for(const [l,t,b,y] of libres([[-mitad,mitad,bajo,zocalo]],.03))k.caja(PIEDRA,{u:(l+t)/2,y:b,w:t-l,h:y-b,v1:.034,b:.008,o:{c}})
 else{
   const filas=Math.max(2,Math.round((zocalo+.1)/.37)),alto=(zocalo+.1)/filas
   for(let f=-1;f<filas;f++){
     const y=-.1+f*alto,cortes=[]
     for(let u=-mitad-(f&1?.36:.05)-r()*.08;u<mitad;u+=.62+r()*.24)cortes.push(u)
     cortes.push(mitad+1)
     for(let j=1;j<cortes.length;j++){
       const o={c:mezcla(c,.86+r()*.26,r()*.05)},v=.022+r()*.011
       for(const [l,t,b,q] of libres([[Math.max(-mitad,cortes[j-1]),Math.min(mitad,cortes[j]),y,y+alto]],.09))
         k.caja(PIEDRA,{u:(l+t)/2,y:b+.006,w:t-l-.012,h:q-b-.012,v1:v,b:.009,o})
     }
   }
 }
 for(const [l,t] of libres([[-mitad,mitad,zocalo-.02,zocalo+.08]],.03))
   k.moldura(PIEDRA,l,t,[[0,zocalo-.01],[.046,zocalo-.01],[.052,zocalo+.035],[.022,zocalo+.07],[0,zocalo+.075]],{c:cal})
}

function hueco(k,h,{cal,r,balcon,vida,spec,encendida}){
 const {l,r:d,b,t,x,w,h:alto,name,n,metal,paint,puerta}=h,v=-hondo(h)
 const borde=n?spec.frame??(vida.recerco&&cal):cal
 if(borde){
   const g=n?.098:.13,sale=n?.034:.05,o={c:borde}
   for(const s of [-1,1])k.caja(PIEDRA,{u:x+s*(w/2+g/2),y:b,w:g,h:alto,v1:sale,b:.012,o})
   k.caja(PIEDRA,{u:x,y:t,w:w+2*g+(n?0:.03),h:g,v1:sale+(n?0:.012),b:.012,o})
 }
 if(!n&&puerta)k.caja(PIEDRA,{u:x,y:b-.13,w:w+.2,h:.13,v0:v,v1:.1,b:.014,o:{c:'#b9b2a4'}})
 else if(!puerta||!balcon)k.caja(PIEDRA,{u:x,y:b-.055,w:w+.17,h:.055,v0:v,v1:.1,b:.01,o:{c:borde||cal}})
 // La habitación: paredes en penumbra detrás del cristal.
 const ciego=name==='persiana'||name==='mallorquina'||tipos[name]?.baja>=.99
 if(!ciego&&k.fino){
   const f=v-(n?1.3:1.1),o={c:encendida?'#8a7a66':'#4b4843',de:encendida?'encendido':'yeso',a:.2},q=ps=>k.cara(VARIO,ps,o)
   q([[l-.2,b,f],[d+.2,b,f],[d+.2,t+.1,f],[l-.2,t+.1,f]])
   q([[l-.02,b,f],[l-.02,b,v-.05],[l-.02,t,v-.05],[l-.02,t,f]]);q([[d+.02,b,v-.05],[d+.02,b,f],[d+.02,t,f],[d+.02,t,v-.05]])
   k.cara(VARIO,[[l,b+.01,v-.05],[d,b+.01,v-.05],[d,b+.01,f],[l,b+.01,f]],{...o,c:'#4a3b2e'})
 }else if(!ciego)k.cara(VARIO,[[l,b,v-.12],[d,b,v-.12],[d,t,v-.12],[l,t,v-.12]],{c:encendida?'#8a7a66':'#3f3d3a',de:encendida?'encendido':'yeso',a:.3})
 const q={x,w,b,h:alto,v,name,paint,puerta,r,encendida,...!n&&puerta?{cortina:false}:{}}
 if(name==='portal'||name==='arco')portal(k,q)
 else if(name==='persiana'){
   enrollable(k,x,w-.05,t-.01,v+.05,alto-.03,paint,r,VARIO,.075)
   for(const s of [-1,1])k.caja(VARIO,{u:x+s*(w/2-.02),y:b,w:.045,h:alto,v0:v,v1:v+.09,o:{c:'#77736b',de:'zinc'}})
 }else if(name==='mallorquina')mallorquina(k,{...q,v:v+.09})
 else if(metal&&puerta)cancela(k,h,v,r)
 else{
   ventana(k,q)
   if(metal)reja(k,h)
   if(tipos[name]?.estera)alicantina(k,h,balcon,r)
 }
}

function bajante(k,u,height,bajo){
 const v=.082,o={c:'#8d877c',de:'zinc',lados:8},fin=bajo>1?bajo+.06:.05
 k.tubo(VARIO,[[u,height-.1,.2],[u,height-.25,.19],[u,height-.42,v],[u,Math.max(fin,2.1),v]],.045,o)
 // El último tramo es de fundición, como suele protegerse en la acera.
 if(bajo<1)k.tubo(VARIO,[[u,2.14,v],[u,.12,v],[u,.05,v+.07]],.054,{...o,c:'#6b6963',de:'hierro'})
 if(!k.fino)return
 for(let y=Math.max(.8,fin+.5);y<height-.6;y+=1.35)k.caja(VARIO,{u,y,w:.13,h:.022,v1:v+.05,o:{c:'#6d6a63',de:'zinc'}})
}

// Lo que se acumula en cualquier fachada con años. Todo estimado, y solo donde
// queda pared libre: nada tapa un hueco, un balcón ni un rótulo.
function detalles(k,m,vida,r){
 const {a:{at,level,levels},mitad,huecos,vuelos,bajo,tienda}=m
 const libre=(u,w,y,h)=>Math.abs(u)+w/2<mitad-.12&&!huecos.some(q=>u+w/2>q.l-.16&&u-w/2<q.r+.16&&y+h>q.b-.1&&y<q.t+.12)&&
   !vuelos.some(([l,d,b,t])=>u+w/2>l-.1&&u-w/2<d+.1&&y+h>b-.1&&y<t+1.05)
 const y=Math.max(m.zocaloCable??0,level)+.16,sin=k.fino
 // Los cables corren sobre la imposta y se cortan en cada vuelo.
 if(vida.cables!==false&&sin){
   const cortes=vuelos.filter(([,,b,t])=>y>b-.05&&y<t+.05).map(([l,d])=>[l-.04,d+.04])
   let tramos=[[-mitad,mitad]]
   for(const [l,d] of [...cortes,...huecos.filter(h=>y>h.b-.1&&y<h.t+.1).map(h=>[h.l-.1,h.r+.1])])tramos=tramos.flatMap(([a,b])=>d<=a||l>=b?[[a,b]]:[[a,l],[d,b]]).filter(([a,b])=>b-a>.5)
   for(const [l,d] of tramos)for(const [dy,ra,c] of [[0,.012,cable],[.028,.008,'#4a4845']]){
     const n=Math.max(3,Math.round((d-l)/.4)),p=[]
     for(let j=0;j<=n;j++)p.push([l+(d-l)*j/n,y+dy-.016*Math.abs(Math.sin(j/n*Math.PI*n/4)),.03+ra])
     k.tubo(VARIO,p,ra,{lados:4,c,de:'goma'})
   }
 }
 if(vida.contador){
   const u=at(vida.contador)
   k.caja(VARIO,{u,y:.62,w:.36,h:.52,v1:.05,b:.006,o:{c:'#a9a79f',de:'zinc'}})
   k.caja(VARIO,{u,y:.65,w:.3,h:.46,v0:.05,v1:.058,b:.004,o:{c:'#b9b7ae',de:'zinc'}})
 }
 // Portero automático junto a cada portal de calle.
 for(const h of huecos)if(!h.n&&h.puerta&&h.w<2.2&&(h.metal||h.name==='portal'||h.name==='arco')){
   const u=h.r+.27<mitad?h.r+.23:h.l-.23
   k.caja(VARIO,{u,y:h.b+1.3,w:.11,h:.2,v0:.02,v1:.05,b:.005,o:{c:'#c3bfb4',de:'zinc'}})
   if(sin)for(let j=0;j<3;j++)k.caja(VARIO,{u:u+.02,y:h.b+1.34+j*.05,w:.03,h:.018,v0:.05,v1:.056,o:{c:'#3b3a37',de:'plastico'}})
 }
 const sitios=vida.clima?[vida.clima]:[]
 if(!vida.clima&&vida.clima!==false&&r()<.55)for(let j=0;j<24&&!sitios.length;j++){
   const n=1+Math.floor(r()*(levels-1)),t=.12+r()*.76
   if(levels>1&&libre(at(t),1.1,n*level+.35,1))sitios.push([t,n])
 }
 for(const [t,n] of sitios)clima(k,at(t),n*level+.72)
}
function clima(k,u,y){
 const v=.4,o={c:'#dedbd1',de:'plastico'}
 k.caja(VARIO,{u,y,w:.8,h:.56,v0:.11,v1:v,b:.018,o,fondo:true})
 k.cara(VARIO,[[u-.29,y+.11,v+.002],[u+.05,y+.11,v+.002],[u+.05,y+.45,v+.002],[u-.29,y+.45,v+.002]],{c:'#3a3a38',de:'plastico'})
 for(const s of [-1,1])k.tubo(VARIO,[[u+s*.27,y-.02,.38],[u+s*.27,y-.33,.02]],.012,{c:'#8d8a83',de:'zinc'})
 if(!k.fino)return
 for(let j=0;j<7;j++)k.tubo(VARIO,aro(u-.12,y+.28,v+.006,.03+j*.03,.03+j*.03,14),.0035,{lados:3,c:'#8f8c85',de:'plastico',cerrado:true})
 for(const s of [-1,1])k.caja(VARIO,{u:u+s*.27,y:y-.035,w:.035,h:.035,v1:.42,o:{c:'#8d8a83',de:'zinc'}})
 k.tubo(VARIO,[[u+.4,y+.14,.24],[u+.47,y+.13,.2],[u+.47,y+.3,.05],[u+.47,y+.62,.04]],.018,{c:'#e4e0d3',de:'goma'})
}

// Un mapa pequeño del muro: luz ambiente (R), churretes y polvo (G) y
// humedad del arranque (B). Sale de dónde están los vuelos, no del azar.
export const HUELLA=[40,64]
function huella({a:{level},mitad,bajo,huecos,vuelos,luz},r,height){
 const [W,H]=HUELLA,px=new Uint8Array(W*H*4),marcas=[]
 for(const [l,d,b,,v] of vuelos.slice(0,-1))for(const u of [l+.03,d-.03,l+.3,d-.35])marcas.push([u,b,.5+r()*.9,.03+r()*.04,v>.2?.75:.4])
 for(const h of huecos)if(h.n)for(const u of [h.l-.04,h.r+.04])marcas.push([u,h.b,.5+r()*.8,.035,.55])
 for(let j=0;j<16;j++)marcas.push([-mitad+r()*2*mitad,height-.34,.3+r()*1.3,.03+r()*.05,.2+r()*.35])
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
   const u=-mitad+(i+.5)/W*2*mitad,y=bajo+(j+.5)/H*(height-bajo),q=(j*W+i)*4
   let s=0
   for(const [cu,cy,largo,ancho,f] of marcas){
     const d=cy-y
     if(d>=0&&d<=largo)s=Math.max(s,f*(1-d/largo)*Math.exp(-(((u-cu)/(ancho*(1+d*.5)))**2)))
   }
   px[q]=255*luz(u,y,.002,0,0,1);px[q+1]=255*Math.min(1,s);px[q+2]=bajo<1?255*Math.max(0,1-Math.max(0,y)/.7):0;px[q+3]=255
 }
 return px
}
