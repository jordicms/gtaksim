// ¿Se ven igual las fachadas guardadas en compacto (src/acabado/fachada/malla.js)
// que con `compacta=no`? Dos páginas en el mismo sitio y a la misma hora, solo con
// las fachadas y la luz. El control es la segunda página contra sí misma sin ellas.
//   npm run build && node scripts/acabado/compacta.mjs [pc|movil] [sitio,sitio]
// Con `liso`, sin el grano de los revocos: su dibujo cuelga del origen del mapa, y
// al redondear distinto la normal cae corrido aunque sea el mismo.
// Con `mismo` compara lo compacto consigo mismo: lo que varía solo.
import {writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {abrir,salida} from './navegador.mjs'
import {sitios} from './sitios.mjs'
const movil=process.argv[2]!=='pc',lista=process.argv[3]?process.argv[3].split(','):['tomas','castello','ratlla','coloma'],fotos={}
let mal=0
for(const mas of process.argv.includes('mismo')?['','']:['&compacta=no','']){
 const {p,avisos,cerrar}=await abrir({movil,cambios:process.argv.includes('liso')?[[/src\/relief\.js$/,t=>t.replace('vec3 n=inverse','return 0.;\nvec3 n=inverse')]]:[],libre:true,mas:'&alivio=no'+mas,antes:p=>p.addInitScript(()=>{try{localStorage.setItem('brisa-nitidez-1','original')}catch{}})})
 for(const hora of [708,1290])for(const k of lista){
   const r=await p.evaluate(async([[x,z,a],hora,pausa])=>{
     const {s,view}=ensayo,{renderer,scene,camera}=__ctx,lona=renderer.domElement
     const fija=()=>{s.time=hora;s.car[0]=x;s.car[1]=z;s.angle=a;s.speed=0;s.foot=null}
     const t0=performance.now();for(let i=0;i<9000;i++){fija();await new Promise(requestAnimationFrame);const q=view.stream.stats();if(performance.now()-t0>pausa&&!(q.queued+q.pending+q.waiting)&&!acabadoPiloto.pendientes)break}
     const raiz=scene.children.find(o=>o.name==='Fachadas en volumen'),antes=scene.children.map(o=>o.visible)
     const foto=ver=>{scene.children.forEach(o=>{if(!o.isLight&&!o.isCamera)o.visible=ver&&o===raiz});renderer.setRenderTarget(null);renderer.render(scene,camera);return lona.toDataURL('image/png')}
     const A=foto(true),B=foto(false);scene.children.forEach((o,i)=>o.visible=antes[i])
     return {A,B,puestas:raiz.children.filter(m=>m.visible).length,bytes:acabadoPiloto.ctx?.tramo?.bytes}
   },[sitios[k],hora,k===lista[0]?16000:7000])
   const n=k+' '+hora;(fotos[n]??=[]).push(r)
   if(fotos[n].length<2)continue
   const [u,v]=fotos[n],d=await p.evaluate(async([a,b,c])=>{
     const px=async q=>{const m=new Image();m.src=q;await m.decode();const l=document.createElement('canvas');l.width=m.width;l.height=m.height;const t=l.getContext('2d',{willReadFrequently:true});t.drawImage(m,0,0);return t.getImageData(0,0,l.width,l.height).data}
     const [A,B,C]=[await px(a),await px(b),await px(c)],dif=(p,q)=>{let suma=0,mas=0,max=0,n=p.length/4;for(let i=0;i<p.length;i+=4){const e=Math.abs(p[i]-q[i])+Math.abs(p[i+1]-q[i+1])+Math.abs(p[i+2]-q[i+2]);suma+=e/3;if(e>18)mas++;if(e>max)max=e}return {media:+(suma/n).toFixed(3),distintos:+(mas/n*100).toFixed(3),max}}
     return {dif:dif(A,B),control:dif(B,C)}
   },[u.A,v.A,v.B])
   const falla=d.dif.distintos>1||d.dif.media>.6||d.control.distintos<.1;mal+=falla
   console.log(`${falla?'✖':'✔'} ${n.padEnd(16)} media ${d.dif.media} de 255 · ${d.dif.distintos} % de puntos se nota · peor ${(d.dif.max/3).toFixed(0)} · control ${d.control.distintos} %`)
   if(falla||process.argv.includes('fotos'))for(const [i,q] of [u,v].entries())await writeFile(join(salida,`compacta-${movil?'movil':'pc'}-${n.replace(' ','-')}-${i?'ahora':'antes'}.png`),Buffer.from(q.A.split(',')[1],'base64'))
 }
 console.log(avisos().join('\n').slice(0,600));await cerrar()
}
console.log(mal?mal+' distintas':'todas iguales',salida)
