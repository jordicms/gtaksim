import * as T from 'three'
import {Pieza,tinta} from '../../suelo/piezas.js'

// Poste de barbero de la Peluquería Claudio (Av. Castelló, 23), a la izquierda del
// escaparate, donde el dibujo del local ya ponía sus franjas. Medidas y giro, estimados.
const O=[-995.668,27.647,202.454],U=[-.0587,.9983],V=[-.9983,-.0587],R=.062,BAJO=1.46,ALTO=2.3
const cromo=tinta('#b9bec1',.24),negro=tinta('#26292c',.45)
function herraje(){
 const p=new Pieza()
 // Placa a la pared, dos brazos, casquillos torneados y bola de remate.
 p.caja(.13,ALTO-BAJO+.3,.02,negro,{y:(ALTO+BAJO)/2,z:-.15,b:.004})
 for(const y of [BAJO-.05,ALTO+.05])p.caja(.05,.035,.13,cromo,{y,z:-.09,b:.004})
 p.torno([[0,BAJO-.17],[.022,BAJO-.16],[.03,BAJO-.135],[.02,BAJO-.115],[.052,BAJO-.1],[.076,BAJO-.07],[.08,BAJO-.02],[.072,BAJO]],20,cromo)
 p.torno([[.072,ALTO],[.08,ALTO+.02],[.076,ALTO+.07],[.05,ALTO+.1],[.02,ALTO+.115],[.036,ALTO+.14],[.04,ALTO+.165],[.028,ALTO+.195],[0,ALTO+.205]],20,cromo)
 return p.geometria('Herraje del poste de barbero')
}
function franjas(){
 // Una vuelta de franjas en diagonal: rojo, blanco, azul, blanco.
 const n=64,d=new Uint8Array(n*n*4),c=[[178,32,38],[240,238,230],[32,62,132],[240,238,230]],ancho=[.28,.22,.28,.22]
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   let t=(i+j)%n/n,k=0
   while(t>=ancho[k])t-=ancho[k++]
   d.set([...c[k],255],(j*n+i)*4)
 }
 const t=new T.DataTexture(d,n,n);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping
 t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.repeat.set(1,2);t.needsUpdate=true
 return t
}
export function* barbero({scene,camera,s}){
 const grupo=new T.Group(),tela=franjas()
 const metal=new T.MeshStandardMaterial({vertexColors:true,metalness:.35,roughness:.35}),luz=new T.MeshStandardMaterial({map:tela,emissiveMap:tela,emissive:'#ffffff',emissiveIntensity:0,roughness:.12})
 const a=new T.Mesh(herraje(),metal),b=new T.Mesh(new T.CylinderGeometry(R,R,ALTO-BAJO,24,1,true),luz)
 b.position.y=(ALTO+BAJO)/2;a.castShadow=b.castShadow=true
 grupo.name='Poste de barbero';grupo.add(a,b)
 // A 2,5 m del centro del local (mide 5,72 m) y separado de la pared.
 grupo.position.set(O[0]+U[0]*-2.5+V[0]*.2,O[1],O[2]+U[1]*-2.5+V[1]*.2);grupo.rotation.y=Math.atan2(V[0],V[1])
 scene.add(grupo);yield
 return {
   activar(on){grupo.visible=on},
   actualizar(rhythm){
     if(!grupo.visible||camera.position.distanceToSquared(grupo.position)>3600)return
     tela.offset.y=-(s.t*.16)%1;luz.emissiveIntensity=.12+.75*(1-rhythm.light)
   },
   soltar(){scene.remove(grupo);for(const q of [a,b]){q.geometry.dispose();q.material.dispose()}tela.dispose()}
 }
}
