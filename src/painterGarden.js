import {box} from './art.js'
import {gardenScreen} from './patioView.js'
import {masonry} from './porchGarden.js'

const lime='#f8f6e8',sand='#f3cb98',cream='#eedec0',terracotta='#bd7455'
const metal=['#486282','#365943','#53473d','#2b2626',lime,'#376056',lime,'#7c6757','#607576']

export function steppedGarden(row,b,trim,height,stonework,forest,props){
 if(row.hedge){
   const [x,z]=row.hedge
   forest.add(x,height(x,z)-.327,z,row.id===7745?7.256:5.866,'orchard',.948)
 }
 const {order,external,id}=row
 const iron=external?metal[order]:order%6===4?'#838885':lime
 const diamond=external&&order===3
 for(const {kind,angle,length:w,point}of row.parts){
   const y0=height(...point(0)),y1=height(...point(w))
   const grade=Math.atan2(y1-y0,w)
   function put(batch,c,x,y,z,l,h,d,tilt=0,shape=box){
     const [a,v]=point(x,z)
     batch.add(shape,c,a,y0+(y1-y0)*x/w+y,v,l,h,d,angle,0,grade+tilt)
   }
   function post(u){
     const c=diamond?'#dca78f':lime
     put(b,c,u,.847,0,.257,2.073,.241)
     put(b,lime,u,1.874,0,.337,.071,.32)
     put(trim,cream,u,1.944,0,.216,.087,.215)
     put(trim,lime,u,2.005,0,.139,.034,.132)
   }
   if(kind==='hedge'){
     const stem=order===2?'#54753d':'#3e6237'
     put(b,lime,w/2,.241,0,w,.77,.166)
     put(b,cream,w/2,.636,0,w,.073,.214)
     put(b,stem,w/2,1.116,0,w-.166,1.176,.482)
     for(let i=0;i<Math.floor(w);i++){
       put(trim,stem,w*(i+.5)/Math.floor(w),1.659+.064*Math.sin(9*i),0,1.357,.667,.595,0,props.Seto)
     }
     post(w)
   }else if(kind==='drive'){
     post(0);post(w)
     const body=external?1.352:.792
     const span=w-.236,half=span/2
     for(const side of [-1,1]){
       const u=w/2+side*half/2
       put(b,iron,u,body/2+.033,0,half-.02,body,.073)
       if(diamond){
         for(const y of [.23,1.21]){
           put(trim,'#dfaf9c',u,y,-.041,half-.025,.328,.016)
           const n=Math.max(2,Math.round(half/.294)),step=half/n
           for(let j=0;j<n;j++)for(const turn of [-1,1]){
             put(trim,iron,u+(j+.5-n/2)*step,y,-.057,Math.hypot(step,.325),.028,.028,turn*Math.atan2(.325,step))
           }
         }
       }else{
         const n=Math.ceil(half/.111)
         for(let j=0;j<n;j++){
           const x=u+half*((j+.5)/n-.5)
           const top=external?1.512:1.168+.389*(1-Math.abs(x-w/2)/half)
           put(trim,iron,x,top*.5+.047,-.033,half/n*.66,top,.061)
         }
       }
       for(const y of [.179,body-.131])put(trim,iron,u,y,-.069,half,.069,.042)
       put(b,iron,u-side*(half/2-.022),.793,-.033,.048,1.497,.095)
     }
     put(trim,'#353b38',w/2-.105,.976,-.106,.215,.056,.028)
   }else if(kind==='return'){
     const wall=external?'#f8e9d8':'#fbf2da'
     put(b,wall,w/2,.521,0,w,1.384,.131)
     put(b,external?terracotta:cream,w/2,1.243,0,w+.011,.067,.159)
     post(0)
   }else{
     const stone=!diamond&&(!external||order%3!==1),body=diamond?'#dc9685':stone?sand:lime
     const base=external?.88:.754
     put(b,body,w/2,base*.5-.127,0,w+.016,base+.256,.194)
     if(stone)masonry({t:{point:(u,v)=>point(u,-v),seed:id},height,stonework},0,w,base,.094,sand)
     put(b,cream,w/2,base+.021,0,w+.076,.068,.224)
     if(diamond){
       const n=Math.ceil(w/.149)
       for(let j=0;j<n;j++)put(trim,iron,w*(j+.5)/n,base+.352,0,.032,.629,.039)
     }else{
       const tile=gardenScreen(external?'sant-roc':'roseta')
       const n=Math.max(1,Math.round(w/(external?.412:.39)))
       for(let j=0;j<n;j++){
         const x=w*(j+.5)/n
         if(external)put(trim,lime,x,base+.371,0,w/n+.003,.682,.141,0,tile)
         else for(const y of [.208,.546])put(trim,lime,x,base+y,0,w/n+.003,.34,.154,0,tile)
       }
     }
     put(b,diamond?iron:lime,w/2,base+.726,0,w+.029,.076,.212)
   }
 }
}

// The gate follows the kerb. The far end follows the diagonal garage
// opening, so a rigid rectangle would cut into the next driveway.
export function paintDrive(ctx,{drive,external,order}){
 const plot=(ring,shade,outline=false)=>{
   ctx.beginPath()
   for(const p of ring)ctx.lineTo(...p)
   if(outline){
     ctx.lineWidth=.21
     ctx.strokeStyle=shade
     ctx.stroke()
   }else{
     ctx.closePath()
     ctx.fillStyle=shade
     ctx.fill()
   }
 }
 const [a,b,c,d]=drive
 const colour=(external?['#cb9a78','#e6ccb2','#dba176','#c89e84']:['#d7c6a9','#ddd4c6','#c9beb0','#cfb392'])[order%4]
 plot(drive,colour)
 for(const line of [[a,d],[b,c]])plot(line,'#a27f60',true)
 const mix=([x,z],[u,v],k)=>[x+(u-x)*k,z+(v-z)*k]
 for(const k of [.214,.786]){
   plot([mix(a,b,k),mix(d,c,k)],'#f1e4ce',true)
 }
}
