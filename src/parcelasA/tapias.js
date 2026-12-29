import {marbleSteps} from '../parcelasB4/escalinata.js'
import {scalloped} from '../parcelasB4/traseraTramuntana.js'
import {bandedPier,bentHedge} from '../parcelasB4/curvaTramuntana.js'
import {rings,steppedStone} from '../parcelasB4/herrerias.js'
import {corrugatedRoof} from '../parcelasB4/cocherasQuerol.js'
import {woodland} from '../parcelasB4/arboles.js'
import {creepers} from '../parcelasB4/enredadera.js'
import {azotea} from '../parcelasB4/villaAzul.js'
import {clubhouse} from './terrazaMar.js'
import {boom} from './barrera.js'
import {letterArch,grilles} from './arquivolta.js'
import {sheetMetal} from './chapa.js'
import {drawDeck} from './plataforma.js'
import {squareRings,gardenFrame} from './alero.js'
import {plates} from './placas.js'
import {driveway,risers} from './desnivel.js'
import {gardenStructures} from './cenador.js'
import {segmental,pierLamp,hardware,louvres} from './portones.js'
import {ringPost} from '../parcelasB3/miradorSalmon.js'
import {tapered} from '../parcelasB3/perimetros.js'
import {doubleLoops} from '../parcelasB3/terramarSetos.js'
import {gardenTree,palmeraDeFinca} from '../parcelasB3/copa.js'
import {vine,cornerBoard} from '../parcelasB3/parra.js'
import {planting} from './plantas.js'
import {ironwork,tiledHead} from './hierro.js'
import {pointed,pierPot,localEdge} from './bordes.js'
import {ball,box} from '../art.js'
import {araucaria,gardenTile} from './jardin.js'
import {tile} from './piezas.js'

const ivory='#f3eee0',steel='#383638'
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h))

// Distances run from the left-hand corner in metres. d is positive to
// the garden. Extrude along the sampled terrain, including the hidden side
// and the caps at each opening. No kerb, apron or public paving here.
export function boundary(row,kit){
 const {b,trim,height,forest,foliage,tiles,stone,garden}=kit
 const {point,length,angle,wall,top}=row
 const [high,thickness,colour,finish,cap]=wall
 const grade=(u,d=0)=>height(...point(u,d))
 function at(u,y,d=0){
   const [x,z]=point(u,d)
   return [x,y,z]
 }
 function block(c,u,y,d,w,h,t,near=false,roll=0){
   const args=[c,...at(u,y,d),w,h,t,angle,0,roll]
   if(near)trim.add(box,...args)
   else b.block(...args)
 }
 const face=(c,pattern,...p)=>{
   if(!pattern)stone.quad(...p,c)
   else if(!gardenTile(garden,pattern,...p,c))tile(tiles,pattern,...p,c)
 }
 function plane(c,pattern,l,r,lo,hi,d,rise=0,repeat=1){
   for(let j=0;j<repeat;j++){
     const v=j/repeat,s=(j+1)/repeat
     const vert=(t,h)=>at(l+(r-l)*t,h+rise*t,d)
     face(c,pattern,vert(v,lo),vert(s,lo),vert(s,hi),vert(v,hi))
   }
 }
 function solid(c,pattern,l,r,lo,hi,d,t,rise=0,ends,buried=false){
   const unit=row.bond&&(pattern==='tosca'||pattern==='travertino')?row.bond:0
   const n=pattern?Math.max(1,Math.round((r-l)/(unit||2.28))):1
   const rows=unit?Math.max(1,Math.round((hi-lo)/unit)):1
   for(let j=0;j<rows;j++)plane(c,pattern,l,r,lo+(hi-lo)*j/rows,lo+(hi-lo)*(j+1)/rows,d,rise,n)
   const a=at(l,lo,d),b=at(r,lo+rise,d),e=at(l,hi,d),f=at(r,hi+rise,d)
   const k=at(l,lo,d+t),m=at(r,lo+rise,d+t),p=at(l,hi,d+t),q=at(r,hi+rise,d+t)
   face(c,null,m,k,p,q);face(c,null,e,f,q,p)
   if(!ends||ends.left)face(c,null,k,a,e,p)
   if(!ends||ends.right)face(c,null,b,m,q,f)
   if(!buried)face(c,null,k,m,b,a)
 }
 const painter={at,grade,face,block,solid,plane}
 if(row.parasols)woodland(row,painter)
 for(const [u,d,h,w=1] of row.fans||[]){const [x,z]=point(u,d);palmeraDeFinca(b,x,height(x,z)-.25,z,h+.25,w,u*7+d)}
 if(row.shoots)creepers(row,painter)
 if(row.sheetBack)corrugatedRoof(row,painter)
 if(row.blueVilla)azotea(row,painter)
 if(row.ballNet){
   const [pin,h,rise,count]=row.ballNet,foot=height(...pin)+h
   plane('#716d64','tenis',0,length,foot-.163,foot+rise,0,0,count*2)
   for(let j=0;j<=count;j++)plane('#726d62',null,length*j/count-.037,length*j/count+.037,foot-.163,foot+rise,.019)
 }
 // A shared tile roof is level even if the road rises between its piers.
 const capHeight=u=>{
   const cap=row.tileCaps?.find(([l,r])=>u>=l&&u<=r)
   if(cap)return grade((cap[0]+cap[1])/2)+cap[2]
 }
 for(const roof of row.canopies||[]){
   const points=roof.points.map(([u,d])=>point(u,d))
   const base=height(...points[0]),end=height(...points[3])
   sheetMetal({quad:cQuad},{base},{...roof,points,fall:end-base},tiles)
 }
 function cQuad(c,...vertices){face(c,null,...vertices)}
 if(row.deck52)drawDeck(height,{face,block:(...v)=>b.block(...v)})
 if(row.overDivider){
   // A narrow crown carried by an existing gardenDivider, not a second
   // wall. Both faces meet the same sloping top of the original masonry.
   const [sill,h,c,pattern]=row.overDivider
   const x=grade(0)+sill,rise=grade(length)-grade(0)
   plane(c,pattern,0,length,x,x+h,0,rise,Math.ceil(length/1.003))
   solid(c,null,0,length,x+h,x+h+.063,-.112,.224,rise)
 }
 if(row.beams)for(const [u,w,y,h,d,t,c]of row.beams)block(c,u,grade(u)+y,d,w,h,t)
 if(row.walkway||row.baskets||row.dining)clubhouse(row,painter,kit)
 if(row.poolFlight)marbleSteps(row,painter)
 else if(row.steps)risers(row,row,painter)
 if(row.scallops)scalloped(row,painter)
 if(row.segmental)segmental(row,painter)
 if(row.profile)steppedStone(row,painter,garden)
 if(row.courtBend)bentHedge(row,painter)
 for(const [a,end] of row.segmental||row.profile||row.courtBend?[]:row.spans){
   const parts=Math.ceil((end-a)/(row.stepped||4.3))
   for(let j=0;j<parts;j++){
     const l=a+(end-a)*j/parts,r=a+(end-a)*(j+1)/parts
     const lo=grade(row.stepped?(l+r)*.5:l),rise=row.stepped?0:grade(r)-lo
     // Adjacent panels on the same slope share the full section.
     // Keep both ends at a step and the exposed jamb at every opening.
     const ends=!row.stepped&&parts>1?{left:j===0,right:j+1===parts}:undefined
     let y=lo+high
     if(row.squares)squareRings(row,l,r,painter)
     else if(high>0){
       solid(colour,finish,l,r,lo-.54,y,0,thickness,rise,ends,row.b4)
       // A boundary can have a different render on the garden side.
       if(row.inside)plane(row.inside,null,l,r,lo-.54,y,thickness+.004,rise)
       if(row.plinth){
         const [h,c,back=c]=row.plinth
         plane(c,null,l,r,lo-.487,lo+h,-.007,rise)
         plane(back,null,l,r,lo-.487,lo+h,thickness+.011,rise)
       }
     }
     if(row.stepped){
       // Two level soldier courses. The wall below them absorbs the grade.
       for(const v of [-.25,-.107])solid(colour,finish,l,r,y+v,y+v+.106,-.028,thickness+.055)
     }
     if(cap){
       solid(cap,null,l,r,y,y+.086,0,thickness+.033,rise,ends)
       y+=.086
     }
     // Travesaños corridos entre pilares, sin reja: [alto sobre el murete, canto, color].
     for(const [v,h,c] of row.travesanos??[])solid(c,null,l,r,y+v,y+v+h,thickness*.46-.04,.08,rise,ends)
     if(row.louvres)louvres(row,l,r,painter)
     if(top){
       const [h,pattern,c=steel,unit=1.723]=top
       const n=Math.max(1,Math.round((r-l)/unit))
       if(row.doubleLoops)doubleLoops(row,painter,l,r)
       else plane(c,pattern,l,r,y,y+h,thickness*.46,rise,n)
       if(row.mesh){
         const [name,fill,lo,hi,meshWidth]=row.mesh
         const wires=meshWidth?Math.max(1,Math.round((r-l)/meshWidth)):n
         plane(fill,name,l,r,y+lo,y+hi,thickness*.46+.019,rise,wires)
       }
       if(row.stiles){
         const [unit,c,w=.058]=row.stiles
         const count=Math.max(1,Math.round((r-l)/unit))
         for(let j=0;j<count;j++)block(c,l+(r-l)*j/count,y+rise*j/count+h/2,thickness*.47,w,h+.042,.069)
       }
       if(!row.noRim)for(const y0 of [y,y+h-.049])solid(c,null,l,r,y0,y0+.054,thickness*.46-.036,.072,rise,ends)
     }
   }
 }
 for(const [u,w,postHeight,c=colour,coping=cap,shape] of row.piers||[]){
   const y=grade(u),h=capHeight(u)===undefined?postHeight:capHeight(u)-y-.039
   if(shape==='anillos')ringPost(painter,u,y,w,h,c)
   else if(shape==='filetes')bandedPier(painter,u,y,w,h,c)
   else if(shape==='talud')tapered(painter,u,w,y,h,c)
   else if(row.pierFinish){
     solid(c,null,u-w/2,u+w/2,y-.48,y+h,-.009,w)
     const rows=Math.ceil((h+.163)/(row.pierFinish==='travertino'?.941:1.073))
     for(let j=0;j<rows;j++){
       const lo=y-.163+(h+.163)*j/rows
       plane(c,row.pierFinish,u-w/2,u+w/2,lo,lo+(h+.163)/rows,-.016)
     }
     for(const x of [u-w/2-.003,u+w/2+.003]){
       const count=Math.ceil(h/(w*1.41))
       for(let j=0;j<count;j++){
         const a=y+j*h/count,b=y+(j+1)*h/count
         face(c,row.pierFinish,at(x,a,0),at(x,a,w),at(x,b,w),at(x,b,0))
       }
     }
   }else{
     // A flush post and a differently coloured plinth would share a
     // face at d=0. Keep the rear edge fixed under the coping.
     const lip=row.pierLip||0
     block(c,u,y+(h-.48)*.5,(w-lip)/2,w,h+.48,w+lip)
   }
   if(coping){
     block(coping,u,y+h+.044,w/2,w+.067,.088,w+.067)
     if(shape==='farol'||shape==='farolClaro'||shape==='farolMarfil')pierLamp(painter,u,y+h+.088,w/2,shape==='farolMarfil'?'#fffbf2':shape==='farolClaro'?c:undefined)
     if(shape==='tiesto'||shape==='tiestoClaro')pierPot(kit,at,u,y+h+.088,w,shape==='tiestoClaro')
     if(shape==='bola')trim.add(ball,coping,...at(u,y+h+.211,w/2),.143,.143,.143)
     if(shape==='piña'){
       const z=w/2,tint='#f2e8d4'
       block(tint,u,y+h+.129,z,.353,.09,.346)
       b.add(ball,tint,...at(u,y+h+.228,z),.108,.158,.108)
       b.add(ball,'#ddd4bd',...at(u,y+h+.467,z),.196,.244,.196)
       for(let j=0;j<4;j++)for(let k=0;k<6;k++){
         const a=(k+.5*(j%2))*Math.PI/3,r=j===3?.103:j===0?.146:.162
         trim.add(box,tint,...at(u+r*Math.sin(a),y+h+.343+j*.101,z+r*Math.cos(a)),.093,.113,.065,angle-a,.21,.69)
       }
     }
     if(shape==='pico')block(coping,u,y+h+.154,w/2,w*.56,w*.56,w*.73,true,Math.PI/4)
   }
 }
 for(const gate of row.entries||[]){
   const {u,w,h:leafHeight=1.89,c=steel,leaf,recess=0,head,back,strut,crest,canopy}=gate
   const l=u-w/2,r=u+w/2,y=grade(u,recess)
   const h=capHeight(u)===undefined?leafHeight:capHeight(u)-y-(crest?.[2]??0)-.048
   // A sliding gate has a level head. Continue its face and guides
   // below the lower corner when the DEM falls across the driveway.
   const d=recess,end=y+h
   const bottom=gate.scribed?Math.min(y,grade(l,d),grade(r,d))-.06:y
   const start=bottom+.021
   // Continue the plinth around the returns, never across an open path.
   if(d>thickness&&!gate.returns){
     for(const x of [l-thickness/2,r+thickness/2]){
       const t=d-thickness+.094
       const top=gate.cheeks??high
       block(colour,x,y+(top-.45)/2,thickness+t/2,thickness,top+.45,t)
       if(cap)block(cap,x,y+top+.043,thickness+t/2,thickness,.086,t)
     }
   }
   if(gate.returns){
     // The first leaves fold inwards. Leave a full-width passage to
     // the pair at the end of the tiled drive, including its side fences.
     const [profile,paint,depth=.104,clearance=1.612]=gate.returns
     for(const side of [-1,1]){
       const x=u+side*(w+depth)*.5
       const count=Math.max(1,Math.round(d/1.717))
       for(let i=0;i<count;i++){
         const p=d*i/count,q=d*(i+1)/count
         const corner=(s,v)=>at(x,grade(x,s)+v,s)
         face(paint,profile,corner(p,-.183),corner(q,-.183),corner(q,clearance),corner(p,clearance))
         block(c,x,grade(x,p)+clearance*.42,p+.041,.08,clearance*1.21,.081)
         block(c,x,grade(x,(p+q)/2)+clearance,(p+q)/2,.072,.054,q-p+.04)
       }
       if(gate.fold){
         const g=gate.fold,v=grade(x,g/2)
         block(c,x,v+.291,g/2,.107,.687,g)
         const plane=(h,s)=>at(x-side*.019,v+h,s)
         face(c,'simple',plane(.625,.05),plane(.625,g),plane(clearance,.05),plane(clearance,g))
         for(const h of [.608,clearance])block(c,x,v+h,g/2,.118,.053,g)
         block(c,x,v+clearance*.48,g-.049,.115,clearance*1.033,.069)
       }
     }
   }
   // Con un murete más bajo que la puerta no hay dintel: saldría del revés, tapando la hoja.
   if(head&&y+high>end){
     solid(colour,finish,l,r,end,y+high,0,thickness)
     if(cap)solid(cap,null,l,r,y+high,y+high+.086,0,thickness+.033)
   }
   if(gate.boom)boom(gate,painter,capHeight(u))
   else if(leaf){
     if(!gate.pad&&!gate.basement){
       // The bed of a garden can be lower than the collision surface.
       // Join a closed leaf to its private threshold even without a path.
       const floor=bottom+.024
       solid(gate.sill??'#b4ad9e',null,l,r,floor-.516,floor,0,d+.136)
     }
     if(back){
       // The walking surface can drop appreciably across one sliding leaf.
       const drop=Math.max(.11,y-grade(l,d)+.04,y-grade(r,d)+.04)
       block(back,u,y+(h-drop)/2,d+.061,w,h+drop,.059)
     }
     const n=leaf==='arco'?1:Math.max(1,Math.round(w/(leaf==='tijera'?1.534:1.923)))
     if(leaf!=='calada')plane(c,leaf==='lisa'?null:leaf,l,r,start,end,d,0,gate.repeat??n)
     // Galvanised stays on the grass side of a wire fence. Both
     // feet are behind the wall, clear of the leaf and the pavement.
     if(gate.brace){
       const rise=end-.057-y-high,run=gate.brace
       for(const side of [-1,1]){
         const x=u+side*(w+run)/2
         block(strut||c,x,y+high+rise/2,d+.037,Math.hypot(run,rise),.036,.039,true,-side*Math.atan2(rise,run))
       }
     }
     if(gate.shield){
       const [base,top,colour]=gate.shield
       plane(colour,'alambre',l,r,y+base,y+top,d+.018,n)
     }
     if(gate.pull||gate.lattice||gate.carport||gate.hinge)hardware({...gate,h},painter)
     if(gate.apron){
       const [high,shade]=gate.apron,drop=gate.scribed?y-bottom:0
       block(shade,u,y+(high-drop)/2,d+.024,w,high+drop,.053)
     }
     if(gate.mid){
       const [bottom,h,c]=gate.mid
       block(c,u,y+bottom+h/2,d+.026,w,h,.043)
     }
     if(gate.archText)letterArch({...gate,h},painter)
     if(gate.rings)rings(gate,painter)
     if(gate.iron)ironwork({...gate,h},painter)
     if(gate.lanterns)for(const x of [u-gate.lanterns,u+gate.lanterns]){
       block('#4b4238',x,y+1.768,-.123,.067,.042,.261)
       pierLamp(painter,x,y+1.746,-.194)
     }
     if(gate.peak)pointed(gate,painter)
     if(gate.arc){
       const [rise,tint]=gate.arc
       for(let j=0;j<10;j++){
         const arch=(j,offset)=>at(l+w*j/10,end+rise*(1-(j/5-1)**2)+offset,d)
         if(gate.filledArc)face(c,null,at(l+w*j/10,end-.023,d),at(l+w*(j+1)/10,end-.023,d),arch(j+1,.002),arch(j,.002))
         face(tint,null,arch(j,-.024),arch(j+1,-.024),arch(j+1,.022),arch(j,.022))
       }
     }
     if(leaf==='arco'){
       // Segmental head, cut out of the lintel instead of painted on it.
       for(let j=0;j<16;j++){
         const v=(i,depth,top)=>at(l+w*i/16,top?end:end-.526*h*(i/16-.5)**2,depth)
         face(colour,null,v(j,0),v(j+1,0),v(j+1,0,true),v(j,0,true))
         face('#b1a99e',null,v(j,d),v(j+1,d),v(j+1,0),v(j,0))
       }
     }else{
       for(const yy of [start+.035,end-.032])block(strut||c,u,yy,d+.012,w,.067,.068)
       const count=gate.sections??(w>2.44&&gate.single!==true?2:1)
       for(let j=0;j<=count;j++)block(strut||c,l+w*j/count,(bottom+end)*.5,d+.012,.063,end-bottom,.064)
     }
     if(gate.handle!==false&&!gate.pull){
       const x=w<1.88?u+w*.36:u+.1
       block('#b8b2a1',x,y+1.079,d-.028,.043,.203,.043,true)
       block('#ded8ca',x-.065,y+1.096,d-.056,.158,.028,.045,true)
     }
     if(crest)plane(crest[1],crest[0],l,r,end,end+crest[2],d,0,n)
   }
   if(canopy){
     const [tint,span,top,depth]=canopy
     block(tint,u,y+top,depth*.5,span,.135,depth)
     block(planeColour(tint),u,y+top-.095,.062,span-.057,.087,.124,true)
   }
   if(gate.basement)driveway(row,gate,painter)
   if(gate.steps)risers(row,gate,painter)
   if(gate.pad){
     const [depth,shade,step=0,pattern]=gate.pad
     const p=(x,z,offset=0)=>at(x,grade(x,z)+.026+step*z/depth+offset,z)
     const n=Math.ceil(depth/2.331)
     for(let j=1;j<=n;j++){
       const z=(j-1)/n*depth,d=j/n*depth
       face(shade,pattern,p(l,z),p(r,z),p(r,d),p(l,d))
       for(const x of [l,r])face(shade,null,p(x,z),p(x,d),p(x,d,-.38),p(x,z,-.38))
     }
     if(gate.drain){
       const d=gate.drain
       face('#3f4446',null,p(l,d,.012),p(r,d,.012),p(r,d+.104,.012),p(l,d+.104,.012))
       const n=Math.ceil(w/.068)
       for(let i=0;i<n;i++){
         const a=l+i*w/n
         face('#a0a9a7',null,p(a,d,.018),p(a+.029,d,.018),p(a+.029,d+.103,.018),p(a,d+.103,.018))
       }
     }
     face(shade,null,p(l,0),p(r,0),p(r,0,-.396),p(l,0,-.396))
   }
 }
 for(const cap of row.tileCaps||[])tiledHead(cap,painter)
 // The ranks of tiles above the white grilles are lower than the two hoods.
 for(const [l,r,h,depth,tint,edge] of row.clayCaps||[]){
   const n=Math.max(1,Math.ceil((r-l)/1.457))
   for(let j=0;j<n;j++)tiledHead([l+j*(r-l)/n,l+(j+1)*(r-l)/n,h,depth,tint,edge],painter)
 }
 if(row.fret)grilles(row,painter)
 localEdge(row,painter)
 if(row.umbrellas||row.trellises||row.crooks||row.carports||row.huts)gardenFrame(row,painter)
 if(row.numbers)plates(row,painter)
 if(row.seats||row.swing||row.springs||row.parking||row.hippedGate||row.hearth||row.shelters||row.spikes||row.slide||row.rusticHat)gardenStructures(row,painter)
 if(row.board)cornerBoard(painter,row.board)
 if(row.vine)vine(row,painter)
 if(row.specimens||row.climbers)planting(row,painter)
 for(const [l,r,h,t,c,d=0,w=thickness] of row.bands||[]){
   const y=grade(l)+h
   solid(c,null,l,r,y,y+t,d,w,grade(r)-grade(l))
 }
 for(const [u,w,h,y,pattern,c=ivory,d=-.009] of row.panels||[]){
   const lo=grade(u)+y
   plane(c,pattern,u-w/2,u+w/2,lo,lo+h,d)
 }
 for(const [u,d,h,w] of row.araucarias||[])araucaria(kit,...point(u,d),h,w,Math.round(u*91))
 for(const [l,r,d,h,width,lo=.21,tint='#c6d9bf'] of row.clipped||[]){
   const n=Math.max(1,Math.ceil((r-l)/1.697))
   const ground=x=>grade(x,row.rooted?d+width*.5:0)
   const vertex=(j,inside,y)=>{
     const x=l+(r-l)*j/n
     return at(x,ground(x)+y,d+width*inside)
   }
   const green='#456335'
   for(let j=0;j<n;j++){
     const a=vertex(j,0,lo),b=vertex(j+1,0,lo),c=vertex(j+1,0,h),e=vertex(j,0,h)
     const p=vertex(j,1,lo),q=vertex(j+1,1,lo),s=vertex(j+1,1,h),t=vertex(j,1,h)
     face(tint,'cipres',a,b,c,e);face(tint,'cipres',q,p,t,s)
     face(row.copaSeto??'#d0e9bc','cipres',e,c,s,t)
     if(j===0)face(tint,'cipres',p,a,e,t)
     if(j===n-1)face(tint,'cipres',b,q,s,c)
     const delta=(r-l)/n
     if(row.plainHedge||width>1.82||delta<.19)continue
     for(let m=0;m<5;m++){
       const u=l+delta*(j+(m+.5)/5)
       const top=ground(u)+h,k=.021*Math.sin(u*47),span=Math.min(.29,delta*.376)
       // Keep all five pairs of leaf cards. The three overlapping
       // crowns share the same end points, colour range and LOD batch.
       if(!(m%2))trim.add(ball,m===2?green:'#537b39',...at(u,top-.012,d+width*.5),
         m===2?Math.max(span,delta*.235):span,.074+k,width*.485,angle)
       const tip=(s,t)=>at(u+s*span,top+(t-.624)*(.22+3*k),d+.044+width*(.03+t*.104)+k+s*.058)
       face(tint,'brotes',tip(-1,0),tip(1,0),tip(1,1),tip(-1,1))
       const blade=(s,t)=>at(u+s*span*.8,top-(.471+8*k)*(1-t)-.316,d-.009+t*(.069+3*k)-.026*s)
       face(tint,'brotes',blade(1,1),blade(-1,1),blade(-1,0),blade(1,0))
     }
   }
 }
 for(const [u,d,h,w=1,kind=true] of row.fronds||[])gardenTree(kit,...point(u,d),h,w,kind)
 for(const [u,d,h,kind,s=1] of row.trees||[]){
   const [x,z]=point(u,d),y=height(x,z)-.262
   if(kind==='copa'||kind==='poda')gardenTree(kit,x,z,h,s,false,kind==='poda')
   else forest.add(x,y,z,h,kind,s)
 }
 for(const [l,r,d,h,width=.77] of row.hedges||[]){
   const n=Math.max(1,Math.ceil((r-l)/(width*.815)))
   for(let j=0;j<n;j++){
     const u=l+(r-l)*(j+.5)/n
     const [x,z]=point(u,d)
     forest.add(x,height(x,z)-.24,z,h+.083*Math.sin(j*4.418),'scrub',width/h)
   }
 }
 for(const [l,r,y,vivid,depth=1.17] of row.vines||[]){
   const n=Math.ceil((r-l)/.34)
   for(let j=0;j<n;j++){
     const u=l+(r-l)*(j+.5)/n,top=grade(u)+y
     const mag=clamp(.65+.25*Math.sin(j*.73)+.16*Math.sin(j*3.71),.35,1)
     const c=j%3?'#496037':'#425126'
     // Fine sprigs should not be seen as detached green spheres when
     // viewed from below or when the adjacent tree switches its LOD.
     const support=Math.max(high+(row.top?.[0]??0),.24)
     if(y>support+.35){
       const left=at(u-.156,grade(u)+support-.169,thickness+.03)
       const right=at(u+.16,grade(u)+support-.169,thickness+.133)
       face('#99b87c','brotes',left,right,at(u+.224,top+.141,.125),at(u-.184,top+.215,.074))
     }
     foliage.add(ball,c,...at(u,top-.034,thickness*.68+.086),.196,.134*mag,.189,angle)
     const tuft=(x,y,r,d,colour)=>{
       const pt=(s,k)=>at(x+s*r,y+k*r,d+.052*s+.097*k)
       face(colour,'flores',pt(-1,-1),pt(1,-1),pt(1,1),pt(-1,1))
     }
     tuft(u,top-.07,.295,.015,c)
     tuft(u,top+mag*.127,.31*mag,.004,j%3?vivid||c:c)
     tuft(u+.077,top+mag*.203,.217*mag,.16,j%5?vivid||c:c)
     const k=depth*Math.max(0,Math.sin(j*2.365))**2
     for(let v=.128;v<k;v+=.167)tuft(u+.078*Math.cos(v*7),top-v,.198-.049*v,-.014,
       v>.244&&j%3?vivid||c:c)
   }
 }
}
function planeColour(c){return c==='#ffffff'?'#ddd7cc':c}
