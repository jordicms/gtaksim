import * as T from 'three'
import {porPasos,apta,medidas} from './alzado.js'
import {axes} from '../../parcelasA/relieve.js'
import {oficios} from './oficios.js'
import {platePosition} from '../../fronts.js'
import {estimado} from './estimado.js'
import {MallaViva,Hojas,Lamina,compactar,trocear,carasDe,conNormal} from './malla.js'
import {calles} from '../calles/indice.js'
import {ritmo,turnos} from '../piloto/obra.js'
import {registroSectores,fichasPorSector,guardarTapado,avisaFallo} from '../piloto/sectores.js'
import {lejania as aCaja} from '../piloto/zona.js'
import {preparar} from '../../programs.js'
import {sinVivos} from '../../reflejoCerca.js'
import {graficaNueva} from '../../graficaNueva.js'
import {montadas} from './montadas.js'
import {leida,FACHADAS} from '../../copias.js'

// Fachadas en volumen de las calles registradas, con las esquinas y medianeras
// que se ven desde ellas. Qué caras son lo dice el caras.js de cada calle, que
// genera scripts/acabado/fachadas.mjs mirando desde la calzada. Solo se tienen
// hechas las de alrededor: al alejarse se sueltan y su sitio sirve para otras.
const suyas=calles.filter(c=>c.fachadas),caras={},propias=Object.assign({},...suyas.map(c=>c.fachadas.propias))
// Alzados que el registro no tiene y la ficha de la calle apunta a mano.
const alzados=Object.assign({},...suyas.map(c=>c.fachadas.alzados))
const calleDe=new Map()
// Las urbanizaciones ligeras tienen miles: `desde` lee solo las del cuadro pedido.
const ligeras=suyas.filter(c=>c.fachadas.desde)
for(const c of suyas)if(!c.fachadas.desde)for(const [k,v] of Object.entries(c.fachadas.caras)){caras[k]=Math.min(v,caras[k]??1e9);calleDe.has(k)?calleDe.get(k).push(c):calleDe.set(k,[c])}
const desdeDe=k=>{if(caras[k]!==undefined)return caras[k];for(const c of ligeras){const v=c.fachadas.desde(k);if(v!==undefined)return v}}
const callesDe=k=>calleDe.get(k)??ligeras.filter(c=>c.fachadas.desde(k)!==undefined)
// Dos calles paralelas a un paso no caben enteras a la vez, ni hace falta: la
// cara que da la espalda, y la de una calle en la que no se está, piden sitio
// como si quedase a más del doble. Se está en la calle a la que pertenecen casi
// todas las caras a menos de AQUI metros; en una esquina, en las dos.
export const relego=d=>10+2.2*d,AQUI=12
// De quién es una pieza antigua: de la primera cara que la encierra, salvo que otra
// la tenga en su plano. En un retranqueo de menos de un metro el paño del fondo
// encierra también la pared del costado; si se la quedaba, esa cara no salía nunca.
export function duena(caras,encierra,puntos){
 let mia=null
 for(const c of caras)if(encierra(c)){
   if(puntos.every(({x,z})=>Math.abs((x-c.o.x)*c.v.x+(z-c.o.z)*c.v.z)<.06))return c
   mia??=c
 }
 return mia
}
// Lo que puede quedar cerca y de cara al girarse en el sitio. Se mide desde quien
// va DELANTE de la cámara, porque al girar la cámara lo rodea.
export const AL_LADO=60,DELANTE=8
export function alLado({o,u,v,marco,corto=1},ojo,frente){
 const l=DELANTE/(Math.hypot(frente.x,frente.z)||1),x=ojo.x+frente.x*l-o.x,z=ojo.z+frente.z*l-o.z,fuera=x*v.x+z*v.z
 return fuera>-1.5-DELANTE&&Math.hypot(Math.max(0,Math.abs(x*u.x+z*u.z)-marco.mitad),fuera)*corto<AL_LADO+DELANTE
}
export function presentes(cerca){
 const n=new Map();let max=0
 for(const f of cerca)for(const c of f.calles){n.set(c,(n.get(c)??0)+1);max=Math.max(max,n.get(c))}
 return new Set([...n].filter(([,v])=>v>max*.6).map(([c])=>c))
}
export const relegada=(suyas,aqui,espalda)=>espalda||!suyas.some(c=>aqui.has(c))
// `fachadas.acorta` [ordenador, móvil]: una urbanización ligera cuenta sus metros
// como si fuesen más, y cada versión llega menos lejos. Si es de dos, manda la otra.
export const acorta=(suyas,small)=>Math.min(...suyas.map(c=>c.fachadas.acorta?.[small?1:0]??1))
// Caras que una calle describe por su cuenta, sin estar en el registro medido.
const descrita=(block,i,desde,[x,z]=block.p[i])=>{for(const {fachadas:{medir,marco:q}} of suyas)if(medir&&x>=q.x0&&x<=q.x1&&z>=q.z0&&z<=q.z1){const s=medir(block,i,desde);if(s)return s}}
const enMarco=(x,z,m=0)=>suyas.some(({fachadas:{marco:q}})=>x>=q.x0-m&&x<=q.x1+m&&z>=q.z0-m&&z<=q.z1+m)
// En el móvil, una fachada que da la espalda no se levanta: se queda la de siempre.
// `v` son los metros por delante de la fachada; negativos, por detrás. Se pide al
// llegar a 14 m de su plano, antes de que pueda verse, y se suelta al pasar de 20:
// en medio se queda como esté, para no ir y venir. `espalda=no` en la dirección
// las levanta todas, como antes.
const ESPALDA=[14,20]
export const deEspaldas=(v,estaba)=>v<-ESPALDA[estaba?0:1]
// Si la sombra de una fachada cae a menos de SOMBRA metros de la cámara. Aunque la cara
// no se vea, su cornisa y sus balcones siguen dando sombra: al quitarla, el borde de la
// sombra del edificio se encogía de golpe. `sol` va hacia el sol; `ojo`, desde la fachada.
const SOMBRA=70
export function daSombra(ojo,sol,alto,mitad){
 const l=Math.hypot(sol.x,sol.z)||1e-6,largo=Math.min(150,alto*l/Math.max(.05,sol.y)),x=-sol.x/l,z=-sol.z/l
 const s=Math.max(0,Math.min(largo,ojo.x*x+ojo.z*z))
 return Math.hypot(ojo.x-x*s,ojo.z-z*s)-mitad<SOMBRA
}
// Lo que el marco antiguo de una ventana pegada a la esquina asoma por fuera del
// muro. Era una placa 13,5 cm más ancha por cada lado: sin contarla se quedaba
// puesta delante de la ventana nueva.
const PLACA=.135
export const cantosDe=({huecos,mitad})=>huecos.flatMap(h=>[-1,1].map(s=>[s,Math.min(.6,s*h.x+h.w/2+PLACA-mitad),h.b-.2,h.t+.2])).filter(q=>q[1]>0)
// Versiones de una casa: 0 lejana, sin lo menudo; 1 ligera; 2 completa.
// Hasta dónde llega cada una, en metros desde la cámara a la fachada.
export const alcance=small=>small?{lejos:70,media:70,cerca:0}:{lejos:240,media:110,cerca:32}
// De lejos, lo que mide menos de esto no llega a un punto de la pantalla.
export const MENUDO=.18
// En el móvil, metros sobre la calle desde los que sobran las caras que solo se ven desde arriba.
export const COTA=12
// Metros de más con que se levanta y con que se suelta cada versión.
export const HOLGURA={levanta:[18,14,9],suelta:[34,26,18]}
// Y los que hay que andar para volver a pedir sitio si no lo hubo.
export const ANDADO=9
// Cuánto se abre de más lo que ve la cámara, en radianes, y lo que asoma un balcón.
const GIRO=.2,VUELO=3
// Hasta dónde llega el retrovisor (src/mirrors.js).
const ESPEJO=140
// Triángulos a la vista como mucho; con su sombra se dibujan dos veces. Cuando
// hay muchas casas delante, el detalle completo se queda en las más próximas.
const TOPE=72000
// Cada cuántos cuadros se sube a la tarjeta lo que se ha ido haciendo.
const SUBE=16
// Y cada cuántos se mira si sobra una hoja.
const JUNTA=60
// En el móvil, menos materiales: menos llamadas.
export const funde={piedra:'vario',madera:'vario',mate:'vidrio'}
// Vértices e índices de cada hoja por material, y tiras de la lámina de huellas.
// En el ordenador son grandes para que salgan pocos dibujos: con cinco de revoco, de
// `vario` y de piedra basta junto a las torres de Ferrandis, donde más se junta. Más
// grandes tampoco conviene: allí la última quedaría medio vacía y pasaría del tope.
// Las hojas se abren según hacen falta hasta `tope` bytes, con la lámina incluida.
// No crece con las calles: es lo que cabe alrededor del jugador en la más cargada.
// Lo comprueba scripts/acabado/reserva.mjs; si algo no cabe, lo más lejano se
// queda en la versión que tenga o en la fachada de siempre.
export const RESERVA={
 ordenador:{tope:205e5,piezas:500,revoco:[56e3,87e3],piedra:[4e4,621e2],madera:[75e2,117e2],vidrio:[12e3,186e2],hierro:[35e2,55e2],vario:[605e2,939e2],mate:[25e2,39e2],ladrillo:[25e2,39e2],huellas:[10,14]},
 movil:{tope:595e4,piezas:250,revoco:[92e2,144e2],vario:[16e3,25e3],vidrio:[41e2,64e2],hierro:[800,1250],ladrillo:[1100,1700],huellas:[7,3]}
}
// Bytes por vértice, y los de la lámina de huellas. `compacta=no` en la dirección
// vuelve a los vértices de 20 bytes, los índices sueltos y la lámina entera. En el
// ordenador la lámina va siempre entera: en dos bytes se le notaba a los revocos.
export const anchoDe=(nombre,compacta=true)=>compacta&&!conNormal(nombre)?16:20
export const pesoLamina=([a,b],corta=true)=>1024*(a*72+b*36)*(corta?2:4)
// Lo de antes, una sola hoja fija por material: `hojas=no` en la dirección.
const FIJA={
 ordenador:{tope:0,piezas:1250,revoco:[7e4,105e3],piedra:[131e3,197e3],madera:[33e3,495e2],vidrio:[165e2,248e2],hierro:[8e3,12e3],vario:[1225e2,2185e2],mate:[3200,4800],ladrillo:[11e3,165e2],huellas:[10,10]},
 movil:{tope:0,piezas:430,revoco:[247e2,371e2],vario:[763e2,1144e2],vidrio:[6e3,9e3],hierro:[34e2,51e2],ladrillo:[6e3,9e3],huellas:[8,2]}
}

// Lo que la ficha de la calle dice de una casa y no está en su alzado.
export const vidaDe=({block,i,calles},small)=>({...propias[block.p[i].map(x=>x.toFixed(1)).join()],funde:small?funde:undefined,chalet:calles.every(c=>c.ligera)})
export function claveDe(block,i){
 const f=([x,z])=>x.toFixed(1)+','+z.toFixed(1),p=block.p
 return f(p[i])+'/'+f(p[(Number(i)+1)%p.length])+'/'+block.levels
}
// Las esquinas redondas vienen en trozos de un palmo sin remate apuntado. Si
// las dos fachadas que unen llevan el mismo antepecho, sigue por la curva.
function redondear(block,suyas){
 const n=block.p.length,corta=i=>axes(block,i).length<1,cap=(i,paso)=>{for(let j=0;j<12;j++,i=(i+paso+n)%n){const q=block.elevations?.[i];if(q?.cap)return q.cap;if(!corta(i))return}}
 for(const f of suyas)if(!f.spec.cap&&corta(f.i)){
   const a=cap(f.i,1),b=cap(f.i,-1)
   if(a&&b&&a[0]===b[0])f.spec={...f.spec,cap:[a[0],0,...a.slice(2)]}
 }
}
export function fachadasDe(grupo){
 const out=[]
 for(const block of grupo){
   const [x,z]=block.p[0]
   if(!enMarco(x,z))continue
   const suyas=[]
   for(let i=0;i<block.p.length;i++){
     const desde=desdeDe(claveDe(block,i))
     if(desde===undefined)continue
     const a=axes(block,i),medido=block.elevations?.[i]
     // Un registro con piezas que aún no sabemos hacer se deja como estaba.
     // También los paneles corredizos de Manuel Gual (gualHomes.js).
     if(medido?!apta(medido,a):a.length<.12||block.fronts?.[i]?.module?.type==='screens')continue
     suyas.push({block,i,spec:medido??descrita(block,i,desde/10)??{...estimado(block,i,desde/10),...alzados[claveDe(block,i)]},desde:desde/10})
   }
   const vecinas=new Set(suyas.map(f=>f.i)),n=block.p.length
   redondear(block,suyas)
   for(const f of suyas){
     const losa=block.elevations?.[(f.i+1)%n]?.cornerSlab
     if(losa&&vecinas.has((f.i+1)%n)&&!f.spec.cornerSlab)f.spec={...f.spec,losaVecina:losa}
     out.push(Object.assign(f,{vecinas,calles:callesDe(claveDe(block,f.i))}))
   }
 }
 return out
}

export function tramo({scene,renderer,world,sun,camera:camara},maps,small,registro=registroSectores()){
 const pide=new URLSearchParams(globalThis.location?.search),compacta=pide.get('compacta')!=='no',corta=small&&compacta,espaldas=small&&pide.get('espalda')!=='no',junta=pide.get('junta')!=='no',lados=pide.get('lados')!=='no',enteras=!corta||pide.get('altas')==='no'
 const raiz=new T.Group(),casas=[],mat=oficios(maps,compacta,corta,small?null:world.environment),{cube,vuelta}=world.environment,{lejos,media,cerca}=alcance(small)
 raiz.name='Fachadas en volumen';scene.add(raiz)
 const hechas=compacta&&enteras===!small&&pide.get('hechas')!=='no'&&globalThis.zones?montadas(globalThis.zones,small?'movil':'pc'):null
 const lotes={},p=new T.Vector3(),q=new T.Vector3(),reserva=(pide.get('hojas')==='no'?FIJA:RESERVA)[small?'movil':'ordenador']
 const niveles=small?[1]:[0,1,2],tope=[lejos,media,cerca]
 let previo=null,previoEn,activas=false,cuadro=0,llamadas=0,pmrem,entorno,origen,luzEntorno=-9,ultimo=0,espera=0,obra=null,busca=null,listas=[]
 const lamina=new Lamina(reserva.huellas,corta)
 mat.rastro.value=lamina.textura
 const cuenta={tope:reserva.tope,usado:lamina.bytes}
 const indices=small&&compacta?carasDe(Math.max(...Object.values(reserva).map(v=>Array.isArray(v)&&v[0]<65536?v[0]:0))):null
 if(indices)cuenta.usado+=indices.array.byteLength
 // Una llamada de dibujo por hoja, y casi siempre basta con una o dos por
 // material. Poner una casa solo copia sus vértices.
 for(const nombre of Object.keys(mat.lote)){
   if(small&&funde[nombre])continue
   const n=reserva[nombre]
   if(!n)continue
   // En el móvil todo son caras de cuatro puntos: los índices valen para todas.
   const comun=small&&compacta&&n[0]<65536
   lotes[nombre]=new Hojas(reserva.piezas,n,cuenta,(...sitio)=>{
     const malla=new MallaViva(...sitio,mat.lote[nombre],comun?indices:undefined)
     malla.name='Fachadas · '+nombre;malla.sortObjects=false;malla.perObjectFrustumCulled=false;malla.frustumCulled=false
     malla.castShadow=!['vidrio','mate'].includes(nombre);malla.receiveShadow=true;malla.visible=false
     // Lo opaco va delante de todo: así no se pinta lo que luego tapa.
     malla.renderOrder={vario:-9,piedra:-8,madera:-7,revoco:-6,ladrillo:-5,vidrio:2,mate:3,hierro:4}[nombre]
     if(nombre==='hierro')malla.customDepthMaterial=mat.sombra
     // La capa 2 es la que enseña el retrovisor; la 1, la de los cristales. Sin ella,
     // en el reflejo salían tejados sin paredes: las antiguas están aplastadas.
     malla.principal=camara;malla.layers.enable(1);malla.layers.enable(2)
     raiz.add(malla);return malla
   },anchoDe(nombre,compacta),comun)
 }
 // Casillas de 6 m para encontrar deprisa de quién es cada triángulo antiguo.
 const rejilla=new Map(),puestas=new Set(),casilla=(x,z)=>Math.floor(x/6)*4096+Math.floor(z/6)
 // Un sector lleno de casas tarda decenas de milisegundos en darse de alta: se
 // apunta y se hace a ratos. Hasta acabar no se busca en mallas nuevas, porque
 // cada una se mira una sola vez y tienen que estar todas sus casas.
 const {altas,esperan,levantar,llama}=registro
 // Los sectores se cargan a cientos de metros, y aquí solo se levanta lo próximo:
 // el resto espera, con su caja, a que uno se acerque.
 // Detrás del velo de un viaje se acaba primero lo que está al lado, mire donde mire
 // la cámara; luego, lo que puede verse. Lo demás, al levantar el velo.
 let ronda=0
 const pideHasta=()=>!ritmo.prisa?PIDE:ronda?lejos+10:AL_LADO+2*DELANTE
 function acercarse(centro=ojo){
   const van=[]
   for(const [grupo,q] of esperan){const d=aCaja(centro.x,centro.z,q);if(d<pideHasta())van.push([d,grupo])}
   for(const [,grupo] of van.sort((a,b)=>a[0]-b[0]))llama(grupo)
 }
 // Casillas en las que se busca cada casa.
 function* celdas({o,u,v,marco:{mitad,fajas}}){
   const ancho=Math.max(mitad,...fajas.map(q=>Math.abs(q[0])+q[1])),pasos=Math.ceil(ancho)+1
   for(const z of [-2,1.5])for(let j=-pasos;j<=pasos;j++){
     const s=j/pasos*(ancho+1);yield casilla(o.x+u.x*s+v.x*z,o.z+u.z*s+v.z*z)
   }
 }
 // En el teléfono, las casas de un sector que se retira se sueltan: si no, cada barrio
 // visitado se quedaba en la memoria toda la partida.
 const fichas=small?fichasPorSector(registro,{casas,puestas,rejilla,celdas,enUso:c=>c.nivel>=0||c.hecho.some(Boolean)||c.lista.some(Boolean)||!!proximas?.includes(c)}):null
 function apuntar(grupo,origen){
   for(const f of fachadasDe(grupo)){
     // Un sector puede volver a cargarse: sus casas ya están apuntadas.
     const clave=claveDe(f.block,f.i)
     if(puestas.has(clave))continue
     const {block,i,spec}=f,m=medidas(block,i,spec,f),{a,mitad}=m,{point,height,level}=a
     const o=new T.Vector3(...point(0,0,0)),u=new T.Vector3(...point(1,0,0)).sub(o),v=new T.Vector3(...point(0,0,1)).sub(o)
     // Rótulos y banderolas siguen siendo los de siempre.
     const salvo=[...spec.signs??(spec.sign?[spec.sign]:[]),...spec.flag?[[spec.flag[0],spec.flag[1],.2,spec.flag[3]]]:[]].map(([t,y,w,h])=>[(t-.5)*2*mitad,y,w/2+.07,h])
     const f1=block.fronts?.[i]
     if(f1?.plate!=null)salvo.push([(platePosition(f1,2*mitad).t-.5)*2*mitad,level+.08,.69,.75])
     const vida=vidaDe(f,small)
     const c={clave,casilla:hechas?.casilla(block.p[i])??null,f,block,i,spec,vida,corto:acorta(f.calles,small),m:undefined,o,u,v,salvo,alto:height,largo:2*mitad,muro:height-m.bajo,hecho:[0,0,0],falla:[0,0,0],donde:[null,null,null],triangulos:[0,0,0],lista:[0,0,0],hojas:[null,null],nivel:-1,ids:[[],[],[]],tapados:new Map(),d:1e9,q:1e9,
       // En una calle con mucha cuesta el muro viejo baja varios metros más que la casa.
       marco:{mitad,height,level,pie:Math.min(-4,(block.foot??block.base-3)-a.bottom-.5),tienda:m.tienda,fondo:m.fondo,arriba:m.arriba,atras:m.atras,falso:m.falso,
         nichos:m.logias.map(g=>[g.l-.12,g.r+.12,g.walkIn&&!g.n?-99:g.y-.2,g.t+.25,g.d+.15])}}
     // Fajas del registro más anchas que su muro: sobresalían por los lados.
     c.marco.fajas=(spec.patches||[]).filter(q=>q[1]>2*mitad+.1).map(([t,w,y,h])=>[(t-.5)*2*mitad,w/2+.03,y-.02,y+h+.02])
     c.marco.cantos=cantosDe(m)
     casas.push(c);puestas.add(clave)
     fichas?.apunta(origen,c)
     for(const k of celdas(c)){
       const l=rejilla.get(k)
       if(!l)rejilla.set(k,[c]);else if(!l.includes(c))l.push(c)
     }
   }
 }
 // Las que pueden hacer falta desde aquí. Se repasa al avanzar unos metros, así
 // que el resto de la ciudad no cuesta nada en cada cuadro.
 let proximas=null,caduca=false
 let aqui=new Set()
 const visto=new T.Vector3(1e9,0,0),RADIO=lejos+HOLGURA.suelta[small?1:0]+14,PIDE=RADIO+70
 function alrededor(){
   if(proximas&&!caduca&&Math.hypot(ojo.x-visto.x,ojo.z-visto.z)<12)return proximas
   visto.copy(ojo);caduca=false
   const antes=proximas??[]
   proximas=casas.filter(c=>Math.hypot(ojo.x-c.o.x,ojo.z-c.o.z)-c.marco.mitad<RADIO)
   for(const c of proximas)lejania(c)
   aqui=presentes(proximas.filter(c=>c.d<AQUI).map(c=>c.f))
   const siguen=new Set(proximas)
   for(const c of antes)if(!siguen.has(c)){mostrar(c,-1);for(const n of [2,1,0])soltar(c,n)}
   acopio()
   return proximas
 }
 // Las casillas ya montadas se piden algo antes de que hagan falta, y se sueltan
 // cuando no queda en ellas ninguna casa por poner.
 function acopio(){
   if(!hechas)return
   const faltan=new Set()
   for(const c of proximas)if(c.casilla&&!faltan.has(c.casilla)&&niveles.some(n=>!c.hecho[n]&&!c.lista[n]))faltan.add(c.casilla)
   for(const k of faltan)hechas.lector(k)
   hechas.limpiar(faltan)
 }
 function soltar(c,n){
   if(obra?.c===c&&obra.n===n)obra=null
   if(c.lista[n]){c.lista[n]=0;listas=listas.filter(l=>l.c!==c||l.n!==n)}
   for(const [malla,id] of c.ids[n])malla.quitar(id)
   if(c.hojas[n]){lamina.soltar(c.hojas[n]);c.hojas[n]=null}
   c.ids[n]=[];c.hecho[n]=0;c.falla[n]=0
 }
 // Lo que ya queda lejos deja su sitio, con margen para no ir y venir.
 function aligerar(){
   for(const c of alrededor())for(const n of niveles)if((c.hecho[n]||c.ids[n].length)&&c.nivel!==n){
     const sobra=n===0&&c.hecho[1]&&c.q<media-14||c.q>tope[n]+HOLGURA.suelta[n]
     // La completa usa la huella de la ligera: se va antes que ella.
     if(sobra&&!(n===1&&(c.hecho[2]||c.lista[2])))soltar(c,n)
   }
 }
 // Falta sitio: se va ya lo que solo aguantaba por el margen de salida.
 function apurar(){
   let algo=false
   for(const c of alrededor())for(const n of niveles)if(c.hecho[n]&&c.nivel!==n&&c.q>tope[n]+HOLGURA.levanta[n]&&!(n===1&&(c.hecho[2]||c.lista[2]))){soltar(c,n);algo=true}
   return algo
 }
 // Y si aún no cabe, lo más lejano cede su sitio a lo más próximo: vuelve a la
 // versión sencilla que tenga. El margen evita que se turnen.
 // Lo que no cupo o cedió su sitio no lo vuelve a pedir hasta que se ha andado
 // un poco: quieto, el resultado sería el mismo y las casas irían y vendrían.
 const espere=(c,n,cuadros)=>{c.falla[n]=cuadro+cuadros;c.donde[n]=[ojo.x,ojo.z]}
 const vetada=(c,n)=>c.falla[n]>cuadro||!!c.donde[n]&&Math.hypot(ojo.x-c.donde[n][0],ojo.z-c.donde[n][1])<ANDADO
 const turno=(c,n)=>c.q+(n===2?28:0)
 function echar(lote,c,n){
   let mejor=null,nota=turno(c,n)+12
   for(const x of proximas)for(const k of niveles)if(x!==c&&turno(x,k)>nota&&x.ids[k].some(([m])=>m.lote===lote)&&!(k===1&&(x.hecho[2]||x.lista[2]))){nota=turno(x,k);mejor=[x,k]}
   if(!mejor)return false
   const [x,k]=mejor
   if(x.nivel===k)mostrar(x,-1)
   soltar(x,k);espere(x,k,400)
   return true
 }
 // Construcción por pasos: primero lo más próximo. Cada paso dura menos de un
 // par de milisegundos.
 function* construir(c,nivel){
   const base=Math.min(nivel,1)
   if(!c.hojas[base])c.hojas[base]=lamina.pedir(c.largo,c.muro,!nivel)
   const lector=hechas?.lector(c.casilla)
   if(lector?.tiene(c.clave,nivel)){
     const r=yield* lector.casa(c.clave,nivel,c.u,c.hojas[base]),h=r.huella
     yield
     return apila(c,nivel,r.piezas.flatMap(([nombre,g,matriz])=>trocear(g,lotes[nombre]?.trozo).map(geometria=>[lotes[nombre],{geometria,matriz}])),h&&(small?new Uint16Array(h.buffer):h))
   }
   c.m??=medidas(c.block,c.i,c.spec,c.f)
   const pasos=porPasos(c.block,c.i,c.spec,{...c.vida,hoja:c.hojas[base]},nivel===2,c.m)
   let r=pasos.next()
   while(!r.done){yield;r=pasos.next()}
   const piezas=[],hoja=nivel<2&&c.hojas[base]
   for(const [nombre,entera] of Object.entries(r.value.geometrias)){
     yield
     const g=compactar(nombre,entera,nivel?0:MENUDO,compacta?c.u:null,enteras?undefined:c.o.y+COTA)
     if(g)for(const geometria of trocear(g.geometria,lotes[nombre]?.trozo))piezas.push([lotes[nombre],{geometria,matriz:g.matriz}])
   }
   yield
   apila(c,nivel,piezas,hoja&&r.value.huella(hoja.w,hoja.h))
 }
 function apila(c,nivel,piezas,huella){
   c.triangulos[nivel]=piezas.reduce((t,[,g])=>t+g.geometria.index.count/3,0)
   // El sorteo y la luz ya no hacen falta cuando están las dos versiones.
   if(small||nivel===2)c.m=undefined
   c.lista[nivel]=1;listas.push({c,n:nivel,piezas,hoja:nivel<2&&c.hojas[nivel],huella})
 }
 // De una en una y con calma: pasar piezas obliga a subir la hoja que las recibe.
 let juntado=0
 function juntar(){
   if(cuadro-juntado<JUNTA||ritmo.prisa||listas.length)return
   juntado=cuadro
   for(const n in lotes)if(lotes[n].juntar())return
 }
 // Una hoja sin nada a la vista también costaba su dibujo y el de su sombra. La
 // primera vez se dibuja igual, para que su sombreador quede preparado.
 function esconder(){for(const n in lotes)for(const m of lotes[n].hojas){const si=m.aLaVista>0;if(si||m.estrenada)m.visible=si;else if(m.visible)m.estrenada=true}}
 function limpiar(ya){let algo=false;for(const n in lotes)if(lotes[n].repasar(cuadro,ya))algo=true;return algo}
 // Las casas hechas entran juntas unas pocas veces por segundo: tocar un búfer
 // que se está dibujando obliga a la tarjeta a copiarlo entero, sea una casa o diez.
 function meter(){
   const van=listas;listas=[]
   for(const {c,n,piezas,hoja,huella} of van){
     c.lista[n]=0
     let cabe=true
     for(const [lote,g] of piezas){
       let en=lote?.poner(g.geometria,g.matriz)
       // Antes de quitar casas, se cierran las hojas vacías de otros materiales.
       if(!en&&lote&&!lote.cabe()&&limpiar(true))en=lote.poner(g.geometria,g.matriz)
       for(let i=0;!en&&lote&&i<16&&echar(lote,c,n);i++)en=lote.poner(g.geometria,g.matriz)
       if(!en){cabe=false;break}
       en[0].visible=true;c.ids[n].push(en)
     }
     // Sin sitio, mejor la versión que ya haya que una casa a medias.
     if(!cabe){
       soltar(c,n)
       if(apurar())c.falla[n]=cuadro+1;else espere(c,n,90)
       continue
     }
     if(hoja)lamina.pintar(hoja,huella)
     c.hecho[n]=1;c.falla[n]=0;c.donde[n]=null
   }
 }
 const junto=c=>c.d<=AL_LADO+2*DELANTE&&alLado(c,ojo,frente)
 // Está al lado, o da la cara y cae en la pantalla o cerca de sus costados.
 const seVe=c=>junto(c)||!c.fuera&&!c.lado
 // De la llegada de un viaje hasta que no falta nada, y diez segundos como mucho:
 // se va deprisa y antes lo que se ve.
 let llega=0
 let descansa=0
 function trabajar(hasta){
   if(!obra&&cuadro<descansa&&!ritmo.prisa)return
   // Lo que hace falta, en orden: se mira una vez por cuadro y no con cada casa.
   const toca=(c,n)=>!(c.hecho[n]||c.lista[n]||vetada(c,n)||c.q>tope[n]+HOLGURA.levanta[n]||n===2&&!c.hecho[1]&&!c.lista[1]||!n&&(c.hecho[1]||c.q<media&&!vetada(c,1))||hechas&&hechas.lector(c.casilla)===undefined)
   let fila
   while(performance.now()<hasta){
     if(!obra){
       if(!fila){
         fila=[]
         for(const c of alrededor())for(const n of niveles)if(toca(c,n))fila.push([c,n,c.q+(n===2?28:0)+(!llega||junto(c)&&n<2?0:seVe(c)?1e3:2e3)])
         // Si no hay nada que hacer, se vuelve a mirar dentro de unos cuadros.
         if(!fila.length){acopio();descansa=cuadro+8;return}
         fila.sort((a,b)=>b[2]-a[2])
       }
       let c,n;do{if(!fila.length)break;[c,n]=fila.pop()}while(!toca(c,n))
       if(!c||!toca(c,n)){fila=null;continue}
       obra={c,n,pasos:construir(c,n)}
     }
     const mia=obra
     let hecha=true
     try{hecha=mia.pasos.next().done}
     catch(e){avisaFallo(e);soltar(mia.c,mia.n);espere(mia.c,mia.n,90)}
     if(hecha&&obra===mia)obra=null
   }
 }
 function mostrar(c,nivel){
   for(const n of niveles)for(const [malla,id] of c.ids[n])malla.setVisibleAt(id,n===nivel)
   if(nivel>=0!==c.nivel>=0)for(const [o,t] of c.tapados)if(o.parent)tapar(o,t,nivel>=0)
   c.nivel=nivel;c.oculta=false
 }
 // La fachada antigua está fundida con las vecinas. Se aplastan solo sus
 // triángulos, y las piezas sueltas a escala cero; al volver se restauran.
 // Los bajos comerciales conservan su escaparate: ahí se empieza en la imposta.
 // `alto` es para los paños que suben por encima del bajo: algunos arrancan un
 // palmo por debajo de la imposta y se quedaban puestos delante de la nueva.
 function dentro(c,x,margen,alto){
   p.copy(x).sub(c.o)
   const u=p.dot(c.u),v=p.dot(c.v),{mitad,cantos,height,level,tienda,fondo,arriba,atras,falso,nichos,pie}=c.marco
   if(c.marco.fajas.some(([t,w,a,b])=>v>.02&&v<.06&&p.y>a&&p.y<b&&Math.abs(u-t)<w))return !(tienda&&p.y<level-.13)
   const asoma=Math.abs(u)-mitad-margen
   if(asoma>0&&!(v>.02&&cantos.some(([s,e,a,b])=>u*s>0&&asoma<e&&p.y>a&&p.y<b)))return false
   if(v>fondo||p.y>height+arriba||p.y<(tienda?level-(alto?1.1:.13):pie))return false
   if(v<(falso&&p.y>height-falso[0]*level-.1?-falso[1]-.12:p.y>height-.06?-atras:-.03)&&!nichos.some(([l,r,b,t,d])=>u>l&&u<r&&p.y>b&&p.y<t&&v>-d))return false
   return !(v>.06&&c.salvo.some(([a,y,w,h])=>Math.abs(u-a)<w&&p.y>y-.07&&p.y<y+h+.07))
 }
 function* buscar(o,visto){
   if(!o.parent)return
   visto.add(o)
   const {geometry:g}=o,pos=g.attributes.position,ind=g.index
   if(o.isInstancedMesh&&!o.userData.detail)return
   const n=o.isInstancedMesh?o.count:(ind?.count??pos.count)/3,m=new T.Matrix4(),v=[new T.Vector3(),new T.Vector3(),new T.Vector3()],nuevos=new Map()
   for(let i=0;i<n;i++){
     if(i%500===499){yield;if(!o.parent)return}
     let x,z,j=i*3
     if(o.isInstancedMesh){x=o.instanceMatrix.array[i*16+12];z=o.instanceMatrix.array[i*16+14]}
     else{const k=ind?ind.array[j]:j;x=pos.getX(k);z=pos.getZ(k)}
     const cerca=rejilla.get(casilla(x,z))
     if(!cerca)continue
     if(o.isInstancedMesh){o.getMatrixAt(i,m);q.setFromMatrixPosition(m)}
     else v.forEach((x,h)=>x.fromBufferAttribute(pos,ind?ind.array[j+h]:j+h))
     const instancia=o.isInstancedMesh,alto=!instancia&&Math.max(v[0].y,v[1].y,v[2].y)
     const c=duena(cerca,c=>instancia?dentro(c,q,-.02):v.every(x=>dentro(c,x,.03,alto>c.o.y+c.marco.level+.6)),instancia?[q]:v)
     if(!c)continue
     if(!nuevos.has(c))nuevos.set(c,{filas:[],datos:[],...!instancia&&{pos,ind}})
     const l=nuevos.get(c)
     l.filas.push(instancia?i:j)
     if(instancia)l.datos.push(...m.elements)
     else if(ind)l.datos.push(ind.array[j],ind.array[j+1],ind.array[j+2])
     else for(const x of v)l.datos.push(x.x,x.y,x.z)
   }
   yield
   if(!o.parent)return
   // Una lista por pieza eran millones de números sueltos: van en dos tablas seguidas.
   for(const [c,t] of nuevos){
     t.filas=Uint32Array.from(t.filas);t.datos=(t.ind?Uint32Array:Float32Array).from(t.datos)
     guardarTapado(c.tapados,o,t);if(c.nivel>=0)tapar(o,t,true)
   }
 }
 const cero=new T.Matrix4().makeScale(0,0,0),suelta=new T.Matrix4()
 // Los rangos seguidos se suben juntos: cientos de subidas pequeñas cuestan más.
 function rangos(attr,lista,ancho){
   let lo=-1,hi=-1
   for(const i of lista.filas){
     if(lo>=0&&i-hi<900)hi=i+3
     else{if(lo>=0)attr.addUpdateRange(lo*ancho,(hi-lo)*ancho);lo=i;hi=i+3}
   }
   if(lo>=0)attr.addUpdateRange(lo*ancho,(hi-lo)*ancho)
   attr.needsUpdate=true
 }
 function tapar(o,lista,si){
   const {filas,datos,ind,pos}=lista
   if(ind){
     filas.forEach((i,k)=>{for(let j=0;j<3;j++)ind.array[i+j]=datos[k*3+(si?0:j)]})
     rangos(ind,lista,1)
   }else if(pos){
     filas.forEach((i,k)=>{for(let j=0;j<3;j++){const d=k*9+(si?0:j*3);pos.setXYZ(i+j,datos[d],datos[d+1],datos[d+2])}})
     rangos(pos,lista,3)
   }else{
     filas.forEach((i,k)=>o.setMatrixAt(i,si?cero:suelta.fromArray(datos,k*16)))
     o.instanceMatrix.needsUpdate=true
   }
 }
 const vistos=new WeakSet(),cola=[]
 function repasar(){
   for(const s of scene.children)if(s.name.startsWith('Sector '))for(const o of s.children)if(o.isMesh&&!vistos.has(o)){
     const b=o.isInstancedMesh?o.boundingSphere:o.geometry.boundingSphere
     if(b){
       const {center:{x,z},radius:r}=b
       if(!enMarco(x,z,r)){vistos.add(o);leida(o,FACHADAS);continue}
       if(Math.hypot(x-ojo.x,z-ojo.z)-r>pideHasta())continue
       // Una casa suya sigue esperando: primero se apunta, y la malla se mira después.
       let falta=false
       for(const [grupo,q] of esperan)if(aCaja(x,z,q)<r+8){llama(grupo);falta=true}
       if(falta)continue
     }
     vistos.add(o)
     cola.push(o)
   }
 }
 // Reflejo y luz en sombra: se aprovecha la vista de la calle que el juego ya
 // va haciendo cara a cara para los escaparates. Donde no la hay (Eco y
 // móvil), se hace una propia. Solo cambia con la luz del día y al llegar de un
 // viaje: rehecha cada pocos metros, saltaban a la vez todas las fachadas que se
 // veían. La calle de ahora mismo la reflejan los cristales de cerca.
 let rehacer=true,viajando=false
 const miradoDesde=new T.Vector3()
 const otra=graficaNueva(renderer)
 function reflejo(dia,camera){
   // El de antes ha vuelto vacío y los cristales saldrían negros: se hace otro ya.
   if(otra()){pmrem=entorno=origen=previo=previoEn=null;luzEntorno=-9;ultimo=-1e4;espera=40;rehacer=true}
   if(cube.value){
     espera=0
     if(ritmo.prisa?!viajando:ojo.distanceToSquared(miradoDesde)>3600)rehacer=true
     viajando=!!ritmo.prisa;miradoDesde.copy(ojo)
     if(vuelta.value===origen||!(rehacer||viajando||Math.abs(dia-luzEntorno)>.06)||performance.now()-ultimo<900)return
     origen=vuelta.value;ultimo=performance.now();rehacer=false;luzEntorno=dia
     pmrem??=new T.PMREMGenerator(renderer)
     if(entorno?.userDataPropio){entorno.dispose();entorno=null}
     entorno=pmrem.fromCubemap(cube.value,entorno)
     return mat.ambiente(entorno.texture)
   }
   if(espera++<40||Math.abs(dia-luzEntorno)<.2)return
   if(scene.children.some(l=>l.isDirectionalLight&&l.castShadow&&!l.shadow.map))return
   // Sin esto, el juego se paraba al poco de empezar, preparando sombreadores.
   raiz.visible=false
   previo??=preparar(renderer,scene,camera,previoEn??=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType}))
   raiz.visible=true
   if(!previo())return
   previo=null
   pmrem??=new T.PMREMGenerator(renderer)
   const {autoUpdate,needsUpdate}=renderer.shadowMap,antes=entorno
   renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=false
   raiz.visible=false
   const vuelven=sinVivos(scene)
   // Las de volumen no salen: mientras dura la vista vuelven las paredes antiguas.
   antiguas(true)
   entorno=pmrem.fromScene(scene,.007,.2,6200,{size:64,position:q.copy(camera.position)})
   entorno.userDataPropio=true
   antiguas(false);vuelven();raiz.visible=true
   Object.assign(renderer.shadowMap,{autoUpdate,needsUpdate})
   mat.ambiente(entorno.texture);antes?.dispose();luzEntorno=dia;origen=null
 }
 function antiguas(si){for(const c of alrededor())if(c.nivel>=0)for(const [o,l] of c.tapados)if(o.parent)tapar(o,l,!si)}
 // Distancia de la cámara a la fachada, no a su centro.
 const ojo=new T.Vector3(),frente=new T.Vector3(),mirado=new T.Vector3(),mirador=new T.Vector3()
 // Los dos costados de lo que ve la cámara, abiertos GIRO de más: esto se mira cada
 // cuatro cuadros, y al girar no puede faltar una casa. Solo cuenta en planta.
 const costados=[[0,0],[0,0]],sol=new T.Vector3()
 let sombrea=false
 function abrir(camera){
   // Mirando hacia arriba o hacia abajo se abren las esquinas; si es mucho, no se quita nada.
   const l=Math.hypot(frente.x,frente.z),t=Math.tan(camera.fov*Math.PI/360),d=l-Math.abs(frente.y)*t
   costados.vale=lados&&d>.3
   if(!costados.vale)return
   const a=Math.atan(t*camera.aspect/d)+GIRO,x=frente.x/l,z=frente.z/l,s=Math.sin(a),k=Math.cos(a)
   costados.vale=a<1.5
   costados[0][0]=x*s-z*k;costados[0][1]=z*s+x*k
   costados[1][0]=x*s+z*k;costados[1][1]=z*s-x*k
 }
 // `p` va de la fachada a la cámara. Fuera si sus dos puntas quedan pasado el mismo costado.
 function aUnLado(c){
   if(!costados.vale)return false
   for(const [x,z] of costados)if(-(p.x*x+p.z*z)+Math.abs(c.u.x*x+c.u.z*z)*c.marco.mitad<-VUELO)return true
   return false
 }
 function lejania(c){
   p.copy(ojo).sub(c.o)
   const u=p.dot(c.u),v=p.dot(c.v),du=Math.max(0,Math.abs(u)-c.marco.mitad)
   c.d=Math.hypot(du,v)*c.corto
   c.espalda=espaldas&&deEspaldas(v,c.espalda)
   c.q=c.espalda?1e9:relegada(c.f.calles,aqui,v<-1.5)?relego(c.d):c.d
   const detras=c.d>40&&p.dot(frente)>c.marco.mitad+6
   // De espaldas no se ve la cara; detrás de la cámara, solo en el espejo y hasta donde llega.
   const detrasDe=v<-1.5
   c.sombra=(detrasDe||detras)&&sombrea&&daSombra(p,sol,c.marco.height,c.marco.mitad)
   c.fuera=(detrasDe||detras&&c.d>ESPEJO)&&!c.sombra
   c.reves=detrasDe
   // Las que caen a un lado de la pantalla siguen puestas: dan sombra y salen en el espejo.
   c.lado=c.sombra?1:detras?2:aUnLado(c)?1:0
 }
 const base=c=>c.hecho[1]?1:0
 function completas(lista){
   const si=new Set(),cola=[]
   let suma=0
   for(const c of lista)if(!c.fuera&&!c.reves&&(c.hecho[0]||c.hecho[1])&&c.d<lejos){
     suma+=c.triangulos[base(c)]
     // La que ya está completa aguanta algo más, para no ir y venir.
     if(c.hecho[2]){const d=c.d-(c.nivel===2?6:0);if(d<cerca)cola.push([d,c])}
   }
   cola.sort((a,b)=>a[0]-b[0])
   for(const [,c] of cola){
     suma+=c.triangulos[2]-c.triangulos[1]
     if(suma>TOPE)break
     si.add(c)
   }
   return si
 }
 // Al soltar, o si falta la versión que toca, se enseña la que haya.
 function toca(c,extra,finas){
   if(!activas||!c.tapados.size||c.espalda||c.d>lejos+extra)return -1
   if(finas?.has(c))return 2
   if(c.hecho[1]&&(!c.hecho[0]||c.d<media+(c.nivel===1?8:0)))return 1
   return c.hecho[0]?0:c.hecho[1]?1:-1
 }
 const faltan=(vale,hasta=lejos)=>alrededor().filter(c=>c.q<lejos&&!c.hecho[0]&&!c.hecho[1]&&!vetada(c,0)&&vale(c)).length+[...esperan.values()].filter(q=>aCaja(ojo.x,ojo.z,q)<hasta).length
 const enCola=()=>cola.length+(busca?1:0)+listas.length+altas.length
 return {levantar,raiz,casas,lotes,lamina,
   // Para medir el coste de esta parte sola.
   activar(v){this.apagada=!v},
   get pendientes(){return faltan(()=>true)+enCola()},
   // Lo que hace falta para levantar el velo de un viaje. Lo que queda lejos
   // y detrás de la cámara o a un lado se acaba enseguida, ya jugando.
   get aLaVista(){return faltan(seVe)+enCola()},
   // Y esto no puede faltar: se vería al girarse nada más llegar.
   get alLado(){return faltan(junto,AL_LADO+DELANTE)+(ronda?0:enCola())},
   get bytes(){return cuenta.usado},
   actualizar(camera,activa,rhythm,centro=camera.position){
     if(!casas.length&&!altas.length&&!esperan.size)return
     activa=activa&&!this.apagada
     ojo.copy(camera.position);camera.getWorldDirection(frente);abrir(camera)
     // Una búsqueda a medias ya tiene elegidas sus casas: se espera a que acabe.
     if(!busca)fichas?.poda()
     // Un giro brusco o un cambio de vista se miran ya, sin esperar a su cuadro.
     const gira=frente.dot(mirado)<.99||ojo.distanceToSquared(mirador)>4
     // Lejos de las calles no hay nada que hacer.
     if((!(llamadas++%20)||ritmo.prisa)&&esperan.size)acercarse(centro)
     const lista=alrededor()
     if(!lista.length&&!cola.length&&!altas.length)return
     if((!(cuadro++%20)||ritmo.prisa)&&!altas.length)repasar()
     if(ritmo.prisa){llega=cuadro+600;if(!ronda&&!this.alLado){ronda=1;acercarse()}}
     else{ronda=0;if(llega&&(cuadro>llega||cuadro%20===1&&!this.pendientes))llega=0}
     let faltan=!!llega&&!small
     if(cuadro%4===1||gira||activa!==activas){
       activas=activa;mirado.copy(frente);mirador.copy(ojo)
       sombrea=renderer.shadowMap.enabled&&!!sun?.castShadow
       if(sombrea)sol.subVectors(sun.position,sun.target.position).normalize()
       for(const c of lista)lejania(c)
       const finas=cerca&&activa?completas(lista):null
       for(const c of lista){
         if(!c.hecho[0]&&!c.hecho[1]&&c.q<90)faltan=true
         const n=toca(c,c.nivel>=0?8:0,finas)
         if(n>=0&&c.fuera&&c.nivel>=0){
           // Se deja de dibujar sin devolver la antigua, que tampoco se ve.
           if(!c.oculta){c.oculta=true;for(const l of c.ids)for(const [malla,id] of l)malla.setVisibleAt(id,false)}
           if(n!==c.nivel)c.nivel=n
           continue
         }
         if(c.oculta){c.oculta=false;for(const [malla,id] of c.ids[c.nivel]??[])malla.setVisibleAt(id,true)}
         if(n!==c.nivel)mostrar(c,n)
         if(c.nivel>=0)for(const [malla,id] of c.ids[c.nivel])malla.apartar(id,c.lado)
       }
       aligerar();limpiar(false)
       if(junta){juntar();esconder()}
       this.faltan=faltan
     }
     if(activa){
       // Al llegar de golpe a la calle se construye deprisa; de camino, a ratos.
       if(altas.length||busca||cola.length||obra||cuadro>=descansa)turnos.trabaja('fachadas',this.faltan||cola.length+altas.length>8?small?6:9:small?.8:1.2,ms=>{
         const fin=performance.now()+(ritmo.prisa?ronda?3:4:1)*ms
         if(registro.avanzar(fin,apuntar))caduca=true
         while((busca||cola.length)&&performance.now()<fin){
           if(!busca){const o=cola.shift();busca=buscar(o,vistos);busca.o=o}
           if(busca.next().done){leida(busca.o,FACHADAS);busca=null}
         }
         trabajar(fin)
       },false,this.faltan)
       if(listas.length&&cuadro%(ritmo.prisa?1:this.faltan?4:SUBE)===0)meter()
     }
     if(!activa||!lista.some(c=>c.nivel>=0))return
     reflejo(rhythm.light,camera)
     mat.noche.value=1-rhythm.light
   }}
}
