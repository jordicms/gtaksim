// Tras npm run build, desde la raíz. Copia temporal sin red. Conduce
// con los mandos del juego y lee las cuatro ruedas tras dibujar.
// DIR=/tmp/prueba node scripts/viario-d1/conduccion.mjs [--serie]
// Sin --serie recorre las siete rutas de control. Con --serie prueba
// los 25 pares con cada uno de los cuatro coches y también sale a pie.
import {mkdir,readFile,writeFile,rm} from 'node:fs/promises'
import {join} from 'node:path'
import {build} from 'esbuild'
import {sinListas} from '../listas.mjs'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'
import {launch,watch} from '../graphics/browser.mjs'
import assert from 'node:assert/strict'

const controles=[
 ['PuenteDelTren','gt','sobre',[-1578.3,595.35]],
 ['HaciaElDesert','serra','sobre',[-1578.3,595.35]],
 ['ACastello','pinar','sobre',[-1151.1,619.45]],
 ['ATarragona','cala','sobre',[-1151.1,619.45]],
 ['BajoLaVariante','gt','bajo',[-1151.1,619.45]],
 ['VueltaDelPoligono','serra','bajo',[-1151.1,619.45]],
 ['SobreFarja','cala','calle',[-1025.2,460]]
]
const {rutas,paseos,visitas}=JSON.parse(await readFile('scripts/viario-d1/recorridos.json','utf8'))
const serie=process.argv.includes('--serie')
const casos=serie?rutas.flatMap(([n])=>{
 const nivel=controles.find(([nombre])=>n===nombre)?.slice(2)??[null,null]
 return ['gt','pinar','cala','serra'].map(coche=>[n,coche,...nivel])
}):controles
const dir=process.env.DIR
if(!dir)throw Error('Indica DIR fuera del juego')
await mkdir(dir,{recursive:true})
function replace(s,match,value){
 if(s.split(match).length!==2)throw Error('Punto de medición ausente o ambiguo: '+match.slice(0,90))
 return s.replace(match,()=>value)
}
const options={plugins:[sinListas],entryPoints:['src/main.js'],bundle:true,minify:true,write:false,target:'es2022',legalComments:'inline'}
const script=async opt=>(await build(opt)).outputFiles[0].text.replace(/<\/script/gi,'<\\/script')

const original=await script(options)
const instrumented=await script({...options,plugins:[sinListas,{name:'d1',setup(b){
 b.onLoad({filter:/\/src\/(render|main)\.js$/},async({path})=>{
   let contents=await readFile(path,'utf8')
   if(path.endsWith('/render.js')){
     const start='const fleet=playerCars(gt,models)'
     contents=replace(contents,start,start+`
       const radios=new Map(fleet.cars.map(c=>[c,c.root.getObjectByName('Suspension_FL').position.y]))
       const punto=new T.Vector3()`)
     const place='car.place(s.car,s.foot?s.parkAngle:a,carHeight,pose)'
     contents=replace(contents,place,place+`
       car.root.updateWorldMatrix(true,true)
       window.huellas=[]
       window.apoyos=['FL','FR','RL','RR'].map(k=>{
         punto.set(0,-radios.get(car),0).applyMatrix4(car.root.getObjectByName('Suspension_'+k).matrixWorld)
         window.huellas.push([punto.x,punto.z])
         return 1000*Math.abs(punto.y-carHeight(punto.x,punto.z))
       })`)
   }else{
     contents="import {jump as salto} from './trips.js';import {steer} from './pursuit.js';import * as geo from './geo.js';import {publicSurfaces} from './viario/surfaces.js';import {ensanche} from './viario/d1/comba.js';\n"+contents
     contents=replace(contents,'function loop(ms){','function loop(ms){if(window.d1)return;')
     contents=replace(contents,'brisaLoading.done()\n keepOnDevice()',
        'window.d1={s,map,view,steer,geo,profileName,jump:salto,publicSurfaces,ensanche};brisaLoading.done()\n keepOnDevice()')
   }
   return {contents,loader:'js'}
 })
}}]})

async function recorrido([caso,ruta]){
 const {s,view,map,steer,geo,profileName}=window.d1
 const {dist,segment,yaw,move}=geo
 const [nombre,coche,nivel,centro]=caso
 const [,desde,hasta,ritmo]=ruta
 const check=(ok,msg)=>{if(!ok)throw Error(nombre+' · '+msg+' en '+s.car.map(n=>n.toFixed(2)))}
 function punto([lote,id,n,d=0]){
   const r=map.street.viario[lote].runs.get(id)
   return r.at(r.chain(n),d)
 }
 const ini=punto(desde),fin=punto(hasta),snap=s.net.snap(ini,true),meta=s.net.snap(fin,true)
 // Un solo emplazamiento inicial. El cruce y la salida se hacen
 // conduciendo. La observación de tráfico tiene su propia prueba.
 s.net.nearby=()=>[]
 s.resetTrafficClock();s.garage.id=coche;s.free();s.time=943;s.travel(snap)
 const primero=s.net.gps(meta)(ini).find(p=>dist(p,ini)>.25)
 s.angle=snap.yaw+(Math.cos(yaw(ini,primero)-snap.yaw)>0?0:Math.PI)
 const d=snap.e.r.one&&snap.e.r.w<=4.6?0:Math.min(2.2,snap.e.r.w*.235)
 s.car=move(snap.p,s.angle,0,d)
 s.near=s.net.snap(s.car)
 s.free(meta)
 const path=s.route
 check(s.physics.selected&&s.physics.driving()&&s.vehicle.id===coche,'Vehículo o modo de contactos')
 check(path.length>=2&&path.length<=160,'GPS')
 const total=path.reduce((n,q,i)=>i?n+dist(q,path[i-1]):0,0)
 const frame=()=>new Promise(requestAnimationFrame)
 for(let i=0;i<6;i++){view.draw(0,0,0,0);await frame()}
 const gl=view.renderer.getContext()
 let i=0,anterior=0,ticks=0,apoyos=0,errorMm=0,metros=0,desvio=0,cruce=0,png
 // Sólo en la prueba. Leer las mismas piezas de calzada que el
 // dibujante, incluidas las cuñas a ambos lados de la línea de STOP.
 const comba=nombre==='Mediterrania'?{lecturas:0,giro:0,margen:Infinity}:null
 const camp=nombre==='Bodolz'?{lecturas:0,ruedas:0,banda:0,holgura:Infinity}:null
 const enCamp=()=>s.car[0]>-1031&&s.car[0]<-1011
 const bici=map.street.viario.d1.runs.get(24020082)
 const d1=map.street.viario.d1,cv=d1.runs.get(24030353)
 const bandas=[]
 if(comba||camp){
   const omite={quad(){},tri(){}}
   function pieza(...p){
     const x=p.map(t=>t[0]),z=p.map(t=>t[2])
     const x0=Math.min(...x),x1=Math.max(...x),z0=Math.min(...z),z1=Math.max(...z)
     if(camp?x0<-990&&x1>-1040&&z0<425&&z1>390:x0<-1460&&x1>-1574&&z0<554&&z1>360)
       bandas.push({x0,x1,z0,z1,p:p.map(([x,y,z])=>[x,z])})
   }
   const asphalt={quad:(a,b,c,d)=>pieza(a,b,c,d),tri:(a,b,c)=>pieza(a,b,c)}
   const datos={viario:d1,asphalt,height:map.street.height}
   window.d1.publicSurfaces({...datos,paving:omite,paint:omite,gravel:omite,strip(){}})
   if(comba)window.d1.ensanche(datos)
 }
 const sobre=([x,z])=>bandas.some(b=>x>=b.x0-.001&&x<=b.x1+.001&&z>=b.z0-.001&&z<=b.z1+.001&&geo.collides(b.p,x,z,.001))
 function giroCamp(){
   if(!enCamp()&&s.car[0]>=-1090)return
   const [l,w]=s.vehicle.size
   for(const a of [-l,l])for(const b of [-w,w]){
     const p=move(s.car,s.angle,a,b)
     if(enCamp())check(sobre(p),'Esquina fuera del asfalto en Camp')
     else {
       // Hasta la línea transversal. A continuación el giro cruza
       // la bicicleta por las dos hileras de cuadrados de Gual.
       const k=bici.project(...p)
       if(k.s<.1||k.s>bici.chain(396.48))continue
       const margen=k.offset-(-2.61+.182+.048)
       check(margen>0,'Invasión de la línea ciclista antes del giro')
       camp.holgura=Math.min(camp.holgura,margen)
       camp.banda++
     }
   }
   if(enCamp()){
     check(sobre(s.car),'Centro fuera del asfalto en Camp')
     camp.lecturas+=5
   }
 }
 function pisada(){
   const [l,w]=s.vehicle.size,giro=s.car[0]>-1505&&s.car[1]>480
   check(sobre(s.car),'Centro fuera del asfalto')
   check(s.near.d<s.near.e.r.w/2||map.street.pavement(s.car),'Pérdida de adherencia en el ensanche')
   for(const a of [-l,l])for(const b of [-w,w]){
     const p=move(s.car,s.angle,a,b)
     check(sobre(p),'Esquina fuera del asfalto')
     if(giro){
       const margen=-cv.project(...p).offset
       check(margen>0,'Invasión del sentido contrario')
       comba.margen=Math.min(comba.margen,margen)
     }
   }
   comba.lecturas+=5
   if(giro)comba.giro++
 }
 const calidad=profileName()
 while(dist(s.car,path.at(-1))>.46){
   const gap=j=>segment(...s.car,path[j],path[j+1])
   while(i<path.length-2&&gap(i).d>=gap(i+1).d)i++
   const q=gap(i)
   desvio=Math.max(desvio,q.d)
   if(comba)pisada()
   if(camp)giroCamp()
   s.tick(1/60,steer(s,path,i,q,ritmo))
   metros+=Math.abs(s.speed)/60
   ticks++
   check(!s.crash&&!s.damage&&s.safe(s.car,.85),'Contacto o pérdida de espacio')
   check(ticks<60*(2*total/ritmo+10),'Sin llegada')
   const centroVano=centro&&dist(s.car,centro)<5.4
   if(centroVano){
     const sobre=!!s.bridge.high(s),debajo=!!s.bridge.under(s)
     check((nivel==='sobre')===sobre&&(nivel==='bajo')===debajo,'Nivel de la calzada')
     cruce++
   }
   if(ticks%6&&!centroVano)continue
   view.draw((ticks-anterior)/60,0,0,0);anterior=ticks
   check(!gl.isContextLost()&&profileName()===calidad,'WebGL o cambio de perfil')
   if(camp&&enCamp()){
     check(window.huellas.length===4&&window.huellas.every(sobre),'Rueda fuera del asfalto en Camp')
     camp.ruedas+=4
   }
   apoyos+=window.apoyos.length
   errorMm=Math.max(errorMm,...window.apoyos)
   if(centroVano&&!png&&dist(s.car,centro)<3.7)png=gl.canvas.toDataURL('image/png')
   await frame()
 }
 check(s.physics.driving()&&s.physics.selected&&s.physics.stats,'Rapier inactivo')
 check(apoyos>0,'Falta la lectura de las ruedas')
 if(centro)check(cruce&&png,'Falta el paso por el punto de control')
 check(errorMm<5,'Apoyo de rueda '+errorMm+' mm')
 if(comba)check(comba.giro>0&&comba.lecturas===ticks*5,'Muestras del giro')
 if(camp)check(camp.lecturas>0&&camp.ruedas>0&&camp.banda>0,'Falta el doble giro hacia Camp')
 return {nombre,coche,nivel,calidad,metros,desvio,ticks,cruce,apoyos,errorMm,...comba&&{comba},...camp&&{camp},
   buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight],rapier:{...s.physics.stats},png}
}

// Paradas independientes de las siete pasadas sin interrupción.
// El coche se sitúa una vez. Salir, andar y volver usa acciones reales.
async function bajadas(){
 const {s,map,geo:{dist,segment,yaw},view}=window.d1
 s.net.nearby=()=>[]
 const puntos=[]
 for(const id of [23926801,170245644,373006095,373006099,373015195]){
   const tablero=id===23926801||id===170245644
   const centro=id===23926801?[-1578.35,595.35]:[-1151.1,619.45]
   const r=map.street.viario.d1.runs.get(id),p=r.at(r.project(...centro).s)
   const e=s.net.edges.find(t=>t.r.id===id&&segment(...p,t.from.p,t.to.p).d<.01)
   const nivel=q=>!!s.bridge.high(q)===tablero&&!!s.bridge.under(q)!==tablero
   s.resetTrafficClock();s.garage.id='gt';s.free();s.time=943
   s.travel({p,e,yaw:yaw(e.from.p,e.to.p)})
   if(!nivel(s))throw Error('Nivel inicial '+id)
   s.toggle()
   if(!s.foot||!nivel(s.foot))throw Error('Salida '+id)
   const inicio=s.foot.slice()
   for(let i=0;i<12;i++){
     s.tick(1/60,{up:true,pace:2})
     if(!nivel(s.foot)||!s.walkable(s.foot))throw Error('Andén '+id)
     view.draw(1/60,3,0,-1.23)
     await new Promise(requestAnimationFrame)
   }
   const distancia=dist(inicio,s.foot)
   const altura=view.camera.position.y-s.bridge.heightFor(s.foot)(...s.foot)
   if(!(distancia>.32&&altura>=1.65&&altura<1.8))throw Error('Marcha o cámara '+[id,distancia,altura])
   puntos.push({id,distancia,altura,p:s.foot.slice()})
   s.toggle()
   s.tick(1/60,{})
   if(s.foot||!nivel(s)||!s.physics.driving()||s.net.snap(s.car).e.r.id!==id)
     throw Error('Vuelta al vehículo o al GPS '+id)
 }
 return puntos
}

// Con --serie se dibuja también cada paseo y el tráfico desde las
// coordenadas exactas del guion, antes de aislar la prueba del conductor.
// El censo de pasos y la prueba de solapes se ejecutan en recorridos.mjs.
async function enCalle([modo,paseos,visitas]){
 const {s,map,geo:{dist,yaw},view,jump,profileName}=window.d1
 const gl=view.renderer.getContext()
 function situar(walk,look){
   s.resetTrafficClock()
   jump(s,{point:[-272,938],walk,look,time:943})
   if(!s.foot||dist(s.foot,walk)>=.05||!s.walkable(s.foot))throw Error('Inicio de paseo '+walk)
 }
 async function dibujar(dt){
   view.draw(dt,3,0,0)
   if(gl.isContextLost()||profileName()!==modo)throw Error('WebGL o cambio de perfil a pie')
   await new Promise(requestAnimationFrame)
 }
 const aPie=[],puestos=[]
 for(const [nombre,...path] of paseos){
   situar(path[0],yaw(path[0],path[1]))
   let metros=0,ticks=0
   for(const dest of path.slice(1)){
     let bloqueos=0
     for(let d;(d=dist(s.foot,dest))>.058;){
       const p=s.foot.slice()
       s.angle=yaw(p,dest)
       s.tick(.05,{up:true,pace:Math.min(4,d/.05)})
       if(!s.foot||!s.walkable(s.foot))throw Error(nombre+' · contacto en '+p)
       const dl=dist(p,s.foot)
       bloqueos=dist(s.foot,dest)>=d-.005?bloqueos+1:0
       if(dl>.201||bloqueos>=8||++ticks>=30000)throw Error(nombre+' · sin paso en '+p)
       metros+=dl
       if(ticks%2===0)await dibujar(.1)
     }
   }
   if(ticks%2)await dibujar(.05)
   aPie.push({nombre,metros,ticks,fin:s.foot.slice()})
 }
 const lote=map.street.viario.d1
 for(const [id,n,d] of visitas){
   const r=lote.runs.get(id),pos=r.at(r.chain(n),d)
   situar(pos,1)
   const calles=new Set()
   let espera=0
   for(let i=1;i<=1900;i++){
     s.tick(.05,{})
     for(const v of s.traffic)if(v.e&&lote.inside(...v.p)){
       if(v.e.r.local||v.e.r.one&&v.to!==v.e.to)throw Error('Sentido de '+v.e.r.id)
       calles.add(v.e.r.id)
       espera=Math.max(espera,v.held||0)
     }
     if(i%4===0)await dibujar(.2)
   }
   if(!calles.size||!s.foot||dist(s.foot,pos)>.05)throw Error('Puesto sin tráfico o desplazado '+pos)
   puestos.push({id,pos,espera,calles:[...calles]})
 }
 return {aPie,puestos}
}

const html=await readFile('Brisa.html','utf8')
const informe={sha256:createHash('sha256').update(html).digest('hex'),perfiles:[]}
const archivo=join(dir,'local-'+process.pid+'.html')
const browser=await launch()
let temporal=false
try{
 await writeFile(archivo,replace(html,original,instrumented),{flag:'wx'})
 temporal=true
 informe.chrome=browser.version()
 for(const modo of ['Alta','Eco']){
   const tactil=modo==='Eco',viewport=tactil?{width:844,height:390}:{width:1280,height:720}
   const page=await browser.newPage({viewport,hasTouch:tactil,isMobile:tactil,deviceScaleFactor:1})
   const check=watch(page)
   await page.context().setOffline(true)
   await page.goto(pathToFileURL(archivo).href+'?fisica=rapier',{waitUntil:'domcontentloaded',timeout:90000})
   await page.waitForFunction(()=>window.d1||document.querySelector('#loadAgain')?.hidden===false,null,{timeout:90000})
   check()
   const peatones=serie?await page.evaluate(enCalle,[modo,paseos,visitas]):{}
   if(serie){
     check()
     assert.equal(peatones.aPie.length,13)
     assert.equal(peatones.puestos.length,19)
     console.log(modo,'13 paseos y 19 puestos con tráfico')
   }
   const perfil={modo,viewport,...peatones,bajadas:await page.evaluate(bajadas),pruebas:[]}
   check()
   console.log(modo,perfil.bajadas.length,'salidas y vueltas al vehículo')
   informe.perfiles.push(perfil)
   for(const caso of casos){
     const ruta=rutas.find(([nombre])=>nombre===caso[0])
     assert.ok(ruta&&!ruta[4])
     const {png,...fila}=await page.evaluate(recorrido,[caso,ruta])
     check()
     assert.equal(fila.calidad,modo)
     assert.equal(fila.rapier.hits,0)
     assert.equal(fila.apoyos%4,0)
     if(png){
       const sufijo=serie?'-'+fila.coche:''
       await writeFile(join(dir,modo+'-'+fila.nombre+sufijo+'.png'),Buffer.from(png.split(',')[1],'base64'))
     }
     perfil.pruebas.push(fila)
     console.log(modo,fila.nombre,fila.coche,fila.metros.toFixed(2),'m',fila.apoyos,'apoyos',fila.errorMm.toFixed(3),'mm',fila.rapier.steps,'pasos de contacto')
     await writeFile(join(dir,'conduccion.json'),JSON.stringify(informe,null,2)+'\n')
   }
   assert.ok(perfil.pruebas.some(r=>r.rapier.steps>0),'No se ejercitó el solucionador')
   await page.close()
 }
 if(serie){
   assert.equal(casos.length,100)
   assert.deepEqual(informe.perfiles[0].aPie,informe.perfiles[1].aPie)
 }
 for(let i=0;i<casos.length;i++){
   const [a,b]=informe.perfiles.map(p=>p.pruebas[i])
   assert.deepEqual(a.comba,b.comba,a.nombre)
   assert.deepEqual(a.camp,b.camp,a.nombre)
   assert.equal(a.ticks,b.ticks,a.nombre)
   assert.ok(Math.abs(a.metros-b.metros)<.001,a.nombre)
 }
}finally{
 await browser.close()
 if(temporal)await rm(archivo,{force:true})
}
