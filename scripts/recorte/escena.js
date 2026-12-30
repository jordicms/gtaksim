// La ciudad de Brisa montada entera, para sacar de ella el suelo, los árboles, el mobiliario
// y las obras hechas a mano. Va dentro de una página de Chrome, porque las láminas de hojas,
// asfalto y losas se pintan en un lienzo. La abre scripts/recorte/escenario.mjs.
//
// Las casas no salen de aquí: las levanta mallas.mjs, igual que en un recorte.
import {Color,InstancedMesh,Matrix3,Matrix4,OctahedronGeometry,Scene,Vector3} from 'three'
import {linkAirport} from '../../src/airfield.js'
import {species} from '../../src/forest.js'
import {forma,materiales} from '../../src/flora/palmera.js'
import {litoral} from '../../src/litoral.js'
import {simulation} from '../../src/sim.js'
import {neutralSurfaces} from '../../src/surfaceMaps.js'
import {survey} from '../../src/survey.js'
import {buildWorld} from '../../src/world.js'
import {LADO} from './zona.mjs'

// Un modelo con más triángulos que esto va una vez, y sus copias son nodos.
const REPETIDO=150
// Lo más fino que esto, en metros, no se ve a la distancia de estos paquetes.
const FINO=.05
const nada=/· lejos$|Palmeras · /
const copas=/copa|Flora · .* · (cerca|lejos)/i
const verde=/Pino|Olivo|Cipres|Eucalipto|Platano|Arce|Seto|Flor|Matojo|Flora|Agave|Césped|copa|tronco|Palmera/i
const de64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0))
let s,map,altura,escena,mundo,fijas

const tonos={road:[1.38,1.28,1.13],pavers:[1,1,1]}
const laminas=new Map()
const redonda=n=>Math.min(1024,2**Math.round(Math.log2(n)))
// Una lámina que no se puede leer se queda sin dibujo, con el color de los puntos.
function lamina(material){
 const imagen=material.map?.image
 const datos=imagen?.data?.length===imagen?.width*imagen?.height*4
 if(!imagen?.getContext&&!datos&&!(imagen instanceof ImageBitmap)||!(imagen.width>1))return
 const tipo=material.customProgramCacheKey?.().split('-')[0],tono=tonos[tipo]
 if(!laminas.has(material.map))laminas.set(material.map,{id:(tipo==='road'?'asfalto':tipo==='pavers'?'losas':material.name||'lamina').normalize('NFD').replace(/[^A-Za-z0-9]+/g,'-').toLowerCase()+'-'+laminas.size,
   imagen,tono,datos,alReves:material.map.flipY,calada:material.alphaTest>0||material.transparent})
 return laminas.get(material.map)
}
const pintadas=new Map()
window.pintaLamina=id=>{
 if(pintadas.has(id))return pintadas.get(id)
 let {imagen,tono,calada,datos}=[...laminas.values()].find(l=>l.id===id),c=document.createElement('canvas')
 c.width=redonda(imagen.width);c.height=redonda(imagen.height)
 const q=c.getContext('2d',{willReadFrequently:true});
 if(datos){
   const l=document.createElement('canvas');l.width=imagen.width;l.height=imagen.height
   l.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(imagen.data),imagen.width,imagen.height),0,0);imagen=l
 }
 q.drawImage(imagen,0,0,c.width,c.height)
 let agujeros=false,suma=[0,0,0],peso=0
 const d=q.getImageData(0,0,c.width,c.height),a=d.data
 for(let i=0;i<a.length;i+=4){
   if(a[i+3]<250)agujeros=true
   if(a[i+3]>100){peso++;for(let k=0;k<3;k++)suma[k]+=(a[i+k]/255)**2.2*(tono?.[k]??1)}
   if(tono)for(let k=0;k<3;k++)a[i+k]=255*Math.min(1,(a[i+k]/255)**2.2*tono[k])**(1/2.2)
 }
 if(tono)q.putImageData(d,0,0)
 calada&&=agujeros
 // El borde de una hoja se mezcla con lo transparente de al lado: que tenga su color y no negro.
 const media=suma.map(v=>v/Math.max(1,peso)),hoja=media.map(v=>255*Math.min(1,v)**(1/2.2))
 if(calada)for(let i=0;i<a.length;i+=4)if(a[i+3]<24){for(let k=0;k<3;k++)a[i+k]=hoja[k];a[i+3]=0}
 const tipo=calada?'image/png':'image/jpeg',r={tipo,calada:!!calada,media,ancho:c.width,alto:c.height,bytes:calada?a64(d.data):c.toDataURL(tipo,.86).split(',')[1]}
 pintadas.set(id,r)
 return r
}

window.monta=async({plano,modelos})=>{
 map=JSON.parse(plano);linkAirport(map);map.street=survey(map);altura=map.street.height
 s=simulation(map)
 const {props}=await litoral(...modelos.map(m=>de64(m).buffer))
 apuntaPoblado()
 escena=new Scene()
 mundo=buildWorld(escena,map,altura,props,{small:false,furniture:s.furniture,surfaces:neutralSurfaces()})
 const fuera=new Set([mundo.dome,mundo.ocean,mundo.mountains,...mundo.dome.userData.ridges??[]])
 // Las manzanas del horizonte repiten las casas, y los barcos van en el mar.
 const lejos=mundo.horizon?.group??mundo.horizon?.root??mundo.horizon?.mesh
 if(lejos)fuera.add(lejos)
 fijas=[...palmeras()];for(const o of escena.children)if(!fuera.has(o))o.traverse(m=>{if(m.isMesh)fijas.push(m)})
 reparteFijas()
}

// Las palmeras van en dos lotes con un dibujante propio: aquí, un tronco y una copa por especie.
function* palmeras(){
 const mats=materiales(false),por=new Map()
 for(const p of mundo.palms.puestas){if(!por.has(p.especie))por.set(p.especie,[]);por.get(p.especie).push(p)}
 for(const [especie,lista] of por)for(const [k,parte] of [[0,'tronco'],[1,'copa']]){
   const m=new InstancedMesh(forma(especie,1)[k],mats[k],lista.length)
   m.name='Palmera '+especie+' '+parte;lista.forEach((p,i)=>m.setMatrixAt(i,p[parte]));yield m
 }
}

// Los árboles del monte van con la silueta sencilla que Brisa usa de lejos. Con todas sus
// hojas, los que están a menos de unos 15 m de una casa o de una calle.
const TRAMA=10
let poblado
function apuntaPoblado(){
 poblado=new Set()
 const pon=(x,z)=>{const i=Math.floor(x/TRAMA),j=Math.floor(z/TRAMA);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)poblado.add((i+a)*1e4+j+b)}
 for(const b of map.buildings)if(b.h>0)for(const [x,z] of b.p)pon(x,z)
 for(const r of map.roads)if(!/path|track|steps|footway/.test(r.kind))for(let i=1;i<r.p.length;i++){const [x,z]=r.p[i-1],[u,v]=r.p[i],n=Math.ceil(Math.hypot(u-x,v-z)/TRAMA)||1;for(let k=0;k<=n;k++)pon(x+(u-x)*k/n,z+(v-z)*k/n)}
}
const enPoblado=(x,z)=>poblado.has(Math.floor(x/TRAMA)*1e4+Math.floor(z/TRAMA))

// {por baldosa: [malla, triángulos o copias]}
let deBaldosa
const clave=(x,z)=>Math.floor(x/LADO)+','+Math.floor(z/LADO)
const p=new Vector3(),n=new Vector3(),m4=new Matrix4(),m3=new Matrix3(),tinta=new Color()
function vale(m){
 return !m.material.isShaderMaterial&&!nada.test(m.name)&&!m.geometry.userData.contact&&m.geometry.attributes.position?.array.length&&!Array.isArray(m.material)
}
function apunta(mapa,m,junto){
 if(!vale(m))return
 const g=m.geometry,k0=new Map(),pon=(k,i)=>{let l=k0.get(k);if(!l)k0.set(k,l=[]);l.push(i)}
 m.updateWorldMatrix(true,false)
 if(m.isInstancedMesh){
   g.boundingBox??(g.computeBoundingBox());const centro=g.boundingBox.getCenter(new Vector3())
   for(let i=0;i<m.count;i++){m.getMatrixAt(i,m4);p.copy(centro).applyMatrix4(m4).applyMatrix4(m.matrixWorld);pon(junto??clave(p.x,p.z),i)}
 }else{
   const q=g.attributes.position,ix=g.index?.array,largo=(ix?ix.length:q.count)/3
   for(let t=0;t<largo;t++){
     let x=0,z=0
     for(let k=0;k<3;k++){p.fromBufferAttribute(q,ix?ix[t*3+k]:t*3+k).applyMatrix4(m.matrixWorld);x+=p.x/3;z+=p.z/3}
     pon(junto??clave(x,z),t)
   }
 }
 for(const [k,l] of k0){let v=mapa.get(k);if(!v)mapa.set(k,v=[]);v.push([m,l])}
}
function reparteFijas(){deBaldosa=new Map();for(const m of fijas)apunta(deBaldosa,m)}

// Los cuadrados que dibuja cada sector al acercarse: su terreno, las vallas y los jardines.
// Se cogen en el momento en que entran en la escena, antes de que lleguen las paredes.
const siluetas=new Map()
function levanta(i,j){
 const id=i+','+j,cx=(i+.5)*LADO,cz=(j+.5)*LADO,tramo={draw:5,load:5,keep:5,detail:5},pon=escena.add
 let suyo=null
 escena.add=function(o){
   if(o?.name?.startsWith('Sector ')){
     if(o.name==='Sector '+id&&!suyo){
       o.userData.updateTrees?.(cx,cz,1e5,1e5);o.userData.updateFences?.(cx,cz,1e5)
       siluetas.clear();o.traverse(m=>{if(/^Flora · .* · lejos$/.test(m.name))siluetas.set(m.name.split(' · ')[1],m)})
       suyo=new Map();o.traverse(m=>{if(m.isMesh&&(m.isInstancedMesh?m.count:1))apunta(suyo,m,id)})
       window.recoge(suyo,i,j)
     }
   }
   return pon.call(this,o)
 }
 try{
   for(let n=0;n<40;n++){mundo.stream.update(cx,cz,true,600,false,{...tramo});if(!mundo.stream.stats().queued)break}
 }finally{escena.add=pon}
}

const categoria=(m,g)=>{
 const nombre=[m.name,g.name,m.material.name].join(' ')
 if(verde.test(nombre)||g.userData.crown)return 'Vegetacion'
 return m.isInstancedMesh?'Mobiliario':'Obras'
}
// Junta las mallas de una baldosa en unas pocas: una por grupo y por lámina.
class Monton{
 pos=[];nor=[];col=[];uv=[];ind=[];n=0
}
const abierta=()=>({grupos:new Map(),copias:new Map(),modelos:new Map(),suelo:null})
const modelos=new Map()
function modeloDe(m){
 const g=m.geometry,k=g.uuid+'/'+m.material.uuid
 if(!modelos.has(k)){
   const lam=lamina(m.material),q=new Monton(),hojas=!!lam?.calada&&copas.test(m.name+' '+g.name)
   mete(q,m,g,null,new Matrix4(),[0,0,0],lam,null,hojas)
   if(hojas&&q.ind.length/6>=250)aclara(q)
   const nombre=(m.name||g.name||m.material.name||'Pieza').replace(/ · cerca$/,'')
   modelos.set(k,{id:modelos.size,nombre,lamina:lam?.id,hojas,monton:q})
 }
 return modelos.get(k)
}
// Una copa muy tupida se queda con la mitad de sus ramos, algo mayores: a unos metros es igual.
function aclara(q){
 const grupo=[...q.pos.keys()].filter(i=>i%3===0).map(i=>i/3),raiz=v=>{while(grupo[v]!==v)v=grupo[v]=grupo[grupo[v]];return v}
 const por=new Map();for(let v=0;v<q.n;v++){const k=[0,1,2].map(e=>q.pos[v*3+e].toFixed(4))+'';if(por.has(k))grupo[raiz(v)]=raiz(por.get(k));else por.set(k,v)}
 for(let t=0;t<q.ind.length;t+=3){grupo[raiz(q.ind[t+1])]=raiz(q.ind[t]);grupo[raiz(q.ind[t+2])]=raiz(q.ind[t])}
 const ramos=new Map();for(let v=0;v<q.n;v++){const r=raiz(v);if(!ramos.has(r))ramos.set(r,[]);ramos.get(r).push(v)}
 if(ramos.size<20)return
 const fuera=new Set();let n=0
 for(const [r,l] of ramos){
   if(n++%2){fuera.add(r);continue}
   const c=[0,1,2].map(e=>l.reduce((s,v)=>s+q.pos[v*3+e],0)/l.length)
   for(const v of l)for(let e=0;e<3;e++)q.pos[v*3+e]=c[e]+(q.pos[v*3+e]-c[e])*1.3
 }
 const ind=[];for(let t=0;t<q.ind.length;t+=3)if(!fuera.has(raiz(q.ind[t])))ind.push(q.ind[t],q.ind[t+1],q.ind[t+2])
 q.ind=ind
}
function mete(q,m,g,triangulos,matriz,[ox,oy,oz],lam,tinte,hojas){
 const {position:P,normal:N,color:C,uv:U}=g.attributes,ix=g.index?.array,mat=m.material,base=mat.color??tinta.set(1,1,1)
 const br=base.r,bg=base.g,bb=base.b,[tr,tg,tb]=tinte??[1,1,1],largo=triangulos?triangulos.length:(ix?ix.length:P.count)/3
 m3.getNormalMatrix(matriz)
 const nuevos=new Map(),giro=mat.map?.matrixAutoUpdate!==false&&mat.map?.repeat
 const vuelta=matriz.determinant()<0
 for(let t=0;t<largo;t++){
   const a=triangulos?triangulos[t]:t,tres=[]
   for(let k=0;k<3;k++){
     const v=ix?ix[a*3+k]:a*3+k
     let y=nuevos.get(v)
     if(y===undefined){
       nuevos.set(v,y=q.n++)
       p.fromBufferAttribute(P,v).applyMatrix4(matriz);q.pos.push(p.x-ox,p.y-oy,p.z-oz)
       if(N)n.fromBufferAttribute(N,v).applyMatrix3(m3).normalize();else n.set(0,1,0)
       // Las hojas se iluminan como una copa entera, por fuera y hacia arriba.
       if(hojas){n.fromBufferAttribute(P,v);const l=Math.hypot(n.x,n.z)||1;n.set(n.x/l*.55,1,n.z/l*.55).applyMatrix3(m3).normalize()}
       q.nor.push(n.x,n.y,n.z)
       const c=C&&mat.vertexColors
       q.col.push(br*tr*(c?C.getX(v):1),bg*tg*(c?C.getY(v):1),bb*tb*(c?C.getZ(v):1))
       if(lam)q.uv.push(U?U.getX(v)*(giro?.x??1):0,U?lam.alReves?1-U.getY(v)*(giro?.y??1):U.getY(v)*(giro?.y??1):0)
     }
     tres.push(y)
   }
   if(vuelta)tres.reverse()
   q.ind.push(...tres)
   // Una hoja se ve igual por las dos caras, y por eso va dos veces.
   if(hojas)q.ind.push(tres[2],tres[1],tres[0])
 }
}
const esquinas=g=>{g.boundingBox??g.computeBoundingBox();return g.boundingBox.getSize(new Vector3())}
let actual,quitadas=0
const vistas=new WeakSet()
window.recoge=(mapa,i,j)=>{
 const id=i+','+j,ox=i*LADO,oz=j*LADO,oy=0
 for(const [m,lista] of mapa.get(id)??[]){
   const g=m.geometry,lam=lamina(m.material),grupo=categoria(m,g),luz=m.material.isMeshBasicMaterial&&!lam
   const tris=(g.index?g.index.count:g.attributes.position.count)/3
   if(m.isInstancedMesh){
     const mide=esquinas(g),silueta=/ · cerca$/.test(m.name)&&siluetas.get(m.name.split(' · ')[1])
     if(silueta){
       // Copa y tronco comparten postura: con la silueta basta una vez.
       const lejos=lista.filter(k=>{const e=m.instanceMatrix.array;return !enPoblado(e[k*16+12],e[k*16+14])}),especie=species[m.name.split(' · ')[1]]
       if(lejos.length){
         lista.splice(0,lista.length,...lista.filter(k=>!lejos.includes(k)))
         if(!vistas.has(m.instanceMatrix)){
           vistas.add(m.instanceMatrix)
           const l=lamina(silueta.material),clave='Vegetacion|'+l.id+'|hojas'
           let q=actual.grupos.get(clave);if(!q)actual.grupos.set(clave,q=new Monton())
           for(const k of lejos){
             m.getMatrixAt(k,m4);m4.scale(p.setScalar(1/especie.scale))
             if(/Seto|Flor/.test(especie.model))m4.elements[13]-=Math.hypot(...m4.elements.slice(4,7))*.47
             mete(q,silueta,silueta.geometry,null,m4,[ox,oy,oz],l,[m.instanceColor.getX(k),m.instanceColor.getY(k),m.instanceColor.getZ(k)],true)
           }
         }
       }
       if(!lista.length)continue
     }
     if(tris>=REPETIDO){
       const modelo=modeloDe(m);let l=actual.copias.get(modelo.id)
       if(!l)actual.copias.set(modelo.id,l=[])
       for(const k of lista){m.getMatrixAt(k,m4);m4.premultiply(m.matrixWorld);const e=m4.elements.slice();e[12]-=ox;e[14]-=oz;l.push(...e)}
       continue
     }
     const clave=grupo+'|'+(luz?'luz':lam?.id??'')
     let q=actual.grupos.get(clave);if(!q)actual.grupos.set(clave,q=new Monton())
     for(const k of lista){
       m.getMatrixAt(k,m4);m4.premultiply(m.matrixWorld)
       const e=m4.elements,lados=[Math.hypot(e[0],e[1],e[2])*mide.x,Math.hypot(e[4],e[5],e[6])*mide.y,Math.hypot(e[8],e[9],e[10])*mide.z].sort((a,b)=>a-b)
       if(lados[1]<FINO||lados[2]<.3&&lados[1]<.1){quitadas++;continue}
       let t
       if(m.instanceColor)t=[m.instanceColor.getX(k),m.instanceColor.getY(k),m.instanceColor.getZ(k)]
       mete(q,m,sencilla(g,lados),null,m4,[ox,oy,oz],lam,t)
     }
   }else{
     // Plano y mirando arriba, es suelo; si no, obra.
     let arriba=0,total=0
     const N=g.attributes.normal,paso=Math.max(1,Math.floor(lista.length/200)),ix=g.index?.array
     if(N)for(let t=0;t<lista.length;t+=paso){arriba+=Math.abs(N.getY(ix?ix[lista[t]*3]:lista[t]*3));total++}
     const suelo=grupo!=='Vegetacion'&&arriba/total>.72||/Césped|Marcas|Arena/.test(m.name)
     const clave=(suelo?'Suelo':grupo)+'|'+(luz?'luz':lam?.id??'')
     let q=actual.grupos.get(clave);if(!q)actual.grupos.set(clave,q=new Monton())
     mete(q,m,g,lista,m.matrixWorld,[ox,oy,oz],lam,null)
   }
 }
}
// Un poste no necesita doce caras ni una bola pequeña ochenta.
const sencillas=new Map(),octaedro=new OctahedronGeometry(1,0)
function sencilla(g,lados){
 if(g.type==='CylinderGeometry'&&g.parameters.radialSegments>6&&lados[1]<.9)return otra(g,()=>new g.constructor(g.parameters.radiusTop,g.parameters.radiusBottom,g.parameters.height,6,1))
 if(g.type==='IcosahedronGeometry'&&g.parameters.detail>0&&lados[2]<.3)return octaedro
 if(g.type==='IcosahedronGeometry'&&g.parameters.detail>0&&lados[2]<1)return otra(g,()=>new g.constructor(g.parameters.radius,0))
 return g
}
function otra(g,hace){
 // Solo si sigue siendo la forma con la que nació: algunas llegan movidas o deformadas.
 if(!sencillas.has(g)){
   const igual=new g.constructor(...Object.values(g.parameters)).attributes.position.array,suya=g.attributes.position.array
   sencillas.set(g,igual.length===suya.length&&igual.every((v,i)=>Math.abs(v-suya[i])<1e-5)?hace():g)
 }
 return sencillas.get(g)
}

const a64=t=>{const b=new Uint8Array(t.buffer,t.byteOffset,t.byteLength);let r='';for(let i=0;i<b.length;i+=32768)r+=String.fromCharCode(...b.subarray(i,i+32768));return btoa(r)}
const suelta=q=>({pos:a64(new Float32Array(q.pos)),nor:a64(new Float32Array(q.nor)),col:a64(new Float32Array(q.col)),uv:q.uv.length?a64(new Float32Array(q.uv)):null,ind:a64(new Uint32Array(q.ind))})
window.baldosa=(i,j)=>{
 actual=abierta()
 window.recoge(deBaldosa,i,j)
 levanta(i,j)
 const grupos=[...actual.grupos].filter(([,q])=>q.n).map(([k,q])=>{const [grupo,lam,hojas]=k.split('|');return {grupo,hojas:!!hojas,lamina:lam&&lam!=='luz'?lam:null,luz:lam==='luz',...suelta(q)}})
 return {grupos,copias:[...actual.copias].map(([modelo,l])=>({modelo,matrices:l}))}
}
window.modelo=id=>{const m=[...modelos.values()].find(m=>m.id===id);return {nombre:m.nombre,hojas:m.hojas,lamina:m.lamina??null,...suelta(m.monton)}}

// Por dónde se puede andar en Brisa, cada metro: un bit por punto, por filas de norte a sur.
window.andable=(i,j)=>{
 const bits=new Uint8Array(LADO*LADO/8),yo=s.foot
 s.foot=[(i+.5)*LADO,(j+.5)*LADO]
 try{for(let b=0;b<LADO;b++)for(let a=0;a<LADO;a++){
   const q=[i*LADO+a+.5,j*LADO+b+.5];s.foot=q
   if(s.walkable(q,.32)){const k=b*LADO+a;bits[k>>3]|=1<<(k&7)}
 }}finally{s.foot=yo}
 return a64(bits)
}
window.resumen=()=>({quitadas,modelos:modelos.size,laminas:laminas.size})
