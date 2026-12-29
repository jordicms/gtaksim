import {luzPaso} from './campo/via/nivel.js'
import {juntoRotonda} from './singulares/rotondas.js'
import {hunde} from './campo/sierra.js'
import {bajoSierra,enPasoAP} from './viario/ap7/nivel.js'
import {localBulbs} from './localLights.js'
import {signCache} from './signCache.js'
import {sceneSigns} from './art.js'
import {tideSections} from './strand.js'
import {publicSurfaces} from './viario/surfaces.js'
import {recorte} from './viario/recorte.js'
import {sueloCosturas} from './costuras/suelo.js'
import {markings} from './viario/markings.js'
import {parkingLines} from './viario/parking.js'
import {streetFurniture} from './viario/streetView.js'
import {shoreSurface} from './viario/shore.js'
import {inA} from './viario/sections.js'
import {aLaAcera,enCalzada} from './viario/arrimo.js'
import {lejosDePuertas} from './viario/farolas.js'
import {tonoBici} from './viario/tonosBici.js'
import {lotPlan} from './parcelasA/parcelas.js'
import {lotAt,lotRemainder,lotRepainted} from './viario/lots.js'
import {summerView} from './summerView.js'
import {castelloRoads} from './castello.js'
import {castelloView} from './castelloView.js'
import {packSurface} from './packSurface.js'
import {Losas} from './sueloJunto.js'
import {deUna} from './porPartes.js'
import {adelanta} from './guardado.js'
import {mountainPass} from './pass.js'
import {highlands} from './summit.js'
import {nearStone,riprap} from './groynes.js'
import {coastline,sailboat} from './water.js'
import {bloques} from './costa/roca.js'
import {puesto} from './costa/playa.js'
import {poolIndex} from './pools.js'
import {streetGlow} from './lighting.js'
import {anochece} from './calleviva/noche.js'
import {catalog} from './shops.js'
import {cityBlocks} from './cityBlocks.js'
import {solares} from './acabado/solar.js'
import {singulares} from './singulares/vista.js'
import {stalls} from './shopStands.js'
import {residentialAtlas} from './residentialAtlas.js'
import {courtyards,footwayEdges} from './courtyards.js'
import {storefrontView} from './shopPaths.js'
import {closeShops} from './shopFocus.js'
import {storefrontAtlas} from './windowArt.js'
import {streetType,pavedLane} from './streets.js'
import {eveningView} from './eveningView.js'
import {buildPass} from './oliveresPassView.js'
import {centre,centreRoad} from './centre.js'
import {ejes,pasoRojo} from './viario/ejes.js'
import {pintaCascoSur} from './viario/cascoSur.js'
import {calzadas,cortando} from './cruces.js'
import {townMap} from './townMap.js'
import {station,lampSites} from './town.js'
import {landscape,soilMap} from './terrain.js'
import {heliopolis,isPromenade,inPromenade,isCoastCrossing,crossSection} from './heliopolis.js'
import {dryBeach} from './ratlla.js'
import {inTerrers,acrossAvenue,onAvenue,walkway} from './terrers.js'
import {terrersView} from './terrersView.js'
import {terrersBeach} from './boardwalks.js'
import {gardens} from './gardens.js'
import {landmarks} from './landmarks.js'
import {coast,villasBeach} from './coastal.js'
import {isVillasLink} from './villas.js'
import {onCorte,cortePath,atCorteZebra,inCorte} from './corte.js'
import {schoolBeach,schoolView} from './sailingView.js'
import {schoolPath} from './sailing.js'
import {corteView,corteBeach} from './corteView.js'
import {towerBeach,torreonView} from './torreonView.js'
import {region} from './region.js'
import {streetFinish} from './pbr.js'
import {isSection} from './survey.js'
import {residential} from './residential.js'
import {vegetation,umbrella,eucalipto} from './botany.js'
import {cespedDeSuelo,esCesped} from './flora/seto.js'
import {troncoOlivo,troncoCipres} from './flora/follaje.js'
import {residency} from './residency.js'
import {finishes} from './finishes.js'
import {serradal} from './serradal.js'
import {outerBlocks} from './horizon.js'
import {aerialSurvey} from './aerialSurvey.js'
import {longView} from './longView.js'
import {marjaleria} from './marjaleria.js'
import {pinar} from './pinar.js'
import {blockStream} from './stream.js'
import {palmeral} from './flora/palmeral.js'
import {palmeras} from './flora/plantado/palmeras.js'
import {oliverMetge} from './viario/oliverMetge.js'
import {fontSenyor} from './viario/fontSenyor.js'
import {hileras,sueltos,medidas,orilla,muroMar,enElies} from './viario/hileras.js'
import {plazas} from './plazas.js'
import {avenue} from './avenue.js'
import {tarmac,slabs,planar,weatheredStone} from './materials.js'
import * as T from 'three'
import {Batch,Surface,ball,box,seto,tube,cone,grain,masonry,label,sky,texture,tau,PI,sin,cos,contactPatch} from './art.js'
import {lineX,random,rect,nearRoad,dist,segment,buildingIndex} from './geo.js'

// Por partes: en el teléfono se para entre una y otra para soltar basura.
export const buildWorld=(...todo)=>deUna(mundoPorPartes(...todo))
export function* mundoPorPartes(scene,map,height,props,options={}){
  const signs=options.small?signCache():null
  if(signs)sceneSigns.set(scene,signs)
  props.Bolardo=tube.clone().translate(0,.5,0)
  props.Bolardo.name='Bolardo'
  for(const name of ['Banco','Papelera','Boreal','Bolardo'])props[name].userData.furniture=options.furniture
  const plants=vegetation(),soil=soilMap()
  const survey=aerialSurvey(map,options.small,options.canvas)
  const farView=longView(map,soil,options.small,survey)
  props.Pino=umbrella(plants.Pino);props.Eucalipto=eucalipto(plants.Olivo)
  const palms=props.palmeral=palmeral(scene,options.small)
  const breezes=[palms.reloj,...Object.values(plants).map(g=>g.userData.finishMaterial.userData.breeze)]
  const localShops=closeShops(catalog,options.small)
  const materials=finishes(props,options.grain,catalog.length,options.surfaces,survey,localShops)
  props.Olivo=troncoOlivo();props.Cipres=troncoCipres()
  for(const name of ['Olivo','Cipres'])props[name].userData.crown=plants[name]
  const rng=random(44),pick=a=>a[Math.floor(rng()*a.length)]
  const pasa=n=>{while(n--)rng()}
  const batch=new Batch(scene),promenade=avenue(scene,height,{...props,Seto:plants.Seto,Flor:plants.Flor})
  const add=(shape,c,x,y,z,...rest)=>batch.add(shape,c,x,y+height(x,z),z,...rest)
  const block=(...args)=>add(box,...args)
  const sign=(scene,text,x,y,z,...rest)=>label(scene,text,x,y+height(x,z),z,...rest)
  const dome=sky(scene,rng,map.grid,soil)
  const {town,pass,viario}=map.street||map.inland||{}
  const volumenes=viario?.d1?.volumes??(lista=>lista)
  const obstacles=[...volumenes(map.buildings),...stalls,{p:rect(.2,8,12.5,13)}]
  if(town)obstacles.push({p:station})
  const stone='#edc89b',white='#fffaeb',dark='#243644'
  function palm(x,z,h){
    const lean=rng()*.095-.042,giro=rng()*tau
    for(let i=0;i<26;i++)rng()
    palms.planta({x,y:height(x,z),z,h,talla:.9,vence:lean,giro,especie:'datilera'})
  }
  function pine(x,z,h){
    const scale=.87+.24*rng()
    if(storefrontView(x,z,1.21)){rng();return}
    add(props.Pino,0xffffff,x,0,z,h*scale,h,h*scale,rng()*tau)
  }
  // Split static surfaces so Three can cull distant sectors even on phones.
  const buildings=[]
  class Sectors {
    cells=new Map()
    cell(a){
      const k=Math.floor(a[0]/360)*1000+Math.floor(a[2]/360)
      if(!this.cells.has(k))this.cells.set(k,new Losas())
      return this.cells.get(k)
    }
    quad(a,...rest){this.cell(a).quad(a,...rest)}
    tri(a,...rest){this.cell(a).tri(a,...rest)}
    *flush(scene,tex,prepare){
      let sueltas=[]
      const guarda=()=>{const l=sueltas;sueltas=[];return ()=>options.desde&&adelanta(l,...options.desde)}
      for(const [k,cell] of this.cells){
        const m=cell.flush(scene,tex)
        prepare?.(m)
        packSurface(m.geometry)
        m.geometry.computeBoundingSphere()
        buildings.push(m);sueltas.push(m)
        this.cells.delete(k)
        if(sueltas.length===32)yield guarda()
      }
      yield guarda()
    }
  }
  const edge=z=>lineX(map.shore,z)
  const atGround=(x,z,dy=0)=>[x,height(x,z)+dy,z]
  const ocean=coastline(scene,edge,map.shore,dome.material.uniforms,sand=>{
    dryBeach(sand,crossSection(map),map,height)
    terrersBeach(sand,map,height)
    towerBeach(sand,map,height)
    villasBeach(sand,map,height)
    corteBeach(sand,map,height)
    schoolBeach(sand,map,height)
  },options.small)
  const {villas,corte,school,summer}=map.street||map.inland||{}
  const beachLink=(x,z)=>summer?.reserved(x,z)||z< -70&&villas?.nearPath(x,z,1.66)||z>170&&z<410&&corte?.nearPath([x,z],1.66)||z>=405&&z<=903&&school?.near([x,z],2.08)
  for(let z=-1800;z<4250;z+=22){
    if(rng()<.5)continue
    for(let j=0;j<3;j++){
      const x=edge(z)-7-rng()*8,a=z+j*5
      const fabric=pick(['#ef8259','#f4bd43','#eee6d0','#58bfc2'])
      if(nearStone(x,a,5)||beachLink(x,a)||beachLink(x+2,a))continue
      puesto(add,fabric,x,a,Math.abs(Math.round(z/22)*3+j))
    }
  }
  const hull=sailboat(dome.material.uniforms.time),wake=contactPatch()
  const fleet=new Batch(scene,860),outcrop=weatheredStone(soil)
  const tide=tideSections(map.shore)
  function boat(x,z,a,scale){
    const arm=tide.section(z)
    if(arm)x=Math.max(x,arm.outer(z)+21)
    if(summer&&dist(summer.waterPark,[x,z])<35)x+=69
    while(nearStone(x,z,11))x+=38
    fleet.add(hull,0xffffff,x,-.071,z,scale,scale,scale,a)
    fleet.add(wake,0xffffff,x,-.052,z,4.9*scale,1,11*scale,a)
  }
  for(let i=0;i<50;i++){
    const z=rng()*5550-2100,x=edge(z)+80+rng()*280
    boat(x,z,2.38*i,.87+.19*sin(i))
  }
  boat(726,3479,.23,1.07)
  boat(698,3326,.86,.92)
  if(map.airfield)for(let i=0;i<11;i++){
    const z=4360+i*217
    boat(edge(z)+118+67*Math.sin(i*3.47),z,1.32*i,.93+.14*Math.cos(i))
  }
  fleet.flush()
  riprap(scene,edge,bloques(soil))
  // Road widths, shoulder, centre lines and crossings.
  const cesped=new Sectors()
  // Las losas verdes de aceras y jardines van a una capa de césped.
  class ConCesped extends Sectors {
    quad(a,b,c,d,color,...rest){if(esCesped(color))cesped.quad(a,b,c,d,color,...rest);else super.quad(a,b,c,d,color,...rest)}
    tri(a,b,c,color,...rest){if(esCesped(color))cesped.tri(a,b,c,color,...rest);else super.tri(a,b,c,color,...rest)}
  }
  const elevated=new Sectors(),gravel=new ConCesped(),asphalt=new Sectors(),paving=new ConCesped(),paint=new Sectors()
  function strip(s,a,b,w,offset,y,color,extend=0){
    const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)
    if(l<.01)return
    const u=dx/l,v=dz/l
    if(l>9){
      const m=[(a[0]+b[0])/2,(a[1]+b[1])/2]
      strip(s,a,m,w,offset,y,color,Math.min(.18,extend));strip(s,m,b,w,offset,y,color,Math.min(.18,extend));return
    }
    const luz=luzPaso((a[0]+b[0])/2,(a[1]+b[1])/2),p=(t,d)=>{d=Math.max(-luz,Math.min(luz,d));return atGround(a[0]+u*t-v*d,a[1]+v*t+u*d,y)}
    s.quad(p(-extend,offset-w/2),p(l+extend,offset-w/2),p(l+extend,offset+w/2),p(-extend,offset+w/2),color,l/6,1)
  }
  // Como `strip`, pero se parte a lo largo y a lo ancho mientras se separe del terreno más de
  // `tope`. Donde ondula, una pieza de nueve metros dejaba la acera encima del asfalto.
  function pegado(s,a,b,w,offset,y,color,extend=0,tope=.012,v=0,h=1,fin=extend){
    const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)
    if(l<.01)return
    const u=dx/l,n=dz/l,m=[(a[0]+b[0])/2,(a[1]+b[1])/2],lados=[offset-w/2,offset,offset+w/2]
    const cota=(p,d)=>height(p[0]-n*d,p[1]+u*d)
    const A=lados.map(d=>cota(a,d)),B=lados.map(d=>cota(b,d)),M=lados.map(d=>cota(m,d))
    if(l>9||l>1.2&&M.some((c,i)=>Math.abs(c-(A[i]+B[i])/2)>tope)){
      // Las puntas conservan su prolongación: es la que cierra las curvas.
      const e=Math.min(.18,extend)
      pegado(s,a,m,w,offset,y,color,extend,tope,v,h,e);pegado(s,m,b,w,offset,y,color,e,tope,v,h,fin);return
    }
    if(w>1.6&&[A,B,M].some(c=>Math.abs(c[1]-(c[0]+c[2])/2)>tope)){
      pegado(s,a,b,w/2,offset-w/4,y,color,extend,tope,v,h/2,fin);pegado(s,a,b,w/2,offset+w/4,y,color,extend,tope,v+h/2,h/2,fin);return
    }
    const luz=luzPaso(...m),p=(t,d)=>{d=Math.max(-luz,Math.min(luz,d));return atGround(a[0]+u*t-n*d,a[1]+n*t+u*d,y)}
    s.quad(p(-extend,lados[0]),p(l+fin,lados[0]),p(l+fin,lados[2]),p(-extend,lados[2]),color,l/6,h,v)
  }
  const raya=(s,a,b,w,offset,y,color,extend=0)=>pegado(s,a,b,w,offset,y,color,extend,.006)
  const main=map.roads.filter(r=>/Ferrandis|Avinguda de Barcelona/.test(r.name))
  const corridor=height.corridor
  // Un seto de la avenida no cierra la calle que desemboca en ella.
  const bocas=map.roads.filter(r=>!r.walk&&!main.includes(r)&&r.p.some(p=>main.some(m=>m.p.some(q=>dist(p,q)<9)))).flatMap(r=>r.p.slice(1).map((q,i)=>[r.p[i],q,r.w/2+.55]))
  const tapaBoca=(x,z,u,v)=>[-4.5,-3,-1.5,0,1.5,3,4.5].some(t=>bocas.some(([a,b,m])=>segment(x+u*t,z+v*t,a,b).d<m))
  yield 'costa'
  const cruzan=calzadas(map.roads)
  for(const road of map.roads){
    if(road.coastal||corridor?.route.has(road)||town?.kart&&road.kind==='raceway')continue
    const {w,p,walk}=road
    const stone=road.surface==='paving_stones'&&!walk&&road.kind==='living_street'
    const kind=town&&(pavedLane(road)?'shared':streetType(road)||(stone?'shared':undefined))
    const entrance=corridor&&road.kind==='service'&&p.some(a=>corridor.distance(...a)<22)
    for(let i=1;i<p.length;i++){
      const remainder=lotRemainder(viario,road,i)
      if(remainder===null)continue
      const a=remainder?.[0]??p[i-1],b=remainder?.[1]??p[i],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)
      if(!l)continue
      if(pass?.covers(road,i))continue
      if(kind){
        centreRoad(road,kind,a,b,{asphalt,paving,gravel,strip:cortando(strip,road,cruzan(road,a,b),gravel),paint})
        continue
      }
      if(isPromenade(road.id,a,b)||onAvenue(road.id,a,b)||onCorte(road.id,a,b)){
        strip(asphalt,a,b,w,0,0,'#ffffff',.12)
        continue
      }
      if(walkway(road)||schoolPath(road.id,a,b)||cortePath(road.id,a,b)||isVillasLink(road.id))continue
      if(road.id===95948733&&(inPromenade((a[0]+b[0])/2,(a[1]+b[1])/2)||inTerrers((a[0]+b[0])/2,(a[1]+b[1])/2)))continue
      if(road.id===198731661&&(map.airfield||Math.max(a[1],b[1])<=4315.9))continue
      const rural=corridor&&Math.min(a[0],b[0])<-2380&&
        (corridor.distance(...a)<22||corridor.distance(...b)<22||
         corridor.distance((a[0]+b[0])*.5,(a[1]+b[1])*.5)<22)
      if(entrance||rural){
        // Finer access roads follow the cut in both directions. Keep their
        // ends just below the main carriageway and avoid urban paving.
        const nx=-dz/l,nz=dx/l,steps=Math.ceil(l/1.65),bands=Math.ceil(w/1.6)
        const join=(k,dir)=>{
          const c=p[k],q=p[k+dir]
          if(!q)return [nx,nz]
          const len=dist(c,q)
          if(!len)return [nx,nz]
          const ox=(c[1]-q[1])*dir/len,oz=(q[0]-c[0])*dir/len
          const scale=Math.max(.56,1+nx*ox+nz*oz)
          return [(nx+ox)/scale,(nz+oz)/scale]
        }
        const start=join(i-1,-1),end=join(i,1)
        const point=(i,j)=>{
          const u=i/steps,t=(j/bands-.5)*w
          const x=a[0]+dx*u+(start[0]*(1-u)+end[0]*u)*t
          const z=a[1]+dz*u+(start[1]*(1-u)+end[1]*u)*t
          return atGround(x,z,walk?-.084:corridor.distance(x,z)<3.65?-.045:.012)
        }
        // La pista de tierra para en el asfalto de la calle de la que sale.
        const corte=viario&&!walk&&recorte(viario,map.roads,road,'tierra')
        for(let i=0;i<steps;i++)for(let j=0;j<bands;j++){
          const points=[point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1)]
          if(walk)gravel.quad(...points,'#beaa84')
          else if(road.surface==='asphalt'||road.surface==='paved'||road.id===24271365){
            asphalt.quad(...points,'#f3eee6',1,1/bands,j/bands)
          }else{
            const color=road.surface==='concrete'?'#c3b9a2':'#b09b7e',fuera=corte?.parte(points.map(([x,y,z])=>[x,z,y]),false)
            if(!fuera)gravel.quad(...points,color)
            else for(const f of fuera)for(let k=2;k<f.length;k++)gravel.tri(...[f[0],f[k-1],f[k]].map(([x,z,y])=>[x,y,z]),color)
          }
        }
        continue
      }
      if(walk){
        const trail=/path|steps|track/.test(road.kind)
        const cycle=road.kind==='cycleway'
        if(!cycle||!map.street||!road.name.includes('Ferrandis')||a[1]>1045||a[1]<396)
          pegado(paving,a,b,w,0,cycle?.008:trail?-.06:-.085,cycle?tonoBici(road.id):trail?'#c3a475':'#dfd0b6',.4,cycle?.012:.03)
      }else if(road.sidewalk!=='no'&&!/motorway|trunk/.test(road.kind))
        // Solo a los lados: debajo del asfalto no se ve, y donde el terreno quiebra asomaba.
        for(const k of [-1,1])pegado(paving,a,b,1.7,(w/2+.7)*k,-.085,'#dbd2bd',.65,.04)
      if(walk)continue
      const detailed=road.name.includes('Ferrandis')&&Math.min(a[1],b[1])>=650&&Math.max(a[1],b[1])<=1040&&Math.abs(a[0]+145)<60
      if(map.street&&(detailed||isSection(road,a,b)&&Math.min(a[1],b[1])>=396.6&&Math.max(a[1],b[1])<=1045)){
        strip(asphalt,a,b,w,0,0,'#ffffff',.095)
        continue
      }
      if(detailed){
        promenade.section(a,b,w)
        for(const k of [-1,1]){
          const offset=(w/2+1.53)*k
          // Keep the side street openings flush with the road.
          const cuts=[0,l]
          for(const z of [866.4,732.7])for(const side of [-1,1]){
            const t=(z+side*4.12-a[1])*l/dz
            if(t>0&&t<l)cuts.push(t)
          }
          cuts.sort((x,y)=>x-y)
          const interp=t=>[a[0]+dx*t/l,a[1]+dz*t/l]
          for(let j=1;j<cuts.length;j++){
            const start=cuts[j-1],end=cuts[j]
            const z=interp((start+end)/2)[1]
            if(k<0&&[866.4,732.7].some(c=>Math.abs(z-c)<4.12))continue
            strip(elevated,interp(start),interp(end),2.88,offset,.093,'#ffffff',.18)
          }
        }
      }
      pegado(asphalt,a,b,w,0,0,'#ffffff',Math.min(w*.31,l*.3))
      // Una calzada de carretera con dos carriles en el mismo sentido también lleva
      // bordes y discontinua; una calle de un solo sentido, no.
      if(ejes(road,a,b,raya,paint))continue
      if(w<5.7||road.one&&!(w>=6.6&&road.name.startsWith('Carretera ')))continue
      for(const side of [-1,1])raya(paint,a,b,.115,(w/2-.45)*side,.019,'#f9f3dd')
      const at=t=>[a[0]+dx*t/l,a[1]+dz*t/l]
      for(let d=1;d<l-1;d+=8)raya(paint,at(d),at(Math.min(l,d+3.75)),.145,0,.022,white)
      if(main.includes(road)&&road.id!==55378185&&!detailed&&!(road.name.includes('Ferrandis')&&a[1]<397)&&!(map.street&&isSection(road,a,b))){
        if(orilla.has(road.id))muroMar({block,tapaBoca},a,b,w*.5+1.45)
        for(let d=5;d<l;d+=13){
          const [x,z]=at(d)
          if(l-d<5)continue
          const side=w*.5+1.25
          const px=x-dz/l*side,pz=z+dx/l*side
          // Lo que iba a salir por sorteo se gasta igual: el resto de la ciudad no se mueve.
          if(medidas.has(road.id)||orilla.has(road.id)){pasa((z> -495||z< -1670?29:3)+(d%26===5?29:0));continue}
          if(z> -495||z< -1670)palm(px,pz,6.6+rng()*4)
          else pine(px,pz,5+rng()*3)
          if(d%26===5)palm(x+dz/l*side,z-dx/l*side,7+rng()*3)
          for(const k of [-1,1]){
           const ux=x-k*dz/l*(side+1.3),uz=z+k*dx/l*(side+1.3)
           const rot=-Math.atan2(dz,dx)
           if(tapaBoca(ux,uz,dx/l,dz/l))continue
           block('#e8dfbf',ux,.23,uz,9,.72,.44,rot)
           add(seto,'#61803b',ux,.77,uz,8.9,.61,.66,rot)
           if(k===1&&d%26===5){
            block('#6f493a',px,.42,pz+2,1.9,.12,.55,rot)
            block('#344547',px,.2,pz+2,1.15,.42,.31,rot)
            block('#6f493a',px+.29,.7,pz+2,1.9,.54,.11,rot)
           }
          }
        }
      }
    }
  }
  for(let z=-1680;z<4250;z+=19){
    const x=edge(z)-24
    // Entre València y el Voramar la orilla no tiene palmeras (agosto de 2024): el sorteo se gasta igual.
    if(Math.abs(edge(z-4)-edge(z+4))<5&&rng()>.32&&!beachLink(x,z))z< -1080?pasa(29):palm(x,z,6+rng()*4)
  }
  for(const z of map.street?[]:[905,1020,1085]){
    const a=nearRoad(main,-132,z,r=>!r.walk)
    for(let i=-3;i<=3;i++)block(white,a.x+i*cos(a.yaw),.035,a.z+i*sin(a.yaw),.45,.012,3.3,-a.yaw)
  }
  if(town)pintaCascoSur(map,{strip,paint,asphalt})
  for(const [x,z,a,w]of map.crossings||[]){
    if(lotRepainted(viario,x+','+z))continue
    if(isCoastCrossing(x,z,a)||acrossAvenue(x,z,a)||atCorteZebra(x,z))continue
    const span=Math.min(w,12),n=Math.max(4,Math.floor(span/.91))
    const across=d=>[x+cos(a)*d,z+sin(a)*d]
    if(pasoRojo(x,z))strip(paint,across(-span/2),across(span/2),3.2,0,.032,'#8d6860')
    for(let i=0;i<n;i++){
      const d=(i+.5-n/2)*span/n
      strip(paint,across(d-.23),across(d+.23),3,0,.041,'#f3eddb')
    }
  }
  yield 'calles'
  const mapIndex=buildingIndex(obstacles)
  const {fronts,buildings:originales,labels,surveyed}=cityBlocks(map,mapIndex)
  const volumes=volumenes(originales)
  yield 'manzanas'
  // Survey coordinates only apply to the original cadastral polygons.
  for(let i=0;i<map.buildings.length;i++)if(volumes[i]!==map.buildings[i])delete volumes[i].roofRecord
  if(town)footwayEdges(surveyed,paving,strip)
  courtyards(map,catalog,paving,strip)
  const lights=[],clubs=[]
  if(pass)buildPass(scene,pass,height,{asphalt,paint},props,plants,buildings,materials.passage)
  // Lo que se pisa: el terreno con su acera.
  const acera=map.street?.pavement,suelo=acera?(x,z)=>height(x,z)+acera([x,z]):height
  if(town)centre({scene,suelo,plan:town,outcrop,breezes,props,plants,height,lights,palm:promenade.palm,materials,buildings,paving,strip,paint,asphalt})
  // Azar que gastaban los árboles quitados: el resto de la ciudad no cambia.
  const shoreView={suelo,pasa,scene,map,height,lights,palm:promenade.palm,pine,plants,props,paving,asphalt,strip,paint,elevated}
  let localSignals
  yield 'centro'
  if(viario){
    const streetView={...shoreView,viario,red:viario,gravel,batch}
    solares(streetView)
    publicSurfaces(streetView)
    markings(streetView)
    parkingLines(streetView)
    shoreSurface(streetView)
    localSignals=streetFurniture(streetView)
    hileras(streetView);sueltos(streetView)
    if(town){oliverMetge(streetView);fontSenyor(streetView)}
    yield 'viario'
    let ultima=performance.now()
    for(const [i,lot] of viario.lots.entries()){
      if(performance.now()-ultima>400){yield 'lote '+i;ultima=performance.now()}
      const lotView={...streetView,viario:lot}
      publicSurfaces(lotView)
      lot.draw?.(lotView)
    }
    sueloCosturas(streetView,map.roads)
    singulares(streetView)
  }
  yield 'singulares'
  if(town)castelloView({...shoreView,batch,breezes})
  if(town)eveningView({...shoreView,batch})
  heliopolis(shoreView)
  if(summer)summerView({...shoreView,batch,plan:summer})
  terrersView({...shoreView,gravel})
  corteView(shoreView)
  schoolView(shoreView)
  torreonView({...shoreView,gravel})
  coast({...shoreView,gravel})
  if(map.airfield){
    serradal({...shoreView,gravel})
    pinar({...shoreView,gravel})
    marjaleria(shoreView)
  }
  yield 'playas'
  const glow=streetGlow(lights),roadSurface=tarmac(glow)
  yield* asphalt.flush(scene,null,roadSurface)
  if(corridor)mountainPass(scene,buildings,height,roadSurface,viario)
  yield* paint.flush(scene,grain('#e5e1d7',58),m=>{m.name='Marcas viales';planar(m,3)})
  yield 'calzadas'
  const tile=slabs(),pave=streetFinish(tile,'pavers',3.3,glow)
  yield* elevated.flush(scene,tile,m=>{
    const {uv,color}=m.geometry.attributes
    for(let i=0;i<uv.count;i++){
      const side=uv.getY(i)
      color.setXYZ(i,side?.81:.91,side?.77:.89,side?.72:.87)
    }
    pave(m)
  })
  yield* paving.flush(scene,tile,pave)
  yield 'aceras'
  // Block geometry follows the actual outlines in data mode. Texture scale is per storey.
  const wallMap=residentialAtlas(options.small)
  if(corridor)highlands({scene,map,buildings,height,props,plants,solid:mapIndex,outcrop})
  const windows=materials.env.night
  const groundMap=grain('#eeeade',59)
  yield* gravel.flush(scene,groundMap,m=>planar(m,2.4))
  yield* cesped.flush(scene,null,m=>{m.name='Césped';m.material=cespedDeSuelo()})
  const shopMap=storefrontAtlas(catalog,options.small)
  materials.extraFacades.value=storefrontAtlas(catalog,options.small,1)
  yield 'monte'
  const zones=residency({shopMap,props,height,edge,wallMap,materials,fronts,townMap:townMap(labels),...options})
  const poolAt=poolIndex(map)
  const area=region(map,height,mapIndex,edge,{...props,Seto:plants.Seto,Flor:plants.Flor},soil,ocean.material.uniforms,poolAt,survey.trees,scene,options.small)
  const stream=blockStream(scene,volumes,function* (root,group,cx,cz,size){
    landmarks(root,cx,cz,size,height,materials)
    yield
    const land=yield* area.pasos(root,cx,cz)
    yield
    if(land.p.length)land.paint(root,groundMap)
  },zones,!!map.airfield)
  for(let j=0;j<3;j++)pine(-8,-12-j*4,5+rng()*2)

  // Measured relief beyond the playable coastal plain.
  let mountains
  if(map.grid){
    const landform=new Surface()
    function point(x,z){
      const h=height(x,z)
      return [x,bajoSierra(x,z,h)-hunde(x,z)-(map.airfield&&z>4610&&x>480&&h<4?1.17:7),z]
    }
    for(let x=-9000;x<(map.airfield?3100:2000);x+=50)for(let z=-7000;z<(map.airfield?8200:6400);z+=50){
      if(x>edge(z)-24)continue
      const a=point(x,z),b=point(x+50,z),c=point(x+50,z+50),d=point(x,z+50)
      landform.quad(a,d,c,b,a[1]>350?'#879387':'#588276')
    }
    if(map.airfield){
      // Low-detail coast beyond the flying limits. This also covers the
      // lower part of a portrait camera when turning over the marjal.
      for(const [z,end] of [[8200,18200],[-7000,-18000]]){
        const edgeX=Math.floor((edge(z)-24)/50)*50+50
        for(let x=-9000;x<edgeX;x+=50){
          const a=point(x,z),b=point(x+50,z)
          landform.quad(a,b,[x+50,-3,end],[x,-3,end],'#588276')
        }
      }
    }
    mountains=landform.flush(scene)
    if(options.small)packSurface(mountains.geometry)
    mountains.material.onBeforeCompile=shader=>landscape(shader,soil,true)
  }
  yield 'relieve'
  // Local details. Put lamp heads and shop signs on the actual roadside.
  gardens(scene,props,plants,height,promenade,map,mapIndex)
  if(map.street)residential({scene,street:map.street,built:mapIndex,height,props,plants,pave,lights,materials})
  for(const [i,name] of [[3,'SANT TOMÀS'],[12,'ELS DOLORS'],[5,'DOLORETES'],[8,'EL PALMERAR'],[4,'SANTA ÀGUEDA'],[6,'ESTACIÓ']]){
    if(town&&(i===4||i===6))continue
    const a=nearRoad(map.roads,...map.sites[i][1],r=>!r.walk)
    const x=a.x+cos(a.yaw)*(a.r.w/2+2),z=a.z+sin(a.yaw)*(a.r.w/2+2)
    const party=i===3||i===12
    if(!town||i!==3){
      block(dark,x,1.5,z,.14,3,.14)
      sign(scene,name,x,3.6,z,-a.yaw-PI/2,5,1.15,party?'#7c255d':'#155558')
    }
    if(party){
      const light=new T.PointLight(i===3?0xff3ea8:0x42dbff,0,23)
      light.position.set(x,height(x,z)+3,z)
      // The club and the town-centre terraces are out of each other's
      // light radius. One pair of lamps can serve both, including Eco.
      if(town?.sala){
        const [u,v,h]=town.sala.lamps[clubs.length]
        light.userData.square=light.position.clone()
        light.userData.sala=new T.Vector3(u,height(u,v)+h,v)
      }
      scene.add(light);clubs.push(light)
    }
  }
  const lampMat=new T.MeshBasicMaterial({color:'#fff3ae'})
  const localLights=lights.length
  for(const r of map.roads)if(!r.walk&&!r.coastal&&r.w>=6&&!(town&&streetType(r))){
    if(town&&castelloRoads.has(r.id))continue
    for(let i=1;i<r.p.length;i++){
      const a=r.p[i-1],b=r.p[i],l=dist(a,b)
      if(map.street&&isSection(r,a,b))continue
      for(const [x,z] of lampSites(r,a,b,l)){
        if(inPromenade(x,z)||inTerrers(x,z)||inCorte(x,z)||mapIndex(x,z,.15))continue
        const replaced=enPasoAP(x,z)||viario?.runs.has(r.id)&&inA(x,z)||lotAt(viario,x,z)?.runs.get(r.id)?.lit||lotAt(viario,x,z)?.sinPostes?.(x,z)
        // Los caminos rurales no llevan farolas, tampoco al cruzar la franja de la N-340.
        if(!replaced&&!viario?.lots?.some(l=>l.runs.get(r.id)?.sinFarolas)){
          // Delante de una puerta estorba: se corre hasta su pilar.
          const [fx,fz]=lejosDePuertas(lotPlan(map).rows,...aLaAcera(viario,x,z),(u,v)=>!mapIndex(u,v,.15)&&!enCalzada(viario,u,v))
          add(tube,'#374857',fx,2.62,fz,.072,5.24,.072)
          add(tube,'#29363c',fx,.32,fz,.132,1.36,.132)
          add(tube,'#434947',fx,5.18,fz,.27,.11,.27)
          add(cone,'#29363c',fx,5.77,fz,.48,.29,.48)
          lights.push([fx,height(fx,fz)+5.41,fz])
        }
        if(rng()<.44&&!main.includes(r)){
          const tx=x+(b[0]-a[0])*2.4/l,tz=z+(b[1]-a[1])*2.4/l
          if(!mapIndex(tx,tz,1)&&!poolAt(tx,tz,.56)&&!storefrontView(tx,tz,1.36)){
            // Advance the same seed even when a surveyed row replaces
            // this lamp and tree. Keep the rest of the city stable.
            if(tx< -595&&tx> -1440&&tz> -720&&tz<260){
              const yaw=rng()*6
              if(!replaced&&!enElies(tx,tz)){const [ox,oz]=aLaAcera(viario,tx,tz);add(props.Olivo,0xffffff,ox,-.16,oz,1.18,1.42,1.18,yaw)}
            }else if(replaced||juntoRotonda(viario,tx,tz)){rng();rng();rng()}
            else pine(...aLaAcera(viario,tx,tz),5+rng()*3)
          }
        }
      }
    }
  }
  const bulbs=new T.InstancedMesh(ball,lampMat,lights.length)
  lights.forEach((v,i)=>{
    const shape=v[4]==='globe'?[.079,.088,.079]:v[3]==='tomas'?[.179,.26,.179]:v[3]==='bayer'?[.225,.245,.225]:
      i<localLights?[.24,.051,.147]:[.24,.23,.24]
    bulbs.setMatrixAt(i,new T.Matrix4().makeScale(...shape).setPosition(...v))
  })
  scene.add(bulbs)
  const updateBulbs=options.small?localBulbs(bulbs,lights):null
  if(town)for(const [x,z,h] of palmeras)palms.planta({x,y:height(x,z),z,h,talla:.8,vence:.02,giro:x,especie:'datilera'})
  yield 'farolas'
  promenade.flush();batch.flush();palms.montar()
  yield 'piezas'
  const legacySignals=map.street?undefined:plazas(scene,map,height,props,materials)
  const signals=(time,light)=>{legacySignals?.(time,light);localSignals?.(time);anochece(1-light)}
  const horizon=outerBlocks(scene,volumes,height,edge,stream,fronts)
  return {palms,updateBulbs,signs,horizon,farView,localShops,environment:materials.env,stream,signals,lights,windows,buildings,dome,ocean,obstacles,clubs,lampMat,mountains,glow,breezes}
}
