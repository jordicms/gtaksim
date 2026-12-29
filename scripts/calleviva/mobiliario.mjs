// Mobiliario de las urbanizaciones: contenedores, señales, espejos, bancos,
// papeleras, buzones y postes de luz. Busca sitio en cada calle medida, sin tapar
// portones, plazas, llegadas ni el paso, y escribe la lista por lotes.
import {writeFileSync} from 'node:fs'
const destino=new URL('../../src/calleviva/mobiliarioDatos.js',import.meta.url)
import {mobiliario} from '../../src/calleviva/mobiliarioDatos.js'
import {medida} from '../../src/calleviva/muebles.js'
// Se parte de la calle vacía: si no, chocaría con lo que él mismo puso.
for(const l in mobiliario)mobiliario[l]=[]
const {map,data,aLlegada,aCoche,aPuerta}=await import('../laderas/ciudad.mjs')
const {edge,outer,opening}=await import('../../src/viario/curbs.js')
const {runningLane}=await import('../../src/viario/traffic.js')
const {simulation}=await import('../../src/sim.js')
const {buildingIndex,dist,move,yaw,roza}=await import('../../src/geo.js')
const {puertas,tapadas,cajas}=await import('../puertas/tapadas.mjs'),{footprint}=await import('../../src/ratlla.js'),{correPieza}=await import('../../src/viario/corridos.js')
const {paso:parreta}=await import('../../src/viario/h1/nivel.js'),{superiores}=await import('../../src/viario/ap7/nivel.js')
// En el tablero de un puente no caben: no hay arcén y taparían el carril.
const enPuente=p=>[parreta,...superiores.map(q=>q.paso)].some(q=>Math.abs(q.s(...p))<q.l/2+8&&Math.abs(q.d(...p))<q.semi+2)

// Sin acera, el fondo es el propio borde de la calzada.
const fondo=(r,s,k)=>Math.max(edge(r,s,k),outer(r,s,k))
const V=map.street.viario,LOTES=['f1','f2','f3','g1','g2','h1','h2','h3','h4','h5']
const juego=simulation(map),{net}=juego,fijo=buildingIndex(map.street.obstacles.filter(o=>!o.vivo))
const carriles=new Map()
for(const e of net.edges)if(e.r.via)for(const a of e.r.one?[e.from]:[e.from,e.to]){
 const b=a===e.from?e.to:e.from;if(!carriles.has(e.r.id))carriles.set(e.r.id,[])
 carriles.get(e.r.id).push([a.p,yaw(a.p,b.p),dist(a.p,b.p),runningLane(e,a,.4)])
}
// Lo que falta de un punto a la línea por la que pasan los coches, de cualquier
// calle: los carriles se guardan cada medio metro en una rejilla de cuatro.
const rejilla=new Map(),celda=v=>Math.floor(v/4)
// El final de cada tramo cuenta: en un quiebro es donde más se acerca el coche al borde.
for(const lista of carriles.values())for(const [a,g,l,o]of lista)for(let s=0,n=Math.ceil(l*2)||1;s<=n;s++){
 const q=move(a,g,l*s/n,o),c=celda(q[0])+','+celda(q[1]);if(!rejilla.has(c))rejilla.set(c,[]);rejilla.get(c).push(q)
}
const alPaso=p=>{let d=4;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const q of rejilla.get((celda(p[0])+i)+','+(celda(p[1])+j))??[])d=Math.min(d,dist(p,q));return d}
// Un palo cabe si deja 64 cm para andar, o si la acera ya es demasiado estrecha para eso.
const estrecha=(r,s,k)=>Math.min(...[-.5,-.25,0,.25,.5].map(e=>outer(r,s+e,k)-edge(r,s+e,k)))
// Nada más en ese trozo de acera: dos piezas enfrentadas cerrarían el paso.
const sola=(r,s,k,m)=>{for(let e=-m;e<=m;e+=.3){const a=edge(r,s+e,k),b=outer(r,s+e,k);if(fijo(...r.at(s+e,k*(a+b)/2),Math.max(.1,(b-a)/2-.04)))return false}return true}
// Con la pieza puesta aún pasa una persona: lo mismo que comprueba test/viario-continuidad.
const semi=kind=>(medida[kind]??[.105,.105]).map(v=>v/2)
const pasa=(r,s,k,kind,p,a)=>{
 const [u,v]=semi(kind),c=Math.cos(a),n=Math.sin(a)
 for(let e=-v-.5;e<=v+.5;e+=.125){
   const d=edge(r,s+e,k),w=outer(r,s+e,k)-d;if(w<.65||opening(r,s+e,k))continue
   const m=Math.ceil((w-.64)/.08);let libre=false
   for(let i=0;i<=m&&!libre;i++){
     const q=r.at(s+e,k*(d+.32+i*(w-.64)/m)),x=q[0]-p[0],z=q[1]-p[1]
     libre=Math.hypot(Math.max(0,Math.abs(x*c+z*n)-u),Math.max(0,Math.abs(z*c-x*n)-v))>.33&&juego.walkable(q)
   }
   if(!libre)return false
 }
 return true
}
// Un poste delante de una puerta o de una cochera, con la misma regla de test/puertas-libres.
// Se mira donde queda la pieza: algunas se corren al montar la calle.
const accesos=puertas(),vias=cajas(V)
const estorba=(q,a,p=correPieza('poste',q))=>tapadas(accesos.filter(d=>Math.abs(d.p[0]-p[0])<12&&Math.abs(d.p[1]-p[1])<12),[{kind:'poste',c:p,p:footprint([...p,-a],.24,.24)}],vias).length>0
const palo=w=>w>=.9||w<.58
const salida=Object.fromEntries(LOTES.map(l=>[l,[]])),cuenta={},puestos=[]
const pon=(l,kind,p,a,detail)=>{salida[l].push([kind,...p.map(v=>+v.toFixed(2)),+a.toFixed(3),...detail===undefined?[]:[detail]]);puestos.push([kind,p]);cuenta[kind]=(cuenta[kind]??0)+1}
// Las mismas reservas que hace el lote al montar: su zona, los pasos de peatones y los vados.
const cabe=(l,p,r)=>V[l].inside(...p)&&aPuerta(...p)>r+.45&&!V[l].marks.some(m=>Math.abs(m.p[0]-p[0])<20&&Math.abs(m.p[1]-p[1])<20&&roza(...p,move(m.p,m.a,0,-m.from),move(m.p,m.a,0,m.far),r+1.68))&&
 !V[l].gates.some(g=>Math.abs(g.door[0]-p[0])<40&&Math.abs(g.door[1]-p[1])<40&&roza(...p,g.door,V[l].runs.get(g.id).at(g.s),r+g.width/2+.18))
const lejos=(kind,p,d)=>puestos.every(q=>q[0]!==kind||dist(q[1],p)>d)
const nombre=new Map(data.roads.map(r=>[r.id,r.name==='Benicàssim'?'':r.name??'']))
const avenida=r=>/^(Avinguda|Gran Avinguda|Carrerassa|Carretera|Camí (del S|de la T))/.test(nombre.get(r.id))
const todas=LOTES.flatMap(l=>[...V[l].runs.values()].map(r=>({l,r})))
const hueco=(l,r,s,k,m)=>{
 if(s<m+1||s>r.length-m-1)return false
 for(let t=-m;t<=m;t+=.5)if(opening(r,s+t,k))return false
 if(r.cuts.some(c=>(!c.k||c.k===k)&&Math.abs(c.s-s)<c.width/2+m+.5))return false
 if(V[l].gates.some(g=>g.id===r.id&&g.k===k&&Math.abs(g.s-s)<g.width/2+m+.8))return false
 return !V[l].slots.some(q=>q.id===r.id&&Math.sign(r.project(...q.p).offset)===k&&Math.abs(q.s-s)<m+2.9)
}
// En la acera, pegado al fondo o al bordillo, dejando 80 cm para andar.
const acera=(r,s,k,ancho)=>{const a=edge(r,s,k),b=outer(r,s,k),libre=b-a;return libre>=ancho+.98?k*(a+ancho/2+.1):null}

// Contenedores: una batería de cuatro junto al bordillo, cerca de un cruce y en
// calles donde aún se pasa. Una cada 230 m, como pide el servicio de recogida.
// Los leídos en una calle y puestos a mano: a menos de cien metros no se inventa otra batería.
const leidos=LOTES.flatMap(l=>V[l].sites.filter(s=>s.kind==='container').map(s=>s.p))
// Donde la vista pública enseña la calle sin contenedores: el final de Montemolino.
const vacias=[[-1863.8,300.9]]
const baterias=[]
for(const {l,r}of todas){
 if(r.length<34||!nombre.get(r.id))continue
 for(const k of [-1,1])for(let s=9;s<r.length-8;s+=1.5){
   if(!hueco(l,r,s,k,4.2))continue
   const d=Math.min(...[-3.2,0,3.2].map(t=>edge(r,s+t,k)))-.66,a=r.angle(s)
   const ps=[-2.58,-.86,.86,2.58].map(t=>r.at(s+t,k*d))
   // Junto a una esquina, la calzada de esta calle puede ser ya la acera de la otra.
   if([-2.58,-.86,.86,2.58].some(t=>[-.7,.7].some(e=>[-.56,.56].some(f=>map.street.pavement(r.at(s+t+e,k*(d+f)))>0))))continue
   if(ps.some(enPuente)||ps.some(p=>fijo(...p,.75)||aLlegada(...p)<4||aCoche(...p)<3.4)||Math.min(...ps.map(p=>alPaso(p)))<2||ps.some(p=>!cabe(l,p,.71)))continue
   baterias.push({l,r,s,a,ps,c:r.at(s,k*d),coste:Math.min(s,r.length-s)+(avenida(r)?0:12)})
 }
}
for(const b of baterias.sort((p,q)=>p.coste-q.coste))if(lejos('container',b.c,230)){
 // La batería que sobra guarda su sitio, para que las demás calles no cambien.
 if(leidos.some(p=>dist(p,b.c)<100)||vacias.some(p=>dist(p,b.c)<25))puestos.push(['container',b.c])
 else b.ps.forEach((p,i)=>pon(b.l,'container',p,b.a,['gray','gray','yellow','blue'][i]))
}

// Señales: STOP donde una calle sale a una avenida; ceda en las demás salidas a
// una calle con nombre más larga. Se omite si ya hay otra señal cerca.
const senales=LOTES.flatMap(l=>V[l].sites.filter(s=>s.kind==='sign').map(s=>s.p))
const bocas=[]
for(const {l,r}of todas)for(const fin of [true,false]){
 if(r.length<25)continue
 const p=r.at(fin?r.length:0),otra=todas.find(({r:q})=>{if(q===r||!nombre.get(q.id)||nombre.get(q.id)===nombre.get(r.id))return false
   if(Math.abs(q.p[0][0]-p[0])>1200)return false
   const t=q.project(...p);return t.d<1.2&&t.s>9&&t.s<q.length-9})
 if(otra)bocas.push({l,r,fin,p,otra:otra.r,lo:otra.l})
}
for(const {l,r,fin,otra}of bocas){
 const k=fin?1:-1
 for(let u=1;u<13;u+=.25){
   const s=fin?r.length-u:u;if(!hueco(l,r,s,k,.25))continue
   const a=edge(r,s,k),b=outer(r,s,k);if(b-a<.42)break
   const w=estrecha(r,s,k),p=r.at(s,k*(a+Math.min(.12,(b-a)/2)))
   if(!cabe(l,p,.06)||fijo(...p,.14)||senales.some(q=>dist(p,q)<14)||!lejos('sign',p,9))break
   if(palo(w)&&(w<.58||sola(r,s,k,.6))&&alPaso(p)>1.15&&pasa(r,s,k,'sign',p,r.angle(s)))pon(l,'sign',p,r.angle(s)+(fin?0:Math.PI),avenida(otra)?'stop':'triangle')
   break
 }
}
// Espejos: enfrente de una salida cuyas tapias llegan casi al bordillo y no dejan ver.
for(const {l,r,fin,p,otra,lo}of bocas){
 // En las cuadrículas llanas de Heliòpolis no se han visto.
 if(l[0]==='f')continue
 const s0=fin?r.length-7:7
 if([-1,1].every(k=>outer(r,s0,k)-edge(r,s0,k)>1.25))continue
 const t=otra.project(...p),lado=-Math.sign(otra.project(...r.at(s0)).offset)
 for(const e of [0,1,-1,2,-2,3,-3]){
   const s=t.s+e;if(!hueco(lo,otra,s,lado,.3))continue
   const a=edge(otra,s,lado),b=outer(otra,s,lado),q=otra.at(s,lado*Math.max(a+.16,b-.14))
   if(b-a<.42||!palo(estrecha(otra,s,lado))||b-a>=.65&&!sola(otra,s,lado,.6)||alPaso(q)<1.15||!cabe(lo,q,.07)||fijo(...q,.13)||!pasa(otra,s,lado,'espejo',q,otra.angle(s))||!lejos('espejo',q,110)||puestos.some(w=>dist(w[1],q)<1.4))continue
   pon(lo,'espejo',q,yaw(q,r.at(s0)));break
 }
}
// Banco y papelera junto a cada parada y en calles con acera ancha.
const paradas=data.features.filter(f=>f[0]==='bus_stop').map(f=>f[1])
for(const p of paradas){
 const c=todas.map(({l,r})=>({l,r,t:r.project(...p)})).filter(q=>q.t.d<13).sort((a,b)=>a.t.d-b.t.d)[0];if(!c)continue
 const {l,r,t}=c,k=Math.sign(t.offset)
 for(const [kind,e,w]of [['bench',2.6,.6],['bench',-2.6,.6],['litter',4.4,.4],['litter',-4.4,.4]]){
   if(!lejos(kind,p,9)||!hueco(l,r,t.s+e,k,1))continue
   const d=acera(r,t.s+e,k,w),q=d&&r.at(t.s+e,k*(outer(r,t.s+e,k)-w/2-.06))
   if(q&&cabe(l,q,w)&&sola(r,t.s+e,k,kind==='bench'?1.5:.6)&&outer(r,t.s+e,k)-edge(r,t.s+e,k)>w+1.05&&!fijo(...q,.5)&&aLlegada(...q)>1.5)pon(l,kind,q,r.angle(t.s+e),kind==='bench'?k:undefined)
 }
}
for(const {l,r}of todas)for(const k of [-1,1])for(let s=12;s<r.length-12;s+=6){
 if(!'gh'.includes(l[0])||outer(r,s,k)-edge(r,s,k)<1.75||!hueco(l,r,s,k,1.4))continue
 const q=r.at(s,k*(outer(r,s,k)-.38));if(!cabe(l,q,.9)||!sola(r,s,k,1.5)||fijo(...q,.95)||aLlegada(...q)<2||!lejos('bench',q,150))continue
 pon(l,'bench',q,r.angle(s),k)
 const u=r.at(s+1.6,k*(outer(r,s+1.6,k)-.3));if(!fijo(...u,.3))pon(l,'litter',u,r.angle(s))
}
// Buzones agrupados a la entrada de los ramales sin nombre, donde no llega el cartero.
for(const {l,r}of todas){
 if(!'gh'.includes(l[0]))continue
 for(const {l:m,r:q}of todas){
   if(m!==l||nombre.get(q.id)||q.length<45||!nombre.get(r.id))continue
   const t=[q.at(0),q.at(q.length)].map(p=>r.project(...p)).find(t=>t.d<1.5);if(!t)continue
   pon1:for(const k of [-1,1])for(const e of [6,-6,8,-8,10,-10,13,-13]){
     const s=t.s+e;if(!hueco(l,r,s,k,.8))continue
     const w=outer(r,s,k)-edge(r,s,k),p=r.at(s,k*(fondo(r,s,k)+(w<1.35?.3:-.24)))
     if(!cabe(l,p,.54)||fijo(...p,.55)||alPaso(p)<1.75||!lejos('buzon',p,120)||!pasa(r,s,k,'buzon',p,r.angle(s))||puestos.some(z=>dist(z[1],p)<1.6))continue
     pon(l,'buzon',p,r.angle(s),k);break pon1
   }
 }
}
// Postes de madera con su línea en los caminos sin farolas de Termalisme y La Bartola.
for(const {l,r}of todas){
 if(l!=='g2'&&l!=='h4'||r.length<60||V[l].sites.some(q=>q.kind==='lamp'&&r.project(...q.p).d<6))continue
 let mejor=[]
 for(const k of [-1,1]){
   const fila=[]
   for(let s=6;s<r.length-3;s+=1){
     if(fila.length&&s-fila.at(-1).s<34||!hueco(l,r,s,k,.4))continue
     const p=r.at(s,k*(fondo(r,s,k)+.55))
     if(!cabe(l,p,.13)||fijo(...p,.4)||alPaso(p)<1.4||puestos.some(q=>dist(q[1],p)<3)||aLlegada(...p)<2||todas.some(({r:q})=>q!==r&&Math.abs(q.p[0][0]-p[0])<900&&(t=>t.s>0&&t.s<q.length&&t.d<edge(q,t.s,Math.sign(t.offset)||1)+.4)(q.project(...p))))continue
     fila.push({s,p})
   }
   if(fila.length>mejor.length)mejor=fila
 }
 mejor.forEach((q,i)=>{const n=mejor[i+1];pon(l,'poste',q.p,r.angle(q.s),n&&n.s-q.s<48?n.p.map(v=>+v.toFixed(2)):undefined)})
}
// Y en las calles de las urbanizaciones donde la vista pública los enseña, pegados a la
// tapia por dentro de la acera. La calle es segura; el sitio de cada poste, estimado.
const conPostes=/^(Carrer del Doctor Fleming|Carrer Ribalta|Avinguda de la Pobla|Carrer Ample|Carrer del Timonet)$/
for(const {l,r}of todas){
 if(r.length<60||!conPostes.test(nombre.get(r.id)))continue
 let mejor=[]
 for(const k of [-1,1]){
   const fila=[]
   for(let s=6;s<r.length-6;s+=1){
     if(fila.length&&s-fila.at(-1).s<34||!hueco(l,r,s,k,.4)||estrecha(r,s,k)<.95||!sola(r,s,k,.8))continue
     const p=r.at(s,k*(outer(r,s,k)-.14))
     if(enPuente(p)||!cabe(l,p,.12)||fijo(...p,.125)||alPaso(p)<1.4||puestos.some(q=>dist(q[1],p)<2.5)||aLlegada(...p)<2||!pasa(r,s,k,'poste',p,r.angle(s))||estorba(p,r.angle(s)))continue
     fila.push({s,p})
   }
   if(fila.length>mejor.length)mejor=fila
 }
 mejor.forEach((q,i)=>{const n=mejor[i+1];pon(l,'poste',q.p,r.angle(q.s),n&&n.s-q.s<48?n.p.map(v=>+v.toFixed(2)):undefined)})
}
writeFileSync(destino,
 '// Generado por scripts/calleviva/mobiliario.mjs. No editar.\n// Por lote: [pieza, X, Z, giro, detalle].\nexport const mobiliario={\n'+LOTES.map(l=>' '+l+':[\n'+salida[l].map(q=>'  '+JSON.stringify(q)).join(',\n')+'\n ]').join(',\n')+'\n}\n')
console.log(cuenta,Object.fromEntries(LOTES.map(l=>[l,salida[l].length])))
