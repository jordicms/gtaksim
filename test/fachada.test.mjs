import test from 'node:test'
import assert from 'node:assert/strict'
import {Raycaster,Mesh,MeshBasicMaterial,Vector3,DoubleSide} from 'three'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {recipe} from '../src/blocks.js'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'
import {alzado,medidas} from '../src/acabado/fachada/alzado.js'
import {fachadasDe,claveDe,cantosDe,deEspaldas,daSombra,alLado,duena,RESERVA,funde,anchoDe,pesoLamina} from '../src/acabado/fachada/tramo.js'
import {resume,acabados} from '../src/acabado/fachada/piezas.js'
import {tonoDePuerta} from '../src/acabado/fachada/carpinteria.js'
import {caras} from '../src/acabado/calles/sant-tomas/caras.js'

const map={...data,street:survey(data)},{height,buildings,fronts}=inspection(simulation(map),map)
const puntas=new Set(Object.keys(caras).flatMap(k=>k.split('/').slice(0,2)))
const cerca=buildings.filter(b=>b?.p?.some(([x,z])=>puntas.has(x.toFixed(1)+','+z.toFixed(1))))
const grupo=recipe(cerca,0,0,height,()=>40,fronts).group,todas=fachadasDe(grupo)
// Se levanta un tramo de muestra; la lista de caras sí se comprueba entera.
const hoja={u:0,v:0,du:1,dv:1}
const casas=todas.filter(f=>{const [,z]=f.block.p[f.i];return z>-240&&z<-150||z>-290&&z<-262}).map(f=>{
 const m=medidas(f.block,f.i,f.spec,f)
 return {...f,cerca:alzado(f.block,f.i,f.spec,{hoja},true,m),lejos:alzado(f.block,f.i,f.spec,{hoja},false,m)}
})

test('La lista de caras está al día y cubre toda la calle, en las dos aceras',()=>{
 const hay=new Set(grupo.flatMap(b=>b.p.map((_,i)=>claveDe(b,i)))),perdidas=Object.keys(caras).filter(k=>!hay.has(k))
 assert.deepEqual(perdidas,[],'Pasa node scripts/acabado/fachadas.mjs')
 // Cada 40 m hay casas registradas a los dos lados del eje.
 for(let z=0;z>-380;z-=40){
   const trozo=todas.filter(f=>{const q=f.block.p[f.i][1];return q<=z&&q>z-40&&!f.spec.estimado})
   for(const lado of [-1,1])assert.ok(trozo.some(f=>{const [x,q]=f.block.p[f.i];return (x+991+q*.08)*lado>0}),'Z '+z)
 }
 assert.ok(todas.filter(f=>f.block.p[f.i][1]<-390&&!f.spec.estimado).length>60)
 // Lo que se tiene a la vez tiene tope, haya las calles que haya. En el ordenador
 // un sitio corriente gasta unos 10 MB; solo Ferrandis sur y Heliòpolis pasan de 15.
 assert.ok(RESERVA.ordenador.tope<=205e5&&RESERVA.movil.tope<6e6)
 // Con una hoja por material ya cabe la casa más cargada, y queda para abrir más.
 for(const r of Object.values(RESERVA)){
   const una=Object.entries(r).reduce((t,[k,v])=>t+(k==='huellas'?pesoLamina(v,r===RESERVA.movil):Array.isArray(v)?v[0]*anchoDe(k)+v[1]*2:0),0)
   assert.ok(una<r.tope*.65,una+' de '+r.tope)
   for(const v of Object.values(r))if(Array.isArray(v))assert.ok(v[0]<65536)
 }
})
test('Cada casa conserva lo medido y lo que no lo está se marca como estimado',()=>{
 assert.ok(casas.length>60,'casas: '+casas.length)
 for(const {spec,block,i,cerca:c} of casas){
   assert.equal(!!spec.estimado,!block.elevations?.[i],spec.source)
   assert.ok(c.huecos.length>=(spec.ground?.length??0),spec.source)
   assert.equal(c.balcones.length>0,!!(spec.rails?.length||spec.cornerSlab||spec.losaVecina),spec.source)
   assert.equal(c.miradores.length>0,!!spec.boxes?.length,spec.source)
 }
})
test('Los huecos se abren en el muro y los bajos comerciales no se tocan',()=>{
 for(const {spec,cerca:c} of casas){
   const muros=['revoco','ladrillo'].filter(k=>c.geometrias[k]).map(k=>new Mesh(c.geometrias[k],new MeshBasicMaterial({side:DoubleSide})))
   const {punto,level,tienda}=c.marco
   for(const h of c.huecos){
     // Un mirador o el peto de un balcón sí pueden pasar por delante.
     const u=h.l+h.w/2,y=h.b+h.h*.8,a=new Vector3(...punto(u,y,.02)),b=new Vector3(...punto(u,y,-1))
     assert.equal(new Raycaster(a,b.sub(a).normalize(),0,.75).intersectObjects(muros).length,0,spec.source+' '+h.name)
   }
   if(!tienda)continue
   const o=punto(0,0,0)[1]
   for(const g of [c.geometrias.revoco,c.geometrias.ladrillo])if(g){
     const {array}=g.attributes.position
     for(let i=1;i<array.length;i+=3)assert.ok(array[i]-o>level-.35,spec.source)
   }
 }
})
test('La geometría es válida, cabe en su parcela y no se pasa de triángulos',()=>{
 let total=0,ligera=0
 for(const {spec,cerca:c,lejos} of casas)for(const g of [c,lejos]){
   const {punto,mitad,height,arriba}=g.marco,o=punto(0,0,0),u=punto(1,0,0).map((v,i)=>v-o[i])
   if(g===c)total+=g.triangulos;else ligera+=g.triangulos
   for(const [nombre,q] of Object.entries(g.geometrias)){
     for(const a of Object.values(q.attributes))assert.ok(a.array.every(Number.isFinite),nombre)
     const {array}=q.attributes.position
     let lado=0,alto=0
     for(let i=0;i<array.length;i+=3){lado=Math.max(lado,Math.abs((array[i]-o[0])*u[0]+(array[i+2]-o[2])*u[2]));alto=Math.max(alto,array[i+1]-o[1])}
     // Los aleros y losas doblan la esquina y las antenas suben del tejado.
     assert.ok(lado<mitad+1.35&&alto<height+arriba+2.8,spec.source+' '+nombre+' '+(lado-mitad)+' '+(alto-height))
   }
 }
 assert.ok(total/casas.length<1000&&ligera<total*.42,`triángulos ${total} y ${ligera} en ${casas.length}`)
})
test('el marco antiguo de una ventana de esquina se esconde, y nada más',()=>{
 const h=(x,w)=>({x,w,b:1,t:2.4})
 assert.deepEqual(cantosDe({mitad:3,huecos:[h(0,1)]}),[])
 const [[lado,asoma,b,t],...mas]=cantosDe({mitad:3,huecos:[h(2.4,1.16)]})
 assert.equal(mas.length,0)
 assert.equal(lado,1)
 // La placa medía 0,27 m más que el hueco: 13,5 cm por cada lado.
 assert.ok(Math.abs(asoma-.115)<1e-9)
 assert.ok(b<1&&t>2.4)
})
test('las lamas medidas salen cerradas, sin cristal ni habitación detrás',()=>{
 const f=casas.find(f=>f.spec.upper?.length&&!f.spec.estimado),con=name=>{
   const spec={...f.spec,upper:f.spec.upper.map(q=>q.with(2,name))}
   return alzado(f.block,f.i,spec,{hoja},true,medidas(f.block,f.i,spec,f)).geometrias
 }
 const lamas=con('lamas'),vidrio=con('vidrio'),n=g=>g?.attributes.position.count??0
 assert.ok(n(vidrio.vidrio)>n(lamas.vidrio),Object.keys(vidrio).join())
})
test('en una ladera el muro no tapa las ventanas que bajan con el terreno',()=>{
 const block={p:[[0,0],[12,0],[12,6],[0,6]],base:0,foot:-5,h:3.5,levels:1}
 const spec={tone:'#f6f5f1',cimiento:true,ground:[[.25,.8,'media',1.3,2,'#f8f6ee'],[.75,.8,'media',1.3,2,'#f8f6ee']],floors:[-1.2,-2.6]}
 const {huecos,bajo,pie}=medidas(block,0,spec)
 assert.equal(pie,-5)
 for(const h of huecos)assert.ok(h.b>bajo,'hueco a '+h.b+' y muro desde '+bajo)
 // En llano todo sigue igual.
 assert.equal(medidas({...block,foot:-3},0,{...spec,floors:undefined}).bajo,-.75)
})
test('de espaldas se suelta lejos, se pide antes de verse y en medio no cambia',()=>{
 assert.equal(deEspaldas(5,true),false)
 assert.equal(deEspaldas(-10,true),false)
 assert.equal(deEspaldas(-17,true),true)
 assert.equal(deEspaldas(-17,false),false)
 assert.equal(deEspaldas(-21,false),true)
})
test('al llegar de un viaje se espera a lo que se vería al girarse, y no a lo demás',()=>{
 // Fachadas de 10 m. La cámara va 8 m detrás del coche, que está en el centro.
 const casa=(x,z,vx,vz)=>({o:{x,z},u:{x:vz,z:-vx},v:{x:vx,z:vz},marco:{mitad:5}})
 const mira=(c,a)=>alLado(c,{x:-8*Math.cos(a),z:-8*Math.sin(a)},{x:Math.cos(a),z:Math.sin(a)})
 for(const a of [0,1,Math.PI/2,Math.PI,4]){
   assert.ok(mira(casa(50,0,-1,0),a),'delante o detrás, da igual hacia dónde se mire')
   assert.ok(mira(casa(0,-6,0,1),a))
   assert.ok(!mira(casa(50,0,1,0),a),'de espaldas no se ve')
   assert.ok(!mira(casa(90,0,-1,0),a),'lejos')
   assert.ok(mira(casa(6,0,1,0),a),'de espaldas al coche, pero la cámara la rodea')
 }
})
test('la pared de un retranqueo es de su cara, y lo que sobresale, del paño que lo lleva',()=>{
 const cara=(x,z,vx,vz)=>({o:{x,z},v:{x:vx,z:vz}}),fondo=cara(0,0,0,1),costado=cara(3,.4,-1,0),todas=()=>true
 const pared=[{x:3,z:0},{x:3,z:.8},{x:3,z:.8}],balcon=[{x:1,z:0},{x:1,z:.7},{x:2,z:.7}],muro=[{x:0,z:0},{x:1,z:0},{x:1,z:.02}]
 for(const caras of [[fondo,costado],[costado,fondo]]){
   assert.equal(duena(caras,todas,pared),costado);assert.equal(duena(caras,todas,muro),fondo)
 }
 assert.equal(duena([fondo,costado],todas,balcon),fondo)
 assert.equal(duena([fondo,costado],c=>c===fondo,pared),fondo)
 assert.equal(duena([fondo],()=>false,pared),null)
})
test('lo que ya se pidió para un reflejo no se vuelve a pedir, y se espera a que esté',async()=>{
 const {preparar}=await import('../src/programs.js'),{Scene,Mesh,BoxGeometry,MeshBasicMaterial,PerspectiveCamera}=await import('three')
 const escena=new Scene(),camara=new PerspectiveCamera(),pone=()=>{const o=new Mesh(new BoxGeometry(),new MeshBasicMaterial());o.layers.enable(1);escena.add(o)}
 camara.layers.set(1)
 let pedidos=0,listo=false,destino=null
 const programa={isReady:()=>listo},renderer={getRenderTarget:()=>destino,setRenderTarget:d=>{destino=d},compile(){assert.equal(destino,'cubo');pedidos++},properties:{get:()=>({currentProgram:programa})}}
 const vistos=new WeakMap(),pide=()=>preparar(renderer,escena,camara,'cubo',vistos)
 pone();pone();escena.add(new Mesh(new BoxGeometry(),new MeshBasicMaterial()))
 const uno=pide();assert.equal(uno(),false);assert.equal(uno(),false);assert.equal(pedidos,2);assert.equal(destino,null)
 listo=true;assert.equal(uno(),true)
 assert.equal(pide()(),true);assert.equal(pedidos,2)
 pone();const otro=pide();assert.equal(otro(),false);assert.equal(otro(),true);assert.equal(pedidos,3)
})
test('De espaldas a una fachada, su sombra sigue puesta mientras se tiene cerca',()=>{
 const sol=new Vector3(1,1,0).normalize(),alto=8
 // Con el sol a 45 grados, la sombra de 8 m de alto llega a 8 m de la casa.
 assert.equal(daSombra(new Vector3(-20,0,0),sol,alto,5),true)
 assert.equal(daSombra(new Vector3(-300,0,0),sol,alto,5),false)
 // Con el sol bajo se alarga y se ve desde más lejos.
 assert.equal(daSombra(new Vector3(-140,0,0),sol,alto,5),false)
 assert.equal(daSombra(new Vector3(-140,0,0),new Vector3(1,.08,0).normalize(),alto,5),true)
})
test('De lejos la moldura vuela lo mismo y la puerta tiene su color: al acercarse nada salta',()=>{
 const perfil=[[0,0],[.03,.01],[.03,.09],[.075,.13],[.085,.19],[.15,.24],[.166,.31],[.166,.34]],corto=resume(perfil)
 assert.equal(corto.length,4)
 assert.equal(Math.max(...corto.map(q=>q[0])),.166)
 assert.deepEqual([corto[0],corto[3]],[perfil[0],perfil[7]])
 assert.equal(tonoDePuerta('#6b4a36'),'#6b4a36')
 // Sin color, la madera de la lámina; uno claro la tiñe y queda algo más oscura.
 for(const madera of ['#e6ccb2','#80563d']){
   assert.equal(tonoDePuerta(undefined,madera),madera)
   assert.equal(tonoDePuerta('#f8f6ee',madera)<madera,true)
 }
 assert.equal(tonoDePuerta(),'#e6ccb2')
 // Cada material guarda como mucho dieciséis parejas de rugosidad y metal.
 assert.ok(new Set(Object.values(acabados).map(String)).size<=16)
 // En el móvil solo cambian los tonos: ni un vértice más que en la ligera del ordenador.
 const cuantos=g=>Object.values(g).reduce((t,g)=>t+g.attributes.position.count,0)
 for(const f of casas.slice(0,20)){
   const m=medidas(f.block,f.i,f.spec,f)
   assert.equal(cuantos(alzado(f.block,f.i,f.spec,{hoja,funde},false,m).geometrias),cuantos(alzado(f.block,f.i,f.spec,{hoja},false,m).geometrias))
 }
})
