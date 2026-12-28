import test from 'node:test'
import assert from 'node:assert/strict'
import {alivio,vigia,acercar,ultimo} from '../src/alivio.js'
import {adaptiveScale,displayProfile} from '../src/resolution.js'
import {qualityController} from '../src/mobileQuality.js'

const limpio=()=>{alivio.paso=0;acercar(1e3)}
// Hace correr el vigía: ms entre cuadros y ms de juego, según el paso.
function corre(v,segundos,cuadro,desde=1){let t=desde;const fin=desde+segundos*1000;while(t<fin){const [dt,ms]=cuadro(alivio.paso);t+=dt;v.cuadro(t,ms)}return t}

test('a 40 imágenes por culpa del procesador baja un paso y se queda donde ya llega',()=>{
 limpio();let puntos=0
 const v=vigia({menosPuntos:()=>!!++puntos}),lento=p=>p<2?[25,22]:[16.7,14]
 corre(v,40,lento)
 assert.equal(alivio.paso,2);assert.equal(puntos,0)
 assert.ok(Math.abs(alivio.gente-.74)<1e-9&&alivio.panel===150)
})
test('si espera a la gráfica baja los puntos y no la gente',()=>{
 limpio();let puntos=0
 corre(vigia({menosPuntos:()=>++puntos<=2}),16,()=>[25,8])
 assert.equal(alivio.paso,0);assert.ok(puntos>=1&&puntos<=2)
})
test('en ahorro de batería, a 30 fijas, no toca nada',()=>{
 limpio();let puntos=0
 corre(vigia({menosPuntos:()=>!!++puntos}),60,()=>[33.3,12])
 assert.equal(alivio.paso,0);assert.equal(puntos,0)
})
test('vuelve atrás cuando sobra y espera más si no salió bien',()=>{
 limpio();const v=vigia();let t=corre(v,12,()=>[25,22])
 assert.ok(alivio.paso>0)
 // Sobrado en el paso 1, corto en el 0: no puede ir y venir sin parar.
 let cambios=0,antes=alivio.paso
 for(let i=0;i<300;i++){t=corre(v,1,p=>p<1?[25,22]:[16.7,8],t);if(alivio.paso!==antes){cambios++;antes=alivio.paso}}
 assert.ok(cambios<=9,cambios+' cambios en cinco minutos')
})
test('los valores van poco a poco y nunca pasan del último paso',()=>{
 limpio();alivio.paso=ultimo;acercar(1/60)
 assert.ok(alivio.dibujo>.99);for(let i=0;i<60*12;i++)acercar(1/60)
 assert.ok(Math.abs(alivio.dibujo-.84)<1e-9);limpio();assert.equal(alivio.gente,1)
})
test('menos puntos a petición, sin volver a subir enseguida',()=>{
 const r=adaptiveScale({steps:[.85,1,1.2],start:1})
 assert.equal(r.baja(),true);assert.equal(r.value,.85);assert.equal(r.baja(),false)
 let t=1;for(;t<30000;t+=16.7)r.frame(t)
 assert.equal(r.value,.85);for(;t<90000;t+=16.7)r.frame(t);assert.equal(r.value,1.2)
})

test('el perfil Auto recupera la nitidez con suavizado tras el alivio, dentro de Eco amplio',()=>{
 limpio()
 const q=qualityController(true),perfil=displayProfile({width:390,height:844,dpr:2,mobile:true,high:false,suave:true})
 const nueva=()=>adaptiveScale(perfil)
 let escala=nueva(),t=1
 const v=vigia({menosPuntos:()=>escala.baja()})
 function pasa(n,intervalos){
   for(let i=0;i<n;i++)for(const dt of intervalos){
     t+=dt
     if(q.sample(t,true)){q.suspend();escala=nueva()}
     escala.frame(t,true,!alivio.paso,false,true)
     v.cuadro(t,8)
   }
   return Math.floor(390*escala.value)
 }
 const bien=[1000/60],lento=[...bien,...bien,2000/60]
 assert.equal(pasa(2100,bien),526);assert.equal(q.stage,3)
 assert.equal(pasa(315,lento),331)
 assert.equal(pasa(2100,bien),331,'espera el minuto desde la última bajada')
 assert.equal(pasa(3900,bien),526)
 assert.equal(q.stage,3);assert.equal(alivio.paso,0)
})
test('en Auto se respeta el ahorro de batería y una subida fallida se revierte sin insistir',()=>{
 const r=adaptiveScale({steps:[.85,1,1.2],start:1})
 let t=1
 const anda=(n,dt,activo=true,sobra=true)=>{for(let i=0;i<n;i++)r.frame(t+=dt,activo,sobra,false,true);return r.value}
 assert.equal(anda(600,50),1,'solo el vigía puede iniciar la bajada')
 assert.ok(r.baja())
 assert.equal(anda(5000,16,false),.85)
 assert.equal(anda(3000,1000/30),.85)
 assert.equal(anda(500,16,true,false),.85)
 for(let i=0;i<600&&r.value<1;i++)anda(1,16)
 assert.equal(r.value,1)
 assert.equal(anda(140,21),.85)
 assert.equal(anda(1000,16),.85)
 assert.equal(anda(6000,16),1.2)
})
test('con el procesador al límite no baja los puntos, que no arreglan nada',()=>{
 limpio();let puntos=0
 corre(vigia({menosPuntos:()=>!!++puntos}),90,()=>[43,38])
 assert.equal(alivio.paso,ultimo);assert.equal(puntos,0);limpio()
})
test('en automático recupera los puntos perdidos y nunca los baja por su cuenta',()=>{
 const r=adaptiveScale({steps:[.85,1,1.2],start:1});let t=1
 const anda=(s,ms)=>{const fin=t+s*1000;while(t<fin)r.frame(t+=ms,true,true,false,true)}
 anda(40,45);assert.equal(r.value,1)
 assert.equal(r.baja(),true);assert.equal(r.value,.85)
 anda(40,16.7);assert.equal(r.value,.85);anda(60,16.7);assert.equal(r.value,1.2)
 // Si al subir deja de ir bien, vuelve atrás.
 const q=adaptiveScale({steps:[1,1.2],start:0});t=1
 while(t<60000&&q.value<1.2)q.frame(t+=16.7,true,true,false,true)
 assert.equal(q.value,1.2);const fin=t+6000;while(t<fin)q.frame(t+=25,true,true,false,true)
 assert.equal(q.value,1)
})
