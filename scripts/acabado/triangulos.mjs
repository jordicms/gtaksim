// Qué fachadas gastan los triángulos en un sitio, y cuáles no se ven: de cada una,
// su versión, a qué distancia está y cuántos puntos de la imagen cambian al quitarla.
//   npm run build && node scripts/acabado/triangulos.mjs [pc|movil] [sitio,sitio] [avance en metros] [lista]
import {abrir} from './navegador.mjs'
import {sitios} from './sitios.mjs'
const [,,tipo='pc',cuales='helio',avance='0,25,50',lista]=process.argv,movil=tipo!=='pc'
const {p,cerrar}=await abrir({movil,ancho:1440,alto:900,mas:'&alivio=no'+(process.env.BRISA_MAS??'')})
for(const k of cuales.split(','))for(const m of avance.split(',').map(Number)){
 const [x,z,a]=sitios[k]
 const r=await p.evaluate(async([x,z,a])=>{
   const {s,view}=ensayo,P=acabadoPiloto,{renderer,scene,camera,sun}=__ctx,cuad=()=>new Promise(requestAnimationFrame),fija=()=>{s.time=708;s.car[0]=x;s.car[1]=z;s.angle=a;s.speed=0;s.foot=null;s.traffic.length=0;s.people.length=0}
   s.free?.();for(let i=0,bien=0;i<1500&&bien<60;i++){fija();await cuad();const q=view.stream.stats();bien=q.queued+q.pending+q.waiting+P.pendientes?0:bien+1}
   const W=720,H=450,T=new sun.shadow.map.constructor(W,H),leer=()=>{const auto=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false;renderer.setRenderTarget(T);renderer.clear();renderer.render(scene,camera);const b=new Uint8Array(W*H*4);renderer.readRenderTargetPixels(T,0,0,W,H,b);renderer.setRenderTarget(null);renderer.shadowMap.autoUpdate=auto;return b}
   camera.updateMatrixWorld();const base=leer(),C=P.casas,out=[],q=camera.position.clone()
   const hojas=Object.entries(C.lotes).map(([n,l])=>[n,l.hojas.length,l.hojas.filter(m=>m.visible&&[...m.fichas.keys()].some(i=>m.getVisibleAt(i)&&!m.apartadas?.has(i))).length])
   const material={};let aparte=0
   for(const c of C.casas){
     if(c.nivel<0||c.oculta)continue
     const ids=c.ids[c.nivel],por={};let tri=0
     if(ids.every(([m,i])=>m.apartadas?.has(i))){aparte++;continue}
     for(const [m,i] of ids){const n=m._geometryInfo[m._instanceInfo[i].geometryIndex].count/3,k=m.name.replace('Fachadas · ','');por[k]=(por[k]||0)+n;tri+=n;material[k]=(material[k]||0)+n}
     for(const [m,i] of ids)m.setVisibleAt(i,false)
     const b=leer();for(const [m,i] of ids)m.setVisibleAt(i,true)
     let n=0;for(let j=0;j<b.length;j+=4)if(Math.abs(b[j]-base[j])+Math.abs(b[j+1]-base[j+1])+Math.abs(b[j+2]-base[j+2])>12)n++
     q.copy(camera.position).sub(c.o);const v=q.dot(c.v)
     // Fuera de la pantalla: sus cuatro esquinas quedan del mismo lado.
     const L=c.largo/2,A=c.alto??0,e=[-1,1].flatMap(t=>[0,A].map(h=>{const w=c.o.clone().addScaledVector(c.u,t*L);w.y+=h;return w.project(camera)}))
     const fuera=e.every(w=>w.x<-1&&w.z<1)||e.every(w=>w.x>1&&w.z<1)||e.every(w=>w.z>1)
     out.push({clave:c.f.block.p[c.f.i].map(v=>v.toFixed(1)).join(),calle:c.f.calles.map(c=>c.id).join('+'),ligera:c.f.calles.every(c=>c.ligera),nivel:c.nivel,d:+c.d.toFixed(0),v:+v.toFixed(1),tri,n,fuera,por,largo:+c.largo.toFixed(1),alto:+A.toFixed(1)})
   }
   T.dispose();return {out,aparte,hojas,material,total:C.casas.length}
 },[x+Math.sin(a)*m,z-Math.cos(a)*m,a])
 const o=r.out,suma=(l,f=c=>c.tri)=>Math.round(l.reduce((t,c)=>t+f(c),0)),mil=v=>(v/1000).toFixed(1)
 console.log(`\n${k} +${m} m · ${tipo}: ${o.length} fachadas, ${mil(suma(o))} mil triángulos, y ${r.aparte} apartadas · hojas (abiertas, dibujadas): ${r.hojas.map(h=>h.join(' ')).join(' · ')}`)
 console.log('  por material, en miles: '+Object.entries(r.material).map(([n,v])=>n+' '+mil(v)).join(' · '))
 const fila=(n,l)=>l.length&&console.log('  '+n.padEnd(30),String(l.length).padStart(4),'fachadas',mil(suma(l)).padStart(7),'mil · no cambian ni 3 puntos:',mil(suma(l.filter(c=>c.n<3))).padStart(6),'mil en',l.filter(c=>c.n<3).length)
 fila('de espaldas a la cámara',o.filter(c=>c.v<=0));fila('fuera de la pantalla',o.filter(c=>c.v>0&&c.fuera))
 const q=o.filter(c=>c.v>0&&!c.fuera);for(const n of [2,1,0])for(const [a,b] of [[0,32],[32,70],[70,110],[110,160],[160,400]])fila(`de cara, versión ${n}, ${a}–${b} m`,q.filter(c=>c.nivel===n&&c.d>=a&&c.d<b))
 fila('de urbanización (ligeras)',o.filter(c=>c.ligera));fila('de calle con ficha',o.filter(c=>!c.ligera))
 if(lista)for(const c of [...o].sort((a,b)=>b.tri-a.tri).slice(0,+lista))console.log('   ',c.clave.padEnd(16),('v'+c.nivel),(c.d+' m').padStart(6),('delante '+c.v).padStart(14),mil(c.tri).padStart(6),'mil',String(c.n).padStart(6),'puntos',c.fuera?'FUERA':'',c.largo+'×'+c.alto,c.calle,JSON.stringify(c.por))
}
await cerrar()
