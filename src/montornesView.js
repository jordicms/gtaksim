import {kit,white,ivory,wood,ink} from './hotelGardens.js'
import {club,clubGround,ebre} from './bancales.js'
import {streetFrame} from './coastProps.js'
import {tileRoofs} from './tileRoofs.js'
import {patioProps} from './miradorGarden.js'
import {fittings} from './miradorWalls.js'
import {clubhouse} from './clubhouse.js'
import {arcos} from './ample.js'
import {ebreHouses} from './ebreHouses.js'
import {landingHeight} from './montornes.js'
import {terrerola} from './playingFields.js'
import {Surface,texture} from './art.js'

const iron='#444946',teak='#926042',silver='#a2a19a',ochre='#a66845',enamel='#476652'

// One cutout sheet for chain link, including the long faces in a slope.
// Use the same UV grid on consecutive bays. Stop at each real opening.
function wireSheet(view){
 const mesh=new Surface()
 function wire({point},x,u,y,h,base,span=1){
   const z=.012
   const a=point(x,z,y,true),b=point(u,z,h,true)
   const high=p=>[p[0],p[1]+span,p[2]]
   mesh.quad(a,b,high(b),high(a),base,(u-x)*.974,span*.896)
 }
 function build(){
   if(!mesh.p.length)return
   const map=texture((c,n)=>{
     c.strokeStyle='#ffffff'
     c.lineWidth=2.31
     c.beginPath()
     for(let i=-5;i<=5;i++){
       c.moveTo(i*n/5,0);c.lineTo(i*n/5+n,n)
       c.moveTo(i*n/5,n);c.lineTo(i*n/5+n,0)
     }
     c.stroke()
   },192)
   const wall=mesh.flush(view.scene,map)
   wall.material.alphaTest=.315
 }
 return {wire,build}
}

function fence(view,f,{type,w,d,j},wire){
 const {b,seto,point,y0}=f
 const stop=type==='stop',pool=type==='basin',green=type==='hedge',mesh=type==='mesh',arc=type==='arcwall'
 const n=Math.ceil(w/(stop?3.11:pool?2.54:green?1.39:2.33)),span=w/n
 const color=j===1?ochre:j===2?'#ded8c4':white
 const edge=x=>point(x,0,0)[1]-y0
 for(let i=0;i<n;i++){
   const x0=-w/2+i*span,x1=x0+span,x=(x0+x1)/2,y=edge(x0),end=edge(x1)
   const h=(y+end)/2,a=Math.atan2(end-y,span),len=Math.hypot(span,end-y)+.009
   const beam=(paint,level,t,depth=d,z=0)=>b(paint,x,z,level,len,t,depth,0,0,a)
   if(stop){
     const paint='#36556b'
     b(paint,x0,0,y+1.958,.06,4.094,.071)
     if(i===n-1)b(paint,x1,0,end+1.958,.06,4.094,.071)
     for(const level of [.09,1.996,3.98])beam(paint,h+level,.044)
     wire(f,x0,x1,y+.079,end+.079,paint,3.91)
   }else if(green){
     beam('#dfd5ba',h+.181,.986)
     seto('#60814c',x,0,h+1.079,span*1.398,2.671,.763,0,0,a)
   }else if(pool){
     for(const v of [.129,1.161])beam(white,h+v,.065)
     for(let k=0;k<11;k++)b(white,x0+k*span/11,0,h+.64,.025,1.017,.026)
     b(white,x0,0,h+.601,.069,1.249,.063)
   }else if(arc){
     const top=Math.max(h+.946,103.666-y0)
     const depth=top-h+.354,cap=top+.082
     b('#e3d6c1',x,0,top-depth/2,span+.017,depth,d)
     b(ivory,x,0,top,span+.026,.099,d+.142)
     b(iron,x,0,cap+.615,span,.043,.041)
     for(let k=0;k<10;k++)b(iron,x0+k*span/10,0,cap+.298,.025,.711,.024,0,0,i%9<3?.357:0)
     // El pilar arranca en la albardilla: si baja más, asoma una placa por la cara del muro.
     if(i%3===0)b(white,x0,0,top+.39,.227,.78,.295)
   }else if(mesh){
     beam(white,h-.013,.738)
     beam('#eeece0',h+.356,.079,d+.065)
     b(enamel,x0,0,y+1.068,.048,1.416,.056)
     if(i===n-1)b(enamel,x1,0,end+1.068,.048,1.416,.056)
     beam(enamel,h+1.682,.029,.053)
     wire(f,x0,x1,y+.38,end+.38,enamel,1.311)
   }else{
     const side=type==='masonry'
     const top=side?1.919:j===1?.49:1.168
     beam(color,h+top*.5-.228,top+.456)
     beam(ivory,h+top,.091,d+.089)
     if(side)beam('#bf6b42',h+top+.073,.087,d+.118)
     else if(j===1){
       seto('#58723f',x,-.303,h+1.229,span*1.14,2.437,.858)
       beam(ink,h+1.727,.046,.069,.056)
       for(let k=0;k<9;k++)b(ink,x0+k*span/9,.051,h+1.087,.026,1.253,.034)
       if(i%2===0)b(ochre,x0,0,y+.942,.352,1.937,.34)
     }else{
       for(let k=0;k<5;k++)beam(j===2?wood:iron,h+top+.136+k*.116,.073,.089)
       b(color,x0,0,y+.919,.242,1.929,.264)
     }
   }
 }
}

function homeGate({b,sign},{j,w}){
 const tint=j===1?'#454b50':j===3?'#686461':j===5?'#5c6466':wood
 const p=w*.5-.184
 for(const x of [-p,p])b(white,x,0,.974,.369,2.067,.384)
 const centre=p-.371
 b(tint,0,0,.991,w-.556,1.848,.117)
 for(let i=0;i<16;i++){
   b('#343a3e',0,.068,.181+i*.111,w-.556,.016,.045)
   b('#b5b0a5',-p+.263,.089,.169+i*.111,.024,.094,.038)
 }
 b(white,-centre+.694,.002,.988,.156,2.094,.313)
 b(silver,-centre+.451,.09,.945,.052,.615,.042)
 b('#d5d3c8',-p,.215,.94,.171,.196,.059)
 sign(String(j),-p,.202,1.581,.254,.258,ivory,ink)
 b(white,0,0,2.055,w+.076,.104,.556)
 if(j===5||j===7)b('#685844',0,.019,2.126,w+.113,.069,.576)
}

function fixtures(view,item,net){
 if(patioProps(view,item))return
 const {type,p,w}=item
 if(type==='lamp')return fittings(view,item)
 if(['arcade','brickGate','ramp','steps','poolBed'].includes(type))return
 const f=kit(view,p),{b,t,o,y0}=f
 if(type==='teak'){
   const h=clubGround+landingHeight-y0,n=Math.ceil(w/1.704)
   for(let i=0;i<=n;i++)b(wood,w*(i/n-.5),0,h+.513,.079,1.107,.083)
   for(const z of [.117,.391,.68,.969])b(teak,0,0,h+z,w,.124,.091)
 }else if(type==='gate')homeGate(f,item)
 else if(type==='post'){
   b(white,0,0,.864,.246,1.938,.25)
   b(ivory,0,0,1.866,.303,.112,.314)
 }else if(type==='low'){
   b('#e5dfc9',0,0,.329,w,.723,.328)
   b('#7c694a',0,0,.701,w-.099,.039,.249)
 }else if(type==='flood'){
   t(iron,0,0,3.892,.095,7.912,.095)
   for(const k of [-1,1]){
     b(iron,k*.351,0,7.822,.657,.414,.167,0,-.339)
     b(ivory,k*.351,.069,7.794,.579,.303,.067,0,-.339)
   }
 }else if(type==='yucca'){
   t(wood,0,0,.853,.093,1.867,.096)
   for(let i=0;i<26;i++){
     const a=2.399*i,v=.089+.144*(i%4)
     o(i%3?'#67823d':'#7d9d4c',v*Math.sin(a),1.01*v*Math.cos(a),1.693+.137*(4-i%4),.072,.831,.117,a,v*2.35)
   }
 }else fence(view,f,item,net.wire)
}

function bothStreets(view,clubSide){
 const {floor}=kit(view,clubSide?club:ebre)
 const [a,b]=clubSide?[-17.63,50.48]:[-45.221,52.73],l=b-a,x=(a+b)/2
 floor('#c7beb0',x,-3.117,l,1.72,.046,'#c2b7a4')
 floor('#e3dcc7',x,-2.253,l,.14,.062)
 floor('#a6a197',x,3.414,l,2.41,.016)
 if(!clubSide)return
 floor('#eab537',x,-2.071,l,.089,.032)
 for(let i=0;i<6;i++)floor(white,25.89,-1.79+i*.707,3.71,.368,.053)
 const f=kit(view,terrerola)
 for(const [x,z,u,v] of [[-1.794,-16.13,30.19,1.878],[-16.44,16.844,5.78,1.44],[8.93,20,12.88,4.987]])
   f.floor('#d2bf9e',x,z,u,v,.021)
}

export function montornesView(input,plan,material){
 const view=streetFrame(input),tiles=tileRoofs(view),net=wireSheet(view)
 for(const {origin} of plan.sites){
   if(origin===club){
     clubhouse(view,material,tiles)
     arcos(view,tiles)
     bothStreets(view,true)
   }else{
     ebreHouses(view,tiles)
     bothStreets(view,false)
   }
 }
 for(const item of plan.items)fixtures(view,item,net)
 tiles.finish()
 net.build()
}
