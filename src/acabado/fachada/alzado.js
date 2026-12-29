import {axes,opening,rows} from '../../parcelasA/relieve.js'
import {random} from '../../geo.js'
import {Taller,luzAmbiente,mezcla,multiplica,pano,aro,LAMAS,LIBRETE} from './piezas.js'
import {MADERA,PIEDRA,REVOCO,LADRILLO,VARIO,ventana,mallorquina,alicantina,portal,cancela,reja,enrollable,hojaLisa,tipos} from './carpinteria.js'
import {balcon,curvo,mirador,alero,liso} from './vuelos.js'
import {heredado} from './heredado.js'
import {anadidos,fondoDe,sobreDe,solana} from './anadidos.js'
import {pies,ladoDe} from './pies.js'
import {remate,onda,arcada,ceja,hastial,sueltas,logia} from './remates.js'

// Levanta en volumen el mismo registro medido que hoy se pinta como láminas:
// huecos, zócalo, impostas, balcones, miradores, bajantes y alero. Lo que no
// está en el registro (molduras finas, cables, aparatos) es estimado.
const cable='#2b2a29',blanco='#fff7e7',acero='#282b2d',entre=(n,a=1,b=Infinity)=>n>=a&&n<=b
// Elementos del registro que este constructor no sabe hacer. `shelter` y
// `porticoSide` son porches abiertos: ahí no hay muro. Los de la última línea
// son paredes enteras con su propio perfil: cuerpos que avanzan, porche en
// esquina, dos hastiales, tapia con celosía, marquesina sobre postes.
const ajenos=['storefront','colonnade','recesses','magna','wrap','drum','hall','lunas','continuation','rake','twin','vegas','curvedTerrace','classroom','stack','shelter','porticoSide',
 'bays','cornerPorch','twinGable','screenWall','raconet','flatPatio']
export const apta=(spec,a)=>a.length>.12&&!ajenos.some(k=>spec[k])
// Aparejos que dibuja el sombreador, por el nombre que llevan en el registro.
const aparejos={ladrillo:0,sillar:1,travertino:2,azulejo:3,cuadro:3,laja:6,piedra:4,mamposteria:4,alicatado:5,flor:5}
const hondo=h=>h.n?.17:.19

// Encuentro con la fachada de al lado: cuánto se alarga cada vuelo para
// cerrar la esquina a inglete. Solo en esquinas hacia fuera.
function ingletes(block,i,vecinas){
 const {p,fronts}=block,n=p.length,q=Number(i),A=p[q],B=p[(q+1)%n],side=fronts?.[q]?.side??-1
 const u=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[0]-a[0])/L,(b[1]-a[1])/L]}
 const e=u(A,B),normal=[-e[1]*side,e[0]*side],punta=(o,otro,j)=>{
   const w=u(o,otro),s=w[0]*normal[0]+w[1]*normal[1],c=w[0]*e[0]+w[1]*e[1]
   if(s>-.12||!vecinas.has((j+n)%n))return 0
   const giro=Math.atan2(-s,o===A?-c:c)
   return Math.min(1.25,Math.tan(giro/2))
 }
 const enA=punta(A,p[(q+n-1)%n],q-1),enB=punta(B,p[(q+2)%n],q+1)
 return side<0?[enB,enA]:[enA,enB]
}
function medidas(block,i,spec,{vecinas=new Set(),desde=0,calles}={}){
 const a=axes(block,i),{length,level,levels,height,at}=a,shop=block.fronts?.[i],mitad=length/2
 // Un hueco de bajo que cae sobre un local sobra: ahí manda el dibujo del local.
 const suelo=(spec.ground||[]).filter(([t,w])=>!shop?.stores?.some(s=>t*length+w/2>s.left+.1&&t*length-w/2<s.right-.1))
 const tienda=!spec.ground&&!!shop
 const cuesta=pies[ladoDe(block,i)];let bajo=tienda?level:block.overhang?0:cuesta?-cuesta/10:Math.max(-.75,(block.foot??block.base-3)-a.bottom)
 // En cuesta el muro sigue hasta el cimiento, como en el dibujo de siempre.
 const pie=tienda||block.overhang?bajo:Math.min(bajo,(block.foot??block.base-3)-a.bottom)
 // En el campo, un muro que baja por la ladera va sin faja ni salpicadura: lo cubrirían entero.
 const limpio=bajo<-.75&&!!calles?.some(c=>c.suelo?.campo)
 const huecos=[],vuelos=[],logias=[]
 for(let n=0;n<levels;n++)for(const slot of n?rows(spec,n):suelo){
   const o=opening(slot,a,n,spec)
   if(o.w<.12||o.h<.12||o.name==='luneta')continue
   huecos.push({...o,n,l:Math.max(-mitad+.02,o.x-o.w/2),r:Math.min(mitad-.02,o.x+o.w/2),b:o.y,t:o.y+o.h,puerta:o.sill<.32,hojas:slot[7]})
 }
 // En la ladera cada hueco del bajo sigue su terreno: el muro empieza por debajo del
 // más hondo, para que el relleno del cimiento no lo tape.
 if(!tienda&&!block.overhang)bajo=Math.max(pie,Math.min(bajo,...huecos.filter(h=>!h.n).map(h=>h.b-.1)))
 for(const g of spec.loggias||[])for(let n=g.from??1;n<=(g.to??levels-1);n++){
   if(tienda&&!n)continue
   const y=n*level,x=at(g.t),fin=n===levels-1?height:y+level,l=Math.max(-mitad+.03,x-g.w/2),r=Math.min(mitad-.03,x+g.w/2)
   logias.push({...g,n,y,x:(l+r)/2,w:r-l,l,r,b:g.walkIn&&!n?bajo:y+(g.wall??.13),t:fin-(g.soffit??.195),trim:spec.trim??blanco,recerco:n?spec.frame:spec.surround,casa:levels<3})
 }
 // Dos terrazas que se juntan en la esquina: el hueco del fondo se aparta de
 // la otra para que las persianas no se crucen.
 const esq=ingletes(block,i,vecinas),N=block.p.length,lados=(block.fronts?.[i]?.side??-1)<0?[1,-1]:[-1,1]
 for(const g of logias)[0,1].forEach(j=>{
   const otra=block.elevations?.[(Number(i)+lados[j]+N)%N]?.loggias,cerca=j?mitad-g.r:g.l+mitad
   if(esq[j]>.2&&otra&&cerca<g.d)g['corta'+j]=Math.min(g.w*.42,Math.max(...otra.map(q=>q.d))-cerca+.12)
 })
 const balcones=[],curvos=[],miradores=[],h=(spec.guard??.96)+.04,losa=spec.slab??spec.trim??blanco
 for(let n=tienda?1:0;n<levels;n++){
   const y=n*level
   for(const [t,w,d,kind='barras',c=acero,lo,hi,plantas,alza=0] of spec.rails||[])if(entre(n,lo,hi))balcones.push({x:at(t),w:Math.min(w,2*mitad+.3),d:d+.036,y:y+alza,kind,c,n,h,losa,plantas})
   for(const [t,w,d,curve,kind,lo,hi,c=acero] of spec.bows||[])if(entre(n,lo,hi))curvos.push({x:at(t),w,d,curve,kind,c,y,n,losa,level})
   for(const [t,w,d,c=spec.trim??blanco,lo,hi,kind,span,border] of spec.boxes||[])if(entre(n,lo,hi))miradores.push({x:at(t),w,d,c,y,n,level,kind,span,border,trim:spec.trim??blanco})
   // Losa corrida que dobla la esquina: un tramo en cada fachada.
   for(const [lado,g] of [['a',spec.cornerSlab],['b',spec.losaVecina]])if(g&&n>=(g.first??1)){
     const w=g.size[lado==='a'?1:0],d=g.depth[lado==='a'?1:0],o=g.depth[lado==='a'?0:1],abre=lado==='a'?'d':'i',s=abre==='d'?1:-1
     balcones.push({x:s*(mitad-w/2+o/2),w:w+o,d,y,kind:g.guard??'barras',c:g.rail??acero,n,h:.95,losa:g.colour??losa,abre})
   }
 }
 for(const b of [...balcones,...curvos])vuelos.push([b.x-b.w/2,b.x+b.w/2,b.y-.13,b.y+(b.kind==='peto'||b.kind==='ladrillo'?.7:b.kind==='oriel'?level-.1:.04),b.d])
 for(const b of miradores)vuelos.push([b.x-b.w/2,b.x+b.w/2,b.y-.09,b.y+level-.09,b.d])
 for(const [t,w,y,h,d] of spec.ledges||[])if(d>.2)vuelos.push([at(t)-w/2,at(t)+w/2,y,y+h,d])
 for(const [t,w,d,,lo,hi] of spec.shades||[])for(let n=0;n<levels;n++)if(entre(n,lo,hi)&&!(tienda&&!n))vuelos.push([at(t)-w/2,at(t)+w/2,n*level+level-.26-d*.38,n*level+level-.26,d])
 // Cuánto hay que apartar de lo antiguo por delante, por arriba y por detrás.
 const fondo=Math.max(.5,...vuelos.map(v=>v[4]),(spec.fins?.[5]??0),...(spec.panels||[]).map(q=>q[4]+.24),...(spec.ledges||[]).map(q=>q[4]),...(spec.crosses||[]).map(q=>q[5]??.106),...(spec.brackets||[]).map(q=>q[2]),fondoDe(spec))+.14
 let arriba=.045,atras=.03
 const sube=(h,d)=>{arriba=Math.max(arriba,h);atras=Math.max(atras,d)}
 if(spec.cap)sube((spec.cap[2]??.78)+.62,.45)
 if(sobreDe(spec))sube(sobreDe(spec),.1)
 if(spec.wave)sube(1.2,.3)
 if(spec.arcadeCap)sube(spec.arcadeCap[1]+.3,.4)
 if(spec.terrace)sube(1.15,.1)
 if(spec.roofFrame)sube(spec.roofFrame[2]+.2,spec.roofFrame[3]+.2)
 if(spec.gable)sube(spec.gable[0]+.4,spec.gable[1]+.2)
 if(spec.teja&&!spec.plain)sube(.3,.45)
 for(const q of spec.crosses||[])if(q[2]+q[3]>height)sube(q[2]+q[3]-height+.1,.2)
 for(const q of spec.ledges||[])if(q[2]+q[3]>height)sube(q[2]+q[3]-height+.1,.4)
 vuelos.push([-mitad-.3,mitad+.3,height-.17,height+.2,(spec.plain?.1:(spec.eave??.23)+.08)])
 return {a,mitad,bajo,pie,limpio,volado:!!block.overhang,huecos,logias,balcones,curvos,miradores,vuelos,tienda,desde,fondo,arriba,atras,falso:spec.screen,esq}
}
export function semillaDe(block,i){return Math.round(Math.abs(block.p[i][0]*71+block.p[i][1]*13))}
// La pizarra se apunta con el color de su lámina antigua, que era casi negra:
// sin la lámina hay que oscurecerla aquí.
// Las fincas nuevas guardan la mampostería aclarada (`luz`, en parcelasC/casco/fachada.js)
// porque su lámina antigua era marrón. Aquí no hay lámina: se vuelve al color de la piedra.
export const cruda=(name,c)=>{
 if(name!=='mamposteria'||!/^#[0-9a-f]{6}$/i.test(c??''))return c
 const v=[1,3,5].map(i=>(parseInt(c.slice(i,i+2),16)-178.5)/.3)
 return Math.min(...v)<0?c:'#'+v.map(x=>Math.round(Math.min(255,x)).toString(16).padStart(2,'0')).join('')
}
const conPiedra=spec=>({...spec,
 ...spec.dado&&{dado:[cruda(spec.dado[2],spec.dado[0]),...spec.dado.slice(1)]},
 ...spec.strips&&{strips:spec.strips.map(([t,w,c,name,...q])=>[t,w,cruda(name,c),name,...q])},
 ...spec.patches&&{patches:spec.patches.map(([t,w,y,h,c,name,...q])=>[t,w,y,h,cruda(name,c),name,...q])},
 ...spec.finish==='mamposteria'&&{piedra:cruda(spec.finish,spec.tone)}})
// Con la mampostería pasa al revés: se apuntó clara porque su lámina ya era parda.
const parda=c=>'#'+[[1,.8],[3,.7],[5,.58]].map(([i,k])=>Math.round(parseInt(c.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('')
// En los chalets ya la ha devuelto `conPiedra` a su color: no se oscurece otra vez.
const tinte=chalet=>(name,c)=>name==='pizarra'?mezcla(c,.3):!chalet&&name==='mamposteria'&&c[6]?parda(c):c
// Huecos que no son una ventana: chapa, celosías, tablas o vidrio mateado. Salían
// como ventana de cristal con su persiana detrás, porque nadie los nombraba.
const chapas=['chapaVertical','chapa','galon'],calados=['celosia','calado','rombos','tijera','reja','forja','rejilla'],tablas={portada:'#7a5638',gozne:'#5f4632',crema:'#ece6d6'}
const aplica=name=>({m:LADRILLO,de:[0,aparejos[name]/10],...liso})

// Todo de una vez. En el juego se usa por pasos, para repartirlo entre cuadros.
export function alzado(block,i,spec,vida={},fino=true,m=medidas(block,i,spec)){
 const pasos=porPasos(block,i,spec,vida,fino,m)
 let q=pasos.next()
 while(!q.done)q=pasos.next()
 return q.value
}
export function* porPasos(block,i,spec,vida={},fino=true,m=medidas(block,i,spec)){
 if(vida.chalet)spec=conPiedra(spec)
 const teñido=tinte(vida.chalet)
 const {a,mitad,bajo,pie,huecos,logias,balcones,curvos,miradores,vuelos,esq}=m,{length,level,levels,height,at}=a
 const semilla=semillaDe(block,i),r=random(semilla),hoja=vida.hoja
 // Algunos registros aclaran la piedra y el ladrillo para su lámina: aquí va el color de verdad.
 const real=c=>spec.reales?.[c]??c
 const zocalo=spec.dado?.[1]??0,cal=spec.trim??blanco,tono=real(spec.tone??'#e8dcc4')
 const luz=m.luz??=luzAmbiente([...huecos,...logias],vuelos),k=new Taller(a.point,luz,fino,vida.funde)
 const pared=spec.finish in aparejos?aplica(spec.finish):{m:REVOCO,de:[0,0]}
 // La mampostería vista es más oscura que el color que se apuntó para el muro.
 if(spec.finish==='mamposteria')pared.c=spec.piedra&&spec.piedra!==spec.tone?spec.piedra:mezcla(tono,spec.reales?.[spec.tone]?.95:.72)
 // Lo mismo con el alicatado de cuadros: su lámina oscurecía el tono.
 if(spec.finish==='cuadro')pared.c=mezcla(tono,.7)
 // Y con el ladrillo. En el móvil la casa cambia de versión a la vista, y la pared pasaba
 // de rojo a rosado.
 const cocido=(name,c)=>vida.funde&&name==='ladrillo'?multiplica(c,'#dbc7b3'):c
 if(spec.finish==='ladrillo'&&!spec.reales?.[spec.tone])pared.c=cocido('ladrillo',tono)
 const bandas=(spec.strips||[]).map(([t,w,c,name,lo=1,hi=levels])=>({l:at(t)-w/2,r:at(t)+w/2,b:level*lo,t:Math.min(height,level*hi),c:cocido(name,teñido(name,c)),...name in aparejos?aplica(name):{m:REVOCO,de:[0,0]}}))
 // Fajas corridas a la altura de cada forjado.
 if(spec.courses){
   const [c,v,w=.671,second=.248,lo=1,hi=levels]=spec.courses
   for(let j=lo;j<=hi;j++)for(const [y,h] of [[j*level-w,w],...j<hi&&second?[[j*level+v,second]]:[]])bandas.push({l:-mitad,r:mitad,b:y,t:Math.min(height,y+h),c,m:REVOCO,de:[0,0]})
 }
 // Dónde cae cada punto del muro en la lámina de huellas; sin sitio, ninguna.
 // Al compilar no se sabe qué sitio tendrá: `sobre` apunta la proporción (hechas.js).
 const sobre=hoja?.sobre??((s,t)=>[hoja.u+hoja.du*s,hoja.v+hoja.dv*t])
 const marca=hoja?([u,y])=>sobre(Math.min(1,Math.max(0,(u+mitad)/length)),Math.min(1,Math.max(0,(y-bajo)/(height-bajo)))):()=>[-1,-1]
 // Muro: rejilla con los cantos de cada hueco, y las jambas hacia dentro.
 const agujeros=[...huecos,...logias],corta=(vs,lo,hi)=>[...new Set(vs.map(v=>+Math.max(lo,Math.min(hi,v)).toFixed(4)))].sort((x,y)=>x-y)
 // Un trozo que sigue igual en la fila de encima crece con ella en vez de repetirse.
 const abiertos=new Map(),pon=q=>k.cara(q.m,q.p,{c:q.c,de:q.de,uv:q.p.map(marca),a:1})
 const ys=corta([bajo,zocalo,height,...[...agujeros,...bandas].flatMap(h=>[h.b,h.t])],bajo,height)
 for(let j=1;j<ys.length;j++){
   const y=(ys[j]+ys[j-1])/2,tocan=[...agujeros,...bandas].filter(h=>y>h.b&&y<h.t)
   const us=corta([-mitad,mitad,...tocan.flatMap(h=>[h.l,h.r])],-mitad,mitad)
   for(let q=1;q<us.length;q++){
     const x=(us[q]+us[q-1])/2
     if(agujeros.some(h=>x>h.l&&x<h.r&&y>h.b&&y<h.t))continue
     const p=[[us[q-1],ys[j-1],0],[us[q],ys[j-1],0],[us[q],ys[j],0],[us[q-1],ys[j],0]]
     const s=bandas.find(s=>x>s.l&&x<s.r&&y>s.b&&y<s.t)??pared,c=s.c??(y<zocalo&&spec.dado?.[2]?'#8f897d':tono)
     const clave=us[q-1]+'/'+us[q],antes=abiertos.get(clave)
     if(antes&&antes.p[2][1]===ys[j-1]&&antes.m===s.m&&antes.c===c&&antes.de+''===s.de+''){antes.p[2][1]=antes.p[3][1]=ys[j];continue}
     if(antes)pon(antes)
     abiertos.set(clave,{m:s.m,p,c,de:s.de})
   }
 }
 abiertos.forEach(pon)
 if(pie<bajo-.05)pon({...pared,c:zocalo&&spec.dado?.[2]?'#8f897d':pared.c??tono,p:[[-mitad,pie,0],[mitad,pie,0],[mitad,bajo,0],[-mitad,bajo,0]]})
 for(const h of huecos)if(h.name==='arco')enjutas(k,h,{...pared,c:h.b<zocalo&&h.t<=zocalo?spec.dado?.[2]?'#8f897d':tono:tono,uv:(u,y)=>marca([u,y])},cal)
 for(const h of huecos){
   const d=-hondo(h)-.05,o={c:h.n||!vida.recerco?spec.frame&&h.n?spec.frame:pared.m===REVOCO?tono:cal:cal,de:[0,0],...liso}
   const w=ps=>k.cara(REVOCO,ps,o)
   w([[h.l,h.b,0],[h.l,h.b,d],[h.l,h.t,d],[h.l,h.t,0]]);w([[h.r,h.b,d],[h.r,h.b,0],[h.r,h.t,0],[h.r,h.t,d]])
   w([[h.l,h.t,d],[h.r,h.t,d],[h.r,h.t,0],[h.l,h.t,0]])
   if(fino)w([[h.l,h.b,0],[h.r,h.b,0],[h.r,h.b,d],[h.l,h.b,d]])
 }
 yield
 if(zocalo)basamento(k,{spec,piedra:vida.piedra,zocalo,mitad,huecos,r,cal,bajo:pie,esq,teñido})
 // Sin zócalo medido, casi todas llevan una faja de mortero en el arranque.
 // Si el terreno baja a lo largo de la casa no hay faja: saldría alta y partida.
 else if(bajo<.3&&!m.limpio&&!m.volado&&spec.ground&&pared.m===REVOCO&&r()<.72){
   const c=mezcla(tono,.7),h=.2+r()*.22
   if(!huecos.some(g=>!g.n&&g.b<(g.puerta?-.3:h)))rodapie(k,{mitad,huecos,logias,bajo:pie,c,h})
 }
 // Aplacados y franjas del registro, partidos donde hay hueco.
 for(const [t,w,y,h,claro,name] of spec.patches||[]){
   const c=spec.reales?.[claro]??(name==='mamposteria'?teñido(name,claro):claro)
   if(m.tienda&&y+h<level)continue
   // Un vuelo repite a veces la faja de los bajos de su casa, una planta más arriba.
   if(m.volado&&w>2*mitad+.4)continue
   let trozos=[[Math.max(-mitad,at(t)-w/2),Math.min(mitad,at(t)+w/2),y,y+h]]
   for(const q of agujeros)trozos=trozos.flatMap(z=>{
     const [l,d,b,e]=z;if(d<=q.l||l>=q.r||e<=q.b||b>=q.t)return [z]
     const i=Math.max(l,q.l),j=Math.min(d,q.r);return [[l,q.l,b,e],[q.r,d,b,e],[i,j,b,q.b],[i,j,q.t,e]]
   }).filter(([l,d,b,e])=>d-l>.04&&e-b>.04)
   const {m:mat,...de}=name in aparejos?aplica(name):{m:PIEDRA}
   for(const [l,d,y,e] of trozos){
     const h=e-y
     // Chapa ondulada: los nervios los pone el sombreador, como en las persianas.
     if(name==='chapaVertical'){
       const paso=Math.max(.24,2*mitad/300),n=x=>(x+mitad)/paso
       k.cara(VARIO,[[l,y,.045],[d,y,.045],[d,y+h,.045],[l,y+h,.045]],{c,de:'lacado',uv:[[LAMAS,n(l)],[LAMAS,n(d)],[LAMAS,n(d)],[LAMAS,n(l)]]})
       continue
     }
     k.caja(mat,{u:(l+d)/2,y,w:d-l,h,v1:.04,b:mat===PIEDRA?.01:0,o:{c:name==='calado'?mezcla(c,.72):c,...de}})
     if(name==='calado')pano(k,[l,y+.02,.07],[d,y+.02,.07],h-.04,'calado',c)
   }
 }
 // Impostas en cada forjado y cornisa de coronación, con perfil de verdad.
 if(spec.belt)for(let n=1;n<levels;n++){
   const y=n*level-.06
   if(y<bajo-.1||Math.abs(y-zocalo)<.25&&zocalo>y)continue
   k.moldura(PIEDRA,-mitad,mitad,[[0,y],[.026,y+.006],[.03,y+.05],[.052,y+.075],[.055,y+.125],[.012,y+.16],[0,y+.165]],{c:mezcla(spec.belt,1.06)},esq)
 }
 if(!spec.plain){
   const e=spec.eave??.23
   if(e>.12)k.moldura(PIEDRA,-mitad,mitad,[[0,height-.36],[.028,height-.35],[.03,height-.27],[.075,height-.235],[.085,height-.175],[e*.65,height-.12],[e*.72,height-.05],[e*.72,height-.02]],{c:cal},esq)
   if(spec.teja)alero(k,mitad,height,e+.08,r,esq)
   else k.moldura(PIEDRA,-mitad,mitad,[[0,height-.07],[e+.008,height-.07],[e+.02,height-.055],[e+.02,height+.005],[e+.008,height+.017],[-.12,height+.02]],{c:cal},esq)
   for(let j=0;j<(spec.dentils??0);j++)k.caja(PIEDRA,{u:at((j+.5)/spec.dentils),y:height-.4,w:.145,h:.215,v1:.2,b:.012,o:{c:cal},sin:'t'})
 }else k.moldura(PIEDRA,-mitad,mitad,[[0,height-.05],[.03,height-.05],[.035,height+.012],[-.1,height+.02]],{c:mezcla(spec.trim??tono,.94)},esq)
 for(const t of spec.piers||[]){
   k.caja(REVOCO,{u:at(t),y:bajo,w:.186,h:height-bajo-.1,v1:.1,b:.01,o:{c:cal,...liso},sin:'at'})
   for(let n=1;n<=levels;n++)if(n*level-.35>bajo)k.caja(PIEDRA,{u:at(t),y:n*level-.35,w:.31,h:.16,v1:.2,b:.014,o:{c:cal}})
 }
 yield
 const encendidas=huecos.map(()=>r()<.38)
 for(const [j,h] of huecos.entries()){
   if(spec.brow&&h.n)ceja(k,h,spec.brow)
   if(spec.eyes&&h.n&&h.sill<.5)medallon(k,h.x,h.n*level+level-.36,cal)
   hueco(k,h,{cal,r,mitad,balcon:balcones.find(b=>b.n===h.n&&Math.abs(b.x-h.x)<b.w/2),vida,spec,encendida:Array.isArray(vida.encendidas)?vida.encendidas.includes(h.n):encendidas[j]})
   if(j%3===2)yield
 }
 for(const g of logias){logia(k,g,r,r()<.38);yield}
 for(const b of balcones)balcon(k,b,r)
 yield
 for(const b of curvos)curvo(k,b)
 for(const b of miradores){(b.kind==='solana'?solana:mirador)(k,b,r,r()<.45);yield}
 if(spec.wave)onda(k,{mitad,height,tono,trim:cal})
 if(spec.arcadeCap)arcada(k,{spec:spec.arcadeCap,mitad,height})
 if(spec.cap)remate(k,{cap:spec.cap,mitad,height,trim:cal,esq})
 if(spec.gable)hastial(k,{spec:spec.gable,mitad,height})
 sueltas(k,spec,m,r)
 anadidos(k,spec,m,r)
 yield
 heredado(k,spec,m)
 yield
 // Pilares de obra que sostienen un balcón: [sitio, grueso, separación del muro, alto].
 for(const [t,w,d,h] of spec.postes||[])k.caja(REVOCO,{u:at(t),y:pie,w,h:h-pie,v0:d-w/2,v1:d+w/2,o:{c:cal,...liso},fondo:true})
 for(const t of spec.pipes||[])bajante(k,at(t),height,bajo)
 detalles(k,m,vida,r,spec)
 const marco={punto:a.point,mitad,bajo,height,length,level,tienda:m.tienda,fondo:m.fondo,arriba:m.arriba,atras:m.atras,falso:m.falso}
 return {geometrias:k.geometrias(),triangulos:k.triangulos,marco,huecos,logias,balcones,curvos,miradores,
   huella(w,h){return huella(m,random(semilla+7),height,spec,w,h)}}
}
export {medidas}
function medallon(k,u,y,c){
 const p=(j,ra,v)=>[u+Math.cos(j*Math.PI/6)*ra,y+Math.sin(j*Math.PI/6)*ra,v]
 for(let j=0;j<12;j++){
   k.cara(PIEDRA,[p(j,.15,.03),p(j,.23,.03),p(j+1,.23,.03),p(j+1,.15,.03)],{c})
   k.cara(PIEDRA,[p(j,0,.045),p(j,.12,.03),p(j+1,.12,.03),p(j+1,0,.045)],{c})
 }
}
function rodapie(k,{mitad,huecos,logias,bajo,c,h}){
 let q=[[-mitad,mitad]]
 for(const g of [...huecos.filter(g=>g.b<h),...logias.filter(g=>g.b<h)])q=q.flatMap(([l,d])=>d<=g.l-.14||l>=g.r+.14?[[l,d]]:[[l,g.l-.14],[g.r+.14,d]]).filter(([l,d])=>d-l>.05)
 for(const [l,d] of q)k.caja(PIEDRA,{u:(l+d)/2,y:bajo,w:d-l,h:h-bajo,v1:.018,b:.007,o:{c},sin:'a'})
}

// Zócalo de sillares: cada pieza con su canto, su tono y su pequeño resalto.
function basamento(k,{spec,piedra,zocalo,mitad,huecos,r,cal,bajo,esq,teñido}){
 const [claro,,name]=spec.dado,c=piedra??spec.reales?.[claro]??teñido(name,claro),recercos=huecos.filter(h=>h.b<zocalo).map(h=>({l:h.l-.16,r:h.r+.16,b:h.b-.1,t:h.t+.16}))
 const libres=(q,min)=>{for(const h of recercos)q=q.flatMap(([l,t,b,y])=>{
   if(t<=h.l||l>=h.r||y<=h.b||b>=h.t)return [[l,t,b,y]]
   return [[l,Math.min(t,h.l),b,y],[Math.max(l,h.r),t,b,y],[Math.max(l,h.l),Math.min(t,h.r),h.t,y],[Math.max(l,h.l),Math.min(t,h.r),b,h.b]]
 }).filter(([l,t,b,y])=>t-l>min&&y-b>.05);return q}
 if(!name||!k.fino||!['sillar','piedra'].includes(name)){
   const {m,...de}=name in aparejos?aplica(name):{m:PIEDRA}
   for(const [l,t,b,y] of libres([[-mitad,mitad,bajo,zocalo]],.03))k.caja(m,{u:(l+t)/2,y:b,w:t-l,h:y-b,v1:.034,b:.008,o:{c,...de}})
 }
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
   k.moldura(PIEDRA,l,t,[[0,zocalo-.01],[.046,zocalo-.01],[.052,zocalo+.035],[.022,zocalo+.07],[0,zocalo+.075]],{c:cal},[l<=-mitad+.01?esq[0]:0,t>=mitad-.01?esq[1]:0])
}

// Dintel en arco rebajado: el muro baja por los lados del hueco y una moldura
// sigue la curva.
const curva=h=>q=>h.t-h.h*.543*(q-.5)**2
function enjutas(k,h,{m,de,c,uv},cal){
 const n=k.fino?12:6,y=curva(h),d=-hondo(h)-.05,o={c,de,a:1},v=.05,g=.15
 for(let j=0;j<n;j++){
   const [p,q]=[j/n,(j+1)/n],[l,r]=[h.l+h.w*p,h.l+h.w*q],[a,b]=[y(p),y(q)]
   const muro=[[l,a,0],[r,b,0],[r,h.t,0],[l,h.t,0]]
   k.cara(m,muro,{...o,uv:typeof uv==='function'?muro.map(([u,y])=>uv(u,y)):uv})
   k.cara(REVOCO,[[l,a,d],[r,b,d],[r,b,0],[l,a,0]],{c,de:[0,0],...liso})
   k.cara(PIEDRA,[[l,a,v],[r,b,v],[r,b+g,v],[l,a+g,v]],{c:cal})
   k.cara(PIEDRA,[[l,a+g,v],[r,b+g,v],[r,b+g,0],[l,a+g,0]],{c:cal})
   k.cara(PIEDRA,[[l,a,0],[r,b,0],[r,b,v],[l,a,v]],{c:cal})
 }
}

function hueco(k,h,{cal,r,balcon,vida,spec,encendida,mitad}){
 const {l,r:d,b,t,x,w,h:alto,name,n,metal,paint,puerta}=h,v=-hondo(h)
 const borde=n?spec.frame??(vida.recerco&&cal):spec.surround??cal
 if(borde){
   const g=n?.098:.13,sale=n?.034:.05,o={c:borde}
   for(const s of [-1,1])k.caja(PIEDRA,{u:x+s*(w/2+g/2),y:b,w:g,h:name==='arco'?curva(h)(0)-b+.13:alto,v1:sale,b:.012,o,sin:name==='arco'?'a':'at'})
   if(name!=='arco')k.caja(PIEDRA,{u:x,y:t,w:w+2*g+(n?0:.03),h:g,v1:sale+(n?0:.012),b:.012,o})
 }
 if(!n&&puerta)k.caja(PIEDRA,{u:x,y:b-.13,w:w+.2,h:.13,v0:v,v1:.1,b:.014,o:{c:'#b9b2a4'}})
 else if(!puerta||!balcon)k.caja(PIEDRA,{u:x,y:b-.055,w:w+.17,h:.055,v0:v,v1:.1,b:.01,o:{c:borde||cal}})
 // La habitación: paredes en penumbra detrás del cristal.
 const ciego=['persiana','mallorquina','seccional','liston'].includes(name)||name==='lamas'||vida.chalet&&name==='arco'&&w>1.7||tipos[name]?.baja>=.99||chapas.includes(name)||calados.includes(name)||name in tablas
 if(!ciego&&k.fino){
   const f=Math.max(v-(n?1.3:1.1),spec.screen?.06-spec.screen[1]:-9),o={c:encendida?'#8a7a66':'#4b4843',de:encendida?'encendido':'yeso',a:.2},q=ps=>k.cara(VARIO,ps,o)
   // Junto a una esquina el fondo se recoge: si no, asoma por la fachada de al lado.
   const i=Math.min(x,Math.max(l-.02,-mitad+.35)),e=Math.max(x,Math.min(d+.02,mitad-.35)),i2=Math.min(i,Math.max(l-.2,-mitad+.35)),e2=Math.max(e,Math.min(d+.2,mitad-.35))
   q([[i2,b,f],[e2,b,f],[e2,t+.1,f],[i2,t+.1,f]])
   q([[i,b,f],[l-.02,b,v-.05],[l-.02,t,v-.05],[i,t,f]]);q([[d+.02,b,v-.05],[e,b,f],[e,t,f],[d+.02,t,v-.05]])
   k.cara(VARIO,[[l,b+.01,v-.05],[d,b+.01,v-.05],[Math.min(d,e),b+.01,f],[Math.max(l,i),b+.01,f]],{...o,c:'#4a3b2e'})
 }else if(name==='barras')k.cara(VARIO,[[l,b,v-.12],[d,b,v-.12],[d,t,v-.12],[l,t,v-.12]],{c:encendida?'#8a7a66':'#3f3d3a',de:encendida?'encendido':'yeso',a:.3})
 const q={x,w,b,h:alto,v,name,paint,puerta,r,encendida,...!n&&puerta?{cortina:false}:{}}
 // En un chalé, el arco ancho es el portón del garaje: tablas, sin cristal.
 if(vida.chalet&&name==='arco'&&w>1.7)hojaLisa(k,{...q,name:'liston',h:alto-.02})
 else if(name==='portal'||name==='arco'&&puerta)portal(k,q,spec.puertas?paint:undefined)
 else if(name==='arco'){ventana(k,{...q,name:'nogal'});if(metal)reja(k,h,metal[0]==='#'?metal:undefined)}
 else if(name==='persiana'){
   enrollable(k,x,w-.05,t-.01,v+.05,alto-.03,paint==='#ffffff'?'#ddd8cb':paint,r,VARIO,n?.05:.075)
   for(const s of [-1,1])k.caja(VARIO,{u:x+s*(w/2-.02),y:b,w:.045,h:alto,v0:v,v1:v+.09,o:{c:'#77736b',de:'zinc'},sin:s<0?'ati':'atd'})
 }else if(name==='seccional'||name==='liston')hojaLisa(k,q)
 else if(name==='barras')reja(k,h)
 else if(chapas.includes(name)){
   const paso=Math.max(.24,w/40)
   k.cara(VARIO,[[l,b,v+.05],[d,b,v+.05],[d,t,v+.05],[l,t,v+.05]],{c:paint==='#ffffff'?'#b9b6ae':paint,de:'lacado',uv:[[LAMAS,0],[LAMAS,w/paso],[LAMAS,w/paso],[LAMAS,0]]})
 }else if(calados.includes(name)){
   k.cara(VARIO,[[l,b,v-.06],[d,b,v-.06],[d,t,v-.06],[l,t,v-.06]],{c:'#3a3835',de:'yeso',a:.3})
   pano(k,[l,b,v+.05],[d,b,v+.05],alto,name==='rejilla'?'celosia':name,metal?.[0]==='#'&&paint==='#ffffff'?metal:paint)
 }else if(name in tablas)hojaLisa(k,{...q,name:'liston',paint:paint==='#ffffff'?tablas[name]:mezcla(paint,.9)})
 else if(name==='mallorquina'||name==='lamas')mallorquina(k,{...q,v:v+.09,blanca:name==='lamas',tono:vida.chalet||name==='lamas'?.74:1,fondo:vida.chalet||name==='lamas'})
 else if(metal&&puerta)cancela(k,h,v,r)
 else{
   ventana(k,q)
   if(metal)reja(k,h,metal[0]==='#'?metal:undefined,metal==='tijera'?'tijera':'reja')
   if(tipos[name]?.estera)alicantina(k,h,balcon,r)
 }
 // En las urbanizaciones casi toda reja medida está delante de una persiana echada.
 if((vida.chalet||name==='lamas')&&metal&&!puerta&&['persiana','mallorquina','lamas'].includes(name))reja(k,h,metal[0]==='#'?metal:undefined,metal==='tijera'?'tijera':'reja',0,true)
 if(h.hojas)abiertas(k,h,mitad)
}

// Contraventanas abiertas contra el muro, una a cada lado: [color, ancho]. Si no
// caben enteras hasta la esquina, se estrechan.
function abiertas(k,{l,r,b,t,hojas:[c,ancho]},mitad){
 for(const s of [-1,1]){
   const canto=s<0?l:r,w=Math.min(ancho,mitad-s*canto-.04),u=canto+s*(w/2+.02),h=t-b
   if(w<.12)continue
   k.caja(MADERA,{u,y:b,w,h,v1:.045,b:.005,o:{c,veta:'y'}})
   const q=Math.max(2,Math.round((h-.18)/.052)),n=w/2-.05
   if(n>.03)k.cara(VARIO,[[u-n,b+.09,.048],[u+n,b+.09,.048],[u+n,t-.09,.048],[u-n,t-.09,.048]],{c:mezcla(c,.93),de:'goma',uv:[[LIBRETE,0],[LIBRETE,0],[LIBRETE,q],[LIBRETE,q]]})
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
function detalles(k,m,vida,r,spec){
 const {a:{at,level,levels},mitad,huecos,vuelos,bajo,tienda}=m
 const libre=(u,w,y,h)=>Math.abs(u)+w/2<mitad-.12&&![...huecos,...m.logias].some(q=>u+w/2>q.l-.16&&u-w/2<q.r+.16&&y+h>q.b-.1&&y<q.t+.12)&&
   !vuelos.some(([l,d,b,t])=>u+w/2>l-.1&&u-w/2<d+.1&&y+h>b-.1&&y<t+1.05)
 // `chalet`: casa de urbanización. Ni cables, ni aparatos, ni antenas supuestas.
 if(vida.chalet)return
 const y=level+.16,sin=k.fino&&!spec.liso&&!spec.glassReturn
 // Los cables corren sobre la imposta y se cortan en cada vuelo.
 if(vida.cables!==false&&sin&&mitad>1.2&&m.desde<1&&!m.volado){
   const cortes=vuelos.filter(([,,b,t])=>y>b-.05&&y<t+.05).map(([l,d])=>[l-.04,d+.04])
   let tramos=[[-mitad,mitad]]
   for(const [l,d] of [...cortes,...[...huecos,...m.logias].filter(h=>y>h.b-.1&&y<h.t+.1).map(h=>[h.l-.1,h.r+.1])])tramos=tramos.flatMap(([a,b])=>d<=a||l>=b?[[a,b]]:[[a,l],[d,b]]).filter(([a,b])=>b-a>.5)
   // Un trozo suelto de cable no viene de ningún sitio.
   if(tramos.some(([a,b])=>b-a>1.6))for(const [l,d] of tramos)for(const [dy,ra,c] of [[0,.012,cable],[.028,.008,'#4a4845']]){
     const n=Math.max(3,Math.round((d-l)/.8)),p=[]
     for(let j=0;j<=n;j++)p.push([l+(d-l)*j/n,y+dy-.016*Math.abs(Math.sin(j*.9)),.03+ra])
     k.tubo(VARIO,p,ra,{lados:3,c,de:'goma'})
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
 if(!vida.clima&&vida.clima!==false&&!spec.liso&&!spec.glassReturn&&r()<.5)for(let j=0;j<24&&!sitios.length;j++){
   const n=1+Math.floor(r()*(levels-1)),t=.12+r()*.76
   if(levels>1&&libre(at(t),1.1,n*level+.35,1))sitios.push([t,n])
 }
 for(const [t,n] of sitios)clima(k,at(t),n*level+.72)
 if(!spec.liso&&mitad>1.8&&r()<.34)antena(k,(r()-.5)*mitad,m.a.height+m.arriba,r)
}
// Antena de televisión en el borde del tejado.
function antena(k,u,y,r){
 const o={c:'#8f908d',de:'zinc',lados:3},v=-.9-r()*.8,h=1.5+r()*.9,g=(r()-.5)*1.6,co=Math.cos(g),si=Math.sin(g)
 k.tubo(VARIO,[[u,y-.6,v],[u,y+h,v]],.02,o)
 k.tubo(VARIO,[[u-co*.6,y+h-.12,v-si*.6],[u+co*.7,y+h-.12,v+si*.7]],.012,o)
 for(let j=0;j<6;j++){const f=-.5+j*.22,e=.3-j*.025;k.tubo(VARIO,[[u+co*f-si*e,y+h-.1,v+si*f+co*e],[u+co*f+si*e,y+h-.1,v+si*f-co*e]],.007,o)}
}
function clima(k,u,y){
 const v=.4,o={c:'#dedbd1',de:'plastico'}
 k.caja(VARIO,{u,y,w:.8,h:.56,v0:.11,v1:v,b:.018,o,fondo:true})
 k.cara(VARIO,[[u-.29,y+.11,v+.002],[u+.05,y+.11,v+.002],[u+.05,y+.45,v+.002],[u-.29,y+.45,v+.002]],{c:'#3a3a38',de:'plastico'})
 for(const s of [-1,1])k.tubo(VARIO,[[u+s*.27,y-.02,.38],[u+s*.27,y-.33,.02]],.012,{c:'#8d8a83',de:'zinc'})
 if(!k.fino)return
 for(let j=1;j<5;j++)k.tubo(VARIO,aro(u-.12,y+.28,v+.006,j*.05,j*.05,10),.0035,{lados:3,c:'#8f8c85',de:'plastico',cerrado:true})
 for(const s of [-1,1])k.caja(VARIO,{u:u+s*.27,y:y-.035,w:.035,h:.035,v1:.42,o:{c:'#8d8a83',de:'zinc'}})
 k.tubo(VARIO,[[u+.4,y+.14,.24],[u+.47,y+.13,.2],[u+.47,y+.3,.05],[u+.47,y+.62,.04]],.018,{c:'#e4e0d3',de:'goma'})
}

// Un mapa pequeño del muro: luz ambiente (R), churretes y polvo (G), humedad
// del arranque (B) y dónde está sano el enlucido (A). Los churretes salen de
// dónde están los vuelos; los desconchones, de la humedad y de cada casa.
const BASTO=[16,26]
function huella({a:{level},volado,limpio,mitad,bajo,huecos,logias,vuelos,luz},r,height,spec,W=48,H=72){
 const [w,h]=BASTO,px=new Uint8Array(W*H*4),alto=height-bajo,L=2*mitad,suma=new Float32Array(W*H),roto=new Float32Array(W*H)
 const grueso=new Float32Array(w*h)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++)grueso[j*w+i]=luz(-mitad+i/(w-1)*L,bajo+j/(h-1)*alto,.002,0,0,1)
 const sitio=(u,y,radioU,abajo,arriba,f)=>{
   const i0=Math.max(0,Math.floor((u-radioU+mitad)/L*W)),i1=Math.min(W-1,Math.ceil((u+radioU+mitad)/L*W))
   const j0=Math.max(0,Math.floor((y-abajo-bajo)/alto*H)),j1=Math.min(H-1,Math.ceil((y+arriba-bajo)/alto*H))
   for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)f(j*W+i,-mitad+(i+.5)/W*L,bajo+(j+.5)/H*alto)
 }
 const marca=(cu,cy,largo,ancho,f)=>sitio(cu,cy,Math.max(ancho*4,L/W),largo,0,(q,u,y)=>{
   const d=cy-y
   if(d>=0&&d<=largo)suma[q]=Math.max(suma[q],f*(1-d/largo)*Math.exp(-(((u-cu)/Math.max(ancho*(1+d*.5),L/W*.6))**2)))
 })
 const desconcha=(cu,cy,ra,f)=>sitio(cu,cy,ra*1.6,ra*1.3,ra*1.3,(q,u,y)=>{roto[q]=Math.max(roto[q],f*(1-Math.hypot((u-cu)/(ra*1.5),(y-cy)/ra)))})
 for(const [l,d,b,,v] of vuelos.slice(0,-1))for(const u of [l+.03,d-.03,l+.3,d-.35])marca(u,b,.5+r()*.9,.03+r()*.04,v>.2?.75:.4)
 for(const g of huecos)if(g.n)for(const u of [g.l-.04,g.r+.04])marca(u,g.b,.5+r()*.8,.035,.55)
 for(let j=0;j<Math.min(40,6+L*2);j++)marca(-mitad+r()*L,height-.34,.3+r()*1.3,.03+r()*.05,.2+r()*.35)
 // Muchas casas están recién pintadas; unas pocas, muy castigadas.
 const estado=r(),pocos=estado<.5?0:estado<.86?1+Math.floor(r()*2):4+Math.floor(r()*4)
 if(bajo<1&&!volado&&!spec.liso)for(let j=0;j<pocos;j++)desconcha(-mitad+r()*L,.15+r()*r()*1.3,.25+r()*.55,.7+r()*.3)
 if(estado>.8)for(const [l,d,b] of vuelos.slice(0,-1))if(r()<.3)desconcha(r()<.5?l:d,b-.1,.2+r()*.3,.75)
 // El enlucido «pelado» del registro lo está por todo el muro.
 if(spec.finish==='pelado')for(let j=0;j<Math.min(60,L*alto*.6);j++)desconcha(-mitad+r()*L,bajo+r()*alto,.18+r()*r()*.5,.6+r()*.35)
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
   const y=bajo+(j+.5)/H*alto,q=(j*W+i)*4,a=(i+.5)/W*(w-1),b=(j+.5)/H*(h-1),i0=Math.min(w-2,a|0),j0=Math.min(h-2,b|0),f=a-i0,g=b-j0
   const e=(grueso[j0*w+i0]*(1-f)+grueso[j0*w+i0+1]*f)*(1-g)+(grueso[(j0+1)*w+i0]*(1-f)+grueso[(j0+1)*w+i0+1]*f)*g
   const pie=bajo<1&&!limpio&&!volado?Math.max(0,y):9
   px[q]=255*e*(1-.42*Math.exp(-pie/.28));px[q+1]=255*Math.min(1,suma[j*W+i]);px[q+2]=255*Math.max(0,1-pie/.7);px[q+3]=255*(1-Math.min(1,roto[j*W+i]))
 }
 return px
}
