import * as T from 'three'
import {alzado} from './alzado.js'
import {oficios} from './oficios.js'

// Fachada de muestra: Sant Tomàs, junto a Decor y Reformas (registro 1ca).
// `vida` no está medido: son estimaciones de lo que suele haber.
export const muestra={fuente:'1ca',vida:{cables:.43,contador:.405,buzon:.36,macetas:true,clima:[.235,1],antena:.8,encendidas:[2]}}

export function fachadaMuestra({scene,renderer},maps,small){
 const raiz=new T.Group(),tapados=new Map(),vistos=new WeakSet()
 raiz.name='Fachada de muestra';raiz.visible=false;scene.add(raiz)
 let pieza,mat,sector,cara,pmrem,entorno,luzEntorno=-9,puesta=false,cuadro=0
 const luces=[]
 scene.traverse(o=>{if(o.isDirectionalLight&&o.castShadow)luces.push(o)})
 function levantar(grupo){
   if(pieza)return
   for(const block of grupo)for(const [i,spec] of Object.entries(block.elevations??{}))if(spec.source===muestra.fuente){
     pieza=alzado(block,i,spec,muestra.vida)
     mat=oficios(maps,pieza.huella)
     for(const [k,g] of Object.entries(pieza.geometrias)){
       const m=new T.Mesh(g,mat.lote[k]);m.name=g.name;m.castShadow=k!=='vidrio';m.receiveShadow=true
       if(k==='vidrio')m.renderOrder=2
       raiz.add(m)
     }
     const {punto,mitad,height,bajo}=pieza.marco,o=new T.Vector3(...punto(0,0,0))
     const u=new T.Vector3(...punto(1,0,0)).sub(o),v=new T.Vector3(...punto(0,0,1)).sub(o)
     cara={o,u,v,mitad,height,bajo,centro:new T.Vector3(...punto(0,height/2,0)),mira:new T.Vector3(...punto(0,height*.42,3.2))}
   }
 }
 // La fachada antigua está fundida con las vecinas. Se aplastan solo sus
 // triángulos, y las piezas sueltas a escala cero; al volver se restauran.
 const p=new T.Vector3()
 function dentro(q,margen){
   p.copy(q).sub(cara.o)
   const u=p.dot(cara.u),v=p.dot(cara.v)
   return Math.abs(u)<cara.mitad+margen&&v>-.03&&v<.75&&p.y<cara.height+.03&&p.y>-4
 }
 function buscar(root){
   const q=new T.Vector3(),m=new T.Matrix4()
   for(const o of root.children){
     if(vistos.has(o)||!o.isMesh)continue
     vistos.add(o)
     if(o.isInstancedMesh){
       if(!o.userData.detail)continue
       const lista=[]
       for(let i=0;i<o.count;i++){
         o.getMatrixAt(i,m);q.setFromMatrixPosition(m)
         if(dentro(q,-.02))lista.push([i,m.clone()])
       }
       if(lista.length)tapados.set(o,{lista,cero:new T.Matrix4().makeScale(0,0,0)})
     }else{
       const pos=o.geometry.attributes.position,lista=[]
       for(let i=0;i<pos.count;i+=3){
         let si=true
         for(let j=0;j<3&&si;j++)si=dentro(q.fromBufferAttribute(pos,i+j),.03)
         if(si)lista.push([i,...[0,1,2].map(j=>[pos.getX(i+j),pos.getY(i+j),pos.getZ(i+j)])])
       }
       if(lista.length&&!o.geometry.index)tapados.set(o,{lista,pos})
     }
     if(puesta&&tapados.has(o))tapar(o,tapados.get(o),true)
   }
   for(const o of tapados.keys())if(!o.parent)tapados.delete(o)
 }
 function tapar(o,t,si){
   if(t.pos){
     for(const [i,a,b,c] of t.lista)[a,si?a:b,si?a:c].forEach((v,j)=>t.pos.setXYZ(i+j,...v))
     t.pos.needsUpdate=true
   }else{
     for(const [i,m] of t.lista)o.setMatrixAt(i,si?t.cero:m)
     o.instanceMatrix.needsUpdate=true
   }
 }
 // Lo que refleja y la luz que llega en sombra: la calle de verdad, vista
 // desde la propia fachada. Se rehace solo cuando cambia la luz del día.
 function fotografiar(dia){
   if(luces.some(l=>!l.shadow.map))return
   pmrem??=new T.PMREMGenerator(renderer)
   const {autoUpdate,needsUpdate}=renderer.shadowMap,antes=entorno
   raiz.visible=false
   renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=false
   entorno=pmrem.fromScene(scene,.007,.2,6200,{size:small?64:256,position:cara.mira})
   Object.assign(renderer.shadowMap,{autoUpdate,needsUpdate})
   raiz.visible=true
   mat.ambiente(entorno.texture,1)
   antes?.dispose();luzEntorno=dia
 }
 return {levantar,raiz,get tapados(){return tapados.size},get triangulos(){return pieza?Object.values(pieza.geometrias).reduce((s,g)=>s+g.attributes.position.count/3,0):0},
   actualizar(camera,activa,rhythm){
     if(!pieza)return
     if(!(cuadro++%20)){
       if(!sector?.parent)sector=scene.children.find(o=>o.name==='Sector '+Math.floor(cara.centro.x/180)+','+Math.floor(cara.centro.z/180))
       if(sector)buscar(sector)
     }
     const d=camera.position.distanceTo(cara.centro),si=activa&&tapados.size>0&&d<(puesta?95:88)
     if(si!==puesta){
       puesta=si;raiz.visible=si
       for(const [o,t] of tapados)if(o.parent)tapar(o,t,si)
     }
     if(!si)return
     const dia=rhythm.light
     if(Math.abs(dia-luzEntorno)>.09)fotografiar(dia)
     mat.noche.value=1-dia
   }}
}
