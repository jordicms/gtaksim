// Fit public addresses to visible ground-floor edges once, off the render path.
// Parcel entrances, postal numbers and shop doors need not coincide. Preserve
// the source point in the catalogue and store the actual game frontage separately.
import {readFileSync,writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {dist,segment,clamp,buildingIndex,yaw,move} from '../src/geo.js'
import {special,summitBlock} from '../src/visits.js'
import {civicBlock,suspended,openCourt} from '../src/civic.js'
import {inTerrers,inlandWalk} from '../src/terrers.js'
import {localPoint,offset} from '../src/ratlla.js'
import {laneWidth,inTown,parkingStrip} from '../src/streets.js'
import {bayWidth} from '../src/town.js'
import {design,shoreShops,townShops,avenueShops} from '../src/shopStyle.js'
import {frontages} from '../src/fronts.js'
import {frontages as eurosol} from '../src/eurosol.js'
import {bayerDoors,approachBayer} from '../src/bayer.js'
import {tomasDoors,approachTomas} from '../src/santTomas.js'
import {pinarDoors,approachPinar} from '../src/pinarlandia.js'
import {nordDoors,approachNord} from '../src/nord.js'
import {torreWalks} from '../src/parcelasA/pasosTorre.js'
import {plazaDoors,approachPlaza} from '../src/plaza.js'
import {ribaltaDoors,approachRibalta} from '../src/ribalta.js'
import {yardWalks,desert,peral} from '../src/naves.js'
import {salinesWalks} from '../src/salines.js'
import {lodgings,approachHotel} from '../src/lodgings.js'
import {tieredDoors as arcadeDoors} from '../src/arcades.js'
import {stalls,terraceSigns,tablePoints,shopMap,steppedSeats} from '../src/shopStands.js'
import {simulation} from '../src/sim.js'
import {guide} from './directorio.mjs'
import {connections} from './accesos.mjs'
import {survey} from '../src/survey.js'

const round=n=>+n.toFixed(2)
const pair=p=>p.map(round)
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
function street(name){
 const v=norm(name||'').replace(/\b(?:carrer|carre|avda|av|avenida|avinguda|passeig|paseig|paseo|calle|plaza|placa|del|dels|d|les|la|els|el|los|de|l|en|escriptor|i)\b/g,' ')
   .replace(/santo\b/g,'sant').replace(/\bsan vicente\b/,'sant vicent').replace(/castellon/,'castello').replace(/dolores/,'dolors')
   .replace(/il lustracio|ilustracion|ilustracio/g,'illustracio').replace(/baier/,'bayer').replace(/estacion/,'estacio')
   .replace(/secretario/,'secretari').replace(/maestro/,'mestre').replace(/salinas/,'salines').replace(/cruces/,'creus').replace(/correos/,'correus')
   .replace(/\bsta\b/,'santa').replace(/[\s\d]+/g,' ').trim()
 return v
}
const alike=(a,b)=>a&&b&&(a===b||(' '+a+' ').includes(' '+b+' ')||(' '+b+' ').includes(' '+a+' '))
const key=(x,z)=>Math.floor(x/50)+Math.floor(z/50)*10000
function index(){
 const grid=new Map()
 function add([x,z],[u,v],item){
   for(let i=Math.floor(Math.min(x,u)/50);i<=Math.floor(Math.max(x,u)/50);i++){
     for(let j=Math.floor(Math.min(z,v)/50);j<=Math.floor(Math.max(z,v)/50);j++){
       const k=i+j*10000
       if(!grid.has(k))grid.set(k,[])
       grid.get(k).push(item)
     }
   }
 }
 function at(p,r=1){
   const items=new Set(),mid=key(...p)
   for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){
     const g=grid.get(mid+i+j*10000)
     if(g)for(const e of g)items.add(e)
   }
   return [...items]
 }
 return {add,at}
}
function ground(map,items){
 // Only explicitly surveyed doors may occupy a public building.
 const reviewed=new Set(items.filter(t=>t.edge).map(t=>t.edge.join('/')))
 const roads=index(),walls=index()
 const solid=buildingIndex([...map.buildings,...stalls])
 const base=frontages(map,solid)
 for(const road of map.roads){
   const name=street(road.name),width=laneWidth(road)
   for(let j=1;j<road.p.length;j++){
     const a=road.p[j-1],b=road.p[j],l=dist(a,b)
     if(l>.08)roads.add(a,b,{a,b,l,name,road,width})
   }
 }
 for(const [bi,b] of map.buildings.entries()){
   if(special(b)||summitBlock(b)||openCourt(b)||suspended(b))continue
   const civic=civicBlock(b)
   const edges=base.get(b)
   for(const [i,a] of b.p.entries()){
     const end=b.p[(i+1)%b.p.length],len=dist(a,end)
     if(len<2.35||edges?.[i]?.style==='school')continue
     if(civic&&!reviewed.has(bi+'/'+i))continue
     walls.add(a,end,{a,b:end,bi,i,len,old:edges?.[i],civic})
   }
 }
 return {roads,walls,solid}
}
function place(e,t,depth=0){
 return [e.a[0]+(e.b[0]-e.a[0])*t+e.nx*depth,e.a[1]+(e.b[1]-e.a[1])*t+e.nz*depth]
}
function exposed(g,e){
 if(e.open!=null)return e.open
 const {a,b,len,old}=e
 const ux=(b[0]-a[0])/len,uz=(b[1]-a[1])/len
 const front=old?.side||(g.solid((a[0]+b[0])*.5-uz*.19,(a[1]+b[1])*.5+ux*.19,.01)?-1:1)
 e.side=front;e.nx=-uz*front;e.nz=ux*front
 // The stalls at street level occupy the same plan as the open
 // terrace above. The restaurant entrance is on the raised deck.
 if(e.bi===15731&&e.i===14)return e.open=true
 e.open=false
 if(g.solid(...place(e,.5,.32),.09))return false
 // Party walls often have only a short gap or a drain between them.
 for(const t of [.5,.17,.83])for(const v of [.27,.74,1.3,1.9]){
   if(g.solid(...place(e,t,v),.07))return false
 }
 e.open=true
 return true
}
function ways(g,e){
 if(e.ways)return e.ways
 const mid=place(e,.5)
 const ways=[]
 for(const r of g.roads.at(mid)){
   const h=segment(...mid,r.a,r.b)
   if(h.d>49||h.d<.2)continue
   const front=(h.x-mid[0])*e.nx+(h.z-mid[1])*e.nz
   if(front<h.d*.31)continue
   const slope=Math.abs((r.a[0]-r.b[0])*e.nx+(r.a[1]-r.b[1])*e.nz)/r.l
   const cost=4*slope+8*(1-front/h.d)+.19*h.d+(!r.name?1.7:0)
   ways.push({r,h,cost,front})
 }
 e.ways=ways.sort((a,b)=>a.cost-b.cost)
 return ways
}
function visible(g,e,road){
 if(road.seen!=null)return road.seen
 const m=place(e,.5),{h}=road
 for(let d=1.98;d<h.d-.34;d+=.67){
   if(g.solid(m[0]+(h.x-m[0])*d/h.d,m[1]+(h.z-m[1])*d/h.d,.095))return road.seen=false
 }
 return road.seen=true
}
function candidates(g,item){
 const {p,marker,edge}=item,wanted=street(item.address.split(',')[0])
 const list=[]
 const search=edge?2:1
 for(const e of g.walls.at(p,search)){
   if(!edge&&e.civic||edge&&(e.bi!==edge[0]||e.i!==edge[1]))continue
   const foot=segment(...p,e.a,e.b)
   if(!edge&&foot.d>44||!exposed(g,e))continue
   const dist2=marker?segment(...marker,e.a,e.b).d:foot.d
   let best=Infinity,way
   for(const w of ways(g,e)){
     const match=alike(wanted,w.r.name)
     const score=w.cost+(match?-6:wanted?2:0)+(e.old?.way===w.r.road.id?-1.4:0)
     if(score<best&&visible(g,e,w)){best=score;way=w}
   }
   if(!way)best=12
   const weighted=marker?foot.d*.62+dist2*.38:foot.d
   const span=Math.min(8,e.len*.5)
   const size=Math.max(0,4.2-e.len)*1.3-span*.11
   const score=weighted+best+size+(e.old?.plate!=null?.6:0)
   const anchor=marker?segment(...marker,e.a,e.b).t*.62+foot.t*.38:foot.t
   list.push({e,item,score,anchor,way,d:foot.d})
 }
 return list.sort((a,b)=>a.score-b.score||a.e.bi-b.e.bi||a.e.i-b.e.i)
}
function assign(g,items){
 const opts=items.map(x=>candidates(g,x))
 const urgency=rows=>!rows.length?-Infinity:rows[0].item.edge?1e6:Math.min(200,(rows[1]?.score??300)-rows[0].score)
 const used=new Map(),unplaced=[]
 for(const rows of opts.slice().sort((a,b)=>urgency(b)-urgency(a))){
   let best=Infinity,choice
   for(const c of rows){
     if(c.score>=best)break
     const n=used.get(c.e)?.length||0,span=c.e.len/(1+n)
     if(span<2.35)continue
     const score=c.score+(n?Math.max(.5,6.65-span)*1.32:0)
     if(score<best){best=score;choice=c}
   }
   if(!choice){unplaced.push(items[opts.indexOf(rows)]);continue}
   const {e}=choice
   if(!used.has(e))used.set(e,[])
   used.get(e).push(choice)
 }
 return {used,opts,unplaced}
}
// The number 2 turns the corner of Quatre Camins. The shop on the
// side street occupies only the east half of the long service wing.
// The return of the aparthotel starts beside number 11. The two
// remaining bays have a shared landing, not a second hotel entrance.
const northWidths={'mara-brasa':15.76,snap:9.24,'pabellon-municipal':16.06,'montecasim-i':9.2,'puente-de-hierro':3.88,'aluminios-torguel':12.16,solet:11.83}
const castelloWidths={mapfre:16.51,nibu:22,'coaliment-av-castello-3':11.31,kailani:6.62,'silvia-guirado':3.04,
 'la-vina':4.76,'atmosfera-sport':6.74,claudio:5.7,'inter-shopping-benicassim':4.48,
 // The corner beyond the white lobby wraps round into Il·lustració.
 istanbul:9.63,aura:6.19,kushala:6.66,'sedano-interiorismo':6.52,
 dormoa:15.66,'beep-benicasim':6.43,'chino-hung':8.65}
// Nominal widths of the bays between communal doors. Their anchors
// are measured on the ground wall, below the projecting windows.
const schoolWidths={
 'aluminios-soliva':20.45,'benimat-gamma':20.57,reformamos:22.45,'morales-air-cooled':31.05,
 'almacen-municipal':20.16,fobesa:9.06,'hielos-la-polar':11.97,'eventos-molimar':12.08,
 'papeleria-vallejo':8.42,'azahar-1991':6.36,'sapa-nails':7.54,caliu:7.15,'cristaleria-paolo-paterno':10.83,
 decomadera:8.84,'cris-ela':3.82,'la-seta-azul':9.36,ofelia:14.62,'butterfly-nails':5.6,
 'hs-fincas':5.92,'inter-disseny':6.75,'els-llauradors':12.95,origen:8.64,
 'cristaleria-benicasim':5.68,kinesis:6.02,'piscinas-interlagos':3.51,
 'acm-nails':4.06,'fruteria-tarrega':3.84,'karlos-torres':3.95,
 'el-rincon-creativo':5.9,'automecanica-jj':24.46,
 noviembre:11.32,'meson-doma':12.01,adam:5.63,roger:5.64,'clam-zapateros':5.34,
 'clinica-del-pie':3.44,'hello-nails':3.42,'emily-boutique':3.94,
 'peluqueria-issa':4.08,benivet:10.72,'motorcasim-albeniz':11.8,
 'energy-bike':13.12,'la-corretgera':10.51,aqua:26.65,'grupo-benicassim':7.93,
 // Ground walls common to several shops along Sequiota and Chornet.
 'seguros-ocaso':2.65,valero:10.91,benilex:5.72,oxyform:9.19,'el-mercado':14.94,
 'limpiezas-benicasim':7.54,'as-alba-soler':5.29,'fils-i-llanes':4.91,'la-suculenta':13.39,
 kofu:11.86,pizarro:9.57,'como-en-casa':4.85,
 blazquez:7.55,'farmacia-manuel-marti':8.65,celia:6.44,'san-miguel-e-hijos':8.51,
 'tu-osteopata':7.49,'metro-y-nivel':12.38,
 'clinica-torre-san-vicente':6.38,'centro-educativo-benicassim':5.26,'papeleria-aida':3.88,
 'britannia-centro-de-idiomas':6.42,visioelectric:6.64,'montse-vilar-abate':10.81,
 'oficina-de-correos':9.71,'gloria-leon':7.18,
 fisiomats:9.75
}
function cuts(e,locations){
 const len=e.len
 if(locations.length===1&&arcadeDoors.has(locations[0].item.id))return [[0,round(len)]]
 const widths=locations.map(({item})=>northWidths[item.id]??schoolWidths[item.id]??castelloWidths[item.id]??bayerDoors[item.id]?.[1]??tomasDoors[item.id]?.[1]??pinarDoors[item.id]?.[1]??nordDoors[item.id]?.[1]??plazaDoors[item.id]?.[1]??ribaltaDoors[item.id]?.[1]??lodgings[item.id]?.[1]??({'el-gauchito':10.24,'la-carta-daurada':8.65,'2000':13.74,'il-tartufo':14.2,'acta2':8.9,'bora-bora':15.48,'casablanca':14.35,'nanos':11.2,'4-bis-bistro':4.46,'red-burger':16.06,'casal-jove':16.25,'caravanas-tauro':24,'carpinteria-lopez':13.5,'cooperativa-san-antonio':38.3,'mercadona-av-de-castello':22.6}[item.id])??({mercado:18,hotel:14,motor:13,ocio:14,camping:14,restaurante:11,banco:10,oficina:5.8,estudio:5.4}[item.trade]||8.5))
 const total=widths.reduce((x,y)=>x+y)
 const fill=total*1.35>=len,left=total>len?len/locations.length:0
 let start=0
 const packed=[]
 for(const [i,point] of locations.entries()){
   const w=left||(fill?widths[i]*len/total:widths[i])
   const last=len-widths.slice(i).reduce((x,y)=>x+y)
   // Keep the west end of the service wing clear of the return wall.
   const target=point.item.id==='desierto-de-las-palmas'?2.22:point.anchor*len-w*.5
   const offset=fill?start:clamp(target,start,last)
   start=offset+w
   packed.push([round(offset),round(start)])
 }
 return packed
}

function line(test,p,q,r,step=.48){
 const l=dist(p,q)
 for(let t=0;t<l;t+=step){
   if(test(p[0]+(q[0]-p[0])*t/l,p[1]+(q[1]-p[1])*t/l,r))return false
 }
 return true
}
function reach(way){
 const max=way?.r.road.name==='Carrer de la Pau'?.77:1.63
 return round(Math.min(max,Math.max(0,(way?.front??1.8)-(way?.r.width??0)*.5-.26)))
}
// A projecting canopy across a narrow street can be in the camera frustum
// even when neither the pedestrian nor the storefront touches a building.
function shades(used){
 const awnings=[]
 for(const [e,shops] of used){
   shops.sort((a,b)=>a.anchor-b.anchor)
   for(const [i,[lo,hi]] of cuts(e,shops).entries()){
     const {item,way}=shops[i],style=design(item)
     const projection={caliu:.826,'cristaleria-paolo-paterno':.94,decomadera:1.04,'cris-ela':.91,'els-llauradors':.82,'barbacoa-cafe':1.49,'peluqueria-xaro':.93,'fruteria-tarrega':.77,'meson-doma':1.51,noviembre:1.04,'cafe-rebeca':1.5,'la-corretgera':.97,'casa-juan':1.46,'casa-celia':.68,'minim':1.46,'centre-de-salut':1.48}[item.id]
     const v=Math.min(reach(way),projection??1.58)
     if(v<.54||!projection&&(style.awning==='none'||style.elevation>=0))continue
     const edge=(u,d)=>place(e,u/e.len,d)
     awnings.push({p:[edge(lo,0),edge(hi,0),edge(hi,v),edge(lo,v)]})
   }
 }
 return buildingIndex(awnings)
}
function approach(map,used){
 const covered=shades(used)
 const s=simulation({...map,storefronts:[]})
 // A 75 cm bollard or a seat can block walking but cannot hide the sign.
 const tall=map.street.obstacles.filter(b=>!b.parked&&b.p.some(a=>dist(a,b.p[0])>.8))
 const occupied=buildingIndex([...map.buildings,...stalls,...tall])
 const parking=buildingIndex(map.street.obstacles.filter(b=>b.parked))
 const sticks=map.street.town.fixtures.concat(map.street.castello?.fixtures||[],map.street.evening?.items||[]).filter(o=>o.type==='lamp'||o.type==='tree')
 const posts=buildingIndex(sticks.map(o=>({p:[o.p]})))
 const crowns=buildingIndex(sticks.filter(o=>o.type==='tree').map(o=>({p:[o.p]})))
 // A mapped channel can lie beyond the opposite pavement (Isaac
 // Peral). Keep the viewpoint on dry ground, without blocking bridges.
 const pools=buildingIndex(map.pools.map(p=>({p})))
 const channels=buildingIndex(map.surfaces.filter(([k])=>k==='water').map(([,p])=>({p})))
 const fences=buildingIndex([...map.borders,...map.walls].flatMap(([,points])=>points.slice(1).map((b,i)=>({p:[points[i],b]}))))
 // First person arrivals try the same pavement and the pavement opposite.
 // A long view is preferable to a road lane or a blocked line of sight.
 function onFoot(p,n,width,offset=.28,id,fine=false){
   // Observed obstructions in the game include trees opposite glazing,
   // the uphill return of a wall and the nearest parked vehicles.
   const viewpoint={
     'cris-ela':[1.74,2.1],decomadera:[15.74,-.45],'la-seta-azul':[12.12,0],
     ofelia:[8.42,.01],'hotel-eco-avenida':[10.96,.29],'butterfly-nails':[8.23,.29],
     kinesis:[11.77,0],'cristaleria-benicasim':[11.77,0],'peluqueria-xaro':[11.97,-1],
     'inmuebles-benicasim':[12,0],'barbacoa-cafe':[12,0],'els-llauradors':[8.64,-.38],
     aqua:[13.11,-.84],benivet:[9.19,.28],roger:[6.06,.22],'clam-zapateros':[5.5,.04],
     'cafe-rebeca':[7.37,-2.36],'casa-celia':[8.4,-.6],'motorcasim-albeniz':[10,0],
     'papeleria-aida':[12.08,.12],'oficina-de-correos':[11.92,-.1],
     'villa-angelita':[7.3,-1.13],'casa-del-gallo':[6.97,.3],'pescalamarsala':[6.81,2.25],
     'kilkenny-centro-de-ingles':[8.5,.74],'el-gauchito':[9.4,.9],
     'pizzeria-san-luis':[11.8,-1.62], 'cabanero':[6.12,-.1], '360-on-air':[9.24,.84],
     'kids-us':[14.43,0],'auto-reparaciones-morales-sl':[14.98,-.21],'inter-shopping-benicassim':[7.3,1.66],
     'pinguin-s':[8.66,.25],roots:[12.12,.1],'beep-benicasim':[4.44,.15],'hotel-avenida':[8.1,-.28],amore:[6.14,1.12],nibu:[11.68,1.96],
     '2000':[22.5,.1], 'alemi':[5.25,.84], 'tasca-el-pollo-186':[6.17,-1],
     'columbretes':[14.6,2.1], 'il-tartufo':[19.04,.41], 'acta2':[6.5,-.51],
     'sara-tiendas':[10.46,-1.49], 'orange-costa-sl':[10.44,1.64],
     'bora-bora':[23,3.54], 'supermercado-kon-tiki':[17.95,0],
     'biblioteca-del-mar-heliopolis':[7.56,1.22], 'hotel-canada':[4.59,-.34],
     'el-corb':[13.75,-1.86], 'casa-vicente':[13.45,2.19], 'l-anden':[5.97,1.56],
     'naturaldea':[5.47,.65], 'casablanca':[16.13,-2.47], 'tobiko':[7.3,1.46],
     'fuit-lounge':[6.97,1.65], 'kaotico':[7.61,-2.57], 'piropo':[6.38,.69],
     'select':[10.56,0], 'la-maranya':[6.83,.71],
     'hotel-bosquemar':[4.9,1.6],
     'nanos':[8.22,4.35], 'de-luxe-estilistas':[7.4,5.99], 'muebles-bellido':[9.78,-7.91],
     'cooperativa-san-antonio':[12.65,.17], 'minim':[4.12,1.28], 'centre-de-salut':[8.12,2.7], 'templat':[9.57,-1.53],
     'ruben-abargues':[5.62,2.54], 'elvetia':[6.13,-2.84], 'hotel-la-torre':[7.52,-3.73],
     'lola':[5.97,0], 'ernesto':[5.85,.88],
     koppo:[8.96,1.52],oxyform:[8.27,1.31],carioca:[8.52,.1],
     'el-raconet':[9.65,0], 'como-en-casa':[8.07,0]
   }[id]
   const links=s.net.nearby(p,1)
   const byBays=links.some(e=>parkingStrip(e.r)&&segment(...p,e.from.p,e.to.p).d<13)
   let best
   const aim=Math.max(4.35,width*.65+1.64)
   const origin=[p[0]+n[0]*offset,p[1]+n[1]*offset]
   for(let d=1.68;d<23;d+=fine?.08:.3){
     for(const ratio of [0,.16,-.16,.33,-.33,.53,-.53,.81,-.81,1.12,-1.12,...(fine?[1.59,-1.59,1.88,-1.88]:[])]){
       let score=Math.abs(d-aim)*.63+Math.abs(ratio)*3.3+Math.max(0,aim-d)*.75
       if(viewpoint)score+=Math.hypot(d-viewpoint[0],ratio*d-viewpoint[1])*5.6
       if(best&&score>=best.score)continue
       const q=pair([p[0]+n[0]*d-n[1]*ratio*d,p[1]+n[1]*d+n[0]*ratio*d])
       if(occupied(...q,.41)||pools(...q,.42)||channels(...q,.72)||fences(...q,.41)||posts(...q,.82))continue
       let margin=Infinity
       for(const e of links){
         if(Math.abs(e.from.p[0]-q[0])>27||Math.abs(e.from.p[1]-q[1])>27)continue
         const h=segment(...q,e.from.p,e.to.p)
         const side=(q[0]-h.x)*Math.cos(h.yaw)+(q[1]-h.z)*Math.sin(h.yaw)
         const bay=byBays&&parkingStrip(e.r)?bayWidth(e.r,h.z,side):0
         margin=Math.min(margin,h.d-laneWidth(e.r)*.5-bay)
       }
       if(margin<.39)score+=50+Math.max(0,1-margin)*13
       if(covered(...q,.29))score+=10
       if(d>aim)score+=(Math.hypot(d,d*ratio)-d)*.89
       if(d<3.49)score+=Math.pow(Math.max(0,3.49-d*Math.hypot(1,ratio)),2)*5
       if(best&&score>=best.score||!line(occupied,origin,q,.095))continue
       if(!line(posts,origin,q,.65))score+=7
       if(!line(crowns,origin,q,byBays?1.55:1.18))score+=byBays?7:4
       if(byBays&&!line(parking,origin,q,.4))score+=11
       if(!line(pools,origin,q,.4))score+=8
       // Keep both ends of the lettering visible around projecting corners.
       for(const k of [-1,1]){
         const x=k*Math.min(width*.35,2.25)
         const side=[origin[0]-n[1]*x,origin[1]+n[0]*x]
         if(!line(occupied,side,q,.118))score+=4
       }
       if(!line(fences,origin,q,.08))score+=4
       if(best&&score>=best.score||!s.safe(q,.4))continue
       if(!line(s.blocked,origin,q,.08))score+=1.35
       if(!best||score<best.score)best={score,walk:q,look:+yaw(q,p).toFixed(5),margin}
     }
   }
   if(!fine&&(!best||best.margin<.39||best.score>7||viewpoint))return onFoot(p,n,width,offset,id,true)
   return best
 }
 function park({walk,look},id){
   if((id==='torreon'||id==='hotel-tramontana')&&s.safe(torreWalks[id][0],2))return torreWalks[id][0]
   const options=[]
   for(const e of s.net.nearby(walk,2)){
     if(!e.from.main||!e.to.main)continue
     // The N-340 runs parallel to the park. Stop in front of the
     // ticket windows, on the loop that serves the two car parks.
     if(id==='aquarama'&&e.r.id!==26209638)continue
     // The patio at Bruno is below the CV-147. Arrive on the
     // restaurant's service lane, on the same side of the fence.
     if(id==='bruno'&&e.r.id!==443045712)continue
     if(id==='club-montornes'&&e.r.id!==24271365)continue
     if(id==='masia-rodriguez'&&e.r.id!==24270833)continue
     if(id==='el-refugio'&&e.r.id!==23997153)continue
     if(id==='desierto-de-las-palmas'&&e.r.id!==318128063)continue
     for(const t of [.5,.15,.85]){
       const p=pair(e.from.p.map((v,i)=>v+(e.to.p[i]-v)*t))
       const d=dist(walk,p)
       if(d>=9)options.push({score:Math.abs(d-15)+12*Math.cos(yaw(walk,p)-look),p})
     }
   }
   for(const {p} of options.sort((a,b)=>a.score-b.score)){
     // Avoid blocking the nose-in row in front of the long wall
     // in Mossén Elíes, including when leaving in a borrowed car.
     if(id==='lavamac-benicassim'&&p[1]< -48.6)continue
     // Do not stop across the garage at Querol 34, now clear of parked cars.
     if(id==='kilkenny-centro-de-ingles'&&p[1]<125)continue
     // Leave space to swing out of all six bays when arriving at the 7.
     if(id==='33studio'&&p[0]> -884&&p[0]< -826&&p[1]>359)continue
     if(!s.safe(p,2))continue
     const snap=s.net.snap(p,true,true)
     if(snap.d<.015&&line(s.blocked,move(p,snap.yaw,-1.68),move(p,snap.yaw,1.68),1.04))return p
   }
   return pair(s.net.snap(walk,true,true).p)
 }
 return {onFoot,park}
}

// Test full chair footprints, not just the centre of the table. Reject
// placements in doorways, across a walking arrival, in a pool or against
// the travelling lane. Installation is independent of render distance.
function furnish(map,rows,g){
 const occupied=buildingIndex([...map.buildings,...stalls,...map.street.obstacles,
   ...map.pools.map(p=>({p})),...rows.map(r=>({p:[r.walk]}))])
 const height=map.street.height,used=[]
 function open(q,y){
   if(Math.abs(height(...q)-y)>.107||occupied(...q,.29))return false
   if(inTerrers(...q)){
     const [t,d]=localPoint(map.street.terrers.at,...q)
     if(Math.min(Math.abs(d-inlandWalk(t)),Math.abs(d-map.street.terrers.footway(t)))<.96)return false
   }
   for(const e of g.roads.at(q))if(!e.road.walk&&segment(...q,e.a,e.b).d<e.width/2+.92)return false
   return !used.some(other=>dist(other,q)<1.07)
 }
 for(const row of rows){
   if(row.note||bayerDoors[row.id]||tomasDoors[row.id]||pinarDoors[row.id]||nordDoors[row.id]||ribaltaDoors[row.id]||lodgings[row.id]||arcadeDoors.has(row.id)||['cosa-mia','chino-hung','nibu','degusto','boca-pez','2000','il-tartufo','columbretes','bora-bora','telepizza','kaotico','acapulco','fuit-lounge','el-tinglao-pub','blau','ay-carino','casablanca','casa-vicente','el-corb','santa-pola','la-cabana','la-terracita','vivis','ochentaynueve','solet','siomara','santa-rita','cafeteria-piscina','mara-brasa','istanbul'].includes(row.id)||row.memory||!row.wall||!['cafe','bar','helados','vino','pizza','restaurante','panaderia'].includes(row.trade))continue
   const thing=design(row)
   if(row.wall[5]<1.31)continue
   if(thing.elevation>=0&&!['nou-casino','nieves','koppo','kofu','el-raconet','el-mercado','cafe-rebeca','meson-doma','la-corretgera','barbacoa-cafe'].includes(row.id)&&!shoreShops.includes(row.id)&&!townShops.includes(row.id)&&!avenueShops.includes(row.id))continue
   const width=row.wall[4]-row.wall[3],count=Math.floor(width/3.5)
   // The Amore terrace is on the narrow, steeper side of the avenue.
   const left=row.id==='amore'?2.17:width/2-1.11,y=height(...row.p)
   // The short Koppo frontage uses the continuation past the shutter.
   // At the mesón a separate strip leaves a passage along the wall.
   const seats={'nou-casino':[-3.14,-1.03,1.08,3.19],'barbacoa-cafe':[-1.28,1.28],'cafe-rebeca':[-2.63,-.52,1.58],'meson-doma':[-4.62,-2.53,2.38,4.52],
     'la-corretgera':[-4.14,-2.03,1.98,4.08],koppo:[.04,2.14,4.24],kofu:[-3.18,-.68,1.49,3.66],
     'el-raconet':[-4.74,-2.62,-.5,1.62,3.74]}[row.id]??[]
   if(!seats.length&&count>0)for(let u=left;u>=1.88;u-=2.02)seats.push(round(-u),round(u))
   for(const t of seats){
     // Keep the outside of the tight turn from Les Oliveres into Bad
     // Salzdetfurth clear for long vehicles, including the Serra.
     if(row.id==='nou-cafe'&&t>3)continue
     const [a,b,c,d]=tablePoints(map,row,t)
     const mid=(p,q)=>pair([(p[0]+q[0])/2,(p[1]+q[1])/2])
     const centre=mid(a,c)
     // On sloping streets, match each terrace deck to the height at its
     // own centre and check the grade across its entire footprint.
     const floor=steppedSeats(row.id)?height(...centre):y
     if(![a,b,c,d,mid(a,b),mid(c,d),centre].every(q=>open(q,floor)))continue
     if(rows.some(r=>dist(r.walk,centre)<2.06||dist(r.point,centre)<3.15))continue
     used.push(centre)
     ;(row.tables??=[]).push(t)
   }
 }
}

// Recessed buildings need a paved way across the garden. Stop the
// paving at the first public pavement, wall or pool. A second short,
// wider rectangle carries the threshold even if the entry path bends.
function porches(map,rows,g){
 const pool=buildingIndex(map.pools.map(p=>({p})))
 for(const row of rows){
   const {p,wall,trade}=row
   if(row.note||bayerDoors[row.id]||tomasDoors[row.id]||pinarDoors[row.id]||nordDoors[row.id]||plazaDoors[row.id]||ribaltaDoors[row.id]||lodgings[row.id]||arcadeDoors.has(row.id)||['cosa-mia','boca-pez','bora-bora','2000','il-tartufo','orange-costa-sl','pizzeria-san-luis','merca-benisol','belumar','villalmar','la-tendeta-de-alejandra','mundo-mascota','santa-pola','clinica-miguel-gimeno','maros-estilistas','vivis','camping-gran-avenida','camping-tauro','la-cabana','la-terracita','ochentaynueve','solet','siomara','puente-de-hierro','santa-rita','montecasim-i','montecasim-ii','repsol','cafeteria-piscina','piscina-municipal','pabellon-municipal','lavamac-benicassim','mara-brasa','centro-educativo-mediterraneo','snap','clinica-urko-tarrega','carmelitano','ujibike','mitacci','enredados','33studio','tintoreria-les-torres','aigua-sens','kristal-bolera','benikarts','buddha-benicassim','aquarama','bruno','desierto-de-las-palmas','el-refugio','club-montornes'].includes(row.id)||!wall||inTown(...p)||wall[0]>=map.buildings.length||wall[5]<1.32)continue
   const [bi,i,k,lo,hi]=wall,ring=map.buildings[bi].p
   const a=yaw(ring[i],ring[(i+1)%ring.length])+k*Math.PI/2
   const roads=g.roads.at(p),w=hi-lo-.1
   const room=(d,r)=>{
     const q=move(p,a,d,r)
     if(pool(...q,.38)||g.solid(...q,.08))return false
     for(const e of roads)if(segment(...q,e.a,e.b).d<e.width*.5+(e.road.walk?.34:.95))return false
     return true
   }
   const lodge=['hotel','camping','restaurante','clinica','mercado','motor'].includes(trade)
   const pavement=(width,max)=>{
     let d=.31
     for(;d<max;d+=.29){
       const n=Math.ceil(width/.89)
       let open=true
       for(let j=0;j<=n;j++)if(!room(d,width*(j/n-.5))){open=false;break}
       if(!open)break
     }
     return round(d-.26)
   }
   const apron=pavement(w,lodge?3.74:2.2)
   const path=pavement(Math.min(w,2.13),lodge?17:8.1)
   if(Math.max(apron,path)>2.13)row.court=[apron,path]
 }
}

export function shopWalks(map,items){
 map=shopMap(map)
 const g=ground(map,items)
 const {used,unplaced}=assign(g,items.filter(t=>!(t.id in terraceSigns)&&!stalls.some(b=>b.id===t.id)))
 for(const [j,b] of stalls.entries()){
   const [a,end]=b.p,len=dist(a,end)
   const e={a,b:end,len,bi:map.buildings.length+j,i:0,side:1,nx:(a[1]-end[1])/len,nz:(end[0]-a[0])/len}
   used.set(e,[{item:items.find(t=>t.id===b.id),anchor:.5}])
 }
 const {onFoot,park}=approach(map,used)
 const rows=[],surveyed=[]
 for(const [id,{p,walk}] of Object.entries(terraceSigns)){
   const {name,sign,trade,address}=items.find(t=>t.id===id)
   const look=+yaw(walk,p).toFixed(5),point=park({walk,look})
   rows.push({id,name,sign,trade,address,p,point,walk,look})
 }
 for(const [e,shops] of used){
   const cut=cuts(e,shops)
   for(const [i,shop] of shops.entries()){
     const {item,way}=shop
     const [lo,hi]=cut[i],p=pair(place(e,(lo+hi)/2/e.len))
     // The low retaining walls of the promenade sit below eye level.
     const counter=item.id==='jimena'||item.id==='kiosco-pizarro-playa'
     // The sign at 162 faces the road from the front of the raised
     // terrace. The line of sight starts clear of its long planter.
     const reachSign=item.id==='2000'?9.57:counter?1.32:.28
     const fixed=yardWalks[item.id]?offset(desert,...yardWalks[item.id]).slice(0,2):
       item.id==='club-montornes'?[-3249.308,3203.349]:
       item.id==='masia-rodriguez'?[-2931.883,3072.997]:
       item.id==='desierto-de-las-palmas'?[-4455.122,522.667]:
       item.id==='bruno'?[-4374.631,1611.975]:
       item.id==='el-refugio'?[-2555.097,3021.622]:
       item.id==='aquarama'?[-1092.153,1122.645]:
       item.id==='buddha-benicassim'?[-1065.661,1014.467]:
       item.id==='benikarts'?[-1229.163,833.974]:
       item.id==='kristal-bolera'?[-818.413,899.132]:
       item.id==='el-barko'?[-803.12,892.136]:
       item.id==='motorcasim-s-l'?offset(peral,60.87,3.73).slice(0,2):
       item.id==='carmelitano'?[-1107.27,417.23]:
       item.id==='cosa-mia'?[-112.84,183.2]:
       // Bordes de D1 con aparcamiento. Conservar el encuadre en el
       // arcén frente al taller y en el hueco del cordón de Gual.
       item.id==='auto-reparaciones-morales-sl'?[-1052.53,712.55]:
       item.id==='b-travel'?[-1040.82,402.94]:
       item.id==='snap'?[-1054.91,403.39]:
       item.id==='clinica-urko-tarrega'?[-1060.63,403.58]:
       item.id==='mara-brasa'?[-996.35,417.06]:
       item.id==='ochentaynueve'?[-797.6,-606.63]:
       item.id==='piscina-municipal'?[-649.31,-76.23]:
       item.id==='cafeteria-piscina'?[-648.12,-76.85]:
       item.id==='solet'?[-876.23,-351]:
       item.id==='aluminios-torguel'?[-909.83,-573.3]:
       item.id==='automecanica-jj'?[-1377.08,390.67]:
       item.id==='origen'?[-1181.32,138.55]:
       item.id==='merca-benisol'?offset(eurosol.market,4.846,1.117).slice(0,2):
       item.id==='villalmar'?offset(eurosol.villalmar,-1.67,8.52).slice(0,2):
       item.id==='belumar'?offset(eurosol.belumar,-1.34,.3).slice(0,2):
       item.id==='boca-pez'?offset(eurosol.bocaPez,-5.8,-.52).slice(0,2):salinesWalks[item.id]??arcadeDoors.get(item.id)??approachBayer(item.id)??approachTomas(item.id)??approachPinar(item.id)??approachNord(item.id)??approachPlaza(item.id)??approachRibalta(item.id)??approachHotel(item.id)
     const view=fixed?{walk:pair(fixed),look:yaw(fixed,p),score:0,margin:1}:onFoot(p,[e.nx,e.nz],hi-lo,reachSign,item.id)
     if(!view){unplaced.push(item);continue}
     const {walk}=view
     const focus=item.id==='aquarama'?[-1078,1120.24]:p
     const look=+yaw(walk,focus).toFixed(5)
     const point=park(view,item.id)
     const side=e.side
     const wall=[e.bi,e.i,side,lo,hi,reach(way)]
     const {id,name,trade,sign,alias,memory,note}=item
     const address=item.address||way?.r.road.name||'Benicàssim'
     rows.push({id,name,sign,alias,trade,address,wall,p,point,walk,look,memory,note})
     surveyed.push({id,score:round(view.score),margin:round(view.margin),d:round(dist(p,item.p)),width:round(hi-lo),street:way?.r.road.name,p,walk,point,old:!!e.old})
   }
 }
 furnish(map,rows,g)
 porches(map,rows,g)
 const missing=connections(map,rows,simulation({...map,storefronts:rows}).net)
 if(missing.length)throw Error('Sin ruta desde la calle hasta '+missing.join(', '))
 return {rows,unplaced,surveyed}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const map=JSON.parse(readFileSync('data/benicassim.json'))
 const items=JSON.parse(readFileSync('data/comercio.json'))
 map.street=survey(map)
 const {rows,unplaced,surveyed}=shopWalks(map,items)
 if(unplaced.length)throw Error('Sin fachada o acceso seguro para '+unplaced.map(o=>o.id).join(', '))
 writeFileSync('COMERCIOS.md',guide(items,rows))
 writeFileSync('data/locales.json','[\n'+rows.map(v=>'  '+JSON.stringify(v)).join(',\n')+'\n]\n')
 console.log(rows.length,'locales ·',surveyed.length,'escaparates ·',rows.flatMap(r=>r.tables||[]).length,'mesas')
}
