// Front gardens selected from the measured rows. All the plants, gates
// and rails join the sector's existing instance batches. Only the small
// parts are culled with street furniture as the camera moves away.
import {IcosahedronGeometry} from 'three'
import {porchGarden} from './porchGarden.js'
import {box,tube,Surface} from './art.js'
import {species} from './forest.js'
import {gardenScreen} from './patioView.js'

const ball=new IcosahedronGeometry(1,0)
const white='#fbf6e8',stone='#d9c8ac',iron='#394448',wood='#785038'
const masonry=['#fcf7e9','#d9c9ad','#e3c3a1','#f6e9d1']
const doors=[iron,'#435953','#926543','#ede9df','#656766','#5b686f',wood]
const leaves=['#516636','#59783f','#506b35','#628445','#3e622d']
const blooms=['#9c317c','#c23c5d','#ec8953','#e9eee1']
const screens={spindle:'delibes',arches:'sarasate',diagonal:'cremaller'}
export function setbackView(t,b,detail,props,height,pool,solid,forest,facing,finishes){
 const {w,gate,width,site,point,shared,seed,order,depth,p}=t
 const angle=p[2]
 const hedge=site==='privet'||site==='clay'
 const bars=site==='iron'||site==='rail'
 const pierced=screens[site],baluster=site==='spindle'
 const brick=site==='clay'||site==='spindle'&&shared%3===0
 const plaster=brick?'#bc7859':site==='diagonal'?white:masonry[shared%4]
 const blocks=brick&&facing?.at({p,y0:height(p[0],p[1])})
 const door=site==='iron'?iron:doors[((shared>>>7)+(seed%5===3?1:0))%doors.length]
 const cap=brick||pierced?white:stone
 const base=hedge?.666:bars?.54:baluster?.622:site==='diagonal'?.848:site==='arches'?1.046:1.324
 const top=hedge?1.52:bars?1.33:baluster?1.39:site==='arches'?1.47:1.522
 const level=(u,v=0)=>height(...point(u,v))
 function add(batch,shape,color,u,y,v,sx,sy,sz,roll=0){
   const [x,z]=point(u,v)
   batch.add(shape,color,x,height(x,z)+y,z,sx,sy,sz,angle,0,roll)
 }
 function slab(color,u,y,v,length,h,d){
   const roll=Math.atan2(level(u+length/2,v)-level(u-length/2,v),length)
   add(b,box,color,u,y,v,length/Math.cos(roll),h,d,roll)
 }
 function trim(c,u,y,v,l,h,d,roll=0){add(detail,box,c,u,y,v,l,h,d,roll)}
 if(t.home)return porchGarden({t,b,detail,props,height,solid,pool,forest,add,slab,trim,...(finishes??{surface:new Surface()})})
 const post=(u,high,pier,colour)=>{
   slab(colour,u,high/2-.121,0,pier,high+.242,.289)
   slab(cap,u,high+.019,0,pier+.068,.073,.352)
 }
 const leaf=leaves[(seed>>>4)%leaves.length]
 const shrub=(u,v,h,len)=>{
   slab(leaf,u,.388+h/2,v,len,h,.582)
   const n=Math.ceil(len/.797)
   for(let j=0;j<n;j++){
     const x=u+len*((j+.5)/n-.5)
     const c=leaves[(seed+j)%leaves.length]
     add(detail,props.Seto,c,x,.322+h+Math.sin(j)*.045,v,.83,.496,.79)
     if((seed+j)%11===0)for(let k=0;k<6;k++)
       add(detail,ball,blooms[seed%4],x+.21*Math.cos(k*2),.247+h+.166*Math.sin(k*2),v+.29,.091,.073,.081)
   }
 }
 function panels(u,length){
   // Full spans repeat at a fixed rhythm. A wider parcel gets an extra
   // pier instead of stretching one opening across the entire frontage.
   const n=Math.max(1,Math.ceil(length/4.35)),step=length/n
   for(let j=0;j<n;j++){
     const center=u+(j+.5)*step-length/2,span=step-.166
     if(j)post(center-step/2,top+.051,.216,plaster)
     if(span<.22)continue
     if(pierced){
       const count=Math.max(1,Math.round(span/(baluster?.276:site==='arches'?.52:.324)))
       const rows=site==='diagonal'?2:1,h=(top-base-.046)/rows,size=span/count
       const unit=gardenScreen(pierced)
       for(let row=0;row<rows;row++)for(let i=0;i<count;i++){
         const a=center+size*(i+.5-count/2)
         const roll=site==='diagonal'&&(row+i)%2?Math.PI/2:0
         add(detail,unit,cap,a,base+(row+.5)*h+.033,0,roll?h:size,roll?size:h,baluster?size:.141,roll)
       }
     }else if(bars){
       const count=Math.ceil(span/(site==='iron'?.156:.247))
       for(let i=0;i<count;i++){
         const a=center+span*((i+.5)/count-.5)
         trim(site==='iron'?iron:white,a,(base+top)/2,0,.052,top-base,.048)
       }
     }else{
       const h=top-base
       for(let i=0;i<3;i++)trim(door,center,base+h*(i+.5)/3,0,span,h*.27,.083)
     }
   }
 }
 for(const s of [-1,1]){
   const edge=w*s/2,start=gate+s*width/2,length=Math.abs(edge-start),u=(start+edge)/2
   if(blocks&&Math.abs(level(edge)-level(start))<.055)
     blocks(u,0,level(u)-level(0)+base/2-.115,length+.007,base+.23,.196)
   else slab(plaster,u,base/2-.113,0,length+.007,base+.226,.197)
   slab(cap,u,base+.014,0,length+.026,.067,.25)
   if(hedge)shrub(u,-.41,top-.399+(order%3)*.131,length-.025)
   else{
     const color=bars?site==='iron'?iron:white:cap
     slab(color,u,top+.021,0,length+.006,bars?.062:.086,bars?.083:.216)
     panels(u,length)
   }
   post(start,top+.174,.288,plaster)
   if(s===1||order===0)post(edge-s*.097,top+.047,.19,plaster)
   if(s===1){
     trim(iron,start,1.083,.158,.23,.17,.036)
     trim(stone,start,1.117,.18,.18,.017,.024)
     trim(iron,start,.889,.159,.079,.095,.037)
   }
   if((shared>>>3)%3===1&&seed%6!==1&&s===-1){
     add(detail,tube,iron,start,top+.336,0,.041,.203,.041)
     add(detail,ball,'#f9eed1',start,top+.48,0,.134,.143,.134)
   }
 }
 // The bay follows the actual portal where there is one. No house
 // number, shop sign or handle from an interactive door is carried over.
 const h=top-.035,clear=width-.276
 const open=site==='iron'||site==='rail'
 if(open){
   for(const y of [.128,h*.78,h-.043])slab(door,gate,y,0,clear,.068,.07)
   const n=Math.ceil(clear/.139)
   for(let i=0;i<n;i++)trim(door,gate+clear*((i+.5)/n-.5),h*.5,0,.047,h,.047)
 }else{
   slab(door,gate,.5*h,0,clear,h-.039,.083)
   const n=Math.ceil(clear/.189)
   for(let i=1;i<n;i++)trim('#392e27',gate+clear*(i/n-.5),h*.5,.042,.013,h-.08,.012)
 }
 if(width>1.92)trim(iron,gate,h*.5,.051,.041,h-.021,.042)
 trim(iron,gate+(width>1.92?.106:clear*.387),.861,.079,.042,.194,.06)
 trim(stone,gate+(width>1.92?.151:clear*.338),.908,.131,.142,.043,.039)
 const side=gate>0?-1:1,span=w/2-width/2+Math.abs(gate)
 const center=side*(w-span)/2
 // Taper the height towards the street and follow the ground on
 // both sides of a stepped plot. Keep the returns in the far batch.
 for(const {u,length,s} of t.sides){
   const parts=Math.ceil(length/3.74),step=length/parts
   const shrubs=hedge||bars&&seed%3===0
   for(let j=0;j<parts;j++){
     const v=-step*(j+.5),[x,z]=point(u,v)
     const high=(shrubs?.661:.882)+(parts===1?.12:.35*j/(parts-1))
     const y=height(x,z),rise=Math.atan2(level(u,v-step/2)-level(u,v+step/2),step)
     const span=step/Math.cos(rise)+.011
     const section=(c,h,l,d)=>b.block(c,x,y+h,z,span,l,d,angle+Math.PI/2,0,rise)
     section(plaster,high/2-.121,high+.242,.14)
     section(cap,high+.024,.06,.179)
     if(shrubs){
       const w=u-s*.245
       const h=.63+.046*(seed%4)
       add(b,box,leaf,w,high+h/2,v,.45,h,step)
       const count=Math.ceil(step/.92)
       for(let n=0;n<count;n++)
         add(detail,props.Seto,leaves[(seed+j+n)%leaves.length],w,high+h-.071,v+step*((n+.5)/count-.5),.652,.476,step/count+.117)
     }
   }
 }
 // A side garden with enough depth has room for a different specimen
 // at its inner end. All planted centres remain on the far side of the
 // gatepost and away from the swing of the gate.
 if(depth>4.49&&span>2.39){
   const x=side*(w*.5-.787)
   const z=-depth*.848,flower=blooms[(seed>>>5)%4]
   for(let j=0;j<3;j++){
     const u=x-side*(.25+.28*j),v=z+.23*j,y=.67+.41*Math.sin(j+order)
     add(detail,props.Seto,leaves[(j+seed)%leaves.length],u,y,v,1.14,1.04,1.025)
     if(seed%4!==2)for(let k=0;k<4;k++)
       add(detail,ball,flower,u+Math.cos(k*2)*.34,y+.422,v+Math.sin(k*2)*.274,.095,.073,.089)
   }
 }
 if(!hedge&&span>1.32&&seed%3!==0)
   shrub(center,-.663,.717+seed%5*.137,span-.59)
 if(depth>2.92&&span>1.68&&seed%7!==2){
   const u=center,v=-depth*.569,[x,z]=point(u,v)
   const kind=span<3.48||depth<4.25||seed%4===0?'cypress':seed%3?'orchard':'pine'
   const h=(kind==='cypress'?3.26:kind==='pine'?4.34:3.12)+((seed>>>6)%7)*.268
   const radius=species[kind].radius*h
   const scale=Math.min(.866,(span/2-.18)/radius,(depth*.421-.11)/radius)
   if(scale>.48&&!pool(x,z,radius*scale+.04)&&!solid(x,z,radius*scale+.119))
     forest.add(x,height(x,z)-.098,z,h,kind,scale)
 }
 if(depth>3.1&&seed%3!==0){
   const x=gate+side*(width/2+.246)
   add(detail,tube,'#ad6244',x,.214,-1.311,.242,.436,.242)
   add(detail,props.Seto,leaf,x,.661,-1.311,.659,.653,.644)
 }
}
