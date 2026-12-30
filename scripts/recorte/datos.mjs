// Nivel «datos»: medidas y sitios, sin mallas. El juego dibuja la ciudad a su manera.
import {Color} from 'three'
import {special,summitBlock,visits} from '../../src/visits.js'
import {civicBlock,openCourt,railBlock,suspended} from '../../src/civic.js'
import {laneWidth} from '../../src/streets.js'
import {plaza,station} from '../../src/town.js'
import {Surface,ball,box,cone,tube} from '../../src/art.js'
import {civicCentre} from '../../src/civicView.js'
import {bayerView} from '../../src/bayerView.js'
import {merchants,berries} from '../../src/bayerPaint.js'
import {offset} from '../../src/ratlla.js'
import {canopies} from '../../src/evening.js'
import {arbolado as delCasco} from '../../src/arboladoCasco.js'
import {arbolado,matasSueltas} from '../../src/flora/arbolado.js'
import {palmeras} from '../../src/flora/plantado/palmeras.js'
import {arboles as deParques,palmeras as palmerasDeParques} from '../../src/parques.js'
import {arbolesFuera,palmerasTorre} from '../../src/singulares/arbolado.js'
import {LADO,baldosaDe,caja,cortaLinea,cortaRecinto,dentro,junta,limites,toca} from './zona.mjs'
import {casas} from './ciudad.mjs'

// Metros entre las cotas del suelo.
export const PASO=6
const r2=v=>Math.round(v*100)/100,r3=v=>Math.round(v*1000)/1000
const pts=p=>p.map(q=>q.map(r2))
const hex=c=>'#'+new Color(c).getHexString()
const nombres={'#f2eee8':'teatro','#decaab':'ajuntament','#e6ab83':'moll'}
const comun=(b,altura)=>({p:pts(b.p),h:r2(b.h),base:r2(altura(...b.p[0]))})

function edificios(c,i,j,zona,llano){
 const receta=casas(c,i,j,zona,llano),altura=llano?()=>0:c.altura,lista=[],de=new Map()
 for(const b of receta?.group??[]){
   if(b.fuera||!(b.h>0))continue
   const color=b.veranda?.cover.body??b.home?.tint??b.family?.tint??b.hotel?.body??b.civic
   const e={p:pts(b.p),h:r2(b.h),base:r2(b.base),plantas:b.levels}
   if(b.holes?.length)e.huecos=b.holes.map(pts)
   const caras=[...new Set([...Object.keys(b.fronts??{}),...Object.keys(b.elevations??{})].map(Number))]
   if(caras.length)e.frentes=caras.sort((a,b)=>a-b)
   if(color)e.color=hex(color)
   if(b.overhang)e.vuela=true
   const obra=nombres[civicBlock(b)]
   if(obra)e.obra=obra
   lista.push(e);de.set(b.p,e)
 }
 // Los que Brisa dibuja aparte van con su volumen: así chocan y salen en el plano.
 for(const b of c.cells.get(i+','+j)??[]){
   if(openCourt(b)||suspended(b)||!toca(limites(b.p),zona))continue
   if(special(b))lista.push({...comun(b,altura),singular:true})
   else if(summitBlock(b)||railBlock(b))lista.push({...comun(b,altura),aparte:true})
 }
 if(''+baldosaDe(station[0])===i+','+j&&toca(limites(station),zona))lista.push({...comun({p:station,h:8.25},altura),obra:'estacion'})
 return {lista,de}
}

// Un comercio va en la baldosa de su pared, con el tramo de fachada que ocupa.
export function comercios(c,zona){
 const porBaldosa=new Map(),lista=[]
 for(const [n,fila] of c.catalog.entries()){
   if(!dentro(zona,fila.p))continue
   const {id,name,sign,trade,address,p,walk,wall}=fila,estilo=c.estilos[n],pared=wall&&c.buildings[wall[0]]?.p
   const local={id,nombre:name,rotulo:sign||name,tipo:trade,direccion:address,p,puerta:walk,colores:estilo.palette.slice(0,3),dibujo:c.artwork[estilo.elevation]}
   const k=baldosaDe(pared?.[0]??p)+''
   if(!porBaldosa.has(k))porBaldosa.set(k,[])
   porBaldosa.get(k).push({n:lista.length,pared,wall,id})
   lista.push(local)
 }
 return {lista,porBaldosa}
}
function cuelga({lista,de},grupo,suyos){
 for(const {n,pared,wall,id} of suyos){
   // Una puerta medida más adentro manda sobre el volumen del Catastro.
   const medida=grupo?.find(b=>b.elevations?.[0]?.retailBase?.id===id)
   const e=de.get(medida?.p??pared)
   if(!e)continue
   const [,cara,lado,desde,hasta]=wall
   ;(e.locales??=[]).push({local:n,cara,lado,de:r2(desde),a:r2(hasta)})
 }
 return lista
}

// Lo hecho a mano: Ajuntament, teatro, Moll y el entorno de Pérez Bayer.
export const formas=['caja','cilindro','bola','cono']
export function obras(c,llano){
 if(c.obras?.[+!!llano])return c.obras[+!!llano]
 const piezas=[],caras=[],rotulos=[],pinturas=[],altura=llano?()=>0:c.altura
 const forma=g=>g===tube?1:g===ball?2:g===cone?3:0
 const add=(g,color,x,y,z,w,h,d,giro=0,rx=0,rz=0)=>piezas.push([forma(g),new Color(color).getHex(),...[x,y,z,w,h,d,giro,rx,rz].map(r3)])
 const batch={add,block:(...a)=>add(box,...a)}
 const cristal=(...a)=>{const color=a.pop();caras.push({p:a.map(q=>q.map(r3)),color:hex(color),cristal:true})}
 const cubierta=(...a)=>{const color=a.pop();caras.push({p:a.map(q=>q.map(r3)),color:hex(color)})}
 const letters=(texto,x,y,z,giro,w,h,fondo,tinta)=>rotulos.push({texto,p:[x,y,z].map(r3),giro:r3(giro),w,h,fondo,tinta})
 const Seto=ball,Flor=ball,nada=()=>{}
 civicCentre({batch,glass:{quad:cristal},roof:{tri:cubierta,quad:cubierta},height:altura,plants:{Seto,Flor},lights:[],square:nada,palm:nada,letters})
 const suelto=()=>new Surface()
 bayerView({plan:c.plan.bayer,height:altura,paving:suelto(),asphalt:suelto(),paint:suelto(),lights:[],plants:{Seto,Flor},glass:box,pine:nada,palm:nada,
   local(origen,g,color,dx,dz,y,w,h,d,giro=0,rx,rz){const [x,z,a]=offset(origen,dx,dz);add(g,color,x,y,z,w,h,d,a+giro,rx,rz)},
   letter:(texto,[x,z,a],y,w,h,giro,fondo,tinta)=>letters(texto,x,y,z,a+giro,w,h,fondo,tinta),
   paintedWall:(dibuja,[x,z,a],y,w,h,puntos)=>pinturas.push({id:dibuja===merchants?'mural':dibuja===berries?'rosa':'pintura-'+pinturas.length,p:[x,y,z].map(r3),giro:r3(a),w,h,puntos})
 })
 return (c.obras??=[])[+!!llano]={piezas,caras,rotulos,pinturas}
}

const especie={pine:'pino',orchard:'copa',scrub:'mata',cypress:'cipres',naranjo:'naranjo',buganvilla:'buganvilla'}
const arboleda={tree:'copa',plane:'copa',olive:'copa',pine:'pino',palm:'palmera',datilera:'palmera',potPalm:'palmera',cypress:'cipres',oleander:'mata'}
const mueble={lamp:'farola',lantern:'farol',bench:'banco',post:'pivote',bollard:'pivote',peg:'pivote',stone:'pivote',litter:'papelera',bin:'papelera',container:'contenedor',recycle:'contenedor',
 signal:'semaforo',sign:'senal',rack:'aparcabicis',panel:'panel',rail:'barandilla',fountain:'fuente'}
// Muebles y árboles de toda la ciudad, una vez, repartidos por baldosas.
function sueltos(c){
 if(c.sueltos)return c.sueltos
 const muebles=new Map(),arboles=new Map(),puestos=new Map()
 const pon=(mapa,p,v)=>{const k=baldosaDe(p)+'';if(!mapa.has(k))mapa.set(k,[]);mapa.get(k).push(v)}
 // Un mismo árbol puede estar en dos listas: manda la primera.
 const arbol=(x,z,especie,radio,alto)=>{
   const i=Math.round(x),j=Math.round(z)
   for(let a=i-1;a<=i+1;a++)for(let b=j-1;b<=j+1;b++)if(puestos.has(a+','+b))return
   puestos.set(i+','+j,1);pon(arboles,[x,z],{x:r2(x),z:r2(z),especie,...radio&&{radio:r2(radio)},...alto&&{alto:r2(alto)}})
 }
 // Cada barrio apunta lo suyo con sus nombres. Lo que no está en las dos tablas es obra
 // de ese sitio (una pérgola, un columpio) y se queda en Brisa.
 for(const plano of [...Object.values(c.plan),...c.plan.viario?.lots??[]])for(const lista of [plano?.fixtures,plano?.props,plano?.sites,plano?.trees])if(Array.isArray(lista))for(const f of lista){
   const tipo=f?.kind??f?.type,[x,z,giro]=f?.p??f?.q??[]
   if(!Number.isFinite(x)||!Number.isFinite(z))continue
   if(arboleda[tipo])arbol(x,z,arboleda[tipo],f.copa,f.h)
   else if(mueble[tipo])pon(muebles,[x,z],{tipo:mueble[tipo],x:r2(x),z:r2(z),giro:r3(f.yaw??giro??-(f.a??0))})
 }
 // La plaza de Sant Tomàs lleva sus propias listas.
 for(const [x,z,alto] of [...plaza.palms,...plaza.datileras])arbol(x,z,'palmera',0,alto)
 for(const [tipo,p] of [['banco',plaza.benches],['farola',plaza.lamps],['fuente',[plaza.fountain]]])for(const [x,z,giro=0] of p)pon(muebles,[x,z],{tipo,x,z,giro:r3(giro)})
 for(const [x,z,radio] of delCasco.flatMap(t=>t.p))arbol(x,z,'copa',radio)
 for(const t of deParques)arbol(t.x,t.z,especie[t.kind]??'copa',t.r,t.h)
 for(const t of arbolesFuera)arbol(t.x,t.z,especie[t.kind]??'copa',t.r,t.h)
 for(const [x,z,alto] of [...palmeras,...palmerasTorre,...palmerasDeParques])arbol(x,z,'palmera',0,alto)
 return c.sueltos={muebles,arboles,arbol}
}
function medidos(c,i,j){
 const {arboles,arbol}=sueltos(c)
 c.medidas??=new Set()
 if(!c.medidas.has(i+','+j)){
   c.medidas.add(i+','+j)
   for(const t of [...arbolado(i*LADO,j*LADO)??[],...matasSueltas(i*LADO,j*LADO)])arbol(t.x,t.z,especie[t.kind]??t.kind,t.r,t.h)
 }
 return arboles.get(i+','+j)??[]
}

export function baldosa(c,i,j,{zona,llano,tiendas}){
 const cuadro=caja(i,j),corte=junta(cuadro,zona),aqui=p=>dentro(corte,p),altura=llano?()=>0:c.altura
 const casa=edificios(c,i,j,zona,llano),k=i+','+j,{map}=c
 const grupo=casas(c,i,j,zona,llano)?.group
 const lineas=(p,datos)=>toca(limites(p),corte)?cortaLinea(p,corte).map(q=>({...datos,p:pts(q)})):[]
 const recinto=(p,datos)=>{if(!toca(limites(p),corte))return [];const q=cortaRecinto(p,corte);return q?[{...datos,p:pts(q)}]:[]}
 const {piezas,caras,rotulos,pinturas}=obras(c,llano)
 const t={
   edificios:cuelga(casa,grupo,tiendas.porBaldosa.get(k)??[]),
   calles:map.roads.flatMap(r=>lineas(r.p,{id:r.id,nombre:r.name||undefined,tipo:r.kind,ancho:r2(laneWidth(r)),aPie:!!r.walk||undefined,unSentido:!!r.one||undefined})),
   pasos:map.crossings.filter(aqui).map(([x,z,giro,ancho])=>({x,z,giro,ancho})),
   suelos:[...map.parks.flatMap(p=>recinto(p,{tipo:'park'})),...map.surfaces.flatMap(([tipo,p])=>recinto(p,{tipo}))],
   piscinas:map.pools.filter(p=>aqui(p[0])).map(pts),
   muros:map.walls.flatMap(([tipo,p])=>lineas(p,{tipo})),
   vias:map.tracks.filter(([tipo])=>tipo==='rail').flatMap(([,p])=>lineas(p,{})).map(v=>v.p),
   costa:lineas(map.shore,{}).map(v=>v.p),
   arboles:medidos(c,i,j).filter(t=>aqui([t.x,t.z])),
   muebles:(sueltos(c).muebles.get(k)??[]).filter(t=>aqui([t.x,t.z])),
   aparcados:c.plan.parked.filter(v=>aqui(v.p)).map(({p:[x,z],a,seed})=>({x:r2(x),z:r2(z),giro:r3(-a),azar:r3(seed??0)})),
   toldos:canopies.filter(t=>aqui(t.p)).map(({name,p:[x,z,giro],width,depth})=>({local:name,x,z,giro,ancho:width,fondo:depth})),
   piezas:piezas.filter(q=>aqui([q[2],q[4]])),
   caras:caras.filter(q=>aqui([q.p[0][0],q.p[0][2]])),
   rotulos:rotulos.filter(q=>aqui([q.p[0],q.p[2]])),
   pinturas:pinturas.filter(q=>aqui([q.p[0],q.p[2]])).map(({puntos,...q})=>({...q,imagen:q.id+'.webp'})),
   singulares:visits.flatMap(([nombre,[x,z],giro],n)=>aqui([x,z])?[{n,nombre,x,y:r2(altura(x,z)),z,giro}]:[])
 }
 for(const [q,v] of Object.entries(t))if(!v.length)delete t[q]
 if(!Object.keys(t).length)return
 // Cotas en centímetros, por filas de norte a sur. La baldosa entera, aunque se recorte lo demás.
 const lado=LADO/PASO+1,cotas=[]
 for(let b=0;b<lado;b++)for(let a=0;a<lado;a++)cotas.push(Math.round(altura(cuadro[0]+a*PASO,cuadro[1]+b*PASO)*100))
 return {i,j,...t,...!llano&&{suelo:{paso:PASO,lado,cotas}}}
}
