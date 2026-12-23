// Compara el recorte de Sant Tomàs puesto y quitado: fotos del mismo instante,
// tiempo por cuadro, piezas y triángulos. Tarda un minuto.
//   npm run build && node scripts/acabado/recorte.mjs [pc|movil]
import {writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {abrir,salida} from './navegador.mjs'
const movil=process.argv[2]==='movil',{p,avisos,cerrar}=await abrir({movil,libre:true,ancho:1440,alto:900})
const sitios=[ // De la salida al cruce de abajo.
 ['norte',-977,-190,.073],['sur',-977,-190,.073+Math.PI],['abajo',-968,-400,.073+Math.PI],['plaza',-973,-250,1.7]]
const solo=process.argv[3]
for(const [nombre,x,z,a] of sitios){
 if(solo&&solo!==nombre)continue
 const r=await p.evaluate(async({x,z,a})=>{
   const {s}=ensayo,{renderer}=__ctx,lona=renderer.domElement,cuad=()=>new Promise(requestAnimationFrame),med=l=>+l.sort((x,y)=>x-y)[l.length>>1].toFixed(1)
   const fija=()=>{s.time=708;s.car[0]=x;s.car[1]=z;s.angle=a;s.speed=0},R=acabadoPiloto.recorte
   const espera=async n=>{for(let i=0;i<n;i++){fija();await cuad()}}
   await espera(90);for(let i=0;i<200&&acabadoPiloto.pendientes;i++)await espera(1)
   const T={si:[],no:[]},C={si:[],no:[]},P={si:[],no:[]},V={si:[],no:[]},I={},pinta=ensayo.view.draw,info=renderer.info.render
   // Al cambiar de uno a otro hay unos cuadros de acomodo que no se cuentan.
   let cpu=0;ensayo.view.draw=function(...q){const t=performance.now();pinta.apply(this,q);cpu=performance.now()-t}
   for(let v=0;v<2;v++)for(const k of v%2?['si','no']:['no','si']){
     R.poner(k==='si');await espera(60)
     let t=performance.now();for(let i=0;i<90;i++){await espera(1);const n=performance.now();T[k].push(n-t);t=n;C[k].push(cpu);P[k].push(info.calls);V[k].push(info.triangles)}
     I[k]={...R.estado}
   }
   ensayo.view.draw=pinta
   // Mismo instante, dibujado dos veces.
   const foto=()=>{const c=document.createElement('canvas');c.width=lona.width;c.height=lona.height;c.getContext('2d').drawImage(lona,0,0);return c}
   const una=()=>{ensayo.view.draw(0,0,0,0);return [foto()]}
   R.poner(true);await espera(60);fija();una();R.poner(false);una();const B=una();R.poner(true);una();const B2=una()
   const dif=(p,q)=>{const m=c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data,u=m(p),w=m(q);let n=0;for(let i=0;i<u.length;i+=4)if(Math.abs(u[i]-w[i])+Math.abs(u[i+1]-w[i+1])+Math.abs(u[i+2]-w[i+2])>48)n++;return +(400*n/u.length).toFixed(3)}
   return {ms:{no:med(T.no),si:med(T.si)},p95:{no:+T.no[Math.floor(T.no.length*.95)].toFixed(1),si:+T.si[Math.floor(T.si.length*.95)].toFixed(1)},dibujar:{no:med(C.no),si:med(C.si)},piezas:{no:med(P.no),si:med(P.si)},triangulos:{no:med(V.no),si:med(V.si)},estado:I.si,distintos:dif(B2[0],B[0]),fotos:[B2[0].toDataURL('image/jpeg',.9),B[0].toDataURL('image/jpeg',.9)]}
 },{x,z,a})
 for(const [i,k] of ['si','no'].entries())await writeFile(join(salida,`recorte-${movil?'movil':'pc'}-${nombre}-${k}.jpg`),Buffer.from(r.fotos[i].split(',')[1],'base64'))
 delete r.fotos;console.log(nombre,JSON.stringify(r))
}
console.log(avisos().join('\n').slice(0,1500)||'sin avisos',salida)
await cerrar()
