import {setBack,fitGround} from './parcelasA/rasantes.js'
import {elevationWall,elevationTrim} from './parcelasA/relieve.js'
import {steppedFront,steppedDetail} from './painterView.js'
import {balconySkin,balconyTrim,returns} from './highBalconies.js'
import {endWall,endTrim} from './coastalEnds.js'
import {oriel,openBays} from './oriels.js'
import {distantShutters,homeBand} from './rowHomes.js'
import {verandaSkin,verandaTrim} from './verandaView.js'
import {patioStack} from './patioTrim.js'
import {gardenBands,raisedWindows} from './sideWalls.js'
import {distantScreens} from './gualHomes.js'
import {special,summitBlock} from './visits.js'
import {cladding,joinery,measureFront} from './fronts.js'
import {civicBlock,suspended,openCourt,railBlock,serraWings} from './civic.js'
import {apartmentTrim,apartmentBand,towerTone,towerRoof} from './promenadeFlats.js'
import {centreFinish,projectedRails} from './centreFinish.js'
import {bayerFinish} from './bayerFinish.js'
import {tomasFinish} from './tomasFinish.js'
import {pinarFinish} from './pinarFinish.js'
import {nordFinish} from './nordFinish.js'
import {plazaFinish} from './plazaFinish.js'
import {ribaltaFinish} from './ribaltaFinish.js'
import {tonoDeCasa} from './costuras/tonos.js'
import {tonoDePatio} from './costuras/patios.js'
import {hotelFinish} from './hotelBlocks.js'
import {skinStyle,courses} from './housing.js'
import {inTown} from './streets.js'
import {Color} from 'three'
import {covering} from './roofs.js'
import {random,dist,buildingIndex} from './geo.js'
import {Surface,box} from './art.js'
import {avenue} from './avenue.js'

const wall=['#fff5dc','#f9e3bb','#ffd4b0','#fffbf6','#efb496','#faf6ed','#eddbb8']
const roof=['#e4d6c6','#d78c64','#d2beb1','#ece4d3']
// The forward bays of the Hawai twins have continuous projecting galleries.
const hawaiBays=new Set(['116.3,2924.3','117.8,2930.2','121.6,2933','132.8,2951.2','135.1,2958','138.8,2960.5'])
function pack(surface){
 if(!surface.p.length)return null
 const {attributes}=surface.geometry()
 return Object.fromEntries(Object.entries(attributes).map(([k,a])=>[k,a.array]))
}

// The outer rings wind counterclockwise in XZ. Retain the UVs and put
// the normal on the street side for shadow bias, even from the air.
function outside(surface,a,b,c,d,tint,w=1,h=1,v=0,u=0){
 surface.tri(a,d,c,tint,[[u,v],[u,v+h],[u+w,v+h]])
 surface.tri(a,c,b,tint,[[u,v],[u+w,v+h],[u+w,v]])
}

// Sample one continuous run of windows around a rounded balcony.
// A window per cadastral chord would shrink the bays to a few cm.
function curvedBays(p,range){
 if(!range)return
 const [first,end]=range
 const offsets=[0]
 for(let i=first;i<end;i++)offsets.push(offsets.at(-1)+dist(p[i],p[(i+1)%p.length]))
 const total=offsets.at(-1),scale=Math.max(2,Math.round(total/2.09))/total
 return (i)=>i>=first&&i<end?[offsets[i-first]*scale,(offsets[i-first+1]-offsets[i-first])*scale]:null
}

// Single-storey workshop units have vehicle-height doors. Keep the
// footprint and level count, and use the same height at all detail levels.
const workshops={
 'morales-air-cooled':6.88,'almacen-municipal':7.11,reformamos:6.76,fobesa:6.62,
 'benimat-gamma':6.56,'aluminios-soliva':6.62,'hielos-la-polar':6.48,'motorcasim-s-l':6.51,'eventos-molimar':6.48,
 ofelia:5.35,'automecanica-jj':6.48,'caravanas-tauro':5.9,'carpinteria-lopez':5.3,'cooperativa-san-antonio':5.8,'heliodoro':5.2,'sport-salut':5.2}

// Both the synchronous fallback and the worker generate the same watertight roof outlines.
export function shell({group,seed}){
 const r=random(seed),skin=new Surface(),tops=new Surface(),town=new Surface(),shops=new Surface(),carpentry=new Surface()
 for(const block of group){
   const {p,h,base,holes=[],fronts,civic,foot,overhang,coastal,hotel}=block
   const band=block.home?.band??block.family?.band??hotel?.band??skinStyle(p[0],h,coastal)
   const generic=wall[Math.floor(r()*wall.length)]
   const tint=block.veranda?.cover.body??block.home?.tint??block.family?.tint??hotel?.body??towerTone(band)??generic,top=base+h,rings=[p,...holes]
   const arc=curvedBays(p,hotel?.arc)
   for(const ring of rings)for(let i=0;i<ring.length;i++){
     const span=ring===p&&arc?.(i)
     if(hotel?.oriel){oriel(tops,block,i,false);continue}
     const a=ring[i],b=ring[(i+1)%ring.length],len=dist(a,b)
     if(len<.02)continue
     const at=(pt,y)=>[pt[0],y,pt[1]]
     const front=ring===p&&fronts?.[i],bottom=front?.bottom??base
     const gallery=ring===p&&(block.balcony?.index===i?block:block.endWall&&returns(block,i))
     const elevation=ring===p&&block.elevations?.[i]
     if(elevation){
       elevationWall(tops,carpentry,block,i,elevation)
       if(front)cladding(town,{...front,elevation},a,b,bottom,front.lintel,tops,shops)
     }
     else if(gallery)balconySkin(tops,skin,gallery,false,outside)
     else if(ring===p&&block.endWall&&endWall(tops,block,i,false,outside)){
       // The side wall and its windows are already on the surveyed corner.
     }
     else if(front){
       // The measured elevation changes the visible plaster only. Preserve
       // the family's source colour for wings and later levels of detail.
       cladding(town,block.veranda?{...front,tint}:front,a,b,bottom,front.lintel,tops,shops)
       if(!front.veranda&&front.style==='side')gardenBands(tops,front,a,b,false)
       if(front.lintel<top)outside(tops,at(a,front.lintel),at(b,front.lintel),at(b,top),at(a,top),tint)
     }
     else if(ring===p&&block.veranda?.links[i])outside(tops,at(a,base),at(b,base),at(b,top),at(a,top),tint,0,0)
     else if(span)outside(skin,at(a,base),at(b,base),at(b,top),at(a,top),tint,span[1]/2,block.levels,band*courses,span[0]/2)
     else if(!civic&&len>1.8)outside(skin,at(a,base),at(b,base),at(b,top),at(a,top),tint,Math.max(.5,Math.round(len/3.3)/2),Math.round(h/3.1),band*courses)
     else outside(tops,at(a,base),at(b,base),at(b,top),at(a,top),civic||tint)
     const low=front?bottom-3:foot??base-3
     if(!elevation?.ground&&!front?.sills&&!overhang)outside(tops,at(a,low),at(b,low),at(b,bottom),at(a,bottom),civic||tint)
   }
   const cap=roof[Math.floor(r()*roof.length)]
   if(block.painter?.part===0)steppedFront(tops,block,false)
   verandaSkin(tops,block)
   if(hotel?.masia)openBays(tops,block,false)
   if(!block.shelter)covering(tops,block,hotel?.roof??towerRoof(band),cap,false,block.roofTone??tint)
 }
 const packet={skin:pack(skin),tops:pack(tops),town:pack(town),shops:pack(shops)}
 if(carpentry.p.length)packet.carpentry=pack(carpentry)
 return packet
}

// Instance records: primitive, packed colour, centre, scale and three Euler angles.
// One shared representation for web assets, worker and standalone HTML.
export const STRIDE=11
export function details({group,seed}){
 const result=[],color=new Color(),hit=buildingIndex(group)
 const writer={
   add(shape,c,x,y,z,w,h,d,ry=0,rx=0,rz=0){
     result.push(shape===box?0:1,color.set(c).getHex(),x,y,z,w,h,d,ry,rx,rz)
   },
   block(...args){this.add(box,...args)}
 }
 const front=avenue(null,null,{Balcon:true},random(seed),writer)
 for(const block of group){
   const {p,h,base,coastal,fronts,civic,overhang,hotel,home,levels,cover,veranda}=block
   if(block.painter){
     if(!block.painter.part)steppedDetail(writer,block)
     continue
   }
   if(block.balcony){balconyTrim(writer,block);continue}
   if(block.endWall){
     endTrim(writer,block)
     for(const i of block.endWall.returns??[])balconyTrim(writer,returns(block,i))
     continue
   }
   if(veranda)verandaTrim(writer,{p,h,base,veranda})
   if(cover?.ridges)patioStack(writer,{p,h,base,cover})
   if(overhang&&hotel?.parapet)projectedRails(writer,p,base,h,levels,hotel.parapet)
   if((overhang||civic)&&!fronts&&!block.elevations)continue
   const band=h>34?apartmentBand(...p[0]):undefined
   if(band!==undefined){apartmentTrim(writer,p,base,h,band);continue}
   let cornice=0
   for(let i=0;i<p.length;i++){
     const a=p[i],b=p[(i+1)%p.length],len=dist(a,b)
     const face=fronts?.[i]
     const elevation=block.elevations?.[i]
     if(elevation){
       elevationTrim(writer,block,i,elevation)
       if(face)joinery(writer,{...face,elevation},a,b,face.bottom,face.lintel-face.bottom)
       continue
     }
     if(veranda?.links[i])continue
     if(face){
       joinery(writer,face,a,b,face.bottom,face.lintel-face.bottom)
       continue
     }
     if(home||civic||hotel||a[1]>2924&&a[1]<2961&&hawaiBays.has(a.join(',')))continue
     if(a[1]>398&&a[1]<1060&&Math.abs(a[0]+156)<66){
       front.facade(a,b,len,base,h,hit)
       continue
     }
     if(len<5||len>55||h<3)continue
     const dx=(b[0]-a[0])/len,dz=(b[1]-a[1])/len,mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2
     // Covered central blocks use the surveyed edges only. The courtyard
     // behind a shop must not acquire another entrance or a second canopy.
     if(fronts&&inTown(mx,mz))continue
     const dir=hit(mx+dz*.7,mz-dx*.7,.1)?-1:1
     if(hit(mx+dz*dir,mz-dx*dir,.17))continue
     const rot=-Math.atan2(dz,dx)
     // Entrances and shade are restricted to long, exposed walls. The same
     // seed drives both precomputed assets and the local worker.
     const phase=Math.abs(Math.floor(mx*37+mz*79))
     const trim=['#367374','#a9533c','#365567','#4a634f','#c38943'][phase%5]
     const panel=(c,t,offset,y,w,h,d,tilt=0)=>writer.block(c,mx+dx*t+dir*dz*offset,base+y,mz+dz*t-dir*dx*offset,w,h,d,rot,tilt*-dir)
     if(len>5.7&&len<34&&cornice<2){
       const x=-(len*.5)+1.85
       panel('#f6e5c4',x,.04,1.37,2.4,2.74,.17)
       panel(trim,x,.159,1.31,1.64,2.58,.11)
       panel('#253f48',x,.233,1.56,1.37,1.89,.06)
       panel('#d6b780',x,.285,1.26,.051,2.53,.042)
       panel('#f7ecd5',x,.37,2.76,2.5,.123,.81)
       if(len>8&&h<10&&phase%3===0){
         panel('#8c8f89',1.77,.16,1.25,3.54,2.52,.13)
         for(let q=1;q<9;q++)panel('#a8aba5',1.77,.24,q*.27,3.51,.036,.036)
       }
     }
     if(coastal&&h>12&&dir*dz>.38){
       const x=mx+dir*dz*.47,z=mz-dir*dx*.47
       for(let y=3.1;y<h-.1;y+=3.1){
         writer.block('#fffaeb',x,base+y,z,len,.18,1.13,rot)
         writer.block('#85a7ac',x+dir*dz*.52,base+y+.5,z-dir*dx*.52,len,.78,.055,rot)
         if((phase+Math.round(y/3.1))%3===0)panel(trim,len*.19,.73,y+2.27,len*.42,.08,1.6,.33)
       }
     }else if(cornice++<2){
       if(h>6&&len>8){
         writer.block('#d4bda2',mx,base+h+.21,mz,len,.39,.19,rot)
         writer.block('#fff1de',mx,base+h+.44,mz,len+.03,.075,.256,rot)
       }
       writer.block('#fff1dd',mx,base+h,mz,len+.12,.19,.52,rot)
       writer.block('#ccae8c',mx,base+.27,mz,len,.54,.22,rot)
     }
   }
 }
 return new Float32Array(result)
}
export function recipe(group,cx,cz,height,edge,survey){
 let bierzo
 const buildings=group.filter(b=>!special(b)&&!summitBlock(b)&&!openCourt(b)&&!railBlock(b)).map(b=>{
   const {p,h:rawHeight,holes,arcade}=b
   const elevations=survey?.elevations?.get(b)
   const correction=elevations&&Object.values(elevations).find(t=>t.storeys)?.storeys
   const h=correction?.[1]??rawHeight
   const upper=b.p[0][0]===-224.5&&b.p[0][1]===1640.8&&b.levels===1
   let base=arcade?height(...arcade.datum)+arcade.base:
     upper?height(-203.766747,1637.317452)+1.88:height(...(survey?.joints?.get(b)??p[0]))
   const block={p,h,holes,base,levels:correction?.[0]??b.levels,coastal:p[0][0]>edge(p[0][1])-250}
   if(elevations)block.elevations=elevations
   if(b.roofRecord)block.roofRecord=b.roofRecord
   const painter=survey?.painters?.get(b)
   if(painter){
     block.base=height(...painter.a)
     block.painter=painter
     block.civic=painter.tint
     block.family={tint:painter.tint}
     return block
   }
   const high=survey?.high?.get(b)
   if(high?.datum)base=block.base=height(...high.datum)
   if(high?.endWall)block.endWall=high.endWall
   // A face that measures its own terraces replaces the inferred ones.
   if(high?.balcony&&!elevations?.[high.balcony.index]?.ownTerraces)block.balcony=high.balcony
   const family=high?.finish??survey?.finishes?.get(b)??tonoDeCasa(b)??tonoDePatio(b)
   if(family)block.family=family
   if(family?.patio){
     // Cuerpo interior sin medir: el color de su casa, sin portales ni cornisas de catálogo.
     block.home=family
     if(family.liso)block.civic=family.tint
     if(family.losa)block.losa=family.losa
   }
   const veranda=survey?.verandas?.get(b)
   if(veranda)block.veranda=veranda
   const cover=veranda?.cover??survey?.covers?.get(b)
   if(cover)block.cover=cover
   const profile=survey?.roofFamilies?.get(b)
   if(profile&&!cover)block.profile=profile
   if(suspended(b)){
     // Ceiling clearance is measured from the highest corner of the span.
     block.base=Math.max(...p.map(v=>height(...v)))+3.09
     block.foot=block.base;block.overhang=true
     const finishes=tomasFinish(b)||bayerFinish(b)||centreFinish(b)
     if(finishes)block.hotel=finishes
     return block
   }
   const hotel=hotelFinish(b)||ribaltaFinish(b)||plazaFinish(b)||nordFinish(b)||pinarFinish(b)||tomasFinish(b)||bayerFinish(b)||centreFinish(b)
   if(hotel){
     block.hotel=hotel
     if(hotel.datum)base=block.base=height(...hotel.datum)
     if(hotel.plinth)block.base+=hotel.plinth
     block.h=Math.min(hotel.maximum??Infinity,Math.max(h,hotel.minimum||0))
     if(hotel.band==null||b.levels===1)block.civic=hotel.body
   }
   const civic=arcade||upper?'#fcf5e8':civicBlock(b)
   if(arcade?.raised||upper){block.foot=base;block.overhang=true}
   if(civic)block.civic=civic
   const fronts=survey?.get(b)
   if(fronts){
     block.fronts={}
     for(const [i,face] of Object.entries(fronts)){
       const a=p[i],end=p[(Number(i)+1)%p.length]
       const fixed=face.style==='side'||arcade||upper||hotel?.plinth||hotel?.datum
       const f=measureFront(face,a,end,block.levels,fixed?()=>base+(hotel?.plinth||0)+.08:height)
       if(veranda?.links[i])f.veranda=true
       block.fronts[i]=f
       if(f.module&&(f.style!=='side'||!block.home)){
         // Continue the same finish around the sides at every distance.
         block.home=block.family??{tint:f.tint,band:homeBand(f)}
         if(cover?.own)block.home={...block.home,tint:cover.body}
       }
       if(f.style==='school'||f.style==='side')continue
       // A first vertex at the downhill end of a long parcel can put the
       // opposing door under the roof. Raise the datum for the whole volume.
       const step=Math.max(0,...(f.sills||[]).map(y=>y-f.bottom),...(f.stores||[]).map(s=>s.ground-f.bottom))
       block.base=Math.max(block.base,f.bottom+(2.55+step)*block.levels-h)
     }
     if(block.base>base)block.foot=base-3
     const shed=b.levels===1&&Object.values(block.fronts).flatMap(f=>f.stores||[]).find(t=>workshops[t.id])
     if(shed)block.h=Math.max(h,workshops[shed.id])
     const roof=block.base+block.h
     for(const [i,f] of Object.entries(block.fronts)){
       if(f.style==='side'){
         f.bottom=block.base
         f.lintel=roof
         continue
       }
       f.lintel=f.style==='school'?Math.max(roof,f.bottom+(p[i][0]===-1443.5?6.35:3.3)):
         shed?roof:Math.min(roof,f.bottom+(hotel?.floorHeight??3.72)*block.levels)
     }
   }
   if(elevations){setBack(block);fitGround(block,height)}
   const wings=serraWings(block)
   if(wings){
     // Split the back wall here. Both decorated edges keep their
     // exact length, winding and anchors in the two smaller outlines.
     delete block.roofRecord
     const front=block.fronts
     bierzo={...block,p:wings[1],fronts:front?.[6]?{2:front[6]}:undefined}
     block.p=wings[0]
     block.fronts=front?.[9]?{4:front[9]}:undefined
   }
   return block
 })
 if(bierzo)buildings.push(bierzo)
 const lofts=buildings.flatMap(b=>b.loft?[b.loft]:[])
 buildings.push(...lofts)
 return {seed:(cx*13841+cz*9427+517)>>>0,group:buildings}
}

// A single, untextured mesh for the skyline. Keep the true plan and courtyards.
// Merge the foundation with the elevation to save a quad per edge.
export function skyline({group,seed}){
 const r=random(seed),far=new Surface()
 for(const block of group){
   const {p,h,base,holes=[],foot=base-3,hotel}=block
   const band=h>34?apartmentBand(...p[0]):undefined
   const generic=wall[Math.floor(r()*wall.length)]
   const tint=block.veranda?.cover.body??block.home?.tint??block.family?.tint??hotel?.body??towerTone(band)??generic,top=base+h,rings=[p,...holes]
   const arc=curvedBays(p,hotel?.arc)
   for(const ring of rings)for(let i=0;i<ring.length;i++){
     const span=ring===p&&arc?.(i)
     if(hotel?.oriel){oriel(far,block,i,true);continue}
     if(ring===p&&block.elevations?.[i]){
       elevationWall(far,null,block,i,block.elevations[i])
       continue
     }
     const gallery=ring===p&&(block.balcony?.index===i?block:block.endWall&&returns(block,i))
     if(gallery||ring===p&&block.endWall&&endWall(far,block,i,true,outside)){
       if(gallery)balconySkin(far,far,gallery,true,outside)
       const [a,b]=ring[i],[c,d]=ring[(i+1)%ring.length]
       outside(far,[a,foot,b],[c,foot,d],[c,base,d],[a,base,b],tint,0,0)
       continue
     }
     const [a,b]=ring[i],[c,d]=ring[(i+1)%ring.length]
     const face=ring===p?block.fronts?.[i]:null
     const bays=face?.bays??Math.max(1,Math.round(Math.hypot(a-c,b-d)/3.3))
     // Extend the quad below ground, keeping its window grid above
     // the pavement. The buried foundation is never another storey.
     const rows=face?.levels??block.levels??Math.max(1,Math.round(h/3.1))
     const bottom=face?.bottom??base
     const v=(foot-bottom)*rows/Math.max(.1,top-bottom)
     if(block.painter){
       outside(far,[a,foot,b],[c,foot,d],[c,top,d],[a,top,b],tint,0,0)
       continue
     }
     if(face?.module?.leaves){
       distantShutters(far,face,[a,b],[c,d],foot,top)
       continue
     }
     if(face?.module?.type==='screens')distantScreens(far,face,[a,b],[c,d],bottom,top)
     // The distant window shader still needs the original number of
     // openings even where we draw an arch or a projecting bay.
     const paint=block.veranda?tint:face?.tint??tint
     if(face?.module?.starts){
       raisedWindows(far,face,[a,b],[c,d],foot,top,paint,outside)
       continue
     }
     outside(far,[a,foot,b],[c,foot,d],[c,top,d],[a,top,b],paint,span?.[1]??bays,rows-v,v,span?.[0])
   }
   const cap=roof[Math.floor(r()*roof.length)]
   if(block.fronts)for(const [i,face] of Object.entries(block.fronts)){
     if(!face.veranda&&face.style==='side'&&(face.module.balcony||face.module.loggia!=null))gardenBands(far,face,p[i],p[(Number(i)+1)%p.length],true)
   }
   if(block.painter?.part===0)steppedFront(far,block,true)
   verandaSkin(far,block,true)
   if(hotel?.masia)openBays(far,block,true)
   if(!block.shelter)covering(far,block,hotel?.roof??towerRoof(band),cap,true,block.roofTone??tint)
 }
 return {tops:pack(far)}
}
