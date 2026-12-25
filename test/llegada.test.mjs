import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read,readdirSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {welcome,overture} from '../src/llegada/portada.js'
import {flight,advance,arrived,hover,descend,spot,stages} from '../src/llegada/ruta.js'
import {pack,unpack,columns,leaves} from '../src/llegada/paquete.js'
import {frame,patch} from '../src/llegada/marco.js'
import {spread,enclose} from '../scripts/llegada.mjs'
import {camera} from '../src/llegada/escena.js'
import {trips} from '../src/trips.js'
import {elevation,lineX,dist} from '../src/geo.js'

const file=name=>read(name,'utf8')
const map=JSON.parse(file('data/benicassim.json'))
const exact=bytes=>bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)
test('La llegada solo aparece en la visita normal',()=>{
 assert.ok(welcome({}))
 assert.ok(welcome({search:'?coche=cala&fps'}))
 for(const search of ['?vista=centro','?punto=1,2','?mision=maleta','?interior=sala','?ruta=costa','?suceso=desvio','?prueba=trafico','?fisica=rapier','?medir=trafico','?diagnostico=1','?ensayo=1','?llegada=0'])
   assert.equal(welcome({search}),false,search)
 for(const no of [{reduced:true},{webdriver:true},{saveData:true},{offscreen:false},{memory:2},{hash:'#terrazas'}])assert.equal(welcome(no),false,JSON.stringify(no))
 assert.ok(welcome({webdriver:true,search:'?llegada=1'}),'Los guiones pueden pedirla')
 assert.equal(welcome({reduced:true,search:'?llegada=1'}),false)
})
test('La página no espera al vuelo si ya ha arrancado',async()=>{
 const before={},noop=()=>{},fakes={
   HTMLCanvasElement:class{transferControlToOffscreen(){}},Worker:class{constructor(){worker=this}postMessage(){}},
   matchMedia:()=>({matches:false}),location:{search:'?llegada=1',hash:''},innerWidth:800,innerHeight:600,devicePixelRatio:1,
   document:{baseURI:'http://localhost/',createElement:()=>({setAttribute:noop,remove:noop,transferControlToOffscreen:()=>({})})},
   addEventListener:noop,removeEventListener:noop,requestAnimationFrame:f=>setImmediate(f),
   // Sin reloj: se cuentan turnos, no milisegundos, y la espera de reserva no salta.
   setTimeout:noop
 }
 let worker
 for(const k in fakes){before[k]=Object.getOwnPropertyDescriptor(globalThis,k);Object.defineProperty(globalThis,k,{value:fakes[k],configurable:true,writable:true})}
 try{
   const root={insertBefore:noop,querySelector:noop,classList:{add:noop,remove:noop}}
   const open=()=>overture(root,{code:'',url:'./llegada.gz'},noop)
   const early=open();worker.onmessage({data:{vivo:true}})
   assert.equal(early.begun(),undefined)
   const late=open(),wait=late.begun()
   assert.ok(wait instanceof Promise);worker.onmessage({data:{vivo:true}})
   let ready=false;wait.then(()=>ready=true)
   for(let i=0;i<5;i++)await new Promise(r=>setImmediate(r))
   assert.ok(ready,'Sigue en cuanto arranca')
   const gone=open();gone.end();assert.equal(gone.begun(),undefined)
 }finally{for(const k in fakes)before[k]?Object.defineProperty(globalThis,k,before[k]):delete globalThis[k]}
})
test('El vuelo viene del mar, baja siempre y espera sobre la bici',()=>{
 const start=flight(0).eye
 assert.ok(start[0]>lineX(map.shore,start[2])+400,'Empieza sobre el agua')
 assert.ok(dist(spot,trips.find(t=>t.id==='centro').point)<1)
 const height=elevation(map)
 let last=Infinity,previous
 for(let s=0;s<=1;s+=.02){
   const {eye,look}=flight(s)
   assert.ok(eye[1]<=last+1e-6);last=eye[1]
   assert.ok(eye[1]>Math.max(0,height(eye[0],eye[2]))+60,'Por encima de los edificios')
   const turn=Math.atan2(look[0]-eye[0],eye[2]-look[2])
   if(previous!=null)assert.ok(Math.abs(turn-previous)<.08,'Sin giros bruscos')
   previous=turn
 }
 assert.deepEqual(flight(1),hover)
 assert.ok(Math.hypot(hover.eye[0]-spot[0],hover.eye[2]-spot[1])<260)
 assert.ok(hover.look[0]>patch.box[0]&&hover.look[0]<patch.box[2]&&hover.look[2]>patch.box[1]&&hover.look[2]<patch.box[3])
})
test('El avance sigue a la carga, no se para y el relevo es corto',()=>{
 for(const rate of [15,60]){
   const state={s:0,v:.05}
   let last=0
   for(const [stage,seconds] of [[0,14],[1,9],[2,9]])for(let i=0;i<seconds*rate;i++){
     const s=advance(state,1/rate,stage,false)
     assert.ok(s>=last);last=s
     assert.ok(s<=stages[stage]+.12,'Espera a que se cargue lo siguiente')
   }
   assert.ok(state.s>.9)
   // Aunque el juego termine enseguida, llega a la calle sin saltos.
   const quick={s:.25,v:.1};let time=0
   while(!arrived(quick)&&time<5){const before=quick.s;advance(quick,1/rate,2,true);assert.ok(quick.s-before<.9/rate);time+=1/rate}
   assert.ok(time<3.9,String(time))
 }
})
test('La bajada termina justo en la cámara del juego y desde arriba',()=>{
 const to=[-977,17.4,-170]
 assert.deepEqual(descend(0,hover.eye,to).eye.map(n=>+n.toFixed(6)),hover.eye)
 const end=descend(1,hover.eye,to)
 assert.ok(end.eye.every((v,i)=>Math.abs(v-to[i])<1e-9));assert.equal(end.turn,1)
 let last=Infinity
 for(let k=0;k<=1;k+=.01){
   const {eye}=descend(k,hover.eye,to)
   assert.ok(eye[1]<=last+1e-9);last=eye[1]
   // A menos de tres metros de altura ya está encima, no detrás.
   if(eye[1]-to[1]<3)assert.ok(Math.hypot(eye[0]-to[0],eye[2]-to[2])<4.2,k+' '+eye)
 }
})
test('El vuelo y la bajada no atraviesan ningún edificio',()=>{
 const height=elevation(map),ground=height(...spot),to=[spot[0],ground+1.7,spot[1]]
 const track=[]
 for(let s=0;s<=1;s+=.01)track.push(flight(s).eye)
 for(let k=0;k<=1;k+=.01)track.push(descend(k,hover.eye,to).eye)
 const inside=(x,z,p)=>{let r=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)r=!r}return r}
 for(const b of map.buildings){
   if(Math.hypot(b.p[0][0]-spot[0],b.p[0][1]-spot[1])>2600)continue
   const xs=b.p.map(q=>q[0]),zs=b.p.map(q=>q[1]),box=[Math.min(...xs)-2,Math.max(...xs)+2,Math.min(...zs),Math.max(...zs)]
   for(const [x,y,z] of track)if(x>=box[0]&&x<=box[1]&&z>=box[2]&&z<=box[3])for(const side of [-2,2])
     if(inside(x+side,z,b.p))assert.ok(y>height(x,z)+b.h+3,'Edificio en '+[x,y,z].map(Math.round))
 }
})
test('El paquete conserva alturas, edificios, árboles e imágenes',()=>{
 const heights=new Int16Array([0,3,-20,7311,7000,12]),boxes=Uint8Array.from({length:2*columns},(_,i)=>i*9),trees=Uint8Array.from({length:3*leaves},(_,i)=>255-i)
 const images=[Uint8Array.of(1,2,3),Uint8Array.of(9)]
 const got=unpack(exact(pack({nx:3,nz:2,count:2,grove:3},heights,boxes,trees,images)))
 assert.deepEqual(got.heights,heights);assert.deepEqual([...got.boxes],[...boxes]);assert.deepEqual([...got.trees],[...trees]);assert.deepEqual(got.images.map(b=>[...b]),images.map(b=>[...b]))
 const old=pack({nx:0,nz:0,count:0,grove:0},new Int16Array(),new Uint8Array(),new Uint8Array(),[])
 const text=Buffer.from(old);text.write(text.toString('latin1').replace('"version":1','"version":0'),'latin1')
 assert.throws(()=>unpack(exact(text)),/otra versión/)
})
test('La malla se abre desde el centro y cada planta queda dentro de su caja',()=>{
 const line=spread(-9000,9000,-900,176,30)
 assert.equal(line.length,new Set(line).size)
 assert.equal(line[0],-9000);assert.equal(line.at(-1),9000)
 const i=line.indexOf(-900);assert.ok(line[i+1]-line[i]<=31)
 const a=.4,turn=([x,z])=>[x*Math.cos(a)-z*Math.sin(a)+5,x*Math.sin(a)+z*Math.cos(a)-3]
 const box=enclose([[-6,-2],[6,-2],[6,2],[-6,2]].map(turn))
 assert.deepEqual([Math.max(box.w,box.d),Math.min(box.w,box.d),box.x,box.z].map(n=>+n.toFixed(6)),[12,4,5,-3])
})
test('La cámara ligera proyecta como la del juego y su inversa deshace el camino',()=>{
 const {view,back}=camera([10,40,30],[0,0,-20],1.6)
 const mul=(m,v)=>[0,1,2,3].map(r=>m[r]*v[0]+m[4+r]*v[1]+m[8+r]*v[2]+m[12+r]*v[3])
 const centre=mul(view,[0,0,-20,1])
 assert.ok(Math.abs(centre[0]/centre[3])<1e-5&&Math.abs(centre[1]/centre[3])<1e-5)
 const p=mul(back,mul(view,[4,3,-60,1]))
 for(const [i,v] of [4,3,-60].entries())assert.ok(Math.abs(p[i]/p[3]-v)<.05)
})
test('La ciudad ligera viaja aparte en la web y dentro en la copia autónoma',()=>{
 const bytes=read('web/llegada.gz'),web=file('web/index.html'),local=file('Brisa.html')
 assert.ok(bytes.length<360000,'Pesa '+bytes.length)
 const city=unpack(exact(gunzipSync(bytes)))
 assert.ok(city.count>5000&&city.grove>5000);assert.equal(city.nx*city.nz,city.heights.length)
 assert.ok(city.images.every(b=>Buffer.from(b).toString('ascii',8,12)==='WEBP'))
 assert.ok(frame.x0<spot[0]&&frame.z1>spot[1])
 assert.ok(web.includes('./llegada.gz')&&!web.includes('window.arrivalPack="'))
 assert.ok(local.includes('window.arrivalPack="'+bytes.toString('base64')+'"')&&!local.includes('./llegada.gz'))
 // Se pide antes de que llegue el grueso de la página.
 assert.ok(web.indexOf('./llegada.gz')<web.indexOf('window.zones='))
 assert.ok(local.indexOf('window.arrivalPack="')<local.indexOf('window.pack='))
 for(const name of ['Litoral.html','Paseo.html'])assert.ok(!file(name).includes('arrivalPack="'),name)
 for(const name of ['src/sw.js','scripts/serve.mjs','scripts/pages.mjs'])assert.ok(file(name).includes('llegada.gz'),name)
})
test('El mapa viaja comprimido aparte y no dentro del programa',()=>{
 // Importarlo entero desde src son 6,6 MB más que bajar, leer y guardar en memoria.
 const pesados=/from\s*['"][^'"]*data\/(benicassim|atlas|volumes|plots|relieve|region)\.json['"]/
 const malos=readdirSync('src',{recursive:true}).filter(f=>f.endsWith('.js')&&pesados.test(read('src/'+f,'utf8')))
 assert.deepEqual(malos,[],'Copia solo lo que haga falta, como src/singulares/naves.js')
})
