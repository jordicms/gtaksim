import test from 'node:test'
import assert from 'node:assert/strict'
import shops from '../data/locales.json' with {type:'json'}
import {displayProfile,adaptiveScale,pageZoom,preferredResolution,resolutionKey} from '../src/resolution.js'
import {shopPositions,nearby,paintQueue,slots} from '../src/shopFocus.js'
import {thumbnailLayout,artwork,elevations,gallerySize,elevationTile,atlasSize,catalogueStyles,signTile} from '../src/shopStyle.js'

const mobile={width:844,height:390,mobile:true,dpr:3,high:false}
const profile=options=>displayProfile({...mobile,...options})
const size=(mode,options={})=>{
 const scale=adaptiveScale(profile({mode,...options})).value
 return [Math.floor(mobile.width*scale),Math.floor(mobile.height*scale)]
}
function simulate(options={}){
 let time=6000
 const scale=adaptiveScale(profile(options))
 scale.frame(time)
 const run=(n,dt,active=true)=>{
   for(let i=0;i<n;i++)scale.frame(time+=typeof dt==='function'?dt(i):dt,active)
   return scale.value
 }
 return run
}

test('la escala táctil conserva el encuadre y ofrece el tamaño original en ambas calidades',()=>{
 assert.deepEqual(size('auto'),[1012,468])
 assert.deepEqual(size('original'),[717,331])
 assert.deepEqual(size('original',{high:true}),[1139,526])
 assert.deepEqual(size('sharp'),[1688,780])
 assert.deepEqual(size('sharp',{high:true}),[1688,780])
 for(const mode of ['auto','original','sharp']){
   assert.deepEqual(size(mode,{mobile:false}),[717,331])
   assert.deepEqual(size(mode,{mobile:false,high:true}),[1139,526])
 }
})
test('la escala no supera la pantalla y limita el coste de las tablets',()=>{
 for(const [width,height] of [[320,568],[844,390],[390,844],[1024,768],[1180,820],[1366,1024]])for(const high of [true,false]){
   for(const dpr of [.75,1,1.15,1.5,2,3,4]){
     const p=profile({width,height,dpr,high}),top=p.steps.at(-1),start=p.steps[p.start]
     assert.ok(p.steps.length&&start>0)
     assert.ok(top<=dpr)
     assert.ok(top<=1.75)
     assert.ok(start<=(high?1.395:1.245))
     assert.ok(p.steps.every((step,i)=>step>0&&(!i||step>p.steps[i-1])))
     assert.ok(top*top*width*height<=Math.max(high?1210000:1490000,width*height)+1)
     assert.deepEqual(p,profile({width:height,height:width,dpr,high}))
     const sharp=profile({width,height,dpr,high,mode:'sharp'}).steps[0]
     assert.ok(sharp>=top&&sharp<=Math.min(dpr,2))
   }
 }
})
test('Auto sube por etapas, baja al perder fluidez y espera después de una caída',()=>{
 const run=simulate()
 assert.equal(run(215,1000/60),1.2)
 assert.equal(run(65,1000/60),1.35)
 // El último paso deja de estar a prueba a los pocos segundos.
 assert.equal(run(1300,1000/60),1.75)
 assert.equal(run(63,40),1.65)
 assert.equal(run(600,1000/60),1.65)
 assert.equal(run(750,1000/60),1.75)
 assert.equal(run(200,58),.85)
})
test('un límite estable de 30 Hz, el menú y una pestaña dormida no degradan la imagen',()=>{
 const run=simulate()
 assert.equal(run(610,i=>33+(i%3===0?1:0)),1.2)
 assert.equal(run(50,81,false),1.2)
 assert.equal(run(1,2800),1.2)
 assert.equal(run(110,1000/60),1.2)
 assert.equal(run(280,i=>i%2?17:49),.85)
 for(const mode of ['sharp','original']){
   const fixed=simulate({mode})
   assert.equal(fixed(250,50),fixed(1500,16))
 }
})
test('no sube si no va a 60, si se está aligerando el juego o si al subir se pierde fluidez',()=>{
 // Lo medido en un iPhone: unas 50 imágenes por segundo.
 assert.equal(simulate()(1500,20),1.2)
 assert.equal(simulate()(1500,18.5),1.2)
 let time=6000
 const scale=adaptiveScale(profile());scale.frame(time)
 for(let i=0;i<1500;i++)scale.frame(time+=1000/60,true,false)
 assert.equal(scale.value,1.2)
 // A 1,35 la gráfica ya no llega: vuelve a 1,2 y no se queda probando.
 let arriba=0,subidas=0,antes=scale.value
 for(let i=0;i<18000;i++){
   scale.frame(time+=scale.value>1.2?20:1000/60)
   if(scale.value>antes)subidas++
   if(scale.value>1.2)arriba++
   assert.ok(scale.value<=1.35);antes=scale.value
 }
 assert.equal(scale.value,1.2)
 assert.ok(subidas>=1&&subidas<=4,'sube '+subidas);assert.ok(arriba/18000<.05,'arriba '+arriba)
})
test('con la página al 75 % se pintan los mismos puntos que al 100 %',()=>{
 const screen={width:430,height:932},zoom=pageZoom({width:573,height:1033,screen})
 assert.ok(Math.abs(zoom-.75)<.001)
 for(const high of [true,false])for(const mode of ['auto','sharp','original']){
   const lejos=displayProfile({width:573,height:1033,dpr:3,mobile:true,high,mode,zoom}),cerca=displayProfile({width:573*zoom,height:1033*zoom,dpr:3,mobile:true,high,mode})
   assert.equal(lejos.start,cerca.start)
   lejos.steps.forEach((x,i)=>assert.ok(Math.abs(x*573-cerca.steps[i]*573*zoom)<1e-6))
 }
 // Tumbado cuenta el lado largo. Media pantalla, teclado o sin dato: como estaba.
 assert.ok(Math.abs(pageZoom({width:1242,height:500,screen})-.75)<.01)
 assert.equal(pageZoom({width:430,height:775,screen}),1)
 assert.equal(pageZoom({width:430,height:300,screen}),1)
 assert.equal(pageZoom({width:300,height:775,screen}),1)
 assert.equal(pageZoom({width:573,height:1033}),1)
})
test('el suavizado en Auto usa el ancho físico de pantalla incluso con zoom',()=>{
 for(const zoom of [1,.75,.5])for(const high of [false,true]){
   const opciones={width:390/zoom,height:844/zoom,high,suave:true,zoom}
   const p=profile(opciones)
   assert.equal(Math.floor(opciones.width*p.steps.at(-1)),526)
   for(const mode of ['original','sharp'])assert.deepEqual(profile({...opciones,mode}),profile({...opciones,mode,suave:false}))
 }
})
test('la nitidez recupera solo valores conocidos y funciona con almacenamiento bloqueado',()=>{
 for(const mode of ['sharp','original','auto','constructor','__proto__',null]){
   assert.equal(preferredResolution({getItem(key){assert.equal(key,resolutionKey);return mode}}),
     ['sharp','original'].includes(mode)?mode:'auto')
 }
 assert.equal(preferredResolution({getItem(){throw Error('privado')}}),'auto')
})
test('cada alzado y lateral tiene destino y una miniatura sin solapes',()=>{
 const centres=shopPositions(shops),tiles=new Set()
 assert.equal(centres.length,artwork.length)
 assert.equal(new Set(artwork).size,artwork.length)
 for(const [i,p] of centres.entries()){
   assert.ok(p&&p.length===2&&p.every(Number.isFinite),artwork[i])
   const [x,y,w,h,page]=elevationTile(i)
   assert.ok(page===1&&x%w===0&&y%h===0&&x+w<=gallerySize[0]&&y+h<=gallerySize[1])
   tiles.add(x+','+y)
 }
 assert.equal(tiles.size,artwork.length)
 const size=atlasSize(shops.length),styles=catalogueStyles(shops)
 assert.ok([...size,...gallerySize].every(x=>x<=4096))
 const signs=styles.filter(s=>s.slot>=0)
 assert.equal(signs.length,shops.length-elevations.length)
 for(const [i,sign] of signs.entries()){
   assert.equal(i,sign.slot)
   const [x,y,w,h]=signTile(i)
   assert.ok(x+w<=size[0]&&y+h<=size[1])
 }
})
test('la galería aprovecha la última fila sin desbordar la textura en Alta ni en Eco',()=>{
 for(const [n,size] of [[627,112],[648,112],[649,108],[666,108],[667,104],[741,104],[742,100],[801,96]]){
   const [side,c,r]=thumbnailLayout(n)
   assert.equal(side,size)
   assert.ok(c*r>=n&&(r-1)*c<n)
   for(const scale of [1,.75]){
     assert.ok(Number.isInteger(side*scale))
     assert.ok(2*side*c*scale<=4096&&side*r*scale<=4096)
   }
 }
})
test('un viaje entre tiendas solo repinta las capas ausentes y conserva las compartidas',()=>{
 const centres=shopPositions(shops),ids=new Float32Array(slots).fill(-1)
 for(const [i,p] of centres.entries()){
   const wanted=nearby(centres,ids,...p)
   assert.ok(wanted.length<=slots&&wanted.includes(i),artwork[i])
   const queue=paintQueue(wanted,ids)
   assert.equal(new Set(queue.map(row=>row[1])).size,queue.length)
   for(const [id,index] of queue){
     assert.ok(index>=0&&index<slots)
     assert.ok(!wanted.includes(ids[index])&&!ids.includes(id))
     ids[index]=id
   }
   assert.deepEqual(paintQueue(wanted,ids),[])
   assert.ok(wanted.every(id=>ids.includes(id)))
 }
 assert.deepEqual(nearby(centres,ids,1e4,1e4),[])
})
test('el margen evita redibujar el último escaparate a cada paso entre dos locales',()=>{
 const centres=[[0,0],[10,0]],ids=[0]
 assert.deepEqual(nearby(centres,ids,6,0),[0])
 assert.deepEqual(nearby(centres,ids,7,0),[1])
 assert.deepEqual(nearby(centres,[1],5,0),[1])
})
test('si subir sale mal mientras se monta algo, se vuelve a probar sin esperar un minuto',()=>{
 const tarda=monta=>{
   const r=adaptiveScale({steps:[.85,1],start:0});let t=1,n=0
   const corre=(hasta,dt)=>{while(r.value!==hasta&&n<20000){r.frame(t+=dt,true,true,monta);n++}}
   corre(1,16.7);corre(.85,20);const cae=t;corre(1,16.7);return (t-cae)/1000
 }
 assert.ok(tarda(true)<10);assert.ok(tarda(false)>58)
})
