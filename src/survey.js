import {laderas} from './laderas/plan.js'
import {solidos as escalones} from './calleviva/escaleras.js'
import {solidos as cunetas} from './campo/cunetas.js'
import {promenadeGround,inPromenade,coastCrossings} from './heliopolis.js'
import {lineX,elevation,rect} from './geo.js'
import {cross,towers} from './visits.js'
import {roadsideColliders} from './desert.js'
import {solidosJuegos} from './juegos.js'
import {solidosTunel} from './campo/tunel.js'
import {solidosBordes} from './campo/bordes.js'
import {solidosPont} from './singulares/pontFerro.js'
import {playingFields} from './playingFields.js'
import {lodgingPlan} from './lodgings.js'
import {terracedPlots} from './patioRows.js'
import {shopLevel,supermarket} from './parcelasA/compra.js'
import {clinicLevel} from './parcelasA/clinica.js'
import {approachSteps} from './parcelasA/desnivel.js'
import {lotPlan} from './parcelasA/parcelas.js'
import {rowGardens,frontGardens} from './rowGardens.js'
import {railPlan} from './ferrocarril.js'
import {bayerPlan} from './bayer.js'
import {tomasPlan} from './santTomas.js'
import {pinarPlan} from './pinarlandia.js'
import {nordPlan} from './nord.js'
import {plazaPlan} from './plaza.js'
import {ribaltaPlan} from './ribalta.js'
import {eurosolPlan} from './eurosol.js'
import {summerPlan} from './summer.js'
import {eveningPlan} from './evening.js'
import {oliveresPass} from './oliveresPass.js'
import {townPlan} from './town.js'
import {castelloPlan} from './castello.js'
import {villasPlan} from './villas.js'
import {avenidaDCentro} from './parcelasD/centro/avenida.js'
import {schoolPlan} from './sailing.js'
import {cortePlan} from './corte.js'
import {torreonPlan} from './torreon.js'
import {terrersPlan,inTerrers} from './terrers.js'
import {viarioPlan} from './viario/plan.js'
import {lotPavement} from './viario/lots.js'
import {bordesDSur,medidoDSur} from './parcelasD/sur/ferrandis.js'

// Local northward chainage is decreasing Z. Dimensions are visual estimates in metres.
// OSM 23995838 (road), 95948733 (cycle path), and the four crossing ways.
export const crossings=[
 [586081048,1039.3],[586081049,871.3],[586081050,833.1],[586081051,723.1],[586081052,548.3],[586081053,415.9]
]
export const junctions=[1030.7,866.4,732.7,653.4,577.2,521.6,427.7]
// Height on the avenue, side and length. Two of them stop at the wall of the
// villa they used to run into.
export const returns=[[862.94,-1],[839.4,1],[835.65,1],[788.61,1,5.42],[785.22,1,2.92],[727.2,1],[723.46,1],[1027,-1],[1034.3,-1]]
export const gaps=[1030.7,837.5,787,725.3,528.15]
export const lo=396.6,hi=1045
export const isSection=(r,a,b)=>!r.walk&&r.name.includes('Ferrandis')&&
 Math.max(a[1],b[1])>=lo&&Math.min(a[1],b[1])<=hi&&Math.abs(a[0]+145)<60

// Observed frontage types, not surveyed property boundaries. Side -1 is inland.
export const frontage={
 '-1':[[432,'stone'],[476,'iron'],[525,'white'],[578,'garden'],[616,'timber'],[654,'white'],[706,'timber'],[738,'garden'],[813,'clay'],[840,'shops'],[865,'hedge'],[922,'park'],[940,'garden'],[1001,'white'],[1031,'garden'],[1046,'stone']],
 '1':[[428,'iron'],[472,'stone'],[550,'white'],[564,'shops'],[595,'slats'],[638,'hedge'],[680,'white'],[722,'slats'],[754,'scallop'],[763,'shops'],[772,'scallop'],[799,'stone'],[834,'iron'],[872,'white'],[901,'slats'],[934,'picket'],[991,'peach'],[1046,'white']]
}
export const access=(z,k)=>k<0?junctions.some(j=>Math.abs(z-j)<3.35):gaps.some(j=>Math.abs(z-j)<1.55)
export const gate=(z,k)=>(k<0?[458,481,544,571,603,632,681,719,757,811,844.8,943.8,984,1010]:[408,450,503,547,610,673,701,740,791,821,875,904,954,980,1015]).some(j=>Math.abs(z-j)<1.88)
export const dropped=z=>crossings.some(([,c])=>Math.abs(z-c)<2.05)
export function survey(map){
 const center=map.roads.find(r=>!r.walk&&r.name.includes('Ferrandis')&&r.p.some(p=>p[1]===871.3))
 const road={...center,p:[...center.p, ...map.roads.find(r=>r.p.some(([x,z])=>z===415.9&&x===-197.2)&&!r.walk).p.slice(1)]}
 const line=road.p.slice().sort((a,b)=>a[1]-b[1])
 const x=z=>lineX(line,z)
 const angle=z=>Math.atan2(x(z-.25)-x(z+.25),.5)
 const pos=(z,d=0)=>[x(z)+d,z]
 const obstacles=[],runs=[],parked=[]
 function area(z,d,w,l,parked=false){
   obstacles.push({parked,p:[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>pos(z+i*l/2,d+j*w/2))})
 }
 const medidos=avenidaDCentro(map)
 for(const k of [-1,1]){
   const cuts=[lo,hi,...medidos[k].flat(),...bordesDSur(k),...frontage[k].map(a=>a[0]),...line.map(p=>p[1])]
   for(const c of (k<0?junctions:gaps))for(const j of [-1,1])cuts.push(c+j*(k<0?3.35:1.55))
   for(let z=lo;z<hi;z+=.25)if(gate(z,k)!==gate(z-.25,k))cuts.push(z-.125)
   const sorted=[...new Set(cuts.filter(c=>c>=lo&&c<=hi))].sort((a,b)=>a-b)
   for(let i=1;i<sorted.length;i++){
     const a=sorted[i-1],b=sorted[i],z=(a+b)/2
     if(access(z,k)||medidos[k].some(([l,r])=>z>l&&z<r)||medidoDSur(k,z))continue
     const style=gate(z,k)?'gate':frontage[k].find(([end])=>z<end)[1]
     runs.push({a,b,k,style})
     if(!['park','shops'].includes(style))area(z,k*7.42,.23,b-a)
   }
 }
 for(const [i,z] of [438,446,452,469,482,493,505,512,535,558,567,590,597,612,619,635,643,670,688,714.7,749,755.5,768,775,782,807,814,820,855,862,884,890,897,904,911,930,936,995,1002,1018].entries()){
   // El primer sitio es el andén de contenedores del 35 (residential.js).
   if(!i){area(437.6,-4.5,2,8.8);continue}
   const p=pos(z,-4.43)
   parked.push({p,a:angle(z)+Math.PI,v:0,parked:true,seed:((i*37+13)%101)/101})
   area(z,-4.43,1.88,4.52,true)
 }
 for(const [a,e] of tapia75)area((a+e)/2,-22.5,.22,e-a)
 for(const [z,k,l=8.14] of returns)area(z,k*(7.34+l/2),l,.2)
 area(960,-7.07,.23,3.8)
 area(962.98,-6.14,.28,1.33)
 for(const z of [923,849,690])area(z+.75,-4.66,.99,2.9)
 for(const z of [783,840.75,1027.9])area(z,5.73,.062,2.59)
 const marks=crossings.map(([id,z])=>({id,z,p:pos(z),a:angle(z)}))
 const promenade=promenadeGround(map,obstacles,parked),coastMarks=coastCrossings(map)
 const inland=inlandPlan(map,obstacles,parked),{terrers}=inland
 const steps=approachSteps(lotPlan(map),inland.height)
 function pavement([px,z]){
   const landing=steps?.(px,z)??(inland.plaza&&(clinicLevel(px,z)??shopLevel(px,z)))
   if(landing)return landing
   if((z>4392||z>4320&&px>880)&&map.airfield)return map.airfield.pavement([px,z])
   if(z<lo)return inland.northPavement(px,z)
   // El corte de la playa (Z = 396,6) atraviesa D1 tierra adentro.
   // Consultar también el arco de Querol que sale de la cuadrícula.
   const calle=inland.viario?.d1?.pavement(px,z)
   if(calle)return calle
   const arcade=inland.eurosol?.pavement(px,z)
   if(arcade!==undefined)return arcade
   const mat=inland.summer?.pavement(px,z)
   if(mat)return mat
   if(inPromenade(px,z))return promenade([px,z])
   const deck=inland.town?.montornes?.pavement(px,z)||inland.town?.miradores?.pavement(px,z)||inland.town?.sala?.pavement(px,z)||inland.town?.kart?.pavement(px,z)||inland.school?.pavement(px,z)
   if(deck)return deck
   if(inTerrers(px,z))return terrers.paved(px,z)
   if(z>890&&z<2120&&px>-220&&px<0&&(z>hi||px>-98))return terrers.deck(px,z)
   if(z<lo||z>hi||px< -216||px> -98)return 0
   const d=px-x(z),w=Math.abs(d)
   if(d<0&&z>813&&z<840&&w>7.44&&w<10.6)return .105
   if(w<5.55||w>7.44||(d<0&&access(z,-1)))return 0
   return dropped(z)&&w<6.56?.035:.115
 }
 function yieldDistance(v,pedestrians){
   let gap=v.p[1]>3350?coastalYield(coastMarks,v,pedestrians):inland.yieldDistance(v,pedestrians)
   if(v.p[1]>hi+32||v.p[1]<lo-32)return gap
   for(const mark of marks){
     const dir=Math.cos(v.a-mark.a),ahead=(v.p[1]-mark.z)*Math.sign(dir)
     if(Math.abs(dir)<.85||ahead<4.4||ahead>32||Math.abs(v.p[0]-x(v.p[1]))>3.4)continue
     if(pedestrians.some(([px,z])=>Math.abs(z-mark.z)<2.2&&Math.abs(px-x(z))<5.82))
       gap=Math.min(gap,Math.max(0,ahead-4.55))
   }
   return gap
 }
 return {road,x,pos,angle,runs,marks,coastMarks,pavement,...inland,yieldDistance}
}

function coastalYield(crossings,v,pedestrians){
 let gap=Infinity
 // In the two-way section a vehicle can approach from either side.
 // Test the same normal and tangent as the stripes, including on bends.
 for(const cross of crossings){
   if(Math.abs(v.p[1]-cross.z)>33)continue
   const {p,a,z,dual,enter=-4.45,leave=4.8,viario,approach}=cross
   if(approach){gap=Math.min(gap,approach(v,pedestrians));continue}
   const direction=Math.cos(v.a-a)
   if((dual?Math.abs(direction):direction)<.85)continue
   const c=Math.cos(a),r=Math.sin(a)
   const along=q=>(q[1]-z)*c-(q[0]-p[0])*r
   const lateral=q=>(q[0]-p[0])*c+(q[1]-z)*r
   const ahead=along(v.p)*Math.sign(direction)
   if(ahead<4.4||ahead>32||(viario?lateral(v.p)<enter||lateral(v.p)>leave:Math.abs(lateral(v.p))>3.4))continue
   if(pedestrians.some(q=>Math.abs(along(q))<2.2&&lateral(q)>enter&&lateral(q)<leave&&
     (!viario||leave-enter<14||Math.abs(lateral(q)-lateral(v.p))<6.45)))
     gap=Math.min(gap,Math.max(0,ahead-4.55))
 }
 return gap
}

// Switching the fictional promenade must not remove inland fixtures or barriers.
// Tapia entre el jardín del 75 y la piscina de detrás, a los lados de sus casetas: [de, a].
export const tapia75=[[880.2,884],[888.6,890],[893.8,918.4]]

export function inlandPlan(map,obstacles=[],parked=[],families){
 const height=elevation(map),town=townPlan(map,obstacles,parked,height)
 const pass=oliveresPass(map,height,obstacles)
 obstacles.push(...roadsideColliders(height.corridor),...solidosJuegos(),...solidosTunel(),...solidosBordes(),...solidosPont())
 if(height.corridor?.profiles.some(p=>p.kind==='bartolo')){
   obstacles.push({p:rect(...cross,3.9,3.9)})
   for(const [x,z,,w] of towers)obstacles.push({p:rect(x,z,w,w)})
 }
 const terrers=terrersPlan(map,obstacles,parked)
 const torreon=torreonPlan(map,obstacles)
 const school=schoolPlan(map,obstacles)
 const corte=cortePlan(map,obstacles,parked)
 const villas=villasPlan(map,obstacles)
 const castello=castelloPlan(map,obstacles,parked)
 const evening=eveningPlan(map,obstacles)
 const summer=summerPlan(map,obstacles,height)
 const eurosol=eurosolPlan(terrers,obstacles,height)
 const ribalta=ribaltaPlan(map,obstacles,eurosol)
 const bayer=bayerPlan(map,obstacles,parked)
 const rail=railPlan(map,obstacles,parked)
 const gardens=rowGardens(map,obstacles,families)
 const tomas=tomasPlan(map,obstacles)
 const pinar=pinarPlan(map,obstacles,parked,height)
 const nord=nordPlan(map,obstacles,parked,height)
 const plaza=plazaPlan(map,obstacles,eurosol?.surf,height)
 if(plaza)supermarket(obstacles,parked)
 const sports=playingFields(map,obstacles,parked)
 const hotels=lodgingPlan(map,obstacles,parked)
 if(map.airfield)parked.push(...map.airfield.parked)
 const patios=terracedPlots(map,obstacles,parked)
 const setbacks=frontGardens(map,obstacles,families)
 // The cadastral prepass supplies unfinished rows, before any front
 // gates exist. Model parking and ramps only after that pass, otherwise
 // a parked car can decide whether its own neighbouring fence exists.
 const viario=families?undefined:viarioPlan(map,setbacks.streetSide,obstacles,parked,torreon,corte)
 const northPavement=(x,z)=>lotPavement(viario,x,z)||corte?.pavement(x,z)||torreon?.pavement(x,z)||pinar?.pavement(x,z)||nord?.pavement(x,z)||villas?.pavement(x,z)||0
 function yieldDistance(v,pedestrians){
   const z=v.p[1],lot=viario?.lots.find(l=>l.inside(...v.p))
   // Al sur conviven los pasos de Ferrandis y los de cada lote de viario.
   if(z>1100&&z<2840)return Math.min(coastalYield(terrers.marks,v,pedestrians),lot?coastalYield(lot.marks,v,pedestrians):Infinity)
   if(corte&&z>246&&z<313)return coastalYield(corte.marks,v,pedestrians)
   if(lot)return coastalYield(lot.marks,v,pedestrians)
   if(viario&&z>-395&&z<33&&v.p[0]>-1115&&v.p[0]<-121)return coastalYield(viario.marks,v,pedestrians)
   return Infinity
 }
 // Bancales: solo con la ciudad terminada, nunca en los planos previos de cierres.
 if(!families)obstacles.push(...laderas(map).solidos,...escalones(map),...cunetas())
 return {obstacles,parked,town,height,pass,terrers,torreon,corte,school,villas,castello,evening,summer,eurosol,ribalta,plaza,nord,pinar,tomas,bayer,rail,gardens,patios,setbacks,hotels,sports,viario,northPavement,yieldDistance}
}
