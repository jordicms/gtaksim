import * as T from 'three'
import {forma,materiales,postura,especies} from './palmera.js'
import {reloj} from './lamina.js'

// Todas las palmeras fijas de la ciudad, en dos lotes: troncos y copas. Cada una
// cambia de detalle según lo lejos que está; más allá del alcance no se dibuja.
export function palmeral(scene,small){
 const puestas=[],mallas=[],ultimo=small?1:2,alcances=small?[15]:[17,48]
 const sitio=new T.Vector2(1e6,0)
 materiales(small)
 let alcance=0
 return {puestas,mallas,reloj,
   planta(q){puestas.push({...q,...postura(q)})},
   // Las de una parcela que se carga y se suelta van en su propio reparto.
   suelta(batch,q){
     const p=postura(q),[t,c]=forma(p.especie,1)
     batch.matriz(t,p.corteza,p.tronco);batch.matriz(c,p.verde,p.copa)
   },
   montar(){
     if(!puestas.length)return
     const [madera,verde]=materiales(small),niveles=[0,1,2].slice(small?1:0)
     for(const [k,mat,parte,color] of [[0,madera,'tronco','corteza'],[1,verde,'copa','verde']]){
       const juego=especies.map(e=>niveles.map(n=>forma(e,n)[k]))
       const m=new T.BatchedMesh(puestas.length,juego.flat().reduce((t,g)=>t+g.attributes.position.count,0),0,mat)
       m.ids=Object.fromEntries(especies.map((e,i)=>[e,juego[i].map(g=>m.addGeometry(g))]))
       for(const p of puestas){const id=m.addInstance(m.ids[p.especie][ultimo]);m.setMatrixAt(id,p[parte]);m.setColorAt(id,p[color]);m.setVisibleAt(id,false)}
       m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.sortObjects=!!k;m.name='Palmeras · '+parte
       scene.add(m);mallas.push(m)
     }
   },
   actualizar(x,z,range){
     if(alcance===range&&(x-sitio.x)**2+(z-sitio.y)**2<6)return
     sitio.set(x,z);alcance=range
     for(const [i,p] of puestas.entries()){
       const d=Math.hypot(p.x-x,p.z-z),ver=d<range*.92
       if(ver!==!!p.ver){p.ver=ver;for(const m of mallas)m.setVisibleAt(i,ver)}
       if(!ver)continue
       let k=alcances.findIndex(a=>d<a);if(k<0)k=ultimo
       if(k!==p.nivel){p.nivel=k;for(const m of mallas)m.setGeometryIdAt(i,m.ids[p.especie][k])}
     }
   }}
}
