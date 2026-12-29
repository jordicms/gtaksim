// Corre lo que tapa una puerta al hueco libre más cercano de su misma acera.
//   node scripts/puertas/corre.mjs [--escribe] [--json salida.json]
// Parte de la ciudad sin correr nada, busca el menor cambio de cada pieza, monta la ciudad con
// él y comprueba que no falta ninguna. Con --escribe rehace src/viario/corridos.js.
import {readFileSync,writeFileSync} from 'node:fs'
import data from '../../data/benicassim.json' with {type:'json'}
import {survey} from '../../src/survey.js'
import {footprint} from '../../src/ratlla.js'
import {simulation} from '../../src/sim.js'
import {edge,outer,opening} from '../../src/viario/curbs.js'
import {coches,piezas} from '../../src/viario/corridos.js'
import {puertas,estorbos,tapadas,cajas,viasDe,suya} from './tapadas.mjs'

// Hasta dónde se corre cada cosa, en metros. Un coche o un árbol que está en la ortofoto no se
// aleja de donde se ve; un sitio de aparcamiento repartido por cálculo puede ir al siguiente.
// La fila del paseo al sur del Terrers también está repartida por cálculo. En la batería pintada de
// Ferrandis Salvador no se corre nada: en la foto las plazas pasan por delante de las fincas.
const PASEO=new Set([23995838]),BATERIA=24842276
const TOPE={visto:2,estimado:12,suelto:6,tree:1.2,pine:1.2,palm:1.2,container:3}
// Mirados uno a uno en la ortofoto (PNOA): la pieza de verdad cae más a un lado, o no hay ninguna
// en ese sitio. Dónde está en el juego y entre qué metros se puede correr.
const FOTO=[[-716.59,-1166.29,-4.5,0],[-180.77,-1505.83,0,4.5],[-502.9,1005.01,-4.5,0],[-104.65,2871.89,-4,4],[-10.81,3059.49,-2.6,0],
 [-280.94,2740.03,0,3],[-277.37,2945.19,0,5],[-608.3,3015.07,0,3],[-911.43,3049.94,-5,5],[-488.32,2493.35,-6,6],[736.36,4018.62,0,3],
 [-572.2,-77.34,-5,5],[-3172.97,2999.37,0,7],[-3185.42,3024.55,0,3],[773.39,4045.25,-3,0],[-245.38,3074.64,0,5],[-1022.26,153.87,-5,5],
 [-976.1,213.75,-5,5],[-1065.54,-53.97,-3,3],[-110.94,2828.56,-8,8]]
const n=v=>+v.toFixed(2),todas=puertas(),veto=new Set(),nada=new Map()
const monta=()=>{const map={...data};map.street=survey(data);return {map,V:map.street.viario,parked:map.street.parked,casco:map.street.town.fixtures}}
const pisa=(a,b,g)=>{ // dos rectángulos, con holgura
 for(const p of [a,b])for(let i=0;i<4;i++){const [x,z]=p[i],[u,v]=p[(i+1)%4],l=Math.hypot(u-x,v-z),e=[(v-z)/l,(x-u)/l],q=f=>f.map(([h,k])=>h*e[0]+k*e[1]),A=q(a),B=q(b);if(Math.max(...A)+g<Math.min(...B)||Math.max(...B)+g<Math.min(...A))return false}
 return true
}
function propone({V,parked,casco}){
 nada.clear()
 const vias=cajas(V),runs=viasDe(V),cosas=estorbos(V,parked,casco),lotes=[V,...Object.values(V).filter(l=>l?.slots&&l!==V)]
 const malas=tapadas(todas,cosas,vias),mover=new Map(),out={coches:[],piezas:[]}
 for(const q of malas)mover.has(q.o)?mover.get(q.o).push(q):mover.set(q.o,[q])
 const grupos=[],visto=new Set()
 for(const o of mover.keys()){
   if(visto.has(o))continue
   const g=[o];visto.add(o)
   // Los contenedores seguidos van juntos.
   if(o.kind==='container')for(const a of g)for(const b of cosas)if(b.kind==='container'&&!visto.has(b)&&Math.hypot(a.c[0]-b.c[0],a.c[1]-b.c[1])<2.6){visto.add(b);g.push(b)}
   grupos.push(g)
 }
 for(const g of grupos){
   const o=g[0],mala=g.flatMap(o=>mover.get(o)??[]),coche=o.kind==='coche'
   let r,slot,bahia
   if(coche)for(const l of lotes){slot=l.slots?.find(s=>Math.hypot(s.p[0]-o.c[0],s.p[1]-o.c[1])<.05);if(slot){r=l.runs.get(slot.id);bahia=r?.bays.find(b=>b.k===slot.k&&slot.s>=b.lo&&slot.s<=b.hi);break}}
   r??=suya(runs,...o.c)?.r
   if(!r){nada.set(o.kind+o.c.map(n),{o,tipo:'sin calle',mala});continue}
   const tipo=slot?bahia?.type==='visto'?'visto':'estimado':coche?'suelto':o.kind,foto=FOTO.find(q=>g.some(o=>Math.hypot(q[0]-o.c[0],q[1]-o.c[1])<.1)),tope=foto?Math.max(-foto[2],foto[3]):TOPE[tipo==='suelto'&&PASEO.has(r.id)?'estimado':tipo]??3
   // Los coches de la misma fila, para empujar al siguiente si no cabe el hueco.
   const paso=slot?.angle?slot.step:.1,vecinos=coche&&!slot?.angle?cosas.filter(q=>q.kind==='coche'&&!g.includes(q)&&Math.hypot(q.c[0]-o.c[0],q.c[1]-o.c[1])<45).map(q=>[q,r.project(...q.c)]).filter(([q,t])=>Math.abs(t.offset-r.project(...o.c).offset)<.7&&Math.abs(Math.cos(q.a-o.a))>.9):[]
   const cerca=todas.filter(d=>Math.hypot(d.p[0]-o.c[0],d.p[1]-o.c[1])<45),otros=cosas.filter(q=>Math.hypot(q.c[0]-o.c[0],q.c[1]-o.c[1])<45)
   const rumbo=s=>{const p=r.at(Math.max(0,s-.5),0),q=r.at(Math.min(r.length,s+.5),0);return Math.atan2(q[1]-p[1],q[0]-p[0])}
   const lleva=(o,s,d,t)=>{const c=r.at(s+t,d).slice(0,2),a=o.a+(coche?rumbo(s+t)-rumbo(s):0);return {...o,c,a,p:footprint([...c,coche?-a:a],...o.m)}}
   const sitioDe=o=>{for(const l of lotes){const s=l.slots?.find(s=>s.occupied&&Math.hypot(s.p[0]-o.c[0],s.p[1]-o.c[1])<.05);if(s&&l.runs.get(s.id)===r)return [s,r.bays.find(b=>b.k===s.k&&s.s>=b.lo&&s.s<=b.hi)]}return []}
   // Un coche no sale de su franja ni se pone en una boca de calle.
   const cabe=(s,t,b,visto)=>s+t>1&&s+t<r.length-1&&!(b&&(s+t<b.lo||s+t>b.hi||opening(r,s+t,b.k)||!visto&&(t<0&&s+t<b.lo+2.2||t>0&&s+t>b.hi-2.2)))
   const libre=(q,fuera,propios)=>!otros.some(v=>!fuera.has(v)&&(coche&&v.kind==='coche'?Math.hypot(v.c[0]-q.c[0],v.c[1]-q.c[1])<(slot?.angle?paso-.15:5.42):pisa(q.p,v.p,.3)))&&!propios.some(v=>pisa(q.p,v.p,.3)&&coche)&&!tapadas(cerca,[q],vias,-.08).length
   const clave=o.kind+o.c.map(n);let bien
   if(r.id===BATERIA&&coche){nada.set(clave,{o,tipo:'bateria',via:r.id,mala});continue}
   prueba:for(let i=1;paso*i<=(slot?.angle?4.1*paso:tope);i++)for(const signo of [1,-1]){
     const t=paso*i*signo
     if(veto.has(clave+n(t))||foto&&(t<foto[2]-.01||t>foto[3]+.01))continue
     const cambia=[]
     for(const q of g){const h=r.project(...q.c);cambia.push({o:q,s:q===o&&slot?slot.s:h.s,d:h.offset,t})}
     if(cambia.some(q=>!cabe(q.s,t,bahia,tipo==='visto'||slot?.angle)))continue
     const fuera=new Set(g)
     // La cadena: cada vecino se aparta hasta dejar sitio y sin ponerse ante otra puerta.
     let frente=cambia[0].s+t
     const cola=vecinos.map(([q,h])=>[q,h.s,h.offset]).filter(([,s])=>(s-cambia[0].s)*signo>0).sort((a,b)=>(a[1]-b[1])*signo)
     let roto=false
     for(const [q,s,d]of cola){
       if((s-frente)*signo>=5.42)break
       const [ss,b]=sitioDe(q),suyo=ss?b?.type==='visto'?'visto':'estimado':'suelto',sq=ss?.s??s
       let e=frente+signo*5.45,hecho=false
       for(;(e-sq)*signo<=TOPE[suyo==='suelto'&&PASEO.has(r.id)?'estimado':suyo];e+=.1*signo){if(cabe(sq,e-sq,b,suyo==='visto')&&!veto.has(q.kind+q.c.map(n)+n(e-sq))&&!tapadas(cerca,[lleva(q,sq,d,e-sq)],vias,-.08).length){hecho=true;break}}
       if(!hecho||cambia.length>4){roto=true;break}
       cambia.push({o:q,s:sq,d,t:e-sq,slot:ss,bahia:b,tipo:suyo});fuera.add(q);frente=e
     }
     if(roto)continue
     const nuevo=cambia.map(q=>lleva(q.o,q.s,q.d,q.t))
     if(nuevo.some((q,i)=>!libre(q,fuera,nuevo.filter((_,j)=>j!==i))))continue
     bien={t,nuevo,cambia};break prueba
   }
   if(!bien){nada.set(clave,{o,tipo,via:r.id,mala});continue}
   nada.delete(clave)
   bien.cambia.forEach((q,i)=>{
     const o=q.o,de=[...o.c],sl=i&&coche?q.slot:slot,b=i&&coche?q.bahia:bahia,suya=o.kind+(o.de??de).map(n)
     Object.assign(o,bien.nuevo[i],{de:o.de??de})
     if(coche){
       const f=sl&&b?r.at(sl.s,sl.k*(r.w/2+(b.inset||0)+b.width/2)):o.de,ya=out.coches.find(z=>z.o===o)
       if(ya){ya.t+=q.t;ya.f[2]=n(ya.t)}else out.coches.push({f:[n(f[0]),n(f[1]),n(q.t),...sl&&b?[]:[1]],o,clave:suya,t:q.t,tipo:q.tipo??tipo,raiz:clave,tr:bien.t})
     }else out.piezas.push({f:[o.kind,n(de[0]),n(de[1]),n(o.c[0]-de[0]),n(o.c[1]-de[1])],o,clave:suya,t:q.t,tipo,raiz:clave,tr:bien.t})
   })
 }
 return out
}
// Metros de acera sin paso a pie junto a una pieza, como los mide test/viario-continuidad.test.mjs.
const cortes=(game,V,c)=>{
 let n=0
 for(const l of new Set([V,...Object.values(V).filter(l=>l?.slots)]))for(const r of l.runs.values()){
   const h=r.project(...c),k=Math.sign(h.offset)||1
   if(h.d>9||r.viaducto)continue
   for(let s=Math.max(1,Math.round((h.s-5)*4)/4);s<Math.min(r.length-.2,h.s+5);s+=.25){
     const d=edge(r,s,k),w=outer(r,s,k)-d,m=Math.ceil((w-.64)/.08)
     if(opening(r,s,k)||w<.65)continue
     let hay=false
     for(let i=0;i<=m&&!hay;i++)hay=game.walkable(r.at(s,k*(d+.32+i*(w-.64)/m)))
     if(!hay)n++
   }
 }
 return n
}
coches.length=piezas.length=0
const base=monta(),cosas0=estorbos(base.V,base.parked,base.casco),antes=cosas0.length
const juego0=simulation(base.map)
let fin
for(let vez=0;vez<26;vez++){
 coches.length=piezas.length=0
 fin=propone(base)
 coches.push(...fin.coches.map(q=>q.f));piezas.push(...fin.piezas.map(q=>q.f))
 const ya=monta(),hay=estorbos(ya.V,ya.parked,ya.casco);let faltan=0
 for(const q of [...fin.coches,...fin.piezas])if(!hay.some(h=>h.kind===q.o.kind&&Math.hypot(h.c[0]-q.o.c[0],h.c[1]-q.o.c[1])<Math.min(.25,Math.abs(q.t)*.6))){for(let e=-.4;e<.45;e+=.1)veto.add(q.clave+n(q.t+e)),veto.add(q.raiz+n(q.tr+e));faltan++;if(vez>3)console.log('  no sale',q.tipo,q.f.join(' '),q.o.c.map(n).join())}
 // Si al correr una se cae otra que estaba, tampoco vale.
 const mio=(o,l,campo)=>l.some(q=>q.o.kind===o.kind&&Math.hypot(q.o[campo][0]-o.c[0],q.o[campo][1]-o.c[1])<.25),todo=[...fin.coches,...fin.piezas]
 for(const o of cosas0)if(!mio(o,todo,'de')&&!hay.some(h=>h.kind===o.kind&&Math.hypot(h.c[0]-o.c[0],h.c[1]-o.c[1])<.05)){
   const q=todo.filter(q=>Math.hypot(q.o.c[0]-o.c[0],q.o.c[1]-o.c[1])<6).sort((a,b)=>Math.hypot(a.o.c[0]-o.c[0],a.o.c[1]-o.c[1])-Math.hypot(b.o.c[0]-o.c[0],b.o.c[1]-o.c[1]))[0]
   console.log('  se cae',o.kind,o.c.map(n).join(),'por',q?.f.join(' '));if(q){for(let e=-.4;e<.45;e+=.1)veto.add(q.clave+n(q.t+e)),veto.add(q.raiz+n(q.tr+e));faltan++}
 }
 const juego=simulation(ya.map)
 for(const q of todo)if(cortes(juego,ya.V,q.o.c)>cortes(juego0,base.V,q.o.c)){for(let e=-.4;e<.45;e+=.1)veto.add(q.clave+n(q.t+e)),veto.add(q.raiz+n(q.tr+e));faltan++;console.log('  corta la acera',q.f.join(' '))}
 console.log('vuelta',vez,'corridos',coches.length,piezas.length,'sin sitio',nada.size,'no salen',faltan,'cosas',antes,'->',hay.length)
 if(!faltan){fin.hay=hay;fin.ya=ya;break}
}
const v=fin.hay?tapadas(todas,fin.hay,cajas(fin.ya.V)):[]
console.log('quedan',v.length)
for(const {o,tipo,via,mala}of nada.values())console.log('SIN SITIO',o.kind,tipo,via,o.c.map(n).join(),mala.map(q=>q.puerta.id+' w'+n(q.puerta.w)+' pisa '+n(q.pisa)+' a '+n(q.v)).join(' / '))
for(const q of v)if(![...nada.values()].some(z=>Math.hypot(z.o.c[0]-q.c[0],z.o.c[1]-q.c[1])<.1))console.log('NUEVA',q.kind,q.c.map(n).join(),q.puerta.id)
const largo={};for(const q of [...fin.coches,...fin.piezas]){const k=q.tipo+(Math.abs(q.t)<=1?' <1':Math.abs(q.t)<=2?' <2':Math.abs(q.t)<=4?' <4':' >4');largo[k]=(largo[k]??0)+1}
console.log(largo)
const J=process.argv.indexOf('--json')
if(J>0)writeFileSync(process.argv[J+1],JSON.stringify({quedan:[...nada.values()].map(({o,tipo,via,mala})=>({kind:o.kind,tipo,via,c:o.c,p:o.p,puertas:mala.map(q=>q.puerta)})),movidos:[...fin.coches,...fin.piezas].map(q=>({kind:q.o.kind,tipo:q.tipo,t:q.t,de:q.o.de,c:q.o.c,p:q.o.p}))}))
if(process.argv.includes('--escribe')){
 const url=new URL('../../src/viario/corridos.js',import.meta.url),lista=a=>'[\n '+a.map(q=>JSON.stringify(q).replaceAll('"',"'")).join(',\n ')+']'
 const s=readFileSync(url,'utf8')
 writeFileSync(url,s.replace(/export const coches=\[[^]*?\](?=\n\/\/)/,()=>'export const coches='+lista(coches)).replace(/export const piezas=\[[^]*?\](?=\nconst)/,()=>'export const piezas='+lista(piezas)))
}
