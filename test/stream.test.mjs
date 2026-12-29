import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {Scene,BoxGeometry,Mesh,MeshBasicMaterial,InstancedMesh} from 'three'
import {blockStream,indexBlocks} from '../src/stream.js'
import {fichasPorSector,guardarTapado,registroSectores} from '../src/acabado/piloto/sectores.js'

const map=JSON.parse(read('data/benicassim.json'))
test('Se indexan todos los edificios una sola vez',()=>{
 const groups=Array.from(indexBlocks(map.buildings).cells.values()).flat()
 assert.equal(groups.length,map.buildings.length)
 assert.equal(new Set(groups).size,groups.length)
})
test('Carga progresiva, viaje rápido, retorno y calidad eco',()=>{
 const scene=new Scene()
 const stream=blockStream(scene,map.buildings,()=>{})
 function travel(x,z,high=true){
   for(let j=0;j<90;j++)stream.update(x,z,high)
   const status=stream.stats()
   assert.equal(status.queued,0)
   assert.equal(status.created-status.released,status.blocks)
   assert.ok(status.resident<map.buildings.length)
   return status
 }
 stream.update(-130,991,true)
 const first=stream.stats()
 assert.ok(first.queued>0&&first.resident>0)
 const a=travel(-130,991)
 assert.ok(a.resident>first.resident)
 assert.ok(travel(-1030,-180).released>=a.blocks)
 const b=travel(-130,991)
 assert.equal(b.resident,a.resident)
 assert.equal(b.blocks,a.blocks)
 assert.ok(travel(-130,991,false).blocks<b.blocks)
 stream.dispose()
 assert.equal(stream.stats().blocks,0)
})
test('La descarga libera los recursos propios y conserva los reutilizables',()=>{
 const scene=new Scene(),shape=new BoxGeometry(),mat=new MeshBasicMaterial()
 mat.userData.sharedBlock=true
 let removed=0,shared=0
 const local=new Map(),fachada=new Map()
 for(const x of [shape,mat])x.addEventListener('dispose',()=>shared++)
 const stream=blockStream(scene,[{p:[[0,0],[12,0],[4,12]]}],(root,items)=>{
   if(!items.length)return
   const mesh=new Mesh(new BoxGeometry(),new MeshBasicMaterial())
   const inst=new InstancedMesh(shape,mat,2)
   for(const x of [mesh.geometry,mesh.material,inst])x.addEventListener('dispose',()=>removed++)
   root.add(mesh,inst)
   guardarTapado(local,mesh,mesh.geometry.attributes.position)
   guardarTapado(fachada,mesh,mesh.geometry.index)
   guardarTapado(fachada,inst,inst.instanceMatrix)
 })
 stream.update(0,0,true)
 assert.deepEqual([local.size,fachada.size],[1,2])
 stream.update(-1300,3000,true)
 assert.deepEqual([local.size,fachada.size],[0,0])
 assert.equal(removed,3)
 assert.equal(shared,0)
 assert.equal(scene.children.length,0)
})

test('treinta vueltas por los mismos sectores registran cada lista de parcelas una sola vez',()=>{
 const r=registroSectores(),origen=Array.from({length:63},(_,i)=>[{p:[[i,i]]}])
 let locales=0,fachadas=0
 for(let ronda=0;ronda<30;ronda++){
   const retirar=origen.map(lista=>r.levantar(structuredClone(lista),lista))
   locales+=r.bloques.length;r.bloques.length=0
   for(const g of r.esperan.keys())r.llama(g)
   r.avanzar(Infinity,()=>fachadas++)
   for(const f of retirar)f?.()
   assert.deepEqual([locales,fachadas,r.esperan.size,r.altas.length],[63,63,0,0])
 }
 // Otro índice, aunque las coordenadas coincidan, se debe leer de nuevo.
 const otro=structuredClone(origen[0])
 r.levantar(otro,otro)
 assert.deepEqual([r.bloques.length,r.esperan.size],[1,1])
})
test('si se sale antes de leer, en espera o durante el alta, se puede volver a entrar',t=>{
 let ahora=0
 t.mock.method(performance,'now',()=>ahora)
 const r=registroSectores(),lista=[{p:[[2,1]]},{p:[[4,5]]}],visibles=new Set()
 const anota=([b])=>{ahora++;visibles.add(b.p[0][0])}
 const primer=r.levantar(structuredClone(lista),lista)
 primer()
 assert.deepEqual([r.bloques.length,r.esperan.size],[0,0])
 const g=structuredClone(lista),segundo=r.levantar(g,lista)
 assert.equal(r.bloques.length,1);r.bloques.length=0
 r.llama(g);r.avanzar(1,anota);segundo()
 assert.equal(r.altas.length,0);assert.equal(visibles.size,1)
 const h=structuredClone(lista),ultimo=r.levantar(h,lista)
 assert.equal(r.bloques.length,0)
 r.llama(h);r.avanzar(Infinity,anota);ultimo()
 assert.deepEqual([...visibles],[2,4])
 // Ya está leído entero: al volver no hay nada que apuntar.
 r.levantar(structuredClone(lista),lista)
 assert.deepEqual([r.bloques.length,r.esperan.size],[0,0])
})
test('Al retirarse un sector se sueltan sus fichas, menos la que tapa una malla puesta, y al volver se apuntan otra vez',()=>{
 const r=registroSectores(),lista=[{p:[[0,0]]},{p:[[1,0]]},{p:[[9,0]]}],otro=[{p:[[1,5]]}]
 const casas=[],puestas=new Set(),rejilla=new Map(),celdas=c=>[c.x,c.x+1,c.x+1],usadas=new Set()
 const fichas=fichasPorSector(r,{casas,puestas,rejilla,celdas,enUso:c=>usadas.has(c)})
 const apunta=([b],origen)=>{
   const clave=b.p[0].join()
   if(puestas.has(clave))return
   const c={clave,x:b.p[0][0],tapados:new Map()}
   casas.push(c);puestas.add(clave);fichas.apunta(origen,c)
   for(const k of new Set(celdas(c)))rejilla.set(k,[...rejilla.get(k)??[],c])
 }
 const entra=l=>{const g=structuredClone(l),sale=r.levantar(g,l);r.llama(g);r.avanzar(Infinity,apunta);return sale}
 const claves=()=>casas.map(c=>c.clave).sort()
 const sale=entra(lista);entra(otro)
 const todas=claves(),[primera,,tercera]=casas
 // Con el sector puesto no se suelta nada.
 assert.equal(fichas.poda(),0);assert.deepEqual(claves(),todas)
 // La primera esconde trozos de una malla del vecino, y la tercera se está usando.
 const malla=new Mesh();guardarTapado(primera.tapados,malla,{});usadas.add(tercera)
 sale()
 assert.equal(fichas.poda(),1)
 assert.deepEqual(claves(),['0,0','1,5','9,0']);assert.deepEqual([...puestas].sort(),claves())
 assert.ok([...rejilla.values()].flat().every(c=>casas.includes(c)))
 // Al volver, solo se apunta la que falta, y la otra conserva su lista.
 const vuelve=entra(lista)
 assert.deepEqual(claves(),todas);assert.ok(casas.includes(primera)&&primera.tapados.size)
 // Sin la malla y sin uso, se van todas, y el vecino sigue.
 vuelve();malla.dispatchEvent({type:'removed'});usadas.clear()
 while(fichas.poda());
 assert.deepEqual(claves(),['1,5']);assert.equal(r.idas.size,0)
 assert.ok([...rejilla.values()].every(l=>l.length===1&&l[0].clave==='1,5'))
 entra(lista);assert.deepEqual(claves(),todas)
})

test('Un sector lejano se levanta a ratos, lo de cerca sale entero y lo empezado no se pierde',()=>{
 const scene=new Scene(),pasos=new Map(),casa=(x,z)=>({p:[[x,z],[x+9,z],[x,z+9]]})
 // Cada paso gasta tres milisegundos: en un cuadro no cabe un sector.
 const stream=blockStream(scene,[casa(20,20),casa(400,20)],function*(root,group,x,z){
   for(let i=0;i<6;i++){pasos.set(x+','+z,i+1);if(group.length)for(const t=performance.now();performance.now()-t<3;);yield}
   if(group.length)root.add(new Mesh(new BoxGeometry(),new MeshBasicMaterial()));root.name+=' hecho'
 })
 stream.update(20,20,true)
 const puesto=n=>scene.children.find(o=>o.name.startsWith('Sector '+n+' '))
 assert.ok(puesto('0,0').name.endsWith('hecho'))
 let cuadros=1;while(!puesto('2,0')&&cuadros<60){stream.update(20,20,true);cuadros++}
 assert.ok(cuadros>2,'cuadros: '+cuadros);assert.equal(pasos.get('360,0'),6);assert.ok(puesto('2,0').name.endsWith('hecho'))
 stream.dispose();assert.equal(scene.children.length,0)
})

test('en marcha los sectores respetan el turno y a menos de 105 metros se garantiza el primer plano',t=>{
 let ahora=0,pasos=0,urgente=false
 t.mock.method(performance,'now',()=>ahora)
 const turnos={trabaja(k,tope,hacer,urge){assert.equal(k,'sectores');urgente=urge;hacer(2)}}
 const escena=new Scene(),r={draw:190,load:200,keep:250,detail:80}
 const s=blockStream(escena,[{p:[[370,90],[380,94],[375,80]]}],function*(raiz,g){
   if(!g.length)return
   for(let i=0;i<8;i++){pasos++;ahora+=2;yield}
   raiz.add(new Mesh(new BoxGeometry(),new MeshBasicMaterial()))
 })
 const hasta=x=>s.update(x,90,false,0,false,r,0,0,turnos)
 s.approach(100,90,false,r,Infinity,true)
 hasta(210)
 assert.ok(urgente);assert.equal(pasos,1);assert.equal(escena.children.length,0)
 hasta(211);assert.equal(pasos,2)
 hasta(265);assert.equal(pasos,8);assert.equal(escena.children.length,1)
 s.dispose()
})
test('Un fallo al dar de alta una casa no deja el sector a medias ni para el juego',()=>{
 const casa=n=>({n,p:[[0,0],[1,1]]}),grupo=[casa(1),casa(2),casa(3)],r=registroSectores(),vistas=[],veces={}
 const antes=globalThis.reportError,avisos=[];globalThis.reportError=e=>avisos.push(e.message)
 try{
   r.levantar(grupo);r.llama(grupo)
   // La segunda falla una vez y sale a la siguiente; la última no sale nunca.
   const apunta=([c])=>{veces[c.n]=(veces[c.n]||0)+1;if(c.n===2&&veces[2]===1||c.n===3)throw Error('casa '+c.n);vistas.push(c.n)}
   for(let i=0;i<8;i++)r.avanzar(Infinity,apunta)
 }finally{globalThis.reportError=antes}
 assert.deepEqual(vistas,[1,2]);assert.equal(r.altas.length,0);assert.deepEqual(veces,{1:1,2:2,3:2})
 assert.deepEqual(avisos,['casa 2','casa 3','casa 3'])
})
test('Al recuperar la gráfica, los sectores se tiran y vuelven a levantarse los mismos',()=>{
 const scene=new Scene(),mat=new MeshBasicMaterial();let hechas=0,tiradas=0
 const stream=blockStream(scene,map.buildings,root=>{const m=new Mesh(new BoxGeometry(),mat);hechas++;m.geometry.addEventListener('dispose',()=>tiradas++);root.add(m)})
 for(let j=0;j<90;j++)stream.update(-130,991,false)
 const antes=stream.stats().blocks,nombres=scene.children.map(o=>o.name).sort(),eran=hechas
 assert.ok(antes>0)
 stream.rehace();assert.equal(stream.stats().blocks,0);assert.equal(tiradas,eran);assert.equal(scene.children.length,0)
 while(!stream.approach(-130,991,false,undefined,performance.now()+50,true));
 assert.deepEqual(scene.children.map(o=>o.name).sort(),nombres);assert.equal(hechas,2*eran)
})
