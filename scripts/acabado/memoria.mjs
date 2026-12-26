// Qué ocupa memoria con el juego ya en marcha: lo que sigue vivo, por la función
// que lo creó, y lo que hay en la tarjeta: materiales, texturas y mallas.
//   npm run build && node scripts/acabado/memoria.mjs [pc|movil] [arbol] [reposo]
import {abrir} from './navegador.mjs'
const movil=process.argv[2]==='movil'
let cdp
const {p,avisos,cerrar}=await abrir({movil,legible:true,mas:process.env.BRISA_MAS||'',async antes(p,ctx){
 // Cuenta lo que se reserva de verdad en la tarjeta, y por dónde se pidió.
 await p.addInitScript(()=>{
   const G=WebGL2RenderingContext.prototype,V=window.__vram=new Map(),puesto={},B={0x93b0:1,0x93d0:1,0x8058:4,0x8C43:4,0x881A:8,0x8814:16,0x8229:1,0x822B:2,0x81A6:4,0x81A5:2,0x8CAC:4,0x88F0:4,0x822F:4,0x822D:2,0x8D62:2,0x8C3A:4,0x8051:3,0x8C41:3,0x822E:4,0x8236:4,0x1908:4}
   const por=()=>(new Error().stack.split('\n').slice(3).map(l=>l.match(/at (?:\w+\.)?([\w$]+)/)?.[1]).filter(n=>n&&!/^(WebGL|set|upload|render|on|traverse|project)/i.test(n)).slice(0,3).join('<'))
   const antes=(n,f)=>{const d=G[n];G[n]=function(...a){f(this,...a);return d.apply(this,a)}}
   antes('bindTexture',(g,t,x)=>{puesto[t]=x});antes('bindRenderbuffer',(g,t,x)=>{puesto.r=x})
   const de=t=>puesto[t>=0x8515&&t<=0x851A?0x8513:t]
   antes('texStorage2D',(g,t,n,f,w,h)=>V.set(de(t),{b:w*h*(B[f]||4)*(n>1?4/3:1)*(t===0x8513?6:1),n:w+'×'+h+' f'+f.toString(16)+' n'+n,por:por()}))
   antes('texStorage3D',(g,t,n,f,w,h,d)=>V.set(de(t),{b:w*h*d*(B[f]||4)*(n>1?4/3:1),n:w+'×'+h+'×'+d+' f'+f.toString(16),por:por()}))
   antes('texImage2D',(g,t,n,f,w,h)=>{if(!n&&h>0)V.set(de(t),{b:w*h*(B[f]||4),n:w+'×'+h+' f'+f.toString(16),por:por()})})
   antes('renderbufferStorage',(g,t,f,w,h)=>V.set(puesto.r,{b:w*h*(B[f]||4),n:'lienzo '+w+'×'+h+' f'+f.toString(16),por:por()}))
   antes('renderbufferStorageMultisample',(g,t,m,f,w,h)=>V.set(puesto.r,{b:w*h*(B[f]||4)*Math.max(1,m),n:'lienzo '+w+'×'+h+' ×'+m+' f'+f.toString(16),por:por()}))
   antes('bufferData',(g,t,x)=>{const b=typeof x==='number'?x:x?.byteLength||0;const q=puesto['b'+t];if(q)V.set('b'+(q.__n??=Math.random()),{b,n:'malla'})})
   antes('bindBuffer',(g,t,x)=>{puesto['b'+t]=x})
   antes('deleteTexture',(g,x)=>V.delete(x));antes('deleteRenderbuffer',(g,x)=>V.delete(x));antes('deleteBuffer',(g,x)=>x&&V.delete('b'+x.__n))
 })
 cdp=await ctx.newCDPSession(p);await cdp.send('HeapProfiler.enable');await cdp.send('HeapProfiler.startSampling',{samplingInterval:262144})
}})
await p.waitForTimeout(3000)
// Con `reposo`, cuando ya se ha guardado lo lejano y se han apretado las láminas.
if(process.argv.includes('reposo')){
 const t0=Date.now()
 while(Date.now()-t0<150000){
   await p.waitForTimeout(2000)
   if(Date.now()-t0>75000&&await p.evaluate(()=>{const e=ensayo.view.aprieta?.estado;return !e||!e.obra&&!e.faltan||!e.hechas&&!e.obra}))break
 }
 console.log('reposo',Math.round((Date.now()-t0)/1000)+' s',JSON.stringify(await p.evaluate(()=>[ensayo.view.guarda?.estado,ensayo.view.aprieta?.estado])))
}
for(let i=0;i<3;i++)await cdp.send('HeapProfiler.collectGarbage')
const {usedSize,embedderHeapUsedSize,backingStorageSize}=await cdp.send('Runtime.getHeapUsage')
const {profile}=await cdp.send('HeapProfiler.stopSampling'),MB=n=>(n/1048576).toFixed(1)
const propio=new Map(),total=new Map(),nom=c=>(c.functionName||'·')+':'+(c.lineNumber+1)
;(function baja(v,arriba){
 const k=v.callFrame.url||!arriba.length?nom(v.callFrame):v.callFrame.functionName+' en '+arriba.at(-1).replace(/^.* en /,''),camino=arriba.includes(k)?arriba:[...arriba,k]
 if(v.selfSize){propio.set(k,(propio.get(k)||0)+v.selfSize);for(const q of camino)total.set(q,(total.get(q)||0)+v.selfSize)}
 for(const c of v.children)baja(c,camino)
})(profile.head,[])
if(process.argv.includes('arbol')){
 // Lo que sigue vivo, por el camino de llamadas que lo creó.
 const junta=v=>{let s=v.selfSize;const hijos=new Map();for(const c of v.children){const h=junta(c),k=nom(c.callFrame),q=hijos.get(k);s+=h.s;if(q){q.s+=h.s;for(const [n,w] of h.hijos){const z=q.hijos.get(n);z?z.s+=w.s:q.hijos.set(n,w)}}else hijos.set(k,h)}return {s,hijos}}
 const pinta=(h,k,n)=>{if(h.s<2.5*1048576||n>14)return;console.log(' '.repeat(n)+k+' '+MB(h.s));for(const [q,w] of [...h.hijos].sort((a,b)=>b[1].s-a[1].s))pinta(w,q,n+1)}
 pinta(junta(profile.head),'todo',0)
}
const top=(m,n)=>[...m].sort((a,b)=>b[1]-a[1]).slice(0,n).map(([k,v])=>k+' '+MB(v)).join(' · ')
console.log(movil?'móvil':'pc',`montón ${MB(usedSize)} MB · datos sueltos ${MB(backingStorageSize||0)} MB`)
console.log('propio:',top(propio,50));console.log('total:',top(total,60))
const t=await p.evaluate(()=>{
 const {renderer:r,scene}=__ctx,mats=new Set(),tex=new Map(),geo=new Set(),F={1023:4,1030:2,1028:1,1033:4,1029:1,1026:4,1027:4},B={1009:1,1016:2,1015:4,1014:4,1013:4,1012:2}
 const una=(t,de)=>{if(!t?.isTexture)return;const i=t.image??t.source?.data,w=i?.width||0,h=i?.height||0;if(!w)return
   const k=t.source?.uuid??t.uuid;if(tex.has(k))return
   const comp=t.isCompressedTexture,b=comp?t.mipmaps.reduce((a,m)=>a+m.data.byteLength,0):w*h*(i.depth||1)*(F[t.format]||4)*(B[t.type]||1)*(t.generateMipmaps?4/3:1)
   tex.set(k,[b,(t.name||de)+' '+w+'×'+h+(i.depth>1?'×'+i.depth:''),(i.data?.byteLength||0)])}
 scene.traverse(o=>{if(o.geometry)geo.add(o.geometry);for(const m of [o.material].flat())if(m&&!mats.has(m)){mats.add(m);for(const k in m)una(m[k],m.name||k);const p=r.properties.get(m);for(const k in p.uniforms||{})una(p.uniforms[k]?.value,k)}})
 // Una textura prestada (art.js) se volvería a pintar al mirarla: esas ya están sueltas.
 const lienzos=[...new Set([...mats].flatMap(m=>[...Object.values(m),...Object.values(r.properties.get(m).uniforms||{}).map(u=>u?.value)]).filter(t=>t?.isTexture&&!Object.getOwnPropertyDescriptor(t.source,'data')?.get&&t.image?.getContext).map(t=>t.image))].reduce((a,c)=>a+c.width*c.height*4,0)/1048576
 // Sombreadores: los de algo que se ve, los que solo usa algo escondido y los sueltos.
 const usa=new Map();scene.traverse(o=>{let ve=true;for(let q=o;q;q=q.parent)ve&&=q.visible;for(const m of [o.material,o.customDepthMaterial].flat())if(m)for(const g of r.properties.get(m).programs?.values?.()||[]){const u=usa.get(g)||[false,new Set()];u[0]||=ve;u[1].add((o.name||o.parent?.name||'·')+'/'+(m.name||m.type.replace('Material','')));usa.set(g,u)}})
 const escondidos=[],sueltos=[];let vistos_=0
 for(const g of r.info.programs){const u=usa.get(g);if(!u)sueltos.push(g.name+' '+g.usedTimes);else if(u[0])vistos_++;else escondidos.push([...u[1]].slice(0,3).join(', ')+(u[1].size>3?' +'+(u[1].size-3):''))}
 const de=new Map(),dato=new Map();let subidas=0
 scene.traverse(o=>{const g=o.geometry;if(!g||g.__c)return;g.__c=1;let t=0;for(const [n,a] of [...Object.entries(g.attributes),['indice',g.index]]){const b=(a?.isInterleavedBufferAttribute?a.data:a)?.array?.byteLength||0;t+=b;const k=n+' '+((a?.data??a)?.array?.constructor.name??'');dato.set(k,(dato.get(k)||0)+b);if(a&&r.attributes?.get?.(a))subidas+=b}
   const k=o.name||o.parent?.name||o.material?.name||o.geometry.type;de.set(k,(de.get(k)||0)+t)})
 let instancias=0;scene.traverse(o=>{if(o.instanceMatrix)instancias+=o.instanceMatrix.array.byteLength+(o.instanceColor?.array.byteLength||0)})
 const cima=(m,n)=>[...m].sort((a,b)=>b[1]-a[1]).slice(0,n).map(([k,v])=>k+' '+(v/1048576).toFixed(1))
 let bytes=0,copia=0;const vistos=new Set()
 for(const g of geo)for(const a of [...Object.values(g.attributes),g.index]){const q=a?.isInterleavedBufferAttribute?a.data:a;if(!q||vistos.has(q))continue;vistos.add(q);bytes+=q.count*(q.itemSize??q.stride)*(q.array?.BYTES_PER_ELEMENT||4);copia+=q.array?.byteLength||0}
 const l=[...tex.values()].sort((a,b)=>b[0]-a[0])
 return {info:{...r.info.memory,sombreadores:r.info.programs.length},materiales:mats.size,mallas:geo.size,mallasMB:bytes/1048576,mallasCopiaMB:copia/1048576,porDato:cima(dato,16),porMalla:cima(de,40),instanciasMB:instancias/1048576,lienzosMB:lienzos,sombreadores:{vistos:vistos_,escondidos,sueltos},texturas:l.length,texturasMB:l.reduce((a,x)=>a+x[0],0)/1048576,mayores:l.slice(0,30).map(x=>x[1]+' '+(x[0]/1048576).toFixed(1)+(x[2]?' (copia '+(x[2]/1048576).toFixed(1)+')':''))}
})
const v=await p.evaluate(()=>{const l=[...__vram.values()],m=l.filter(x=>x.n==='malla'),o=l.filter(x=>x.n!=='malla').sort((a,b)=>b.b-a.b),s=l=>+(l.reduce((t,x)=>t+x.b,0)/1048576).toFixed(1)
 return {mallas:s(m),lienzos:s(o.filter(x=>x.n.startsWith('lienzo'))),texturas:s(o.filter(x=>!x.n.startsWith('lienzo'))),cuantas:o.length,mayores:o.slice(0,40).map(x=>`${(x.b/1048576).toFixed(1)} ${x.n} ${x.por}`)}})
console.log('en la tarjeta, MB:',JSON.stringify(v,null,1))
console.log(JSON.stringify(t,(k,v)=>typeof v==='number'?+v.toFixed(1):v))
if(avisos().length)console.log(avisos().join('\n').slice(0,300))
await cerrar()
