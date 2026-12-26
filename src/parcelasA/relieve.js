import {rake} from '../parcelasB4/hastialesPaseo.js'
import {whiteArcade} from '../parcelasB4/arqueria.js'
import {flatPatio,steelFrames} from '../parcelasB4/marquesinas.js'
import {tiledCorner} from '../parcelasB4/alero.js'
import {returnRail,openGlazing} from '../parcelasB4/balconSequiota.js'
import {stoneGable} from '../parcelasB4/hastial.js'
import {temple} from '../parcelasB4/templete.js'
import {medallion} from '../parcelasB4/medallon.js'
import {foldedBalconies} from '../parcelasB4/balconQuiebro.js'
import {crown} from '../parcelasB4/remates.js'
import {stepped,bowed,cornerRibbon,planters} from '../parcelasB4/miradores.js'
import {entryWall} from '../parcelasB4/zaguanes.js'
import {colonFace} from '../parcelasB4/frenteColon.js'
import {twinGables,standFace} from '../parcelasB4/naves.js'
import {reveal,fanlight} from '../parcelasB4/carpinteria.js'
import {porticoVegas} from '../parcelasB3/plantaVegas.js'
import {towerSkin} from '../parcelasB3/pilaresVegas.js'
import {glazedBay,pediment} from '../parcelasB3/miradorSalmon.js'
import {shoulders} from '../parcelasB3/perfiles.js'
import {curvedTerrace,archMould,aqua} from '../parcelasB3/miradores.js'
import {classroom} from '../parcelasB3/aulas.js'
import {sunScreens} from '../parcelasB3/celosias.js'
import {unfinished} from '../parcelasB3/obra.js'
import {openGallery} from './terrazasAbiertas.js'
import {piercedParapet,screenTerrace,timberGable,crossGuards} from './peinetas.js'
import {drum} from './cilindro.js'
import {perforations} from './bloquesCalados.js'
import {locksmith,streetScreen} from './cerrajeria.js'
import {cornerSlab} from './voladizos.js'
import {curvedLoggias} from './mediasLunas.js'
import {terraceRun} from './balconadas.js'
import {foldingGallery} from './curvas.js'
import {corteksim} from './corteksim.js'
import {gardenPorch} from './esquinero.js'
import {solana} from './solanas.js'
import {curtainWall,warehouse,glassReturn,shopDisplays} from './lunas.js'
import {cornerGallery} from './miradores.js'
import {sheetMetal} from './chapa.js'
import {portico} from './galerias.js'
import {joinery} from './jambas.js'
import {roundStair,shades} from './torreta.js'
import {woodwork} from './contraventanas.js'
import {stationDetails} from './anden.js'
import {lozenges} from './rombos.js'
import {roofline} from './tejados.js'
import {sierra} from '../singulares/sierra.js'
import {hall} from './central.js'
import {loggias} from './terrazas.js'
import {dist} from '../geo.js'
import {tile} from './piezas.js'

const ivory='#fff7e7',steel='#282b2d',shadow='#796c5c',clay='#bd6543',white='#ffffff'
const farTone={mallorquin:'#bf9361',portada:'#5b4035',gozne:'#946042',lavanda:'#eadeed',galon:'#b9b8b2',arco:'#814f37',portal:'#674532',cerrada:'#d4cebf',galeria:'#afa89c',sol:'#b8a896',lacado:'#875138',persiana:'#b7b5ac',mate:'#b6c8c8',azulejo:'#216e58',ojo:ivory,tejas:clay}
const guards=['roseton','lazada','madera','escocia','reja','forja','barras','baranda','calado','floron','balaustre','rombos','remate','tijera','celosia']
const include=(level,lo=1,hi=Infinity)=>level>=lo&&level<=hi

// A fractional coordinate runs from left to right AS SEEN FROM THE STREET.
// Width, projection, sill and head heights are in game metres. The surveyed
// edge, ground samples, existing shop and roof datum are never scaled.
export function axes(block,i){
 const {p,fronts}=block,face=fronts?.[i],extra=block.elevations?.[i]?.screen?.[0]??0
 const levels=block.levels+extra
 const a=p[i],b=p[(Number(i)+1)%p.length],length=dist(a,b),side=face?.side??-1
 const dx=(b[0]-a[0])*side/length,dz=(b[1]-a[1])*side/length
 const datum=block.elevations?.[i]
 const bottom=(datum?.commonFloors?block.base:datum?.datum??face?.bottom??block.base)+(datum?.tallShop??0)
 const mx=(a[0]+b[0])*.5,mz=(a[1]+b[1])*.5
 const point=(u,y,v)=>[mx+dx*u-dz*v,bottom+y,mz+dz*u+dx*v]
 const level=((face?.lintel??(block.base+block.h))-bottom)/block.levels
 const height=block.base+block.h-bottom+level*extra
 return {point,length,bottom,height,level,levels,rot:-Math.atan2(dz,dx),at:t=>(t-.5)*length}
}

function brush(walls,tiles,point){
 const quad=(c,a,b,d,e)=>walls.quad(a,b,d,e,c,0,0)
 const panel=(c,u,y,z,w,h,name)=>{
   const a=point(u-w/2,y,z),b=point(u+w/2,y,z),d=point(u+w/2,y+h,z),e=point(u-w/2,y+h,z)
   if(tiles&&name)tile(tiles,name,a,b,d,e,c)
   else if(name&&guards.includes(name))quad(c,point(u-w/2,y+h*.76,z),point(u+w/2,y+h*.76,z),d,e)
   else quad(!name||c!==white?c:farTone[name]??'#48616a',a,b,d,e)
 }
 function repeat(c,u,y,z,w,h,name,unit=2.2,rows=1){
   if(!name||!tiles)return panel(c,u,y,z,w,h,name)
   const n=Math.max(1,Math.round(w/unit))
   for(let j=0;j<n;j++)for(let k=0;k<rows;k++)panel(c,u+w*((j+.5)/n-.5),y+h*k/rows,z,w/n,h/rows,name)
 }
 // Projecting slab with side returns, upper surface, fascia and soffit.
 function slab(c,u,y,w,h,d,back=0){
   const l=u-w/2,r=u+w/2
   const a=point(l,y,d),b=point(r,y,d),e=point(l,y+h,d),f=point(r,y+h,d)
   const g=point(l,y,back),j=point(r,y,back),k=point(l,y+h,back),m=point(r,y+h,back)
   quad(c,a,b,f,e);quad(c,e,f,m,k);quad(c,g,j,b,a)
   quad(c,g,a,e,k);quad(c,b,j,m,f)
   if(Math.abs(back)>.02)quad(c,j,g,k,m)
 }
 return {panel,repeat,slab,quad}
}
// Curved balconies on Sant Tomàs. Both models retain the plan outline,
// solid end panels and apparent depth. Only the close model needs bars.
function bow(brush,tiles,point,x,y,w,d,curve,kind,c,trim,level){
 const {quad}=brush,closed=kind==='oriel'
 const guard=kind==='trama'?'trama':'barras'
 const n=kind==='corte'?3:tiles?8:4
 const depth=k=>d-curve*(2*k/n-1)**2
 const a=(k,h,z=depth(k))=>point(x+(k/n-.5)*w,y+h,z)
 const rise=closed?.696:.097
 for(let k=0;k<n;k++){
   const j=k+1
   const band=(l,r,c,name)=>{
     const p=[a(k,l),a(j,l),a(j,r),a(k,r)]
     if(tiles&&name)tile(tiles,name,...p,c)
     else if(name!=='barras')quad(c,...p)
   }
   quad(trim,a(k,-.139,0),a(j,-.139,0),a(j,-.139),a(k,-.139))
   quad(trim,a(k,rise),a(j,rise),a(j,rise,0),a(k,rise,0))
   band(-.139,rise,trim)
   if(closed){
     band(rise,level-.49,tiles?white:'#82989e',k%3?'cerrada':'media')
     band(level-.49,level-.135,trim)
   }else{
     const parapet=kind==='ladrillo'&&(k<n/4||k>=n*3/4)
     if(parapet)band(rise,.79,trim,'ladrillo')
     else if(kind==='ladrillo')band(rise,.446,trim,'ladrillo')
     if(kind==='ciego')band(rise,1.049,trim)
     if(kind==='arco'){
       const f=k=>.98-.76*Math.sqrt(Math.max(0,1-(2*k/n-1)**2))
       quad(trim,a(k,rise),a(j,rise),a(j,f(j)),a(k,f(k)))
       quad(ivory,a(k,f(k)),a(j,f(j)),a(j,f(j)+.064),a(k,f(k)+.064))
     }
     if(kind!=='ciego')band(parapet?.79:kind==='ladrillo'?.446:rise,1.049,c,guard)
     band(1.049,1.101,c)
   }
 }
 for(const i of [0,n]){
   const side=(l,h,c,pattern)=>{
     const p=[a(i,l,.03),a(i,l),a(i,h),a(i,h,.03)]
     if(tiles&&pattern)tile(tiles,pattern,...p,c)
     else quad(c,...p)
   }
   side(-.139,rise,trim)
   if(closed)side(rise,level-.134,trim)
   else {side(rise,1.042,c,kind==='ciego'?null:guard);side(1.042,1.106,c)}
 }
}
export function rows(spec,n){return spec.rows?.[n-1]??spec.upper??[]}
export function opening(slot,a,n,f){
 const [t,width,name,sill,head,paint,metal]=slot
 const {length,level,levels,at}=a
 const bal=(f.rails||[]).concat(f.bows||[]).some(([x,w,,,,lo,hi])=>include(n,lo,hi)&&Math.abs(at(t)-at(x))<(w??length)/2)
 const bottom=sill??(bal?.12:.87)
 const high=Math.min(level-.12+(n?0:f.tallShop??0),head??(bal?2.45:2.28))
 // A straight garage door can cross a vertex on a segmented wall.
 const w=f.continuous?width:Math.min(width,2*length*Math.min(t,1-t)-.018)
 const step=n===0&&f.floors?f.floors[f.ground.indexOf(slot)]-a.bottom:0
 const y=n*level+bottom+step
 return {w,y,h:Math.max(.1,Math.min(high-bottom,level-.045-bottom-step)),x:at(t),name,paint:paint??white,metal,sill:bottom,top:n===levels-1}
}

export function elevationWall(walls,tiles,block,i,f,bay){
 if(f.continuation)return
 if(f.magna)return curvedLoggias(walls,tiles,block,f.magna)
 const a=bay??axes(block,i),{point,length,level,levels,height,bottom,at}=a
 const paint=brush(walls,tiles,point),{slab,quad,repeat,panel}=paint,far=!tiles
 const {tone,trim=ivory,ground,cap,finish}=f
 // A continuous cornice above sloping shopfronts follows the slab.
 // The cladding below still ends at each unit's own shop lintel.
 const shop=block.fronts?.[i]
 const low=f.partyTop??(bay?level:far||ground||!shop?(block.overhang?0:(block.foot??block.base-3)-bottom):
   f.commonFloors?shop.bottom+(shop.lintel-shop.bottom)/levels-bottom:level)
 if(f.rake)return rake(walls,a,f.rake,low,tiles)
 if(f.flatPatio)return flatPatio(paint,block,i,f.flatPatio,tiles)
 if(f.raconet)return stoneGable(paint,a,block,tiles)
 if(f.vegas)return porticoVegas(paint,tiles,block,f.vegas)
 if(f.twin)return towerSkin(paint,tiles,block,f.twin)
 if(f.aqua)aqua(paint,block,!far)
 if(f.curvedTerrace)return curvedTerrace(paint,block,f.curvedTerrace,tone,tiles)
 if(f.classroom)return classroom(paint,a,low,f.classroom,far)
 if(f.unfinished)return unfinished(paint,a,low,far)
 if(f.galleryProfile)return openGallery(paint,block,i,f.galleryProfile,tiles)
 if(f.drum)return drum(paint,block,tiles,f.drum)
 if(f.tiledCorner)tiledCorner(paint,block,tiles,f.tiledCorner)
 if(f.returnRail)returnRail(paint,block,Number(i),a,tiles,tile)
 if(f.openGallery)openGlazing(paint,a,tiles,tile)
 // covering() already triangulates the soffit of a flat, suspended BU.
 if(f.cantilever&&(far||!f.roofSoffit)){
   const {p,base}=block
   for(let k=1;k+1<p.length;k++){
     const xy=([x,z])=>[x,base,z]
     quad(trim,xy(p[0]),xy(p[k]),xy(p[k+1]),xy(p[0]))
   }
 }
 if(f.glassReturn)return glassReturn(paint,a,[f.glassReturn[0],low,...f.glassReturn.slice(1)])
 if(f.lunas)return curtainWall(paint,a,f,low,far)
 if(f.wrap)return cornerGallery(paint,a,f,low,far)
 if(f.stack)return foldingGallery(quad,tiles,block,f.stack)
 if(f.joint==='52'&&f.lead)return corteksim(quad,tiles,block.base)
 if(f.shelter)return sheetMetal(paint,block,f.shelter,tiles)
 if(f.porticoSide&&!f.aboveCorner)return
 if(f.colonnade){
   if(f.colonnade.classic)return temple(paint,a,f.colonnade,!far)
   portico(paint,block,i,f,tiles)
   if(f.hip)roofline(paint,a,f,tiles)
   if(f.ledge)slab(trim,0,height-.051,length+.433,.152,.236,-.138)
   return
 }
 if(f.hall)return hall(paint,a,f,low,far)
 if(tiles)for(const [t,w,b,h,c,name,d=.094]of f.overlays||[])panel(c,at(t),b,d,w,h,name)
 if(f.medallion)medallion(paint,a,f.medallion,!far)
 if(f.folded)foldedBalconies(paint,a,f,tiles)
 if(f.stairLight||f.corona||f.rosettes||f.diamante)crown(paint,a,f,!far)
 if(tiles&&f.pots)planters(a,paint,f.pots)
 if(f.cornerRibbon)cornerRibbon(paint,block,Number(i),a,tiles,tile,f.cornerRibbon)
 if(f.curved)return bowed(paint,a,f,tiles,tile)
 if(f.bays)stepped(paint,a,f,(profile,local)=>elevationWall(walls,tiles,block,i,profile,local))
 const top=f.groundOnly||f.bays?level:height
 if(f.recesses)entryWall(paint,a,f,low,top,opening,far)
 else if(f.colon)colonFace(paint,a,f,low,tiles)
 else if(f.stand)standFace(paint,a,tone,low,tiles)
 else if(f.screenWall)streetScreen(paint,a,f,low,tiles)
 else if(f.whiteArcade)whiteArcade(paint,block,Number(i),f,low,tiles)
 else if(f.cornerPorch)gardenPorch(paint,block,i,a,f,low,tiles)
 else if(f.loggias)loggias(paint,a,f,low,far)
 else if(!f.porticoSide&&top-low>.001)panel(tone,0,low,0,length,top-low)
 if(f.twinGable)twinGables(paint,a,tone,f.twinGable,tiles)
 // The decorated front is sometimes higher than the roof behind it.
 // Give the extra courses side returns, coping and a solid reverse,
 // without raising the BU roof over the entire plot.
 if(f.screen){
   const [extra,depth]=f.screen,lo=height-extra*level
   const l=-length/2,r=-l
   quad(tone,point(r,lo,-depth),point(l,lo,-depth),point(l,height,-depth),point(r,height,-depth))
   quad(trim,point(l,height,0),point(r,height,0),point(r,height,-depth),point(l,height,-depth))
   for(const s of [-1,1]){
     const x=s*r,a=s===1?0:-depth,b=s===1?-depth:0
     quad(tone,point(x,lo,a),point(x,lo,b),point(x,height,b),point(x,height,a))
   }
 }
 if(far&&!bay&&!ground&&block.fronts?.[i]?.stores)panel('#6a6862',0,.1,.049,length*.95,level*.74)
 if(finish&&!f.loggias){
   const rows=Math.max(1,levels-(ground?0:1)),glazed=finish==='alicatado'
   repeat(glazed&&tiles?white:tone,0,ground?0:level,.013,length,height-(ground?0:level),
     finish,glazed?1.528:3,glazed?rows*5:rows)
 }
 if(f.cornerSlab)cornerSlab(paint,block,i,f.cornerSlab,tiles)
 if(f.glazedBay)glazedBay(paint,a,tiles,f.glazedBay)
 if(f.pediment)pediment(paint,a,f.pediment)
 if(f.shoulders)shoulders(paint,a,f.shoulders,tone,!far)
 if(f.awningFrames)steelFrames(paint,a,f.awningFrames,!far)
 if(f.sunScreens)sunScreens(paint,a,f.sunScreens,far)
 if(f.courses){
   const [paint,v,w=.671,second=.248,lo=1,hi=levels]=f.courses
   for(let j=lo;j<=hi;j++){
     const y=j*level
     panel(paint,0,y-w,.022,length,w)
     if(j<hi&&second)panel(paint,0,y+v,.022,length,second)
   }
 }
 if(f.pierced)perforations(paint,a,f.pierced,far)
 if(f.terraces)terraceRun(paint,a,tiles,f.terraces)
 if(f.warehouse)warehouse(paint,a,f,far)
 if(f.dado&&!f.recesses){
   const [c,y,name]=f.dado,pie=f.cimiento?Math.min(-.59,low):-.59
   repeat(c,0,pie,.029,length,y-pie,name,2.7)
   if(!far)panel(trim,0,y,.031,length,.052)
 }
 for(const [t,w,c,name,lo=1,hi=levels] of f.strips||[]){
   const h=Math.min(height,level*hi)-level*lo
   if(name==='roseton'){
     for(let j=lo;j<hi;j++){
       const y=level*j,b=f.vent?.[0]??0,span=f.vent?.[1]??level
       panel('#747771',at(t),y+b,.032,w,span)
       if(!far)repeat(c,at(t),y+b,.047,w,span,name,1.043,Math.max(1,Math.round(span/1.065)))
     }
   }else repeat(c,at(t),level*lo,.034,w,h,name,2.6,hi-lo)
 }
 // Horizontal patches on the street face, independent of storey height.
 // Stacked courses, deep stringers and overhanging jambs need real returns.
 for(const [t,w,y,h,c,name] of f.patches||[])repeat(c,at(t),y,.038,w,h,name,Math.min(w,2.4))
 for(const [t,w,y,h,d,c=trim,back=0] of f.ledges||[])slab(c,at(t),y,w,h,d,back)
 for(let n=0;n<levels;n++){
   const y=n*level,slots=n===0?ground||[]:rows(f,n)
   if(n&&f.belt)panel(f.belt,0,y-.06,.04,length,.17)
   for(const item of slots){
     if(!n&&f.recesses?.some(([i])=>ground[i]===item))continue
     const {x,w,y:lo,h,name,paint,metal,sill}=opening(item,a,n,f)
     if(name==='luneta'){
       fanlight({panel,quad},a,x,w,lo,h,paint,far)
       continue
     }
     const border=n?f.frame:f.surround
     if(!far&&border){
       panel(border,x,lo-.047,.042,w+.27,h+.163)
       panel(shadow,x,lo-.026,.047,w+.074,h+.083)
     }
     if(!far&&name==='arco'){
       panel(tone,x,lo+h*.79,.049,w+.085,.23*h)
       for(let j=0;j<14;j++){
         const p=(j,d)=>point(x+(j/14-.5)*(w+d*1.35),lo+h-h*.543*(j/14-.5)**2+d*.62,.061)
         quad(trim,p(j,0),p(j+1,0),p(j+1,.18),p(j,.18))
       }
     }
     if(name==='seccional'){
       panel(paint,x,lo,.056,w,h)
       if(!far)for(let k=1;k<5;k++)panel('#a29d91',x,lo+h*k/5,.064,w,.012)
     }else if(name==='cuatro'){
       // Four leaves in a single reveal, with a continuous sill. Narrow
       // rails and the joints between the leaves share the door texture.
       repeat(paint,x,lo,.056,w,h,'crema',w/4)
       if(!far){
         slab('#92745c',x,lo+h*.851,w,.061,.084,.051)
         for(const side of [-1,1])slab(steel,x+side*.087,lo+h*.431,.041,.134,.103,.057)
       }
     }else panel(paint,x,lo,.056,w,h,name)
     if(!far&&f.lightJoinery&&name!=='arco'&&w>.525&&h>.352)reveal({quad,panel},a,x,lo,w,h,sill,border??trim,n===0)
     if(!far&&metal){
       const screen=['tijera','rombos','barras','trama'].includes(metal)
       repeat(screen?steel:metal,x,lo,.149,w,h,screen?metal:'reja',1.22)
     }
     if(!far&&f.curls){
       const mid=lo+h+.074
       slab(f.curls,x,mid-.094,w+.35,.157,.088)
       for(const s of [-1,1]){
         const u=x+s*(w*.5+.101)
         const p=(a,r)=>point(u+s*Math.cos(a)*r,mid+Math.sin(a)*r,.105)
         for(let j=0;j<12;j++){
           const a=j*Math.PI/6,b=(j+1)*Math.PI/6
           quad(f.curls,p(a,.002),p(a,.154),p(b,.154),p(b,.002))
         }
         for(let j=0;j<3;j++)slab(f.curls,u-s*.021*j,mid-.193-j*.102,.148-j*.037,.129,.113)
       }
     }
     if(n&&f.brow){
       for(let j=0;j<10;j++){
         const rim=(k,g)=>{
           const r=Math.PI*k/10
           return point(x+(w*.51+g)*Math.cos(r),lo+h+(.277+g)*Math.sin(r),.084)
         }
         quad(f.brow,rim(j,0),rim(j+1,0),rim(j+1,.118),rim(j,.118))
       }
     }
     if(n&&f.eyes&&sill<.5)panel(white,x,y+level-.59,.074,.46,.46,'ojo')
   }
   for(const [t,w,d,curve,kind,lo,hi,c=steel] of f.bows||[]){
     if(include(n,lo,hi))bow(paint,tiles,point,at(t),y,w,d,curve,kind,c,f.slab??trim,level)
   }
   for(const [t,w,d,c=trim,lo,hi,kind,span,border] of f.boxes||[]){
     if(!include(n,lo,hi))continue
     const x=at(t)
     slab(c,x,y-.09,w,level,d)
     repeat(white,x,y+.6,d+.017,span??w-.26,level-1.11,kind??'galeria',kind?w:2.45)
     if(border)for(const s of [-1,1])repeat(border,x+s*(w/2-.155),y-.09,d+.018,.31,level,'ladrillo')
     if(!far)for(const s of [-1,1]){
       const u=x+s*(w/2+.011),l=.125,r=d-.1
       if(r>l)tile(tiles,'media',point(u,y+.61,l),point(u,y+.61,r),point(u,y+level-.52,r),point(u,y+level-.52,l))
     }
   }
   for(const [t,w,d,kind='barras',c=steel,lo,hi] of f.rails||[]){
     if(!include(n,lo,hi))continue
     const x=at(t),h=f.guard??.96
     slab(f.slab??trim,x,y-.112,w,.175,d+.036)
     if(kind==='peto')slab(c,x,y+.063,w,h,d,d-.126)
     else{
       repeat(c,x,y+.055,d,w,h,kind,kind==='mate'?1.38:1.75)
       for(const s of [-1,1]){
         const u=x+s*w/2
         if(!far&&d>.24)tile(tiles,kind,point(u,y+.061,.059),point(u,y+.061,d),point(u,y+.061+h,d),point(u,y+.061+h,.059),c)
       }
     }
     if(!far)panel(c,x,y+h+.021,d+.014,w,.054)
   }
   if(n)for(const [t,d,h,c,lo,hi] of f.dividers||[]){
     if(!include(n,lo,hi))continue
     const x=at(t)
     slab(c,x,y+.066,.067,h,d)
     if(!far)slab(f.trim??steel,x,y+.066,.079,h+.024,d+.026,d-.036)
   }
   for(const [t,w,d,c,lo,hi,stripes] of f.shades||[]){
     if(!include(n,lo,hi))continue
     const x=at(t),top=y+level-.26
     const l=point(x-w/2,top-d*.38,d),r=point(x+w/2,top-d*.38,d)
     const p=point(x+w/2,top,.09),q=point(x-w/2,top,.09)
     if(!far&&stripes){
       const width=w/stripes
       for(let j=0;j<stripes;j++){
         const u=x-w/2+j*width,hue=j%2?ivory:c
         quad(hue,point(u,top-d*.38,d),point(u+width,top-d*.38,d),point(u+width,top,.09),point(u,top,.09))
         panel(hue,u+width/2,top-d*.38-.177,d,width,.179)
       }
     }else{
       if(far)quad(c,l,r,p,q)
       else tile(tiles,'toldo',l,r,p,q,c)
       panel(c,x,top-d*.38-.145,d,w,.148)
     }
   }
 }
 if(f.rustic&&!far){
   // White joints and a shallow lobed return beside the French windows.
   for(let n=1;n<levels;n++){
     const y=n*level,H=level*.763
     for(let j=0;j<4;j++){
       panel(trim,0,y+j*H/4,.038,length,.038)
       const u=(j%2?.225:-.225)*length
       panel(trim,u,y+j*H/4,.038,.045,H/4)
     }
     for(let j=0;j<14;j++){
       const edge=k=>y+H+.23*Math.sin(Math.PI*k/14)
       const v=(k,h)=>point(length*(k/14-.5),h,.041)
       quad(f.rustic,v(j,edge(j)),v(j+1,edge(j+1)),v(j+1,y+level),v(j,y+level))
       quad(trim,v(j,edge(j)-.036),v(j+1,edge(j+1)-.036),v(j+1,edge(j+1)),v(j,edge(j)))
     }
   }
 }
 if(!far&&f.disks)for(const [t,h,r,c] of f.disks){
   const p=k=>point(at(t)+r*Math.sin(k*Math.PI/9),h+r*Math.cos(k*Math.PI/9),.064)
   for(let j=0;j<18;j+=2)quad(c,p(j+2),p(j+1),p(j),point(at(t),h,.064))
 }
 if(f.displays&&tiles)shopDisplays(paint,a,f,opening)
 if(f.arcadeCap)piercedParapet(paint,a,tiles,f.arcadeCap)
 if(f.roofFrame){
   const [t,w,rise,d,c,beams=3]=f.roofFrame
   const x=at(t)
   for(const s of [-1,1]){
     slab(c,x+s*w/2,height,.127,rise,.055,-.063)
     slab(c,x+s*w/2,height,.127,rise,-d+.116,-d)
     slab(c,x+s*w/2,height+rise-.122,.138,.134,.072,-d)
   }
   for(let j=0;j<beams;j++){
     const v=-d*j/(beams-1)
     slab(c,x,height+rise-.151,w,.14,v+.067,v-.064)
   }
 }
 if(f.skyTerrace)screenTerrace(paint,a,tiles,f.skyTerrace)
 if(f.gable)timberGable(paint,a,tiles,f.gable)
 if(f.crosses)crossGuards(paint,a,tiles,f.crosses)
 if(f.crest){
   // Continuous raised edge along the blind end of Villa Angelita.
   // The front and the courtyard side are both visible from Querol.
   for(let j=1;j<f.crest.length;j++){
     const [t,y]=f.crest[j-1],[u,z]=f.crest[j],l=at(t),r=at(u)
     const face=(c,hi,lo,d)=>quad(c,point(l,height+y+lo,d),point(r,height+z+lo,d),
        point(r,height+z+hi,d),point(l,height+y+hi,d))
     for(const d of [.013,-.254])quad(f.crestTone??tone,point(l,height-.033,d),point(r,height-.033,d),
       point(r,height+z,d),point(l,height+y,d))
     face(f.crestTone??trim,.064,0,.032)
     quad(f.crestTone??trim,point(l,height+y+.064,.032),point(r,height+z+.064,.032),
       point(r,height+z+.064,-.254),point(l,height+y+.064,-.254))
   }
 }
 if(f.shutters||f.lights||f.hoods||f.stoops||f.railPiers||f.handrails)woodwork(paint,a,f,tiles)
 if(f.station)stationDetails(paint,a,f,far)
 if(f.turret)roundStair(paint,a,f,low,far)
 if(f.sails)shades(paint,a,f)
 if(f.squareGrids||f.rods||f.mouldings||f.numbers||f.blade||f.cords||f.diamonds)locksmith(paint,a,f,tiles)
 if(f.skirt||f.cheek||f.flowers||f.vane)solana(paint,a,f,tiles)
 if(f.panels||f.ashlar||f.paves||f.valance||f.valances||f.bonnet||f.terraceRoom||f.machines)joinery(paint,a,f,tiles)
 if(f.lozenges)lozenges(paint,a,f,far)
 if(f.archMould)archMould(paint,a,f.archMould,far)
 if(f.frontons||f.ridge||f.pitch||f.hip||f.lean||f.flues||f.solar||f.tribune)roofline(paint,a,f,tiles)
 if(f.sierra)sierra(paint,block,f.sierra,!!tiles)
 if(f.cartouche){
   const z=.159,y=height+.636,r=.392
   for(let j=0;j<20;j++){
     const p=(k,d)=>point(d*Math.cos(Math.PI*k/10),y+d*Math.sin(Math.PI*k/10),z)
     quad(trim,p(j,r),p(j+1,r),p(j+1,r+.042),p(j,r+.042))
     quad(ivory,p(j,r),p(j+1,r),point(0,y,z),point(0,y,z))
   }
   if(!far)panel(white,0,y-.191,z+.008,.50,.367,'flor')
 }
 if(f.crown){
   const [w,rise,c=trim]=f.crown
   for(const s of [-1,1]){
     const x=s*w/2
     quad(c,point(x,height,.015),point(0,height,.015),point(0,height+rise,.015),point(x,height+.056,.015))
     quad(trim,point(x,height,.138),point(0,height+rise,.138),point(0,height+rise+.08,.138),point(x,height+.08,.138))
     quad(trim,point(x,height+.08,.138),point(0,height+rise+.08,.138),point(0,height+rise+.08,-.127),point(x,height+.08,-.127))
   }
   if(!far)panel('#4b6571',0,height+.092,.048,.464,rise*.545)
 }
 if(f.wave){
   const n=far?10:28
   const rim=(i,y,d)=>point(at(i/n),height+.763-.242*Math.cos(i/n*Math.PI*2)+y,d)
   for(let j=0;j<n;j++){
     quad(tone,point(at(j/n),height,.017),point(at((j+1)/n),height,.017),rim(j+1,0,.017),rim(j,0,.017))
     quad(trim,rim(j,0,.039),rim(j+1,0,.039),rim(j+1,.092,.039),rim(j,.092,.039))
     quad(trim,rim(j,.092,.039),rim(j+1,.092,.039),rim(j+1,.092,-.132),rim(j,.092,-.132))
   }
 }
 if(f.terrace){
   for(const [x,w,d,c=steel] of f.terrace){
     slab(trim,at(x),height-.104,w,.12,d+.031)
     repeat(c,at(x),height+.006,d,w,.949,'barras')
     panel(c,at(x),height+.952,d,w,.05)
     if(!far)for(const s of [-1,1]){
       const u=at(x)+s*w/2
       tile(tiles,'barras',point(u,height,.021),point(u,height,d),point(u,height+.963,d),point(u,height+.963,.021),c)
     }
   }
 }
 if(f.gate){
   const [t,w,h,c,kind='barras']=f.gate
   repeat(c,at(t),.082,.219,w,h,kind,1.8)
   for(const v of [0,.17,h-.127,h+.032])panel(c,at(t),v,.226,w,.064)
   for(const k of [-1,0,1])slab(c,at(t)+w*k*.5,-.01,.07,h+.125,.242,.116)
 }
 if(!far)for(const [t,w,y,h,name]of f.friezes||[]){
   repeat(white,at(t),y,.098,w,h,name,h<w?h:w,Math.max(1,Math.round(h/w)))
 }
 if(!far&&f.wheel){
   const [t,y,r]=f.wheel,x=at(t)
   for(let j=0;j<20;j++){
     const a=j*Math.PI/10,red='#743628'
     const polar=(angle,radius)=>point(x+radius*Math.cos(angle),y+radius*Math.sin(angle),.12)
     const ring=(ri,ro,c)=>quad(c,polar(a,ri),polar(a,ro),polar(a+Math.PI/10,ro),polar(a+Math.PI/10,ri))
     ring(r-.064,r,red);ring(0,.085,red)
     const edge=(u,v)=>point(x+u*Math.cos(a)-v*Math.sin(a),y+u*Math.sin(a)+v*Math.cos(a),.12)
     quad(ivory,edge(.077,-.012),edge(r-.063,-.016),edge(r-.063,.016),edge(.077,.012))
   }
   const [pos,w]=f.ground[0],door=at(pos)
   for(const s of [-1,1])for(let n=0;n<9;n++)panel(white,door+(w/2+.088)*s,.241+.228*n,.144,.071,.071)
   for(let n=0;n<6;n++)panel(white,door+(n-2.5)*w/6,2.221,.144,.071,.071)
 }
 if(f.flag){
   const [t,y,w,h,name,tint]=f.flag
   const x=at(t)
   for(const s of [-1,1]){
     const v=x+s*.054,d=s<0?.129:w,r=s<0?w:.129
     const edge=[point(v,y,d),point(v,y,r),point(v,y+h,r),point(v,y+h,d)]
     if(tiles)tile(tiles,name,...edge)
     else quad(tint,...edge)
   }
   slab(tint,x,y,.107,h,w,.129)
 }
 for(const [t,y,w,h,name,d=.096] of f.signs??(f.sign?[f.sign]:[])){
   if(!far)panel(white,at(t),y,d,w,h,name)
 }
 if(!f.plain){
   const d=f.eave??.23
   slab(trim,0,height-.15,length,.155,d)
   if(f.teja){
     const v=-Math.min(.4,length*.1)
     const l=point(-length/2,height,d),r=point(length/2,height,d)
     const p=point(length/2,height+.218,v),q=point(-length/2,height+.218,v)
     if(!far)tile(tiles,'tejas',l,r,p,q)
     else quad(clay,l,r,p,q)
     panel(clay,0,height-.04,d+.009,length,.075)
   }
 }
 if(cap){
   const [type,n,h=.78,c=trim]=cap
   if(type==='ático')slab(c,0,height,length,h,.032,-.137)
   else repeat(c,0,height,.04,length,h,type,1.66)
   if(type!=='remate'&&type!=='ático')slab(c,0,height+h-.053,length,.08,.113,-.082)
   for(let k=0;k<n;k++){
     const x=(length-.23)*(k/(n-1||1)-.5)
     slab(trim,x,height,.229,h+.134,.118,-.134)
   }
 }
}
export function elevationTrim(writer,block,i,f){
 if(f.continuation||f.magna||f.hall||f.lunas||f.lightJoinery)return
 const a=axes(block,i),{point,rot,length,level,levels,height,at}=a
 const {trim=ivory,cap}=f
 const bar=(c,x,y,d,w,h,t,tilt=0,roll=0)=>writer.block(c,...point(x,y,d),w,h,t,rot,tilt,roll)
 if(!f.plain){
   bar(f.belt??'#bcaa92',0,height-.189,.076,length,.08,.167)
   if(f.dentils)for(let k=0;k<f.dentils;k++)bar(trim,at((k+.5)/f.dentils),height-.292,.128,.145,.215,.225)
 }
 for(const t of f.piers||[]){
   bar(trim,at(t),height*.5,.064,.186,height,.141)
   for(let n=1;n<=levels;n++)bar(trim,at(t),n*level-.27,.101,.31,.16,.209)
 }
 for(const t of f.pipes||[]){
   bar('#897f74',at(t),height/2,.132,.087,height,.082)
   for(let n=0;n<levels;n++)bar('#504b48',at(t),n*level+1.064,.135,.119,.047,.108)
 }
 if(cap?.[0]==='calado'||cap?.[0]==='remate'){
   const [,n,h=.78]=cap
   for(let k=0;k<n;k++){
     const x=(length-.23)*(k/(n-1||1)-.5)
     bar(trim,x,height+h+.1,0,.33,.079,.304)
     bar(trim,x,height+h+.258,0,.197,.197,.197,0,.785)
   }
 }
 for(let n=0;n<levels;n++){
   const y=n*level
   for(const slot of n?rows(f,n):f.ground||[]){
     const {x,w,y:lo,h,name,sill}=opening(slot,a,n,f)
     const c=(n?f.frame:f.surround)??trim
     if(n&&f.eyes)bar(c,x,lo+h+.045,.118,w+.21,.126,.17)
     if(sill>.32)bar(c,x,lo-.041,.102,w+.17,.077,.219)
     if(!n||f.frame){
       for(const s of [-1,1])bar(c,x+s*(w*.5+.047),lo+h/2,.077,.098,h,.114)
       if(name!=='arco')bar(c,x,lo+h+.041,.08,w+.193,.088,.148)
     }
     if(!n&&!block.overhang&&sill<.32){
       bar('#bab4a9',x,lo-sill+.115,.118,w+.095,.073,.198)
       if(w<2.6){
         const s=slot[0]>.5?-1:1
         bar('#6b6b66',x+s*(w/2+.174),lo-sill+1.439,.08,.109,.232,.065)
         bar('#c2c1bb',x+s*(w/2+.174),lo-sill+1.475,.122,.082,.102,.023)
       }
     }
   }
   for(const [t,w,d,kind,c=steel,lo,hi,plants] of f.rails||[]){
     if(!include(n,lo,hi))continue
     const x=at(t),h=f.guard??.96
     if(kind!=='peto'){
       bar(c,x,y+h+.055,d,w+.036,.055,.061)
       for(const s of [-1,1]){
         bar(c,x+s*(w/2-.022),y+h+.055,d/2,.055,.055,d)
         bar(c,x+s*(w/2-.022),y+.06+h/2,d,.046,h,.053)
       }
     }
     if(!plants)continue
     for(const m of plants){
       // A light planter clipped to the handrail has its own elevation
       // and glaze. Large clay pots sit on the slab behind the guard.
       if(Array.isArray(m)){
         const [t,c,rise,span=.186]=m
         const u=x+(t-.5)*w,v=d+.108,z=y+rise
         bar(c,u,z,v,span*.827,.18,span*.796)
         bar(c,u,z+.077,v,span,.046,span)
         bar(steel,u,z+.065,d+.033,.019,.018,.223)
         for(const k of [-1,0,1])bar(k?'#647545':'#648e52',u+k*span*.241,z+.168,v,.061,.155+.052*Math.abs(k),.073,0,k*.46)
         continue
       }
       const u=x+(m-.5)*w
       bar(clay,u,y+.25,d-.17,.303,.366,.274)
       bar('#da8758',u,y+.395,d-.17,.36,.069,.327)
       for(const k of [-1,0,1])bar(k?'#457037':'#7a983b',u+k*.106,y+.72,d-.17,.103,k?.63:.793,.124,k*.19,-k*.32)
     }
   }
   for(const [t,w,d,,lo,hi] of f.boxes||[]){
     if(!include(n,lo,hi))continue
     bar(trim,at(t),y+.56,d+.067,w,.078,.152)
     bar(trim,at(t),y+level-.112,d+.034,w,.171,.118)
   }
 }
 if(f.vases)for(const [t,h] of f.vases){
   const x=at(t)
   for(const [y,w,c] of [[.06,.321,'#7b5541'],[.166,.218,'#af7450'],[.257,.281,'#c88658'],[.348,.351,clay],[.41,.379,'#995138']]){
     bar(c,x,height+h+y,-.056,w,.105,w)
   }
 }
 if(f.units){
   const [t,d,first=1,last=levels-1]=f.units
   for(let n=first;n<=last;n++){
     const x=at(t),y=level*n+.365
     bar('#e3dfd1',x,y,d,.724,.512,.296)
     for(let k=0;k<6;k++)bar('#817f76',x-.086,y-.163+k*.066,d+.153,.429,.026,.014)
     bar('#f9efce',x+.31,y+.907,.186,.126,.177,.132)
     for(let j=0;j<=1;j++)bar(steel,x+.367,y- .218+j*1.443,d,.056,.055,d*2)
   }
 }
 if(f.fins){
   const [l,r,n,y,h,d,c,w=.073]=f.fins
   for(let j=0;j<n;j++)bar(c,at(l+(r-l)*j/(n-1)),y+h/2,d*.5,w,h,d)
 }
 for(const [t,y,d,c]of f.brackets||[]){
   bar(c,at(t),y-.142,d*.48,.18,.202,d)
   bar(c,at(t),y-.361,d*.31,.148,.181,d*.887,.931)
   bar(c,at(t),y-.604,.154,.126,.159,.217)
 }
 if(f.tiles){
   for(let n=0;n<levels;n++)for(const item of n?rows(f,n):f.ground||[]){
     const {x,w,y:lo,h}=opening(item,a,n,f)
     if(item[2]==='portal')continue
     bar(f.tiles,x,lo+h+.094,.139,w+.216,.079,.119)
     for(const s of [-1,1]){
       bar(f.tiles,x+s*(w/2+.088),lo+h-.138,.139,.081,.422,.119)
       bar(f.tiles,x+s*(w/2+.189),lo+h-.17,.106,.147,.147,.178)
     }
     bar(clay,x,lo+h+.18,.155,w+.293,.065,.285,.228)
   }
 }
 if(f.pergola){
   const [x,w,d,n]=f.pergola,y=height+.12
   bar(trim,at(x),y,d,w,.138,.119)
   for(let i=0;i<n;i++)bar(trim,at(x)+(i/(n-1)-.5)*w,y+.096,d*.51,.094,.1,d)
   for(let i of [-1,1])bar(trim,at(x)+i*(w/2-.114),y-level/2,d-.078,.087,level,.092)
 }
}
