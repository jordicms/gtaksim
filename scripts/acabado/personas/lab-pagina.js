// Banco de pruebas de la gente: suelo claro, sol y cielo parecidos a los del juego.
import * as T from 'three'
import {prepararSombras} from '../../../src/acabado/piloto/luz.js'
import {Lote,triangulos} from '../../../src/acabado/gente/lote.js'
import {persona} from '../../../src/acabado/gente/elenco.js'
import * as F from '../../../src/acabado/gente/figura.js'
import {bicycle} from '../../../src/bikeView.js'
import {ciclista,jugador} from '../../../src/acabado/gente/ciclista.js'
import {geometrias,material} from '../../../src/acabado/gente/muebles.js'
import {peatones} from '../../../src/acabado/gente/peatones.js'
prepararSombras()
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),scene=new T.Scene(),camera=new T.PerspectiveCamera(35,1,.05,200)
r.toneMapping=T.CustomToneMapping;r.toneMappingExposure=1.845;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap
document.body.style.margin=0;document.body.append(r.domElement)
const sun=new T.DirectionalLight('#ffe9c8',3.58);sun.position.set(-30,45,-25);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:120});sun.shadow.normalBias=.03;sun.shadow.bias=-.00013;sun.shadow.radius=2.1
scene.add(sun,new T.HemisphereLight('#d9e2ee','#b8a28d',1.45));scene.background=new T.Color('#8fa9bd')
const suelo=new T.Mesh(new T.PlaneGeometry(80,80),new T.MeshStandardMaterial({color:'#a79a88',roughness:.95}));suelo.rotation.x=-Math.PI/2;suelo.receiveShadow=true;scene.add(suelo)
const lote=new Lote();lote.principal=camera;scene.add(lote)
const bici=bicycle(null),falso=new T.Group();falso.name='Ciclista';bici.body.add(falso);bici.shadows=true
const yo=jugador(),monta=ciclista(scene,lote,yo),paseo=new T.Object3D()
// Coloca la bici con unos datos de marcha: {crank,standing,curve,speed,lean,pedalling,dentro}
function rueda(d={},dt=.016,vueltas=1){
 if(!bici.root.parent)scene.add(bici.root)
 const s={foot:null,flight:null,vehicle:{bike:true},speed:5,steer:0,t:1,ride:{lean:0,curve:0,crank:0,rolled:0,standing:0,slip:0,jolt:0,pedalling:true},...d};Object.assign(s.ride,d)
 for(let i=0;i<vueltas;i++){falso.visible=true;bici.update(dt,s,1,!!d.dentro);bici.root.updateMatrixWorld();lote.empieza();monta.actualizar(s,dt,0)}
 return s
}
const mobiliario=geometrias(),matM=material()
Object.assign(window,{mobiliario,peatones,mueble(n,x,z,a=0,j=0){const o=new T.Mesh(mobiliario[n][j],matM);o.position.set(x,0,z);o.rotation.y=a;o.castShadow=o.receiveShadow=true;scene.add(o);return o},bici,yo,monta,rueda,T,F,lote,persona,camera,scene,sun,r,triangulos,
 vista(w,h,ojo,mira,fov=35){r.setSize(w,h);camera.aspect=w/h;camera.fov=fov;camera.position.set(...ojo);camera.lookAt(...mira);camera.updateProjectionMatrix()},
 pinta(t=0){lote.acaba(t);r.render(scene,camera)},P:F.postura(),raiz:new Float64Array(12),
 pon(q,x,z,a,nivel=0,y=0){const f=lote.fila();F.resuelve(q.e,q.S,P,lote.matrices,f*256,F.raizDe(raiz,x,y,z,a,q.alto));for(const [n,k] of q.piezas)lote.pieza(f,n,k,nivel,1)}})
window.__listo=()=>lote.listo
