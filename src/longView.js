import {piscinas} from './laderas/piscinas.js'
import * as T from 'three'
import {roofPalette} from './roofPlan.js'
import {landColour} from './region.js'
import {airport,marjal,stripEnd,stripStart} from './airfield.js'

// Draw a low-resolution continuation of the actual cadastral blocks on
// distant terrain. Build it only for a flight, in short steps during taxi.
// The 3D foreground remains independent from the map painted here.
function* sheet(map,small){
 const canvas=document.createElement('canvas')
 const scale=small?1/8:1/4
 canvas.width=6144*scale;canvas.height=12288*scale
 const c=canvas.getContext('2d',{alpha:false})
 c.scale(scale,scale);c.translate(3664,3992)
 c.fillStyle='#aaab7a';c.fillRect(-3664,-3992,6144,12288)
 c.lineJoin=c.lineCap='round'
 let count=0
 function trace(p){
   c.beginPath()
   for(const [x,z] of p)c.lineTo(x,z)
 }
 function fill(p,color){
   trace(p);c.closePath();c.fillStyle=color;c.fill()
 }
 function paint(p,w,color){
   trace(p);c.strokeStyle=color;c.lineWidth=w;c.stroke()
 }
 yield
 for(const [k,p] of [...map.surfaces,...(map.yards||[])]){
   const color=landColour(k,p)
   if(color)fill(p,color)
   if(++count%290===0)yield
 }
 for(const p of map.parks)fill(p,'#7d9a51')
 for(const r of map.roads){
   paint(r.p,r.w+2,'#d0c3ab')
   if(!r.walk)paint(r.p,r.w,'#86857c')
   if(++count%170===0)yield
 }
 for(const [,p] of airport.apron)fill(p,'#c7c3b4')
 for(const [,p] of airport.taxiway)paint(p,6,'#888884')
 for(const [,p] of airport.hangar)fill(p,'#c8d3ce')
 paint([stripStart,stripEnd],27,'#7d7e76')
 const roof=['#c49b78','#cbc0ab','#efe4cf','#cc9573','#ddcca7']
 for(const {p,roofRecord} of map.buildings){
   fill(p,roofPalette[roofRecord&31]??roof[count%5])
   if(++count%360===0)yield
 }
 for(const p of piscinas(map).aros)fill(p,'#4caaba')
 for(const records of [marjal.homes,marjal.pools])for(const [x,z,a,w,d] of records){
   c.save();c.translate(x,z);c.rotate(a)
   c.fillStyle=records===marjal.pools?'#49a7b3':roof[count%5]
   c.fillRect(-w/2,-d/2,w,d);c.restore()
   if(++count%340===0)yield
 }
 const plane=new T.CanvasTexture(canvas)
 plane.colorSpace=T.SRGBColorSpace
 plane.flipY=false
 return plane
}
export function longView(map,soil,small,survey){
 soil.userData.flightPhoto=survey?.layer
 const chart={value:null},extent={value:new T.Vector2()}
 soil.userData.chart=chart
 soil.userData.flightExtent=extent
 let layers
 return (flight,draw,weight)=>{
   if(!flight){
     extent.value.set(0,0)
     return
   }
   survey?.start()
   if(!chart.value){
     layers??=sheet(map,small)
     const end=performance.now()+1.65
     do{
       const step=layers.next()
       if(step.done){
         chart.value=step.value
         survey?.attach(chart.value)
         layers=null
         break
       }
     }while(performance.now()<end)
   }
   extent.value.set(draw,chart.value?weight:0)
 }
}
