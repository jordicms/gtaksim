import * as T from 'three'
import catalogo from '../../../data/locales.json' with {type:'json'}
import {axes} from '../../parcelasA/relieve.js'
import {profileTrim} from '../../profileTrim.js'
import {levantar,horario,abierto,azarDe} from './bajo.js'
import {oficios} from './oficios.js'
import {abecedario} from './letras.js'

// Bajos comerciales con volumen: marcos, puertas, toldos, rótulos e interiores. Solo con ?acabado.
// montar recibe {scene,renderer,camera,sun,fill,world,map,maps,mat,s,small,bloques}
// una vez; activar(on) alterna con lo de antes; actualizar(rhythm) va en cada
// cuadro y `dentro` dice si el acabado se está viendo.
const CERCA=30,LEJOS=125,PLANO_VIEJO=.03
const deLaCalle=new Set(catalogo.filter(r=>/Sant Tom|Santo Tom/.test(r.address||'')).map(r=>r.id))
const vueltas=new Set(['charquito-side','mamma-side','bazar-side','sabadell-side','seguros-side','marhhe-side','marhhe-return','chornet-tobacco'])

// Marco y medidas de cada local de la calle, tal como los pone el juego.
export function localesDe(bloque){
 const out=[]
 for(const [i,front] of Object.entries(bloque.fronts??{}))for(const store of front.stores??[]){
   if(!deLaCalle.has(store.id)||!(store.elevation>=0)||store.corner&&!vueltas.has(store.panel)&&store.id!=='fotoestudi-marti')continue
   if(front.elevation?.loggias?.some(r=>r.shop===store.id))continue
   const a=axes(bloque,i),bottom=store.ground??a.bottom,top=a.bottom+a.level,headroom=Math.max(store.headroom||0,top-bottom-(store.ceiling??Infinity))
   const W=store.right-store.left,H=top-bottom-headroom,x=(store.left+store.right)/2-a.length/2
   if(W<1||H<2)continue
   const y=bottom-a.bottom,o=a.point(x,y,0),e=a.point(x+1,y,0),v=a.point(x,y,1)
   const vuelos=[]
   profileTrim(store,(c,u,y,z,w,t,d,a=0,roll=0,turn=0)=>vuelos.push({c,u,y,z,w,t,d,a,roll,turn}),W,H,false)
   out.push({clave:[store.id,store.panel??'',i,...o.map(n=>n.toFixed(1))].join('|'),store,panel:store.panel||store.id,W,H,o,u:e.map((n,k)=>n-o[k]),v:v.map((n,k)=>n-o[k]),vuelos})
 }
 return out
}

export function montar({scene,renderer,camera,sun,maps,world,small,s,bloques=[]}){
 const raiz=new T.Group(),mat=oficios(maps,small),letra=abecedario(small),locales=[],vistos=new WeakSet(),claves=new Set()
 raiz.name='Locales en volumen';scene.add(raiz)
 mat.u.abecedario.value=letra.textura;mat.u.sol.value=new T.Vector3(0,1,0)
 let on=true,leidos=0,mallas,cuadro=0,cola=[],pmrem,propio
 const p=new T.Vector3(),q=new T.Vector3(),m4=new T.Matrix4()
 const media=small?[0]:[0,1]

 function leer(){
   for(;leidos<bloques.length;leidos++)for(const b of bloques[leidos])for(const l of localesDe(b)){
     if(claves.has(l.clave))continue
     claves.add(l.clave)
     const azar=azarDe(l.panel+'h'),k=locales.length
     Object.assign(l,{k,O:new T.Vector3(...l.o),U:new T.Vector3(...l.u),V:new T.Vector3(...l.v),horas:horario(l.store.trade,azar),ids:[{},{}],nivel:-1,tapados:new Map(),estado:null,ficha:new T.Vector4(l.W/2,l.H,1,1)})
     l.matriz=new T.Matrix4().makeBasis(l.U,new T.Vector3(0,1,0),l.V).scale(new T.Vector3(.001,.001,.001)).setPosition(l.O)
     locales.push(l);cola.push([k,0]);if(!small)cola.push([k,1])
   }
 }
 // Cuatro mallas para toda la calle, con sitio de sobra; cada local entra
 // cuando está listo y no obliga a rehacer las demás.
 function preparar(g){
   mallas={}
   const n=locales.length
   for(const [nombre,vert,ind] of [['obra',small?900:7200,small?1500:11500],['fondo',small?900:8200,small?1500:14500],['vidrio',60,90],['letras',90,140]]){
     const f=new T.BatchedMesh(n*6,Math.round(vert*n),Math.round(ind*n),mat.lote[nombre])
     f.name='Locales · '+nombre;f.sortObjects=false
     f.castShadow=nombre==='obra';f.receiveShadow=nombre!=='letras'
     f.renderOrder={obra:0,fondo:0,vidrio:2,letras:4}[nombre]
     f.frustumCulled=false
     raiz.add(f);mallas[nombre]=f
   }
 }
 function meter(nombre,g,l){
   let f=mallas[nombre]
   const v=g.attributes.position.count,i=g.index.count
   if(f.unusedVertexCount<v||f.unusedIndexCount<i)f.setGeometrySize(Math.round(f._maxVertexCount*1.35)+v,Math.round(f._maxIndexCount*1.35)+i)
   const id=f.addInstance(f.addGeometry(g))
   f.setMatrixAt(id,l.matriz);f.setColorAt(id,l.ficha);f.setVisibleAt(id,false)
   return id
 }
 function construir(limite){
   if(!cola.length)return
   if(!mallas)preparar()
   // Primero lo que se tiene delante.
   const c=camera.position
   cola.sort((a,b)=>locales[a[0]].O.distanceToSquared(c)-locales[b[0]].O.distanceToSquared(c)+(a[1]-b[1])*400)
   const t=performance.now()
   do{
     const [k,fino]=cola.shift(),l=locales[k]
     const r=levantar(l,letra,!!fino)
     for(const [n,g] of Object.entries(r.geometrias))l.ids[fino][n]=meter(n,g,l)
     if(r.cierre&&!l.cierre&&(fino||small)){l.cierre=meter('obra',r.cierre,l)}
     l.cierra=r.cierra;l.enciende=r.enciende;(l.triangulos??=[])[fino]=r.triangulos;l.estado=null
     if(l.nivel>=0){const n=l.nivel;l.nivel=-2;mostrar(l,n)}
   }while(cola.length&&performance.now()-t<limite)
 }
 const listo=(l,n)=>l.ids[n]?.obra!==undefined
 function mostrar(l,n){
   const real=n<0?-1:listo(l,n)?n:listo(l,1-n)?1-n:-1
   for(const j of media)for(const [nombre,id] of Object.entries(l.ids[j]))mallas[nombre].setVisibleAt(id,j===real)
   if(l.cierre!==undefined)mallas.obra.setVisibleAt(l.cierre,real>=0&&!l.abierto&&l.cierra)
   if(real>=0!==!!l.visible){for(const [o,t] of l.tapados)if(o.parent)tapar(o,t,real>=0);l.visible=real>=0}
   l.nivel=n
 }
 // Lo pintado antes se aplasta solo en el hueco de cada local; las terrazas,
 // las macetas de la acera y lo que cuelga por encima se quedan.
 function dentro(l,x,suelta){
   p.copy(x).sub(l.O)
   const u=p.dot(l.U),v=p.dot(l.V),y=p.y
   if(Math.abs(u)>l.W/2+(suelta?-.01:.03)||y<-.35||y>l.H+(suelta?.02:.035)||v<PLANO_VIEJO*(suelta?-1:1))return false
   return v<.47||y>1.9&&v<1.75
 }
 function buscar(root){
   const v=[new T.Vector3(),new T.Vector3(),new T.Vector3()]
   for(const o of root.children){
     if(vistos.has(o)||!o.isMesh)continue
     vistos.add(o)
     const pos=o.geometry.attributes.position
     if(o.isInstancedMesh?!o.userData.detail:o.geometry.index||!pos)continue
     const a=o.isInstancedMesh?o.instanceMatrix.array:pos.array,n=o.isInstancedMesh?o.count:pos.count/3,cerca=[]
     o.geometry.boundingSphere??o.geometry.computeBoundingSphere()
     const [salto,ix,iz]=o.isInstancedMesh?[16,12,14]:[9,0,2]
     // Por casillas de 8 m: cada triángulo solo mira los locales de su lado.
     for(let i=0;i<n;i++){
       const lista=rejilla.get(Math.floor(a[i*salto+ix]/8)*4096+Math.floor(a[i*salto+iz]/8))
       if(!lista)continue
       if(o.isInstancedMesh){o.getMatrixAt(i,m4);q.setFromMatrixPosition(m4)}
       else{for(let j=0;j<3;j++)v[j].fromArray(a,i*9+j*3);if(v[0].equals(v[1])&&v[1].equals(v[2]))continue}
       for(const l of lista){
         if(!(o.isInstancedMesh?dentro(l,q,true):v.every(x=>dentro(l,x,false))))continue
         if(!l.tapados.has(o))l.tapados.set(o,o.isInstancedMesh?[]:Object.assign([],{pos}))
         l.tapados.get(o).push(o.isInstancedMesh?[i,m4.clone()]:[i*3,v.map(x=>x.toArray())])
         break
       }
     }
     for(const l of locales)if(l.visible&&l.tapados.has(o))tapar(o,l.tapados.get(o),true)
   }
 }
 const rejilla=new Map()
 function cuadricula(){
   rejilla.clear()
   for(const l of locales){
     const r=l.W/2+2,x0=Math.floor((l.O.x-r)/8),x1=Math.floor((l.O.x+r)/8),z0=Math.floor((l.O.z-r)/8),z1=Math.floor((l.O.z+r)/8)
     for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){const k=x*4096+z;rejilla.has(k)?rejilla.get(k).push(l):rejilla.set(k,[l])}
   }
 }
 const cero=new T.Matrix4().makeScale(0,0,0)
 function tapar(o,lista,si){
   if(lista.pos){
     let lo=Infinity,hi=0
     for(const [i,x] of lista){x.forEach((v,j)=>lista.pos.setXYZ(i+j,...si?x[0]:v));lo=Math.min(lo,i);hi=Math.max(hi,i+3)}
     lista.pos.addUpdateRange(lo*3,(hi-lo)*3);lista.pos.needsUpdate=true
   }else{
     for(const [i,m] of lista)o.setMatrixAt(i,si?cero:m)
     o.instanceMatrix.needsUpdate=true
   }
   sun.shadow.needsUpdate=true
 }
 // El reflejo de la calle lo prepara la sesión de fachadas; si no está, uno propio.
 let casas
 function reflejo(){
   casas??=scene.children.find(o=>o.name==='Fachadas en volumen')
   const e=casas?.children.map(o=>o.material?.envMap).find(Boolean)
   if(e)return mat.ambiente(e)
   const cubo=world?.environment?.cube?.value
   if(cubo&&cubo!==propio?.origen){
     pmrem??=new T.PMREMGenerator(renderer)
     propio={origen:cubo,mapa:pmrem.fromCubemap(cubo,propio?.mapa)}
     mat.ambiente(propio.mapa.texture)
   }
 }
 function hora(rhythm){
   for(const l of locales){
     if(!listo(l,0)&&!listo(l,1))continue
     const a=abierto(l.horas,rhythm.h),x=(a?1:0)+(rhythm.light<.6?2:0)
     if(l.estado===x)continue
     l.estado=x;l.abierto=a
     // Al cerrar queda alguna luz de noche; el rótulo aguanta hasta la una.
     l.ficha.z=a?1:l.cierra?0:.35
     l.ficha.w=(a||rhythm.h>17||rhythm.h<1)?(l.enciende?1:.75):.06
     for(const j of media)for(const [n,id] of Object.entries(l.ids[j]))mallas[n].setColorAt(id,l.ficha)
     if(l.cierre!==undefined){mallas.obra.setColorAt(l.cierre,l.ficha);mallas.obra.setVisibleAt(l.cierre,l.visible&&!a&&l.cierra)}
   }
 }
 leer();cuadricula()
 let activo
 return {
   locales,raiz,mat,letra,get mallas(){return mallas},get pendientes(){return cola.length},
   activar(v){on=v},
   actualizar(rhythm,viendo){
     const si=on&&viendo
     if(leidos<bloques.length){const n=locales.length;leer();if(n!==locales.length)cuadricula()}
     if(!locales.length)return
     if(si&&cola.length)construir(cuadro<4?30:6)
     if(!mallas)return
     if(cuadro%20===0){
       for(const l of locales)for(const o of l.tapados.keys())if(!o.parent)l.tapados.delete(o)
       for(const o of scene.children)if(o.name.startsWith('Sector ')&&o.children.length)buscar(o)
       reflejo()
     }
     if(cuadro++%4===0||si!==activo){
       activo=si
       for(const l of locales){
         const d=camera.position.distanceTo(l.O),extra=l.nivel>=0?5:0
         const n=!si||!l.tapados.size||d>LEJOS+extra?-1:!small&&d<CERCA+(l.nivel===1?4:0)?1:0
         if(n!==l.nivel)mostrar(l,n)
       }
       if(si)hora(rhythm)
     }
     raiz.visible=si
     mat.u.noche.value=1-rhythm.light
     mat.u.sol.value.copy(sun.position).sub(sun.target.position).normalize()
   }
 }
}
