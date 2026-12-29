import {cercaDesnivel} from './viario/d1/rasante.js'
import {cercaPaso} from './viario/d8/rasante.js'
import {cercaMontornes} from './viario/h2/rasante.js'
import {sueloN340,matorral} from './viario/n340/terreno.js'
import {enPlataforma as enAutopista} from './viario/ap7/nivel.js'
import {aLaAcera,enCalzada} from './viario/arrimo.js'
import {enSenda} from './parcelasH/sueltas/sendas.js'
import {enSolera} from './parcelasE/norte/pasajes.js'
import {cercaPretil} from './viario/c9/rasante.js'
import {cercaTalud} from './viario/c8/terraplen.js'
import {lotPlan,keepLine} from './parcelasA/parcelas.js'
import {lotColours} from './parcelasA/suelo.js'
import {cierres} from './parcelasA/exterior.js'
import {besideWalls} from './costuras/copas.js'
import {landscape,terrainBed,smoothSlope} from './terrain.js'
import {labra} from './suelo.js'
import {numberTiles} from './enamel.js'
import {limestone} from './limestone.js'
import {brickwork} from './brickwork.js'
import {fenceDetails} from './fenceDetails.js'
import {setbackView} from './setbackView.js'
import {patioView} from './patioView.js'
import {gardenView} from './gardenView.js'
import {storefrontView} from './shopPaths.js'
import {woodland,species} from './forest.js'
import {piscinas} from './laderas/piscinas.js'
import {laderas} from './laderas/plan.js'
import {bancal,senda} from './laderas/vista.js'
import {escaleras,escalera} from './calleviva/escaleras.js'
import {juegos} from './juegos.js'
import {dibujaJuego,pergola,goma} from './juegosView.js'
import {arboles,farolas,bancos,gomas,pergolas,palmeras,enParque} from './parques.js'
import {luces,aplique,mallaDeLuces} from './calleviva/noche.js'
import {arbolado,matasSueltas} from './flora/arbolado.js'
import {campo,orla,conMatorral} from './campo/campo.js'
import {puentesVia,parreta,pilasVia} from './campo/puenteVia.js'
import {libraNacional,barrancoVisto,enTrinchera,corta} from './viario/n340/via.js'
import {cotaCarril,enTerraplen,cauceLibre,cercaTren} from './campo/via/nivel.js'
import {pieles,piel,veteado} from './campo/roca.js'
import {curvas,panelCurva} from './campo/curvas.js'
import {rocas as cortes,piezas} from './campo/cunetas.js'
import {canar,enCanar} from './campo/canar.js'
import {penya,bordillo,alcorque} from './campo/cunetasView.js'
import {alcorques} from './flora/plantado/parque.js'
import {weatheredStone} from './materials.js'
import {urbanizacion} from './calleviva/tipos.js'
import {bocas,boca,enTunel} from './campo/tunel.js'
import {rocas,roca} from './campo/bordes.js'
import {arbolesFuera,palmerasTorre,cespedesTorre} from './singulares/arbolado.js'
import {relleno} from './singulares/vista.js'
import {rotondaSur} from './campo/canas.js'
import {dibujaRotondaSur} from './campo/canasVista.js'
import {pont} from './singulares/pontFerro.js'
import {dibujaPont} from './singulares/pontFerroVista.js'
import {bloques} from './costa/roca.js'
import {poolGeometry,poolFinish,poolIndex} from './pools.js'
import {desertSigns} from './visits.js'
import * as T from 'three'
import {Batch,box,seto,tube,ball,Surface} from './art.js'
import {dist,random,collides,segment,buildingIndex} from './geo.js'
import {SIZE} from './stream.js'
import {protectedLand,detailed} from './landReservations.js'
import {furnishWater} from './solarium.js'
import {paintCourt} from './outdoorFloors.js'
import {privatePools} from './privatePools.js'
import {lotMarkings,oldFence} from './rocCourts.js'
import {painterGates} from './painterGates.js'
import {paintDrive,steppedGarden} from './painterGarden.js'
import {rocFront} from './rocGardens.js'
import {partyWalls} from './partyWalls.js'
import {gardenDivider} from './dividerView.js'
import {velo} from './niebla.js'
export const green={verge:'#bfae8a',airstrip:'#aeac72',lawn:'#83974f',patio:'#c9b392',wood:'#557246',forest:'#5a754b',orchard:'#819052',grass:'#91ad63',grassland:'#9ca467',garden:'#94a95c',farmland:'#bdac76',scrub:'#8b945d',park:'#84a263',pitch:'#619879',playground:'#bd936f',water:'#549caa',bare_rock:'#9e8d77',scree:'#a99e8d',wetland:'#819f88',construction:'#bb926e',allotments:'#a39d60',dog_park:'#91a363'}
const dry=['#b6ac8a','#b8ae8a','#b5a988','#b9ac86']
// The survey marks the whole seasonal channel as water. Keep its exact
// polygon, including the upstream section, in the dry summer palette.
export function landColour(k,p){
 if(k!=='water')return green[k]
 if(p.some(([x,z])=>x===-803.4&&z===355.5))return '#d5c9b0'
 if(p.some(([x,z])=>x===-1386.7&&z===455))return '#c7ac8e'
 // De Romerets a la playa, en la ortofoto: tierra y matas, sin agua.
 if(p.some(([x,z])=>x===-741.6&&z===142.1))return '#c7ac8e'
 return green[k]
}
function terrainFog(shader){
 const encima=velo(shader)
 shader.fragmentShader=shader.fragmentShader.replace('#include <fog_fragment>',`
   float haze=1.-exp(-.00065*max(vFogDepth-42.,0.));
   vec3 hillTint=fogColor*vec3(.73,.84,.93);
   gl_FragColor.rgb=mix(gl_FragColor.rgb,hillTint,haze);${encima}
 `)
}
export function region(map,height,solid,edge,props,soil,sea,poolAt=poolIndex(map),crowns=[],scene,small=false){
 const trees=woodland(terrainFog,props)
 const {town,castello,eurosol,pinar,rail,gardens,patios,setbacks,viario}=map.street||map.inland||{}
 const manual=protectedLand(map)
 const {floor,edges}=privatePools(map)
 const lots=lotPlan(map),reserve=buildingIndex(lots.reserved)
 const painters=painterGates(map),painted=buildingIndex(painters.obstacles)
 const walls=partyWalls(map),wallAt=buildingIndex(walls.obstacles)
 const deckAt=buildingIndex([...edges.values()].filter(q=>q.outer).map(q=>({p:q.outer})))
 const paths=buildingIndex(walls.frames.flatMap(t=>t.walk.slice(1).map((p,j)=>({p:[t.walk[j],p]}))))
 const enPlataforma=(x,z,m)=>enAutopista(x,z,m)||enTrinchera(x,z,m)||enTerraplen(x,z,m)
 const parking=map.roads.find(r=>r.id===25913241)?.p
 const cells=new Map()
 function get(i,j){
  const k=i*10000+j
  if(!cells.has(k))cells.set(k,{zones:[],lines:[],features:[],roads:[],rivers:[],pools:[],crowns:[],plots:[],walls:[],footings:[],entrances:[],paths:[],drives:[],lots:[],beds:[],bancales:[],sendas:[],escaleras:[],luces:[],juegos:[],gomas:[],pergolas:[],palmeras:[],arboles:[],bancos:[],orla:[],bocas:[],rocas:[],pieles:[],curvas:[],vias:false,pont:false,canas:false,cespedes:[],cortes:[],bordillos:[],alcorques:[]})
  return cells.get(k)
 }
 const at=(x,z)=>get(Math.floor(x/SIZE),Math.floor(z/SIZE))
 function cover(p,padding,callback){
  const xs=p.map(a=>a[0]),zs=p.map(a=>a[1])
  const x1=Math.min(...xs),x2=Math.max(...xs),z1=Math.min(...zs),z2=Math.max(...zs)
  for(let i=Math.max(-36,Math.floor((x1-padding)/SIZE));i<=Math.min(17,Math.floor((x2+padding)/SIZE));i++)
  for(let j=Math.max(-24,Math.floor((z1-padding)/SIZE));j<=Math.min(45,Math.floor((z2+padding)/SIZE));j++)callback(get(i,j),x1,x2,z1,z2)
 }
 for(const [k,p]of [...(map.surfaces||[]),...(map.yards||[]),...(rail?.fields||[]),...(patios?.fields||[]),...(setbacks?.fields||[]),...(town?.kart?.fields||[]),...(town?.sala?.fields||[]),...(town?.parque?.fields||[]),...(town?.montornes?.fields||[]),...(town?.miradores?.fields||[])])if(green[k]&&!(k==='playground'&&castello?.reserved(...p[0])))cover(p,3,(cell,x1,x2,z1,z2)=>cell.zones.push({p,k:p===town?.kart?.yard?'lawn':k,x1,x2,z1,z2,area:(x2-x1)*(z2-z1)+(/lawn|patio/.test(k)?1e10:0)}))
 for(const cell of cells.values())cell.zones.sort((a,b)=>a.area-b.area)
 for(const r of map.roads)for(let i=1;i<r.p.length;i++){
  const a=r.p[i-1],b=r.p[i],w=r.w/2
  cover([a,b],w+9,cell=>{cell.roads.push([a,b,w]);if(conMatorral.has(r.id))cell.orla.push([a,b,w])})
 }
 // Las vallas de las fincas se acaban al pie del terraplén del tren.
 const alPie=(k,x,z)=>k==='fence'&&cercaTren(x,z)&&height.natural&&height(x,z)-height.natural(x,z)>.7
 for(const [k,p]of [...(map.walls||[]),...(map.tracks||[]),...(map.borders||[])])for(let i=1;i<p.length;i++){
  if(k==='river'){
    // A seasonal channel follows the actual facets, even where it crosses
    // a steep hairpin. Include the same overlap as other terrain markings.
    const a=p[i-1],b=p[i]
    for(const t of barrancoVisto(a,b).flatMap(([p,q])=>cauceLibre(...p)&&cauceLibre(...q)&&cauceLibre((p[0]+q[0])/2,(p[1]+q[1])/2)?[[p,q]]:corta(p,q,(x,z)=>!cauceLibre(x,z))))cover(t,5,cell=>cell.rivers.push(t))
    continue
  }
  for(const [a,b] of keepLine(lots.cut,p,i-1)){
    const n=Math.ceil(dist(a,b)/7)
    const point=j=>a.map((v,k)=>v+(b[k]-v)*j/n)
    // Lo que queda de un seto entre dos cierres medidos, si no llega a 1,2 m ni
    // toca otro tramo que llegue, es solo murete.
    const sigue=(q,j)=>j>0&&j<p.length&&keepLine(lots.cut,p,j-1).some(t=>dist(...t)>=1.2&&t.some(v=>dist(v,q)<.05))
    const resto=dist(a,b)<1.2&&!sigue(a,i-1)&&!sigue(b,i+1)
    for(let j=0;j<n;j++)if(!alPie(k,...point(j))&&!alPie(k,...point(j+1)))at(...point(j+.5)).lines.push([k,point(j),point(j+1),resto])
  }
 }
 if(walls.lot){
   const t=walls.lot
   at(...t.point(48,6.12)).oldFence=t
   cover(t.bounds,3,cell=>cell.lot=t)
   for(const crown of t.trees)at(...crown).crowns.push(crown)
 }
 for(const t of lots.rows){
   at(...t.point(t.length/2)).lots.push(t)
   // Soil is rasterised independently for each cell. The centre of
   // the fence and the bed behind it need not fall in the same one.
   if(t.beds)cover(t.beds.flatMap(([, ...p])=>p.map(([u,d])=>t.point(u,d))),3,cell=>cell.beds.push(t))
 }
 for(const row of painters.rows){
   at(...row.anchor).entrances.push(row)
   cover(row.drive,3,cell=>cell.drives.push(row))
   for(const part of row.parts)cover(part.p,2,cell=>cell.footings.push(part))
 }
 for(const row of walls.frames){
   at(...row.walk[0]).entrances.push(row)
   cover(row.walk,3,cell=>cell.paths.push(row.walk))
 }
 for(const wall of walls.runs){
   const {point,length}=wall,n=wall.pieces,step=length/n
   for(let i=0;i<n;i++)at(...point((i+.5)*step)).walls.push([wall,i,n,step])
   cover(wall.p,3,cell=>cell.footings.push(wall))
 }
 for(const q of patios?.plots||[])at(q.x,q.z).plots.push(q)
 for(const q of setbacks?.plots||[])at(q.x,q.z).plots.push(q)
 for(const q of gardens?.plots||[])at(q.x,q.z).plots.push(q)
 for(const q of crowns)at(...q).crowns.push(q)
 for(const [k,p]of map.features||[])at(...p).features.push([k,p])
 for(const t of laderas(map).muros)at(...t.medio).bancales.push(t)
 for(const t of laderas(map).sendas)at(...t.medio).sendas.push(t)
 for(const t of escaleras(map))at(t.x,t.z).escaleras.push(t)
 for(const t of luces(map))at(t.x,t.z).luces.push(t)
 for(const t of juegos)at(t.x,t.z).juegos.push(t)
 for(const t of [...arboles,...arbolesFuera])at(t.x,t.z).arboles.push(t)
 const piedraViva=weatheredStone(soil,0)
 for(const t of cortes())at(t.x,t.z).cortes.push(t)
 for(const t of piezas())at(t.x,t.z).bordillos.push(t)
 for(const t of alcorques)at(t[0],t[1]).alcorques.push(t)
 for(const p of farolas)at(...p).features.push(['street_lamp',p])
 for(const p of bancos)at(...p).bancos.push(p)
 const enPuente=puentesVia(map,height),carril=(x,z)=>cotaCarril(x,z)??height(x,z)
 for(const t of gomas)at(...t[1][0]).gomas.push(t)
 for(const p of pergolas)at(...p).pergolas.push(p)
 for(const p of bocas)at(p.x,p.z).bocas.push(p)
 for(const p of rocas)at(p.x,p.z).rocas.push(p)
 for(const p of pieles)at(p.x,p.z).pieles.push(p)
 for(const p of curvas(height.corridor))at(p.x,p.z).curvas.push(p)
 at(...parreta).vias=true
 const formasRoca=bloques(soil)
 at(pont.x,pont.z).pont=true;at(rotondaSur.x,rotondaSur.z).canas=true
 for(const p of [...palmeras,...palmerasTorre])at(...p).palmeras.push(p)
 for(const {p} of cespedesTorre)at(...p[0]).cespedes.push(p)
 for(const p of piscinas(map).aros)if(p!==town?.parque?.lanes)at(...p[0]).pools.push(p)
 // De una vez, o con build.pasos() por trozos de menos de un par de milisegundos.
 const build=(...a)=>{const p=pasos(...a);let r;do r=p.next();while(!r.done);return r.value}
 build.pasos=pasos
 return build
 function* pasos(root,cx,cz){
  const cell=at(cx,cz),rng=random((cx*151+cz*12327)>>>0),b=new Batch(root,1e8)
  const ground=new Surface(),forest=trees(root),taludes=[]
  ground.luces=[]
  const shrubs=random((cx*707+cz*1147+71)>>>0)
  const foliage=new Batch(root,90)
  let ornaments=0
  const canopy=[],medidos=arbolado(cx,cz,small),tierra=medidos?null:campo(cx,cz,small),canas=canar(cx,cz,small)
  function kindAt(x,z){
   return cell.zones.find(q=>q.x1<=x&&q.x2>=x&&q.z1<=z&&q.z2>=z&&collides(q.p,x,z,0))?.k
  }
  const roadAt=(x,z,margin)=>cell.roads.some(([a,b,w])=>segment(x,z,a,b).d<w+margin)
  // El ancho nominal no cuenta el aparcamiento: junto a una vía se mira la medida.
  const enAsfalto=(x,z)=>!!viario&&roadAt(x,z,6)&&enCalzada(viario,x,z)
  // Lo que crece junto a la vía no entra en el balasto.
  const vias=tierra?cell.lines.filter(l=>l[0]==='rail'):[]
  const enVia=(x,z,r)=>vias.some(([,a,b])=>segment(x,z,a,b).d<3.4+r)
  const esCampo=(x,z)=>{const k=kindAt(x,z);return !k||/^(forest|wood|scrub|orchard|farmland|grass|grassland|construction|allotments|bare_rock|scree|verge)$/.test(k)}
  const grid=new Map()
  const pt=(x,z)=>{
    const key=x*100000+z
    let p=grid.get(key)
    if(!p){
      x=Math.min(x,edge(z)-21)
      p=[x,(height.lecho??height)(x,z)-.23,z]
      grid.set(key,p)
    }
    return p
  }
  function tree(x,z,h,k,dada){
   if(medidos||tierra&&!dada&&tierra.tipo(x,z)!=='.')return
   if(enPlataforma(x,z,3)||enSenda(x,z)||enSolera(x,z)||gardens?.reserved(x,z,.531)||setbacks?.reserved(x,z,.531)||manual(x,z)||storefrontView(x,z,1.22)||desertSigns(x,z)||parking&&x< -4632&&x> -4672&&collides(parking,x,z,1.3))return
   const rural=k==='forest'||k==='wood'
   const kind=dada?dada.kind:k==='scrub'?'scrub':k==='orchard'?'orchard':
    rng()<(rural?.81:.47)?'pine':rng()<.49?'orchard':'cypress'
   const type=species[kind]
   let width=dada?dada.width:.83+rng()*.18
   // En los parques medidos solo van los árboles de la ortofoto.
   if(cell.arboles.length&&enParque(x,z))return
   // Keep the entire crown outside a facade. Low foliage also needs to
   // clear the running surface. Narrow the canopy in a confined garden.
   const clear=()=>{
     const r=type.radius*width*h
     return !solid(x,z,r+.12)&&!roadAt(x,z,Math.max(.34,r))&&!(dada&&enVia(x,z,r))&&
       !cell.rivers.some(([a,b])=>segment(x,z,a,b).d<1.6)&&
      (!height.corridor||height.corridor.distance(x,z)>r+2.55)
   }
   if(reserve(x,z,.36)||poolAt(x,z,.56)||deckAt(x,z,.43)||wallAt(x,z,.48)||painted(x,z,1.128)||paths(x,z,.997)||enAsfalto(x,z))return
   if(!clear()){
     width*=.71
     if(!clear())return
   }
   if(cell.crowns.length&&h>2.8)canopy.push([x,z,h])
   forest.add(x,terrainBed(x,z,pt,height.corridor)-.047,z,h,kind,width)
   return true
  }
  for(let z=cz;z<cz+SIZE;z+=6){
   yield
   const right=Math.min(cx+SIZE,Math.max(edge(z),edge(z+6))-21)
   for(let x=cx;x<right;x+=6){
    const u=x+3,v=z+3,alt=height(u,v),k=kindAt(u,v)||(alt>127&&u<-1760?(Math.sin(u*.023)+Math.cos(v*.024)+Math.sin((u+v)*.039)>-.49?'forest':'scrub'):null)
    let color=green[k]||(height(u,v)>105?'#869061':dry[Math.floor(rng()*4)])
    if(cell.zones.length||alt>105)color=alt>105?medidos?'#94896a':'#788351':'#b8ac88'
    else if(medidos&&!green[k]&&alt>19)color='#a99c7b'
    // Bisect shared edges by their midpoint, including at a sector boundary.
    const corridor=height.corridor
    if(sueloN340(ground,x,z,color,height)){
      // Terreno ajustado a los taludes y muros del enlace de Heliòpolis.
      taludes.push([x,z])
    }else if(corridor&&corridor.distance(u,v)<14||cercaTalud(u,v,6.3)||cercaPretil(u,v,6.3)||cercaDesnivel(u,v,6.3)||cercaPaso(u,v,6.3)||cercaMontornes(u,v)){
      const center=pt(u,v)
      const corners=[[x,z],[x,z+6],[x+6,z+6],[x+6,z]]
      for(let j=0;j<4;j++){
        const a=corners[j],c=corners[(j+1)%4]
        const mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2
        if(corridor&&corridor.distance(mx,mz)<11||cercaTalud(mx,mz,3.3)||cercaPretil(mx,mz,3.3)||cercaDesnivel(mx,mz,3.3)||cercaPaso(mx,mz,3.3)||cercaMontornes(mx,mz)){
          const mid=pt(mx,mz)
          ground.tri(center,pt(...a),mid,color)
          ground.tri(center,mid,pt(...c),color)
        }else ground.tri(center,pt(...a),pt(...c),color)
      }
    }else if(setbacks?.land?.near(u,v)){
      setbacks.land.cut(ground,pt(x,z),pt(x,z+6),pt(x+6,z+6),pt(x+6,z),color)
    }else if(eurosol?.land.near(u,v)){
      eurosol.land.cut(ground,pt(x,z),pt(x,z+6),pt(x+6,z+6),pt(x+6,z),color)
    }else ground.quad(pt(x,z),pt(x,z+6),pt(x+6,z+6),pt(x+6,z),color)
    if(manual(u,v)||desertSigns(u,v)||u>edge(v)-27)continue
    if(!k){
     if(ornaments<21&&rng()<.066&&(alt>19||u< -280||v>1750)&&solid(u,v,13)){
      tree(u,v,3.8+rng()*2.2,'garden')
      ornaments++
     }
     continue
    }
    const wild=k==='forest'||k==='wood'||k==='scrub'
    const roadside=wild&&corridor&&corridor.distance(u,v)<21
    if(roadside&&shrubs()<.71){
      const size=.47+shrubs()*.85
      for(let j=0;j<3;j++)tree(u+shrubs()*4-2,v+shrubs()*4-2,size*(.67+.55*shrubs()),'scrub')
    }
    const density={lawn:.14,patio:.05,forest:.28,wood:.45,orchard:.56,garden:.11,park:.22,scrub:.235,grass:.023}[k]
    if(!density||rng()>density)continue
    const tx=u+(k==='orchard'?0:rng()*4-2),tz=v+(k==='orchard'?0:rng()*4-2)
    if(k==='lawn'||k==='patio'){
     if(ornaments<26){
      tree(tx,tz,3.78+rng()*2.6,k)
      ornaments++
     }
     continue
    }
    if(wild){
     const angle=tx*2.15+tz*3.4
     const ox=tx+Math.cos(angle)*2.1,oz=tz+Math.sin(angle)*2.1
     tree(ox,oz,1.15+.56*Math.sin(ox*5),'scrub')
    }
    tree(tx,tz,k==='orchard'?3.76:k==='scrub'?1.5+rng():4.5+rng()*4.6,k)
   }
  }
  let vuelta=0
  for(const [k,a,d,resto] of cell.lines.flatMap(libraNacional)){
   if(++vuelta%25===0)yield
   const w=dist(a,d)
   if(w<.1)continue
   const x=(a[0]+d[0])*.5,z=(a[1]+d[1])*.5,angle=-Math.atan2(d[1]-a[1],d[0]-a[0])
   if(k==='rail'&&enTunel(x,z))continue
   const alto=k==='rail'&&enPuente(x,z),tablero=alto!==false&&alto!==undefined,cota=tablero?enPuente:k==='rail'?carril:height
   const y=cota(x,z),grade=Math.atan2(cota(...d)-cota(...a),w),len=w/Math.cos(grade)
   const bar=(c,h,v,t,offset=0,forma=box)=>b.add(forma,c,x+Math.sin(angle)*offset,y+h,z+Math.cos(angle)*offset,len+.026,v,t,angle,0,grade)
   if(k==='rail'){
    bar('#756e6b',-.05,.17,3.8)
    if(tablero){bar('#b5b0a4',-.3,.34,5.1);for(const s of [-1.9,-.65,.65,1.9])bar('#a29d92',-.8,.7,.5,s);for(const s of [-1,1])bar('#c0bbae',.05,.4,.22,s*2.44)}
    for(const s of [-1,1])bar('#b5b4ac',.07,.15,.12,s*.73)
   }else if(!manual(x,z)&&!roadAt(x,z,-.75)){
    if((k==='gardenEdge'||k==='patioEdge'||k==='hedge')&&
       (painted(x,z,1.88)||gardens?.reserved(x,z,2.44)||setbacks?.reserved(x,z,2.44)||storefrontView(x,z,.22)||storefrontView(...a,.25)||storefrontView(...d,.25)))continue
    // En cuesta, el suelo dibujado puede quedar por debajo de la cota: el pie del muro baja hasta él.
    const hueco=Math.max(...[a,[x,z],d].map(p=>height(...p)-terrainBed(...p,pt,height.corridor)))-.17,hunde=hueco>0?Math.min(hueco+.04,1.2):0
    if(k==='patioEdge'&&x>-1050.5&&x<-1041&&z>-542&&z<-500){
     // Santa Àgueda, frente al 24: tapia de mampostería que sujeta el solar.
     bar('#9c917e',.62-hunde/2,1.9+hunde,.3);bar('#a79d8a',1.6,.09,.36)
     const m=Math.max(1,Math.round(w/.52))
     for(let f=0;f<5;f++)for(let j=0;j<m;j++){
      const t=(j+.5+(f%2?.22:-.22))/m,s=(j*7+f*5+Math.floor(Math.abs(a[1])))%6
      b.add(box,['#a89c86','#978b77','#b5aa95','#8b8272','#a3937a','#9f9788'][s],a[0]+(d[0]-a[0])*t,height(...a)+(height(...d)-height(...a))*t+.17+f*.31,a[1]+(d[1]-a[1])*t,w/m-.05-.012*s,.265-.01*(s%3),.36+.012*s,angle,0,grade)
     }
     // Detrás, más alto, el muro de ladrillo del solar. Queda dentro del talud.
     {
      const u=x-1.15,v=z
      b.add(box,'#8a6f62',u,y+1.55,v,len+.03,3.5,.2,angle,0,grade);b.add(box,'#a08f82',u,y+3.33,v,len+.03,.07,.27,angle,0,grade)
      for(let f=0;f<9;f++)b.add(box,'#75594c',u,y+1.75+f*.17,v,len+.03,.022,.212,angle,0,grade)
     }
     // El poste de madera asoma por detrás.
     if(Math.min(a[1],d[1])<=-516.1&&Math.max(a[1],d[1])>-516.1)b.add(tube,'#6a5644',-1045.75,height(-1045.75,-516.1)+3.3,-516.1,.075,7.4,.075)
    }
    else if(k==='gardenEdge'||k==='patioEdge'){
     const garden=k==='gardenEdge'
     bar(garden?'#f3e6ce':'#c6a188',.23-hunde/2,.84+hunde,.21)
     bar('#e9d8bd',.69,.105,.27)
     if(garden){
      if(!resto){if(urbanizacion(x,z))bar('#5b6547',1.36,1.52,.54,0,seto);else bar('#61803b',1.03,.86,.54,0,seto)}
     }else{
      for(const h of [.84,1.18])bar('#455656',h,.046,.069)
      b.block('#e5d6be',a[0],height(...a)+.55,a[1],.32,1.37,.32)
     }
    }
    else if(k==='hedge'){if(urbanizacion(x,z))bar('#5b6547',.9,2.12,.64,0,seto);else bar('#61803b',.68,1.68,.64,0,seto)}
    else if(k==='guard_rail'){bar('#abb0ae',.71,.26,.12);b.block('#7d8282',x,y+.32,z,.11,.73,.11)}
    else{
     // El murete de piedra de la ladera del Ajuntament. Alto y tono estimados.
     const fence=k==='fence',piedra=k==='city_wall'&&x>-1085&&x<-1038&&z>-314&&z<-296,h=fence?.46:1.28
     // Se asienta en el suelo dibujado: en esa cuesta queda bastante por debajo de la cota.
     if(piedra){const pie=Math.max(0,hueco+.17);bar('#a89a82',.2-pie,.8,.42);bar('#b3a68e',.6-pie,.07,.4);continue}
     bar('#d5bda0',h*.5-.11-hunde/2,h+.22+hunde,.235);bar('#f0e2cd',h,.096,.31)
     if(fence){
      for(const v of [.67,1.41])bar('#465359',v,.063,.071)
      for(let j=0;j<w;j+=.52)b.block('#364549',a[0]+(d[0]-a[0])*j/w,height(...a)+.95+j*Math.tan(grade),a[1]+(d[1]-a[1])*j/w,.04,.94,.04)
     }
    }
   }
  }
  for(const [k,[x,z]]of cell.features){
   if(++vuelta%25===0)yield
   if(viario&&(k==='traffic_signals'||k==='bus_stop')&&viario.sites.some(t=>
     (t.kind==='signal'||t.detail==='bus')&&Math.abs(t.p[0]-x)<10&&Math.abs(t.p[1]-z)<10))continue
   const y=height(x,z)
   if(manual(x,z)||setbacks?.reserved(x,z,.427)||solid(x,z,.12)||roadAt(x,z,-.57))continue
   // El suelo dibujado queda algo por debajo de la cota: el tubo baja hasta él.
   const hunde=Math.max(0,y-terrainBed(x,z,pt,height.corridor))+.03,rod=(c,h,w)=>b.add(tube,c,x,y+(h-hunde)*.5,z,w,h+hunde,w)
   if(k==='tree')tree(x,z,6+rng()*2)
   if(k==='bench')b.add(props.Banco,0xffffff,x,y,z,1,1,1)
   if(k==='bollard')b.add(props.Bolardo,'#444d52',x,y,z,.08,.83,.08)
   if(k==='waste_basket')b.add(props.Papelera,0xffffff,x,y,z,1,1,1)
   if(k==='drinking_water')rod('#637675',.94,.17)
   if(k==='bus_stop'||k==='traffic_signals'||k==='street_lamp'){
    const h=k==='street_lamp'?4.7:2.79
    rod(k==='street_lamp'&&urbanizacion(x,z)?'#a7adab':'#45505a',h,.061)
    if(k==='street_lamp')b.add(ball,'#fff6dc',x,y+h,z,.27,.25,.27)
    else if(k==='bus_stop'){
     b.block('#25618b',x,y+h,z,.64,.65,.14)
     b.block('#fff4da',x,y+h,z+.078,.42,.29,.012)
    }else{
     b.block('#1e3536',x,y+h,z,.31,.89,.24)
     for(const i of [-1,0,1])b.add(tube,['#578a54','#9b7444','#ad5247'][i+1],x,y+h+.265*i,z+.12,.097,.06,.097,0,Math.PI/2)
    }
   }
  }
  // Se apoyan en el suelo dibujado, que queda algo por debajo de la cota.
  const apoyo=(x,z)=>Math.min(height(x,z),terrainBed(x,z,pt,height.corridor)+.02)
  for(const t of cell.juegos){yield;dibujaJuego(b,t,apoyo)}
  for(const [x,z,a] of cell.bancos)b.add(props.Banco,0xffffff,x,apoyo(x,z),z,1,1,1,a)
  if(props.palmeral)for(const [x,z,h] of cell.palmeras)props.palmeral.suelta(b,{x,y:apoyo(x,z),z,h})
  for(const p of cell.pergolas)pergola(b,p,apoyo)
  for(const p of cell.bocas)boca(b,p)
  for(const p of cell.curvas)panelCurva(b,p)
  if(cell.vias)pilasVia(b,height,enPuente)
  if(cell.pieles.length){
   const monte=new Surface()
   for(const p of cell.pieles)piel(monte,p,height)
   const cara=monte.flush(root);if(cara)cara.material.onBeforeCompile=veteado(soil)
  }
  cell.rocas.forEach((p,n)=>roca(b,formasRoca,p,apoyo,n))
  for(const p of cell.gomas)goma(b,p,apoyo)
  for(const t of cell.cortes)penya(b,piedraViva,t,apoyo,(x,y,z,h)=>forest.add(x,y,z,h,'scrub',.9))
  for(const t of cell.bordillos)bordillo(b,t,apoyo)
  for(const t of cell.alcorques)alcorque(b,t,apoyo,(x,y,z,h)=>forest.add(x,y,z,h,'scrub',.9))
  // Survey additions go last, preserving the deterministic sequence of
  // existing sites and species. Respect reservations and planted trees.
  for(const [x,z,h] of cell.crowns){
    if(++vuelta%25===0)yield
    if(detailed(x,z)||canopy.some(([u,v])=>(x-u)**2+(z-v)**2<15))continue
    tree(x,z,h,'garden')
  }
  // Árboles medidos en la ortofoto. Los cierres y las casas ya se miraron al medirlos.
  for(let {x,z,h,r,kind,width,cerca=1} of [...medidos||[],...cell.arboles,...matasSueltas(cx,cz)]){
    if(++vuelta%25===0)yield
    // El cañar se midió como matas y olivos sueltos: allí van las cañas.
    if(canas&&kind!=='pine'&&enCanar(x,z))continue
    // La copa se midió desde el aire; el tronco no puede salir de la calzada.
    if(enAsfalto(x,z))[x,z]=aLaAcera(viario,x,z)
    if(enPlataforma(x,z,Math.max(1,r))||enSenda(x,z,.3)||reserve(x,z,.36)||solid(x,z,.45)&&!cell.bancales.some(t=>t.encima(x,z))||deckAt(x,z,.3)||wallAt(x,z,.4))continue
    canopy.push([x,z,r*2.3,kind])
    // En un pinar cerrado y en Eco, el árbol completo solo se dibuja a unos 30 m.
    forest.add(x,terrainBed(x,z,pt,height.corridor)-.047,z,h,kind,width,small?.72*cerca:cerca)
  }
  if(canas)for(const {x,z,h,kind,width} of canas.plantas){
    if(++vuelta%25===0)yield
    if(solid(x,z,.8)||roadAt(x,z,.7)||enAsfalto(x,z)||enSolera(x,z)||reserve(x,z,.6)||gardens?.reserved(x,z,.6))continue
    forest.add(x,terrainBed(x,z,pt,height.corridor)-.05,z,h,kind,width)
  }
  if(medidos)for(const {x,z,r,h,kind,width,cerca} of orla(cx,cz,cell.orla,small)){
    if(++vuelta%25===0)yield
    if(solid(x,z,r)||roadAt(x,z,Math.max(1.3,r*.8))||enAsfalto(x,z)||enPlataforma(x,z,1)||enSenda(x,z,.3)||enSolera(x,z)||gardens?.reserved(x,z,.5))continue
    forest.add(x,terrainBed(x,z,pt,height.corridor)-.12,z,h,kind,width,cerca)
  }
  // El campo junto a las carreteras, por tipos de suelo. En un talud de obra, donde no es muro.
  if(tierra){
    const obra=new Set(taludes.map(([x,z])=>x+','+z)),celda=(v,c)=>c+Math.floor((v-c)/6)*6
    for(const q of tierra.plantas){
      if(++vuelta%25===0)yield
      if(q.x>edge(q.z)-27||!esCampo(q.x,q.z)||enPlataforma(q.x,q.z,Math.max(1,q.r)))continue
      if(obra.has(celda(q.x,cx)+','+celda(q.z,cz))){
        const {x,z,r,h,kind,width}=q,cae=Math.hypot(height(x+.7,z)-height(x-.7,z),height(x,z+.7)-height(x,z-.7))/1.4
        if(cae>.8||height(x,z)<.5||solid(x,z,r)||roadAt(x,z,Math.max(1.6,r))||enVia(x,z,r)||enAsfalto(x,z)||enSenda(x,z,.3))continue
        forest.add(x,height(x,z)-.3,z,h,kind,width)
        continue
      }
      tree(q.x,q.z,q.h,q.kind,q)&&q.kind!=='scrub'&&canopy.push([q.x,q.z,q.r*2,q.kind])
    }
  }
  // Con su propio azar, para no mover el resto de lo plantado.
  const matas=random((cx*389+cz*911+17)>>>0)
  for(const [x,z] of taludes){
    if(++vuelta%10===0)yield
    matorral(x,z,height,matas,(u,y,v,h,w)=>{
      if(!solid(u,v,h)&&!roadAt(u,v,h+.3)&&!enPlataforma(u,v,.6)&&!enSenda(u,v,.3))forest.add(u,y,v,h,'scrub',w)
    })
  }
  if(cell.oldFence)oldFence(cell.oldFence,b,foliage,props,height)
  for(const [wall,i,n,step]of cell.walls){if(++vuelta%8===0)yield;gardenDivider(wall,i,n,step,b,foliage,height)}
  yield
  const cama=(x,z)=>terrainBed(x,z,pt,height.corridor),piedra=medidos||cell.bancales.length||cell.sendas.length||cell.escaleras.length?new Surface():null
  // Hasta aquí llega la rejilla del terreno; los bancales no se alisan con ella.
  ground.rejilla=ground.p.length/3
  for(const t of cell.bancales){yield;bancal(piedra,t,cama,(x,y,z,h)=>forest.add(x,y,z,h,'scrub',.8),(...q)=>ground.quad(...q,green[kindAt(...t.medio)]||'#b8ac88'))}
  if(cell.pont)dibujaPont(b,root,height,ground,forest)
  if(cell.cespedes.length){
   // Capa aparte: sobre el suelo la taparía el color de la finca.
   const verde=new Surface()
   for(const p of cell.cespedes)relleno(verde,height,p,'#7f9d4c',.06)
   verde.flush(root)
  }
  if(cell.canas)dibujaRotondaSur(b,root,height,ground)
  yield
  for(const t of cell.sendas)senda(piedra,t,cama)
  yield
  for(const t of cell.escaleras)escalera(piedra,t,cama,foliage)
  if(cell.luces.length){
   for(const t of cell.luces)aplique(t,foliage)
   const m=mallaDeLuces(cell.luces,cama,small);if(m)root.add(m)
  }
  if(cell.pools.length){
    const basins=poolGeometry(cell.pools,(x,z)=>terrainBed(x,z,pt,height.corridor),
      ring=>town?.parque?.poolFloor(ring,height)??town?.ocio?.poolFloor(ring,height)??pinar?.poolFloor(ring),town?.parque?.wavePool,edges,furnishWater(b,foliage),piedra)
    const mesh=basins.flush(root)
    if(mesh&&sea)mesh.material.onBeforeCompile=shader=>poolFinish(shader,sea)
  }
  yield
  limestone(piedra,root)
  yield
  const trim=cell.plots.length||cell.entrances.length||cell.lots.length?fenceDetails(root):null
  if(cell.lots.length)yield* cierres(cell.lots,b,trim,height,root,besideWalls(forest,solid),foliage,props)
  const masonry=cell.entrances.length||cell.plots.some(t=>t.home)?{stonework:new Surface(),surface:new Surface(),tiles:new Surface()}:null
  if(cell.entrances.length){
    const row=cell.entrances.find(t=>t.j===1)
    const brick=row&&brickwork({height,scene:scene||props},[...row.walk[0],row.parts[0].angle],'#dcc192')
    for(const frame of cell.entrances){
      yield
      if(frame.painter)steppedGarden(frame,b,trim,height,masonry.stonework,forest,props)
      else rocFront(frame,b,trim,props,height,brick,masonry.stonework)
    }
    brick?.finish(root)
  }
  let facing
  for(const plot of cell.plots){
    yield
    if(plot.yard){
      facing??=brickwork({height,scene:scene||props},plot.p,'#bc7859')
      setbackView(plot,b,trim,props,height,poolAt,solid,forest,facing,masonry)
    }else if(!plot.courts)gardenView(plot,b,foliage,props,height,poolAt,forest)
  }
  yield
  if(masonry){
    limestone(masonry.stonework,root)
    numberTiles(masonry.tiles,root)
    if(masonry.surface.p.length)masonry.surface.flush(root,null,true).name='Patios · rampas'
  }
  facing?.finish(root)
  yield
  if(cell.plots.length)patioView(cell.plots.filter(t=>t.courts),root,scene||props,b,foliage,props,height,poolAt,solid,forest)
  yield
  trim?.flush()
  yield
  forest.flush()
  yield
  foliage.flush()
  yield
  b.flush()
  ground.paint=(root,grain)=>{
   const m=ground.flush(root,grain)
   // El sombreador guarda este bloque mientras dure: que no se quede también con las listas.
   ground.p=ground.uv=ground.colors=[]
   if(cx< -1800)smoothSlope(m.geometry,cx,cz,SIZE,ground.rejilla)
   for(const [i,...n] of ground.luces)n.forEach((v,k)=>m.geometry.attributes.normal.setXYZ(i+k,...v))
   ground.luces.length=0
   m.material.onBeforeCompile=shader=>landscape(shader,soil)
   const {position,uv,color}=m.geometry.attributes
   for(let i=0;i<position.count;i++)uv.setXY(i,position.getX(i)/4,position.getZ(i)/4)
   if(!cell.zones.length&&!cell.rivers.length&&!cell.drives.length&&!cell.beds.length&&!canopy.length&&!tierra&&!canas)return
   // Two metres of shared bleed around each sector preserve the edges of
   // polygons across sector borders. Draw large areas first and gardens last.
   const canvas=document.createElement('canvas')
   canvas.width=canvas.height=256
   const ctx=canvas.getContext('2d')
   const scale=256/(SIZE+4)
   ctx.setTransform(scale,0,0,scale,(-cx+2)*scale,(-cz+2)*scale)
   for(let j=cell.zones.length-1;j>=0;j--){
    const {p,k}=cell.zones[j]
    ctx.fillStyle=landColour(k,p);ctx.beginPath()
    for(const [x,z] of p)ctx.lineTo(x,z)
    ctx.closePath()
    const plan=floor.get(p)
    if(plan)paintCourt(ctx,plan)
    else{ctx.fill();labra(ctx,k,p,[cx-2,cz-2,cx+SIZE+2,cz+SIZE+2])}
   }
   tierra?.pinta(ctx,esCampo)
   canas?.pinta(ctx)
   lotColours(ctx,cell.beds)
   // Carry hedge lines and canopy contact to the low-poly view even
   // after the individual branches, fences and posts leave the scene.
   for(const kind of ['gardenEdge','patioEdge']){
     if(!cell.lines.some(line=>line[0]===kind))continue
     ctx.beginPath()
     for(const [k,a,b] of cell.lines)if(k===kind){ctx.moveTo(...a);ctx.lineTo(...b)}
     const garden=kind==='gardenEdge'
     ctx.lineWidth=garden?1.13:.77
     ctx.strokeStyle=garden?'#49572bbb':'#70624da6'
     ctx.stroke()
   }
   for(const {left,right,site,sides,point} of cell.plots){
     ctx.beginPath();ctx.moveTo(...left);ctx.lineTo(...right)
     for(const {u,length} of sides||[]){ctx.moveTo(...point(u,0));ctx.lineTo(...point(u,-length))}
     ctx.lineWidth=.85;ctx.strokeStyle=site==='comin'||site==='quevedo'?'#41502cbd':'#704e30a6';ctx.stroke()
   }
   if(cell.lot)lotMarkings(ctx,cell.lot)
   for(const path of cell.paths){
     ctx.beginPath();ctx.moveTo(...path[0])
     for(const p of path.slice(1))ctx.lineTo(...p)
     ctx.lineWidth=1.53;ctx.strokeStyle='#9e8d70';ctx.stroke()
     ctx.lineWidth=1.24;ctx.strokeStyle='#e3cda9';ctx.stroke()
   }
   for(const row of cell.drives)paintDrive(ctx,row)
   if(cell.footings.length){
     ctx.beginPath()
     for(const {point,length}of cell.footings){ctx.moveTo(...point(0));ctx.lineTo(...point(length))}
     ctx.lineWidth=.85;ctx.strokeStyle='#4b472d9c';ctx.stroke()
   }
   // Pinocha: bajo el pinar el suelo es pardo, no césped.
   for(const [x,z,h,kind] of canopy)if(kind==='pine'){
     const suelo=ctx.createRadialGradient(x,z,h*.2,x,z,h*.8)
     suelo.addColorStop(0,'#8a7651b0');suelo.addColorStop(1,'#8a765100')
     ctx.fillStyle=suelo;ctx.fillRect(x-h*.8,z-h*.8,h*1.6,h*1.6)
   }
   for(const [x,z,h] of canopy){
     const shade=ctx.createRadialGradient(x,z,.12,x,z,h*.47)
     shade.addColorStop(0,'#2c351ea6');shade.addColorStop(1,'#2c351e00')
     ctx.fillStyle=shade;ctx.fillRect(x-h*.5,z-h*.5,h,h)
   }
   if(cell.rivers.length){
     ctx.beginPath();ctx.lineCap='round'
     for(const [a,b] of cell.rivers){ctx.moveTo(...a);ctx.lineTo(...b)}
     for(const [width,color] of [[4.7,'#c7b58d'],[2.62,'#af987b'],[.93,'#96836a']]){
       ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke()
     }
   }
   const cover=new T.CanvasTexture(canvas)
   cover.colorSpace=T.SRGBColorSpace;cover.flipY=false
   m.material.userData.cover=cover
   m.material.onBeforeCompile=shader=>{
     landscape(shader,soil)
     shader.uniforms.parcels={value:cover}
     shader.uniforms.origin={value:new T.Vector2(cx-2,cz-2)}
     shader.fragmentShader='uniform sampler2D parcels; uniform vec2 origin;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
       #include <color_fragment>
       vec4 tint=texture2D(parcels,(vMapUv*4.-origin)/${(SIZE+4).toFixed(1)});
       float variation=texture2D(map,vMapUv*.094).r;
       diffuseColor.rgb=mix(diffuseColor.rgb,tint.rgb*sampledDiffuseColor.rgb,tint.a)*(.80+.27*variation);
     `)
   }
  }
  return ground
 }
}
