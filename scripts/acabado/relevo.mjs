// ¿Se ve igual ahora que el juego no coloca los coches y la gente que tapa el
// acabado, y que no manda a la gráfica lo que no cambia (src/llamadas.js)? Fotos del mismo instante, con el reparto de antes y con el de ahora,
// mirando a coches y a gente de cerca. La última columna es el control: lo que
// cambia la foto si faltan. Si sale cero, la foto no enseñaba nada.
//   npm run build && node scripts/acabado/relevo.mjs [pc|movil] [todas]
import {writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {abrir,salida} from './navegador.mjs'
const movil=process.argv[2]==='movil',todas=process.argv.includes('todas')
const cambios=[[/src\/litoral\.js$/,t=>t.replace('const fuera=releva&&','const fuera=releva&&!window.__antes&&')],
 [/acabado\/coches\/indice\.js$/,t=>t.replace('const {contacto}=relevo','const contacto=window.__antes?null:relevo.contacto').replace('if(relevo.contacto){','if(relevo.contacto&&!window.__antes){if(window.__faltan)manchas=0;')]]
const {p,avisos,cerrar}=await abrir({movil,libre:true,cambios})
const sitios=[['tomas',-966,-420,3.18],['castello',-994,30,3.19],['ferrandis',-166,1350,3.04],['playa',-196,1870,3.04],['villas',-300,500,.4],['terrazas',-977,-250,.073]]
let mal=0
for(const [n,x,z,a] of sitios)for(const modo of ['aparcado','trafico','gente','noche']){
 const mira=()=>p.evaluate(async({x,z,a,modo})=>{
   const {s,view}=ensayo,lona=__ctx.renderer.domElement,P=acabadoPiloto,cam=0
   const fija=()=>{s.time=modo==='noche'?1330:708;s.car[0]=x;s.car[1]=z;s.angle=s.parkAngle=a;s.speed=0;s.foot=modo==='gente'?[x+1.6,z]:null}
   for(let i=0;i<40||i<160&&P.pendientes;i++){fija();await new Promise(requestAnimationFrame)}
   // Lo más cercano de cada clase, visto desde unos metros por encima.
   const c=s.player(),lista={aparcado:s.parked,trafico:s.traffic,gente:[...s.people,...s.extras],noche:s.parked}[modo],q=lista.map(v=>[Math.hypot(v.p[0]-c[0],v.p[1]-c[1]),v]).filter(e=>e[0]>4).sort((a,b)=>a[0]-b[0])[0]
   const [d,v]=q,y=P.partes.gente.altura(...v.p);window.__vista=[v.p[0]+3,y+4.5,v.p[1]+4,v.p[0],y+.4,v.p[1],0]
   const foto=antes=>{window.__antes=antes;view.envio.poner(!antes);for(let i=0;i<3;i++){fija();view.draw(0,cam,0,0)}const c=document.createElement('canvas');c.width=lona.width;c.height=lona.height;c.getContext('2d',{willReadFrequently:true}).drawImage(lona,0,0);return c}
   const datos=c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data
   const dif=(p,q)=>{const u=datos(p),w=datos(q);let n=0;for(let i=0;i<u.length;i+=4)if(Math.abs(u[i]-w[i])+Math.abs(u[i+1]-w[i+1])+Math.abs(u[i+2]-w[i+2])>24)n++;return n}
   // Las manchas del suelo, una a una: las que se ven tienen que ser las mismas.
   const M=__ctx.scene.getObjectByName('Contacto del tráfico'),cam3=__ctx.camera
   const manchas=()=>{const l=[],e=M.instanceMatrix.array;for(let i=0;i<M.count;i++){const o=i*16,q=cam3.position.clone().set(e[o+12],e[o+13],e[o+14]).project(cam3);if(Math.abs(q.x)<1&&Math.abs(q.y)<1&&q.z<1)l.push([...e.slice(o,o+16)])}return l}
   const lejos=(a,b)=>Math.max(...a.map((v,i)=>Math.abs(v-b[i]))),falta=(l,o)=>l.filter(a=>!o.some(b=>lejos(a,b)<.004)).length
   const A=foto(true),A2=foto(true),m1=manchas(),B=foto(false),m2=manchas();window.__faltan=true;const C=foto(false);window.__faltan=window.__antes=false;view.envio.poner(true);window.__vista=null
   return {sola:dif(A,A2),cambia:dif(A2,B),control:dif(B,C),manchas:m1.length,otras:falta(m1,m2)+falta(m2,m1),que:falta(m1,m2)+falta(m2,m1)?JSON.stringify([m1,m2].map(l=>l.map(a=>a.slice(12,15).concat(a[1],a[9]).map(v=>+v.toFixed(3))))):'',d,de:lona.width*lona.height,fotos:[A2,B].map(c=>c.toDataURL('image/jpeg',.9))}
 },{x,z,a,modo})
 // Una luz o un reflejo que se ajustan entre foto y foto no se repiten.
 let r=await mira();for(let i=0;i<2&&r.cambia>r.sola+r.de*2e-5;i++)r=await mira()
 const falla=r.cambia>r.sola+r.de*2e-5||r.otras>0;mal+=falla
 console.log(`${falla?'✖':'✔'} ${n.padEnd(10)}${modo.padEnd(7)} cambian ${r.cambia} puntos de ${r.de}, solos ${r.sola} · a ${r.d.toFixed(0)} m, control ${r.control} · ${r.manchas} manchas, ${r.otras} distintas ${r.que}`)
 if(falla||todas)for(const [i,k] of ['antes','ahora'].entries())await writeFile(join(salida,`relevo-${n}-${modo}-${k}.jpg`),Buffer.from(r.fotos[i].split(',')[1],'base64'))
}
console.log(mal?mal+' distintas · '+salida:'todas iguales',avisos().join('\n').slice(0,400))
await cerrar()
