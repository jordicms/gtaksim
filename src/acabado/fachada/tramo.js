import * as T from 'three'
import {alzado,apta,medidas,HUELLA} from './alzado.js'
import {axes} from '../../parcelasA/relieve.js'
import {oficios} from './oficios.js'

// Tramo de Sant Tomàs con las fachadas en volumen: las dos aceras, desde un
// poco antes de la salida. Los registros son los medidos de cada parcela.
export const calle={x:-978,ancho:17,z0:-262,z1:-118}
// Lo que se eligió a mano en la casa de muestra; en el resto sale por sorteo.
const propias={21280:{contador:.405,clima:[.235,1],encendidas:[2],recerco:true}}
const CERCA=34,LEJOS=135

export function enCalle(a){
 const [x,,z]=a.point(0,0,0),nx=a.point(0,0,1)[0]-x
 // Solo lo que mira a la calzada, no las espaldas ni los patios.
 return Math.abs(x-calle.x)<calle.ancho&&z>calle.z0&&z<calle.z1&&nx*(calle.x-x)>.7*Math.abs(calle.x-x)
}
export function fachadasDe(grupo){
 const out=[]
 for(const block of grupo)for(const [i,spec] of Object.entries(block.elevations??{})){
   const a=axes(block,i)
   if(enCalle(a)&&apta(spec,a))out.push({block,i,spec})
 }
 return out
}

export function tramo({scene,renderer,world},maps,small){
 const raiz=new T.Group(),casas=[],vistos=new WeakSet(),mat=oficios(maps),{cube}=world.environment
 raiz.name='Fachadas en volumen';scene.add(raiz)
 let lotes=[],pendiente=false,activas=false,cuadro=0,pmrem,entorno,origen,luzEntorno=-9,ultimo=0,espera=0
 const p=new T.Vector3(),q=new T.Vector3()
 function levantar(grupo){
   for(const {block,i,spec} of fachadasDe(grupo)){
     const m=medidas(block,i,spec),vida={...propias[block.id],capa:casas.length}
     const c=alzado(block,i,spec,vida,true,m),d=alzado(block,i,spec,vida,false,m),{punto,mitad,height}=c.marco
     const o=new T.Vector3(...punto(0,0,0)),u=new T.Vector3(...punto(1,0,0)).sub(o),v=new T.Vector3(...punto(0,0,1)).sub(o)
     // Rótulos y banderolas siguen siendo los de siempre.
     const salvo=[...spec.signs??(spec.sign?[spec.sign]:[]),...spec.flag?[[spec.flag[0],spec.flag[1],.2,spec.flag[3]]]:[]].map(([t,y,w,h])=>[(t-.5)*2*mitad,y,w/2+.07,h])
     casas.push({niveles:[d,c],triangulos:[d.triangulos,c.triangulos],huella:c.huella,marco:c.marco,o,u,v,salvo,centro:new T.Vector3(...punto(0,height*.45,0)),tapados:new Map(),nivel:-1,ids:[[],[]]})
     pendiente=true
   }
 }
 // Una sola llamada de dibujo por material para todo el tramo. Dentro, cada
 // casa enseña su versión cercana, la ligera o ninguna.
 function agrupar(){
   for(const {malla} of lotes){raiz.remove(malla);malla.dispose()}
   lotes=[];pendiente=false
   for(const nombre of Object.keys(mat.lote)){
     const piezas=casas.flatMap((c,k)=>c.niveles.map((n,j)=>[k,j,n.geometrias[nombre]])).filter(x=>x[2]&&!(small&&x[1]))
     if(!piezas.length)continue
     const suma=f=>piezas.reduce((s,x)=>s+f(x[2]),0)
     const malla=new T.BatchedMesh(piezas.length,suma(g=>g.attributes.position.count),suma(g=>g.index.count),mat.lote[nombre])
     malla.name='Fachadas · '+nombre;malla.sortObjects=false
     malla.castShadow=!['vidrio','mate'].includes(nombre);malla.receiveShadow=true
     if(!malla.castShadow)malla.renderOrder=nombre==='vidrio'?2:3
     const lote={malla,casas:casas.map(()=>[-1,-1])}
     for(const [k,j,g] of piezas){
       const id=malla.addInstance(malla.addGeometry(g))
       malla.setMatrixAt(id,new T.Matrix4());malla.setVisibleAt(id,false);lote.casas[k][j]=id
     }
     raiz.add(malla);lotes.push(lote)
   }
   const [W,H]=HUELLA,px=new Uint8Array(W*H*4*casas.length)
   casas.forEach((c,k)=>px.set(c.huella,k*W*H*4))
   mat.rastro.value?.dispose()
   const t=mat.rastro.value=new T.DataArrayTexture(px,W,H,casas.length)
   t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true
   for(const c of casas){const n=c.nivel;c.nivel=-1;if(n>=0)mostrar(c,n)}
 }
 function mostrar(c,nivel){
   const k=casas.indexOf(c)
   for(const l of lotes)l.casas[k].forEach((id,j)=>{if(id>=0)l.malla.setVisibleAt(id,j===nivel)})
   if(nivel>=0!==c.nivel>=0)for(const [o,t] of c.tapados)if(o.parent)tapar(o,t,nivel>=0)
   c.nivel=nivel
 }
 // La fachada antigua está fundida con las vecinas. Se aplastan solo sus
 // triángulos, y las piezas sueltas a escala cero; al volver se restauran.
 // Los bajos comerciales conservan su escaparate: ahí se empieza en la imposta.
 function dentro(c,x,margen){
   p.copy(x).sub(c.o)
   const u=p.dot(c.u),v=p.dot(c.v),{mitad,height,level,tienda,fondo}=c.marco
   if(Math.abs(u)>c.marco.mitad+margen||v<-.03||v>fondo||p.y>height+.045||p.y<(tienda?level-.13:-4))return false
   return !(v>.06&&c.salvo.some(([a,y,w,h])=>Math.abs(u-a)<w&&p.y>y-.07&&p.y<y+h+.07))
 }
 function buscar(root){
   const m=new T.Matrix4(),v=[new T.Vector3(),new T.Vector3(),new T.Vector3()]
   for(const o of root.children){
     if(vistos.has(o)||!o.isMesh)continue
     vistos.add(o)
     const pos=o.geometry.attributes.position
     if(o.isInstancedMesh?!o.userData.detail:o.geometry.index)continue
     const n=o.isInstancedMesh?o.count:pos.count/3
     for(let i=0;i<n;i++){
       if(o.isInstancedMesh){o.getMatrixAt(i,m);q.setFromMatrixPosition(m)}
       else{v.forEach((x,j)=>x.fromBufferAttribute(pos,i*3+j));q.copy(v[0])}
       if(Math.abs(q.x-calle.x)>calle.ancho+3||q.z<calle.z0-12||q.z>calle.z1+12)continue
       for(const c of casas){
         if(!(o.isInstancedMesh?dentro(c,q,-.02):v.every(x=>dentro(c,x,.03))))continue
         if(!c.tapados.has(o))c.tapados.set(o,o.isInstancedMesh?[]:Object.assign([],{pos}))
         c.tapados.get(o).push(o.isInstancedMesh?[i,m.clone()]:[i*3,v.map(x=>x.toArray())])
         break
       }
     }
     for(const c of casas)if(c.nivel>=0&&c.tapados.has(o))tapar(o,c.tapados.get(o),true)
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
   entorno=pmrem.fromScene(scene,.007,.2,6200,{size:64,position:q.set(calle.x,camera.position.y,camera.position.z)})
   entorno.userDataPropio=true
   raiz.visible=true
   Object.assign(renderer.shadowMap,{autoUpdate,needsUpdate})
   mat.ambiente(entorno.texture);antes?.dispose();luzEntorno=dia;origen=null
 }
 return {levantar,raiz,casas,get lotes(){return lotes},
   actualizar(camera,activa,rhythm){
     if(!casas.length)return
     if(pendiente)agrupar()
     if(!(cuadro++%20)){
       for(const c of casas)for(const o of c.tapados.keys())if(!o.parent)c.tapados.delete(o)
       for(const o of scene.children)if(/^Sector -[56],-[12]$/.test(o.name))buscar(o)
     }
     if(cuadro%4===1||activa!==activas){
       activas=activa
       for(const c of casas){
         const d=camera.position.distanceTo(c.centro),extra=c.nivel>=0?6:0
         const n=!activa||!c.tapados.size||d>LEJOS+extra?-1:!small&&d<CERCA+(c.nivel===1?4:0)?1:0
         if(n!==c.nivel)mostrar(c,n)
       }
     }
     if(!activa||!casas.some(c=>c.nivel>=0))return
     reflejo(rhythm.light,camera)
     mat.noche.value=1-rhythm.light
   }}
}
