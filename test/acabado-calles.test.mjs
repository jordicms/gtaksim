import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {calles} from '../src/acabado/calles/indice.js'
import {Ventana} from '../src/acabado/piloto/ventana.js'
import {obras,turnos} from '../src/acabado/piloto/obra.js'
import {peso,pesoEn,enAlguna,falta} from '../src/acabado/piloto/zona.js'
import {terreno,prepararTerreno} from '../src/acabado/piloto/terreno.js'
import {Tramos,MallaViva,Hojas,Lamina,compactar,trocear,carasDe,plegar,desplegar,paletaDe,enCorto,MANCHA} from '../src/acabado/fachada/malla.js'

test('cada calle registrada tiene su ficha completa y manda en su marco',()=>{
 assert.equal(new Set(calles.map(c=>c.id)).size,calles.length)
 for(const c of calles){
   const {x0,x1,z0,z1}=c.marco
   assert.ok(x0<x1&&z0<z1,c.id);assert.equal(peso((x0+x1)/2,(z0+z1)/2),1,c.id)
   if(c.fachadas)assert.ok(Object.keys(c.fachadas.caras).length,c.id+': pasa scripts/acabado/fachadas.mjs '+c.id)
 }
})
test('buscar la calle por casillas da lo mismo que mirarlas todas',()=>{
 calles.forEach(({marco:{x0,x1,z0,z1}},i)=>{for(const [x,z] of [[x0-20,z0-7],[x1+44,(z0+z1)/2],[x0-88,z1+89],[(x0+x1)/2,z1+129]]){
   const m=[24,45,90,130][i%4]
   assert.equal(peso(x,z,m),calles.reduce((p,c)=>Math.max(p,pesoEn(x,z,c.marco,m)),0))
   assert.equal(enAlguna(x,z,m),calles.some(c=>falta(x,z,c.marco)<m))
 }})
})
test('en cada cuadro monta cosas una sola parte, y ninguna se queda sin turno',()=>{
 const veces={calles:0,fachadas:0,tiendas:0,suelo:0};let hubo=0
 turnos.cuadro()
 for(let i=0;i<60;i++){
   turnos.cuadro();let n=0
   for(const k in veces)if(turnos.toca(k,false,k==='fachadas')){veces[k]++;n++}
   assert.ok(n<=1);hubo+=n
 }
 assert.ok(hubo>=59&&veces.fachadas>=29&&veces.calles>=9&&veces.tiendas>=9&&veces.suelo>=9,JSON.stringify(veces))
 turnos.cuadro();turnos.toca('calles');assert.ok(turnos.toca('suelo',true),'lo urgente no espera')
})
test('la ventana solo rehace lo que entra y conserva lo demás',()=>{
 const hechas=[],v=new Ventana({paso:1,puntos:4,losas:5,llenar(d,x,z){hechas.push([x,z]);for(let j=0;j<4;j++)for(let i=0;i<4;i++)d[(j*4+i)*4]=(x+i+7*(z+j)+4e3)%251}})
 const lee=(x,z)=>v.datos[(((z%20)+20)%20*20+((x%20)+20)%20)*4],bien=(a,b)=>{for(let z=b-8;z<b+8;z++)for(let x=a-8;x<a+8;x++)assert.equal(lee(x,z),(x+7*z+4e3)%251,x+','+z)}
 v.seguir(1,1,1e3);assert.equal(hechas.length,25);bien(1,1)
 v.seguir(5,1,1e3);assert.equal(hechas.length,30);bien(5,1)
 v.seguir(-90,-61,1e3);bien(-90,-61)
 const n=hechas.length;v.rehacer({x0:-90.5,x1:-90,z0:-61.5,z1:-61});v.seguir(-90,-61,1e3);assert.equal(hechas.length,n+1)
})
test('una losa a medias sale entera aunque uno se mueva, y al volver no se repite',()=>{
 const hechas=[],v=new Ventana({paso:1,puntos:4,losas:5,guarda:200,*llenar(d,x,z){for(let j=0;j<4;j++){for(let i=0;i<4;i++)d[(j*4+i)*4]=(x+i+7*(z+j)+4e3)%251;yield}hechas.push([x,z])}})
 const lee=(x,z)=>v.datos[(((z%20)+20)%20*20+((x%20)+20)%20)*4],bien=(a,b)=>{for(let z=b-8;z<b+8;z++)for(let x=a-8;x<a+8;x++)assert.equal(lee(x,z),(x+7*z+4e3)%251,x+','+z)}
 // De paso en paso y andando sin esperar a que acabe.
 for(let x=1;x<60;x+=.5)v.seguir(x,1,0)
 while(!v.seguir(60,1,0));bien(60,1)
 const n=hechas.length;v.seguir(41,1,1e3);bien(41,1);v.seguir(60,1,1e3);bien(60,1)
 const m=hechas.length;v.seguir(41,1,1e3);assert.equal(hechas.length,m);bien(41,1)
 v.seguir(400,1,0);v.seguir(41,1,1e3);bien(41,1)
 v.rehacer({x0:41,x1:42,z0:1,z1:2});v.seguir(41,1,1e3);assert.equal(hechas.length,m+1);bien(41,1);assert.ok(m>=n)
})
test('la cota de cada punto de la calle llega a la luz y a los materiales',()=>{
 terreno.altura=(x,z)=>20+x*.01-z*.02
 const v=prepararTerreno(),x=-978,z=-202;v.seguir(x,z,1e4)
 const n=v.puntos*v.losas,m=(a,b)=>((a%b)+b)%b,i=m(Math.floor(x/v.paso),n),j=m(Math.floor(z/v.paso),n),k=(j*n+i)*2
 assert.ok(Math.abs(T.DataUtils.fromHalfFloat(v.datos[k])-terreno.altura(x,z))<.1)
 assert.equal(T.DataUtils.fromHalfFloat(v.datos[k+1]),1)
})
test('lo que se suelta deja sitio y no mueve a lo que se queda',()=>{
 const t=new Tramos(100),a=t.pedir(40),b=t.pedir(40);assert.equal(t.pedir(30),-1)
 t.soltar(a,40);assert.equal(t.pedir(30),0);t.soltar(0,30);t.soltar(b,40);assert.deepEqual(t.libres,[[0,100]])
 const caja=n=>{const g=new T.BoxGeometry(1,1,1,n);return g},m=new MallaViva(3,130,260,new T.MeshBasicMaterial()),I=new T.Matrix4()
 const p=m.poner(caja(1),I),q=m.poner(caja(2),I),r=m.poner(caja(1),I)
 assert.ok(p>=0&&q>=0&&r>=0);assert.equal(m.poner(caja(1),I),-1)
 const [,v,nv]=m.fichas.get(q),antes=[...m.geometry.attributes.position.array.slice(v*3,(v+nv)*3)]
 m.quitar(p);const s=m.poner(caja(1),I);assert.ok(s>=0)
 assert.deepEqual([...m.geometry.attributes.position.array.slice(v*3,(v+nv)*3)],antes)
 for(let i=0;i<200;i++){m.quitar(m.fichas.keys().next().value);assert.ok(m.poner(caja(1+i%2),I)>=0,'vuelta '+i)}
})
test('las hojas de un material se abren al llenarse y se cierran al vaciarse',()=>{
 const cuenta={tope:3*130*20+3*260*2+10,usado:0},mat=new T.MeshBasicMaterial(),raiz=new T.Group(),I=new T.Matrix4(),caja=n=>new T.BoxGeometry(1,1,1,n)
 const h=new Hojas(4,[130,260],cuenta,(...a)=>{const m=new MallaViva(...a,mat);raiz.add(m);return m}),ids=[]
 let en;while(en=h.poner(caja(1),I))ids.push(en)
 // Cuatro piezas por hoja, y tres hojas en el tope.
 assert.equal(ids.length,12);assert.equal(h.hojas.length,3);assert.equal(cuenta.usado,3*h.peso)
 assert.ok(ids[0][0].geometry.index.array instanceof Uint16Array&&ids.every(([m])=>m.lote===h))
 for(const [m,id] of ids.slice(4))m.quitar(id)
 assert.equal(h.repasar(10),false);assert.equal(h.repasar(300),false);assert.equal(h.repasar(700),true)
 assert.equal(h.hojas.length,1);assert.equal(raiz.children.length,1);assert.equal(cuenta.usado,h.peso)
 assert.equal(h.poner(caja(60),I),null,'lo que no cabe en una hoja no abre otra')
 assert.equal(h.hojas.length,1);assert.equal(h.hojas[0].fichas.size,4)
})
test('la hoja más vacía pasa sus piezas a las demás y se cierra, sin perder ninguna',()=>{
 const raiz=new T.Group(),mat=new T.MeshBasicMaterial(),cuenta={tope:1e6,usado:0},caja=(n,y)=>{
   // Caras sueltas de cuatro puntos, como las de verdad: sus índices van en el orden común.
   const g=new T.BufferGeometry(),c=n*12;g.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:c*3},(_,i)=>i+y),3));g.setIndex(carasDe(c));return g
 }
 for(const comun of [false,true]){
   const h=new Hojas(8,[80,120],cuenta,(...a)=>{const m=new MallaViva(...a,mat,comun?carasDe(80):undefined);raiz.add(m);return m},20,comun),I=new T.Matrix4()
   const pares=[...Array(9)].map((_,k)=>h.poner(caja(1+k%3,k),I.makeTranslation(k,0,0)))
   assert.ok(h.hojas.length>1)
   pares.forEach(([m,id],k)=>m.setVisibleAt(id,k%2===0))
   assert.equal(h.juntar(),false,'no cabe en una menos')
   for(const k of [0,1,3,4,6])pares[k][0].quitar(pares[k][1])
   const antes=h.hojas.length,peso=cuenta.usado
   while(h.juntar());
   assert.ok(h.hojas.length<antes&&cuenta.usado<peso)
   for(const k of [2,5,7,8]){
     const [m,id]=pares[k],M=new T.Matrix4(),caja0=caja(1+k%3,k)
     assert.ok(h.hojas.includes(m));assert.equal(m.getVisibleAt(id),k%2===0)
     m.getMatrixAt(id,M);assert.equal(M.elements[12],k)
     const [,v,nv,i,ni]=m.fichas.get(id);assert.equal(nv,caja0.attributes.position.count)
     assert.deepEqual([...m.geometry.attributes.position.array.slice(v*3,(v+nv)*3)],[...caja0.attributes.position.array])
     if(!comun)assert.deepEqual([...m.geometry.index.array.slice(i,i+ni)].map(x=>x-v),[...caja0.index.array])
   }
   assert.equal(h.hojas.reduce((t,m)=>t+m.aLaVista,0),2)
 }
})
test('lo apartado no sale en la cámara principal, pero sí en la sombra y el espejo',()=>{
 const m=new MallaViva(4,80,120,new T.MeshBasicMaterial()),I=new T.Matrix4(),camara=new T.PerspectiveCamera(),otra=new T.PerspectiveCamera()
 m.principal=camara;m.perObjectFrustumCulled=m.sortObjects=false
 const cara=()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(12),3));g.setIndex(carasDe(4));return g},ids=[0,1,2].map(()=>m.poner(cara(),I))
 for(const id of ids)m.setVisibleAt(id,true)
 const salen=c=>{m.onBeforeRender(null,m,c,m.geometry,m.material);return m._multiDrawCount}
 assert.equal(salen(camara),3)
 m.apartar(ids[1],1);assert.deepEqual([salen(camara),salen(otra),salen(camara),m.aLaVista],[2,3,2,3])
 m.onBeforeShadow(null,null,camara,otra,m.geometry,m.material);assert.equal(m._multiDrawCount,3)
 m.apartar(ids[1],0);assert.equal(salen(camara),3)
 m.apartar(ids[0],2);m.onBeforeShadow(null,null,camara,otra,m.geometry,m.material);assert.deepEqual([m._multiDrawCount,salen(otra),salen(camara)],[2,3,2]);m.apartar(ids[0],0)
 m.apartar(ids[2],1);m.quitar(ids[2]);assert.deepEqual([salen(camara),m.apartadas.size],[2,0])
})
test('en lo alto sobran las caras estrechas que miran al cielo, y abajo no',()=>{
 // Un alféizar de un metro, 10 cm de fondo y 5 de canto, a 3 y a 20 m.
 const caja=y=>{const g=new T.BoxGeometry(1,.05,.1).toNonIndexed().translate(0,y,0),p=[],n=[]
   for(let c=0;c<6;c++)for(const k of [0,1,4,5]){const j=c*6+k;p.push(...g.attributes.position.array.slice(j*3,j*3+3));n.push(...[...g.attributes.normal.array.slice(j*3,j*3+3)].map(v=>v*127),0)}
   const q=new T.BufferGeometry(),v=24;q.setAttribute('position',new T.Float32BufferAttribute(p,3));q.setAttribute('normal',new T.BufferAttribute(new Int8Array(n),4,true));q.setAttribute('uv',new T.BufferAttribute(new Float32Array(v*2),2))
   q.setAttribute('tono',new T.BufferAttribute(new Uint8Array(v*4),4,true));q.setAttribute('oficio',new T.BufferAttribute(new Uint8Array(v*2),2));q.setIndex(carasDe(v));return q}
 const quedan=(y,cota)=>compactar('prueba',caja(y),0,new T.Vector3(1,0,0),cota).geometria.index.count/6
 assert.deepEqual([quedan(3,12),quedan(20,12),quedan(20)],[6,5,6])
})
test('una pieza guardada en 20 bytes vuelve a su sitio con menos de un milímetro de error',()=>{
 const g=new T.BufferGeometry(),n=8,p=[-977.31,22.4,-200.2,-965.2,22.4,-199.1,-965.2,31.7,-199.1,-977.31,31.7,-200.2,-970,24,-200,-969.95,24,-200,-969.95,24.05,-200,-970,24.05,-200]
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(n*4).fill(9),4,true))
 g.setAttribute('uv',new T.Float32BufferAttribute(Array(n*2).fill(.5),2));g.setAttribute('tono',new T.BufferAttribute(new Uint8Array(n*4),4,true))
 g.setAttribute('oficio',new T.BufferAttribute(new Uint8Array(n*2).fill(200),2,true));g.setIndex([0,1,2,0,2,3,4,5,6,4,6,7])
 const {geometria:q,matriz}=compactar('revoco',g),v=new T.Vector3()
 for(let i=0;i<n;i++){v.fromBufferAttribute(q.attributes.position,i).applyMatrix4(matriz);for(let e=0;e<3;e++)assert.ok(Math.abs(v.getComponent(e)-p[i*3+e])<.001)}
 const w=q.attributes.position.getW(0)+32768;assert.deepEqual([w%256,Math.floor(w/256)],[200,200])
 assert.equal(q.attributes.sitio,q.attributes.position)
 // De lejos se quita la pieza de cinco centímetros y se queda el muro.
 assert.equal(compactar('revoco',g,.18).geometria.index.count,6)
})
test('en 16 bytes caben la misma pieza, su normal y su acabado',()=>{
 // Los ejes de la fachada y los biseles salen exactos y el resto, a menos de tres grados.
 const m=Math.SQRT1_2,cerca=v=>Math.round(v*1e6)/1e6+0
 for(const q of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[0,m,m],[0,-m,m],[m,0,m],[-m,0,-m]])assert.deepEqual(desplegar(plegar(...q)%64,plegar(...q)>>6).map(cerca),q.map(cerca))
 for(let i=0;i<400;i++){
   const y=1-2*(i+.5)/400,r=Math.sqrt(1-y*y),q=[r*Math.cos(i*2.4),y,r*Math.sin(i*2.4)],k=plegar(...q),p=desplegar(k%64,k>>6)
   assert.ok(k<4096&&q[0]*p[0]+q[1]*p[1]+q[2]*p[2]>Math.cos(3*Math.PI/180),'dirección '+q)
 }
 const l=Math.hypot(3,4),eje={x:3/l,z:4/l},punto=(u,y,v)=>[-900+eje.x*u-eje.z*v,20+y,300+eje.z*u+eje.x*v]
 const g=new T.BufferGeometry(),p=[punto(0,0,0),punto(8,0,0),punto(8,3,0),punto(0,3,0)].flat(),N=[-eje.z*127,0,eje.x*127,0]
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array([...N,...N,...N,...N]),4,true))
 g.setAttribute('uv',new T.Float32BufferAttribute(Array(8).fill(.5),2));g.setAttribute('tono',new T.BufferAttribute(new Uint8Array(16),4,true))
 g.setAttribute('oficio',new T.BufferAttribute(new Uint8Array([180,127,180,127,180,127,180,127]),2,true));g.setIndex([0,1,2,0,2,3])
 const {geometria:q,matriz}=compactar('prueba',g,0,eje),v=new T.Vector3()
 for(let i=0;i<4;i++){v.fromBufferAttribute(q.attributes.position,i).applyMatrix4(matriz);for(let e=0;e<3;e++)assert.ok(Math.abs(v.getComponent(e)-p[i*3+e])<.001)}
 const w=q.attributes.position.getW(0)+32768,n=v.set(...desplegar(w>>4&63,w>>10)).transformDirection(matriz)
 assert.ok(n.dot(new T.Vector3(-eje.z,0,eje.x))>.9999);assert.deepEqual([...paletaDe('prueba').slice((w&15)*2,(w&15)*2+2)].map(v=>Math.round(v*255)),[180,127])
 assert.equal(Object.values(q.attributes).filter((a,i,l)=>l.indexOf(a)===i).reduce((t,a)=>t+a.array.byteLength,0),4*16)
 // El hierro sigue con su normal suelta: su dibujo no cabe en la paleta.
 assert.ok(compactar('hierro',g,0,eje).geometria.attributes.normal)
 // Con los índices de todos, cada pieza cae en los suyos.
 const comun=carasDe(16),malla=new MallaViva(4,16,0,new T.MeshBasicMaterial(),comun),a=malla.poner(q,matriz),b=malla.poner(q,matriz)
 assert.ok(a>=0&&b>=0);const s=malla._geometryInfo[malla.fichas.get(b)[0]];assert.deepEqual([s.start,s.count,...comun.array.slice(6,12)],[6,6,4,5,6,4,6,7])
 malla.cerrar();assert.equal(malla.geometry.index,null)
})
test('la lámina en dos bytes guarda la luz y las manchas sin escalones',()=>{
 for(const [r,gv,b,a] of [[255,0,0,255],[140,90,0,255],[60,0,255,40]]){
   const n=16,px=new Uint8Array(n*n*4);for(let i=0;i<n*n;i++)px.set([r,gv,b,a],i*4)
   const q=enCorto(px,n,n),media=f=>q.reduce((t,v)=>t+f(v),0)/q.length,x=gv/255,y=b/255
   assert.ok(Math.abs(media(v=>(v>>5&63)/63)-r/255)<.006);assert.ok(Math.abs(media(v=>(v&31)/31)-(1-a/255))<.01)
   // Lo que oscurece, comparado con mancha y humedad por separado.
   const junta=media(v=>(v>>11)/31)*MANCHA
   for(const [m,h] of [[.34,.28],[.36,.3],[.39,.34]])assert.ok(Math.abs(1-junta*m-(1-x*m)*(1-y*.6*h))<.012,[junta,x,y,m]+'')
 }
})
test('las huellas no se pisan y las obras se reparten',()=>{
 const l=new Lamina([2,2]),h=Array.from({length:300},(_,i)=>l.pedir(3+i%9,i%3?9:3,i%4===0)).filter(Boolean),celdas=new Set()
 for(const {x,w,tira} of h)for(let i=x;i<x+w;i+=4){const k=tira.y+'/'+i;assert.ok(!celdas.has(k));celdas.add(k)}
 for(const q of h)l.soltar(q);assert.ok(l.tiras.every(t=>!t.sitio.ocupado))
 const o=obras();let n=0;o.poner(function*(){while(n<5){n++;yield}}());o.trabajar(0);assert.equal(n,0);o.acabar();assert.equal(n,5);assert.equal(o.pendientes,0)
})
test('la calle próxima va primero y un salto descarta solo lo que no se ha empezado',t=>{
 let ahora=0
 t.mock.method(performance,'now',()=>ahora)
 const o=obras(),hecho=[]
 function* calle(id){hecho.push(id);ahora++;yield;hecho.push(-id)}
 o.poner(calle(1),160,'sur');o.poner(calle(2),60,'norte');o.poner(calle(3),0,'norte')
 assert.equal(o.cerca,2)
 o.trabajar(1);assert.deepEqual(hecho,[3])
 o.cancelar('norte');o.poner(calle(4),0,'oeste')
 assert.equal(o.pendientes,3)
 o.acabar();assert.deepEqual(hecho,[3,-3,4,-4,1,-1])
})
test('una calle con turno pero sin tiempo aún se puede cancelar al viajar',()=>{
 const o=obras(),hecho=[]
 function* calle(id){hecho.push(id)}
 o.poner(calle(1),200,'origen')
 assert.equal(o.trabajar(0),false)
 o.poner(calle(2),10,'destino')
 o.cancelar('origen')
 assert.deepEqual(hecho,[])
 assert.equal(o.pendientes,1)
 o.acabar();assert.deepEqual(hecho,[2])
})
test('una pieza que no cabe en su hoja se parte entre dos caras sin perder ninguna',()=>{
 const caras=11,g=new T.BufferGeometry(),ind=[]
 for(let c=0;c<caras;c++)ind.push(...[0,1,2,0,2,3].map(e=>c*4+e))
 const pos=new T.BufferAttribute(Int16Array.from({length:caras*16},(_,i)=>i),4)
 g.setAttribute('position',pos);g.setAttribute('sitio',pos)
 g.setAttribute('tono',new T.BufferAttribute(Uint8Array.from({length:caras*16},(_,i)=>i),4,true));g.setIndex(new T.BufferAttribute(new Uint32Array(ind),1))
 assert.deepEqual(trocear(g,44),[g])
 // Se lee cada triángulo por sus índices, entero y a trozos.
 const lee=t=>[...t.index.array].map(v=>[...t.attributes.position.array.slice(v*4,v*4+4),...t.attributes.tono.array.slice(v*4,v*4+4)].join())
 const partes=trocear(g,18)
 assert.deepEqual(partes.map(t=>t.attributes.position.count),[16,16,12])
 assert.deepEqual(partes.flatMap(lee),lee(g))
 for(const t of partes)assert.ok(t.attributes.sitio===t.attributes.position&&t.attributes.tono.normalized)
})
test('lo que se monta cabe en lo que sobra del cuadro, y lo que se pasa se compensa después',t=>{
 // Con reloj propio: con el ordenador ocupado, 5 ms de verdad pueden ser 40.
 let ahora=1000
 t.mock.method(performance,'now',()=>ahora)
 const gasta=ms=>{ahora+=ms}
 const vuelta=()=>{for(let i=0;i<60;i++){turnos.cuadro();turnos.mide(0)}}
 vuelta();turnos.cuadro();let da
 assert.ok(turnos.trabaja('calles',6,ms=>{da=ms}));assert.equal(da,6,'con sitio de sobra manda el límite de cada parte')
 for(let i=0;i<120;i++){turnos.cuadro();turnos.mide(13)}
 turnos.cuadro();turnos.trabaja('calles',6,ms=>{da=ms;gasta(5)})
 assert.equal(da,2,'con el cuadro casi lleno queda el mínimo')
 turnos.toca('fachadas',false,true);turnos.mide(13);turnos.cuadro();for(let i=0;i<9;i++){turnos.toca('fachadas',false,true);turnos.mide(13);turnos.cuadro()}
 turnos.trabaja('fachadas',6,ms=>{da=ms;gasta(5)},false,true);assert.equal(da,4,'si falta algo de cerca, algo más')
 turnos.mide(18);turnos.cuadro()
 assert.ok(!turnos.trabaja('calles',6,()=>{}),'tras pasarse, el cuadro siguiente descansa')
 let espera=0;while(!turnos.trabaja('calles',6,()=>{})&&espera<30){turnos.mide(13);turnos.cuadro();espera++}
 assert.ok(espera<8,'y vuelve a trabajar enseguida')
 vuelta()
 // La resolución solo espera mientras el montaje haga pasarse a los cuadros.
 const monta=(n,ms)=>{for(let i=0;i<n;i++){turnos.cuadro();turnos.trabaja('calles',6,()=>gasta(1.2),true);turnos.mide(ms)}}
 monta(40,22);assert.ok(turnos.montando,'monta y no cabe')
 monta(160,17);assert.ok(!turnos.montando,'monta y no se pierde ninguno')
 for(let i=0;i<40;i++){turnos.cuadro();turnos.mide(22)}
 assert.ok(!turnos.montando,'si va lento sin montar nada, no es por el montaje')
 monta(1,9);assert.ok(turnos.pendiente,'acaba de montar algo')
 for(let i=0;i<61;i++){turnos.cuadro();turnos.mide(9)}
 assert.ok(!turnos.pendiente,'hace un segundo que no monta nada')
 vuelta()
})
