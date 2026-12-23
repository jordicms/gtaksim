import * as T from 'three'
import {porPasos,apta,medidas,HUELLA} from './alzado.js'
import {axes} from '../../parcelasA/relieve.js'
import {oficios} from './oficios.js'
import {platePosition} from '../../fronts.js'
import {estimado} from './estimado.js'
import {caras,RESERVA} from './caras.js'

// Carrer Sant Tomàs entero con las fachadas en volumen, en las dos aceras y en
// las esquinas y medianeras que se ven desde ella. Qué caras son lo dice
// caras.js, que genera scripts/acabado/fachadas.mjs mirando desde la calzada.
export const calle={x0:-1055,x1:-835,z0:-565,z1:50}
// Lo que se eligió a mano en la casa de muestra; en el resto sale por sorteo.
const propias={'-985.3,-190.2':{contador:.405,clima:[.235,1],encendidas:[2],recerco:true}}
// Hasta dónde llega cada versión, en metros desde la cámara a la fachada.
const alcance=small=>small?{lejos:70,cerca:0}:{lejos:240,cerca:32}
// Triángulos a la vista como mucho; con su sombra se dibujan dos veces. Cuando
// hay muchas casas delante, el detalle completo se queda en las más próximas.
const TOPE=72000
// En el móvil, menos materiales: menos llamadas.
export const funde={piedra:'vario',madera:'vario',mate:'vidrio'}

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
   if(x<calle.x0||x>calle.x1||z<calle.z0||z>calle.z1)continue
   const suyas=[]
   for(let i=0;i<block.p.length;i++){
     const desde=caras[claveDe(block,i)]
     if(desde===undefined)continue
     const a=axes(block,i),medido=block.elevations?.[i]
     // Un registro con piezas que aún no sabemos hacer se deja como estaba.
     if(medido?!apta(medido,a):a.length<.12)continue
     suyas.push({block,i,spec:medido??estimado(block,i,desde/10),desde:desde/10})
   }
   const vecinas=new Set(suyas.map(f=>f.i)),n=block.p.length
   redondear(block,suyas)
   for(const f of suyas){
     const losa=block.elevations?.[(f.i+1)%n]?.cornerSlab
     if(losa&&vecinas.has((f.i+1)%n)&&!f.spec.cornerSlab)f.spec={...f.spec,losaVecina:losa}
     out.push(Object.assign(f,{vecinas}))
   }
 }
 return out
}

export function tramo({scene,renderer,world},maps,small){
 const raiz=new T.Group(),casas=[],mat=oficios(maps),{cube}=world.environment,{lejos,cerca}=alcance(small)
 raiz.name='Fachadas en volumen';scene.add(raiz)
 const lotes={},[W,H]=HUELLA,p=new T.Vector3(),q=new T.Vector3()
 let activas=false,cuadro=0,pmrem,entorno,origen,luzEntorno=-9,ultimo=0,espera=0,obra=null,busca=null
 const capas=Math.min(renderer.getContext().getParameter(35071),640),px=new Uint8Array(W*H*4*capas)
 for(let i=0;i<px.length;i+=4){px[i]=px[i+3]=255}
 const rastro=mat.rastro.value=new T.DataArrayTexture(px,W,H,capas)
 rastro.minFilter=rastro.magFilter=T.LinearFilter
 // Una sola llamada de dibujo por material para toda la calle. El sitio se
 // reserva al arrancar, así que añadir una casa solo copia sus vértices.
 for(const nombre of Object.keys(mat.lote)){
   if(small&&funde[nombre])continue
   const n=RESERVA[small?'movil':'ordenador'][nombre]
   if(!n)continue
   const malla=lotes[nombre]=new T.BatchedMesh(Object.keys(caras).length*2,n[0],n[1],mat.lote[nombre])
   malla.name='Fachadas · '+nombre;malla.sortObjects=false;malla.perObjectFrustumCulled=false;malla.frustumCulled=false
   malla.castShadow=!['vidrio','mate'].includes(nombre);malla.receiveShadow=true;malla.visible=false
   // Lo opaco va delante de todo: así no se pinta lo que luego tapa.
   malla.renderOrder={vario:-9,piedra:-8,madera:-7,revoco:-6,ladrillo:-5,vidrio:2,mate:3,hierro:4}[nombre]
   if(nombre==='hierro')malla.customDepthMaterial=mat.sombra
   raiz.add(malla)
 }
 // Casillas de 6 m para encontrar deprisa de quién es cada triángulo antiguo.
 const rejilla=new Map(),puestas=new Set(),casilla=(x,z)=>Math.floor(x/6)*4096+Math.floor(z/6)
 function levantar(grupo){
   for(const f of fachadasDe(grupo)){
     // Un sector puede volver a cargarse: sus casas ya están hechas.
     const clave=claveDe(f.block,f.i)
     if(puestas.has(clave))continue
     puestas.add(clave)
     const {block,i,spec}=f,m=medidas(block,i,spec,f),{a,mitad}=m,{point,height,level}=a
     const o=new T.Vector3(...point(0,0,0)),u=new T.Vector3(...point(1,0,0)).sub(o),v=new T.Vector3(...point(0,0,1)).sub(o)
     // Rótulos y banderolas siguen siendo los de siempre.
     const salvo=[...spec.signs??(spec.sign?[spec.sign]:[]),...spec.flag?[[spec.flag[0],spec.flag[1],.2,spec.flag[3]]]:[]].map(([t,y,w,h])=>[(t-.5)*2*mitad,y,w/2+.07,h])
     const f1=block.fronts?.[i]
     if(f1?.plate!=null)salvo.push([(platePosition(f1,2*mitad).t-.5)*2*mitad,level+.08,.69,.75])
     const vida={...propias[block.p[i].map(x=>x.toFixed(1)).join()],capa:casas.length<capas?casas.length:-1,funde:small?funde:undefined}
     const c={block,i,spec,vida,m,o,u,v,salvo,alto:height,capa:vida.capa,hecho:[0,0],triangulos:[0,0],nivel:-1,ids:[[],[]],tapados:new Map(),d:1e9,
       marco:{mitad,height,level,tienda:m.tienda,fondo:m.fondo,arriba:m.arriba,atras:m.atras,falso:m.falso,
         nichos:m.logias.map(g=>[g.l-.12,g.r+.12,g.y-.2,g.t+.25,g.d+.15])}}
     // Fajas del registro más anchas que su muro: sobresalían por los lados.
     c.marco.fajas=(spec.patches||[]).filter(q=>q[1]>2*mitad+.1).map(([t,w,y,h])=>[(t-.5)*2*mitad,w/2+.03,y-.02,y+h+.02])
     casas.push(c)
     const ancho=Math.max(mitad,...c.marco.fajas.map(q=>Math.abs(q[0])+q[1])),pasos=Math.ceil(ancho)+1
     for(const z of [-2,1.5])for(let j=-pasos;j<=pasos;j++){
       const s=j/pasos*(ancho+1),k=casilla(o.x+u.x*s+v.x*z,o.z+u.z*s+v.z*z),l=rejilla.get(k)
       if(!l)rejilla.set(k,[c]);else if(!l.includes(c))l.push(c)
     }
   }
 }
 // Construcción por pasos: la versión ligera de todas y, de las cercanas, la
 // completa. Cada paso dura menos de un par de milisegundos.
 function* construir(c,nivel){
   const pasos=porPasos(c.block,c.i,c.spec,c.vida,!!nivel,c.m)
   let r=pasos.next()
   while(!r.done){yield;r=pasos.next()}
   const listo=Object.entries(r.value.geometrias)
   yield
   for(const [nombre,g] of listo){
     const malla=lotes[nombre]
     if(!malla||malla.unusedVertexCount<g.attributes.position.count||malla.unusedIndexCount<g.index.count||malla.instanceCount>=malla.maxInstanceCount){
       // Sin sitio, mejor la fachada de siempre que una casa a medias.
       c.corta=true;c.hecho[nivel]=-1;return
     }
     const id=malla.addInstance(malla.addGeometry(g))
     malla.setVisibleAt(id,false);malla.visible=true
     c.ids[nivel].push([malla,id]);g.dispose()
     yield
   }
   if(!nivel&&c.capa>=0){
     px.set(r.value.huella,c.capa*W*H*4)
     rastro.addLayerUpdate(c.capa);rastro.needsUpdate=true
     yield
   }
   c.triangulos[nivel]=r.value.triangulos;c.hecho[nivel]=1
   // El sorteo y la luz ya no hacen falta cuando están las dos versiones.
   if(small||nivel)c.m=undefined
 }
 function trabajar(hasta){
   while(performance.now()<hasta){
     if(!obra){
       let mejor=null,nota=1e9
       for(const c of casas)for(const n of small?[0]:[0,1]){
         if(c.hecho[n]||n&&(c.hecho[0]<1||c.d>cerca+34))continue
         const v=c.d+(n?28:0)
         if(v<nota){nota=v;mejor=[c,n]}
       }
       if(!mejor)return
       obra=construir(...mejor)
     }
     if(obra.next().done)obra=null
   }
 }
 function mostrar(c,nivel){
   for(const n of [0,1])for(const [malla,id] of c.ids[n])malla.setVisibleAt(id,n===nivel)
   if(nivel>=0!==c.nivel>=0)for(const [o,t] of c.tapados)if(o.parent)tapar(o,t,nivel>=0)
   c.nivel=nivel
 }
 // La fachada antigua está fundida con las vecinas. Se aplastan solo sus
 // triángulos, y las piezas sueltas a escala cero; al volver se restauran.
 // Los bajos comerciales conservan su escaparate: ahí se empieza en la imposta.
 function dentro(c,x,margen){
   p.copy(x).sub(c.o)
   const u=p.dot(c.u),v=p.dot(c.v),{mitad,height,level,tienda,fondo,arriba,atras,falso,nichos}=c.marco
   if(c.marco.fajas.some(([t,w,a,b])=>v>.02&&v<.06&&p.y>a&&p.y<b&&Math.abs(u-t)<w))return !(tienda&&p.y<level-.13)
   if(u>mitad+margen||u<-mitad-margen||v>fondo||p.y>height+arriba||p.y<(tienda?level-.13:-4))return false
   if(v<(falso&&p.y>height-falso[0]*level-.1?-falso[1]-.12:p.y>height-.06?-atras:-.03)&&!nichos.some(([l,r,b,t,d])=>u>l&&u<r&&p.y>b&&p.y<t&&v>-d))return false
   return !(v>.06&&c.salvo.some(([a,y,w,h])=>Math.abs(u-a)<w&&p.y>y-.07&&p.y<y+h+.07))
 }
 function* buscar(o,visto){
   visto.add(o)
   const {geometry:g}=o,pos=g.attributes.position,ind=g.index
   if(o.isInstancedMesh&&!o.userData.detail)return
   const n=o.isInstancedMesh?o.count:(ind?.count??pos.count)/3,m=new T.Matrix4(),v=[new T.Vector3(),new T.Vector3(),new T.Vector3()],nuevos=new Map()
   for(let i=0;i<n;i++){
     if(i%1500===1499)yield
     let x,z,j=i*3
     if(o.isInstancedMesh){x=o.instanceMatrix.array[i*16+12];z=o.instanceMatrix.array[i*16+14]}
     else{const k=ind?ind.array[j]:j;x=pos.getX(k);z=pos.getZ(k)}
     const cerca=rejilla.get(casilla(x,z))
     if(!cerca)continue
     if(o.isInstancedMesh){o.getMatrixAt(i,m);q.setFromMatrixPosition(m)}
     else v.forEach((x,h)=>x.fromBufferAttribute(pos,ind?ind.array[j+h]:j+h))
     for(const c of cerca){
       if(!(o.isInstancedMesh?dentro(c,q,-.02):v.every(x=>dentro(c,x,.03))))continue
       if(!nuevos.has(c))nuevos.set(c,o.isInstancedMesh?[]:Object.assign([],{pos,ind}))
       nuevos.get(c).push(o.isInstancedMesh?[i,m.clone()]:ind?[j,[0,1,2].map(h=>ind.array[j+h])]:[j,v.map(x=>x.toArray())])
       break
     }
   }
   yield
   if(!o.parent)return
   for(const [c,t] of nuevos){c.tapados.set(o,t);if(c.nivel>=0)tapar(o,t,true)}
 }
 const cero=new T.Matrix4().makeScale(0,0,0)
 // Los rangos seguidos se suben juntos: cientos de subidas pequeñas cuestan más.
 function rangos(attr,lista,ancho){
   let lo=-1,hi=-1
   for(const [i] of lista){
     if(lo>=0&&i-hi<900)hi=i+3
     else{if(lo>=0)attr.addUpdateRange(lo*ancho,(hi-lo)*ancho);lo=i;hi=i+3}
   }
   if(lo>=0)attr.addUpdateRange(lo*ancho,(hi-lo)*ancho)
   attr.needsUpdate=true
 }
 function tapar(o,lista,si){
   if(lista.ind){
     for(const [i,x] of lista)for(let j=0;j<3;j++)lista.ind.array[i+j]=si?x[0]:x[j]
     rangos(lista.ind,lista,1)
   }else if(lista.pos){
     for(const [i,x] of lista)x.forEach((v,j)=>lista.pos.setXYZ(i+j,...si?x[0]:v))
     rangos(lista.pos,lista,3)
   }else{
     for(const [i,m] of lista)o.setMatrixAt(i,si?cero:m)
     o.instanceMatrix.needsUpdate=true
   }
 }
 const vistos=new WeakSet(),cola=[]
 function repasar(){
   for(const c of casas)for(const o of c.tapados.keys())if(!o.parent)c.tapados.delete(o)
   for(const s of scene.children)if(s.name.startsWith('Sector '))for(const o of s.children)if(o.isMesh&&!vistos.has(o)){
     vistos.add(o)
     const b=o.isInstancedMesh?o.boundingSphere:o.geometry.boundingSphere
     if(b&&(b.center.x+b.radius<calle.x0||b.center.x-b.radius>calle.x1||b.center.z+b.radius<calle.z0||b.center.z-b.radius>calle.z1))continue
     cola.push(o)
   }
 }
 // Reflejo y luz en sombra: se aprovecha la vista de la calle que el juego ya
 // va haciendo cara a cara para los escaparates. Donde no la hay (Eco y
 // móvil), se hace una propia y solo cambia con la luz del día.
 function reflejo(dia,camera){
   if(cube.value){
     espera=0
     if(cube.value===origen||performance.now()-ultimo<900)return
     origen=cube.value;ultimo=performance.now()
     pmrem??=new T.PMREMGenerator(renderer)
     if(entorno?.userDataPropio){entorno.dispose();entorno=null}
     entorno=pmrem.fromCubemap(origen,entorno)
     return mat.ambiente(entorno.texture)
   }
   if(espera++<40||Math.abs(dia-luzEntorno)<.2)return
   if(scene.children.some(l=>l.isDirectionalLight&&l.castShadow&&!l.shadow.map))return
   pmrem??=new T.PMREMGenerator(renderer)
   const {autoUpdate,needsUpdate}=renderer.shadowMap,antes=entorno
   renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=false
   raiz.visible=false
   entorno=pmrem.fromScene(scene,.007,.2,6200,{size:64,position:q.copy(camera.position)})
   entorno.userDataPropio=true
   raiz.visible=true
   Object.assign(renderer.shadowMap,{autoUpdate,needsUpdate})
   mat.ambiente(entorno.texture);antes?.dispose();luzEntorno=dia;origen=null
 }
 // Distancia de la cámara a la fachada, no a su centro.
 const ojo=new T.Vector3(),frente=new T.Vector3()
 function lejania(c){
   p.copy(ojo).sub(c.o)
   const u=p.dot(c.u),v=p.dot(c.v),du=Math.max(0,Math.abs(u)-c.marco.mitad)
   c.d=Math.hypot(du,v)
   // De espaldas no se ve la cara; detrás de la cámara, tampoco nada.
   c.fuera=v<-1.5||c.d>40&&p.dot(frente)>c.marco.mitad+6
 }
 function completas(){
   const si=new Set(),cola=[]
   let suma=0
   for(const c of casas)if(!c.fuera&&c.hecho[0]>0&&c.d<lejos){
     suma+=c.triangulos[0]
     // La que ya está completa aguanta algo más, para no ir y venir.
     if(c.hecho[1]>0){const d=c.d-(c.nivel===1?6:0);if(d<cerca)cola.push([d,c])}
   }
   cola.sort((a,b)=>a[0]-b[0])
   for(const [,c] of cola){
     suma+=c.triangulos[1]-c.triangulos[0]
     if(suma>TOPE)break
     si.add(c)
   }
   return si
 }
 return {levantar,raiz,casas,lotes,
   // Para medir el coste de esta parte sola.
   activar(v){this.apagada=!v},
   get pendientes(){return casas.filter(c=>!c.hecho[0]).length+cola.length},
   actualizar(camera,activa,rhythm){
     if(!casas.length)return
     activa=activa&&!this.apagada
     ojo.copy(camera.position);camera.getWorldDirection(frente)
     // Lejos de la calle no hay nada que hacer.
     const aqui=ojo.x>calle.x0-lejos&&ojo.x<calle.x1+lejos&&ojo.z>calle.z0-lejos&&ojo.z<calle.z1+lejos
     if(!(cuadro++%20)&&aqui)repasar()
     let faltan=false
     if(cuadro%4===1||activa!==activas){
       activas=activa
       for(const c of casas)lejania(c)
       const finas=cerca&&activa?completas():null
       for(const c of casas){
         if(!c.hecho[0]&&c.d<90)faltan=true
         const extra=c.nivel>=0?8:0
         let n=!activa||c.hecho[0]<1||!c.tapados.size||c.d>lejos+extra?-1:finas?.has(c)?1:0
         if(n>=0&&c.fuera&&c.nivel>=0){
           // Se deja de dibujar sin devolver la antigua, que tampoco se ve.
           if(!c.oculta){c.oculta=true;for(const l of c.ids)for(const [malla,id] of l)malla.setVisibleAt(id,false)}
           continue
         }
         if(c.oculta){c.oculta=false;for(const [malla,id] of c.ids[c.nivel]??[])malla.setVisibleAt(id,true)}
         if(n!==c.nivel)mostrar(c,n)
       }
       this.faltan=faltan
     }
     if(activa&&aqui){
       // Al llegar de golpe a la calle se construye deprisa; de camino, a ratos.
       const fin=performance.now()+(this.faltan||cola.length>8?9:small?.8:1.2)
       while((busca||cola.length)&&performance.now()<fin){
         busca??=buscar(cola.shift(),vistos)
         if(busca.next().done)busca=null
       }
       trabajar(fin)
     }
     if(!activa||!casas.some(c=>c.nivel>=0))return
     reflejo(rhythm.light,camera)
     mat.noche.value=1-rhythm.light
   }}
}
