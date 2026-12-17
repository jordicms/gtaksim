import {texture} from './art.js'
import {streetPlates} from './streetPlates.js'
import {paths} from './parque.js'

const white='#fffdf2',blue='#264489',edge='#132653',sun='#ffce2c',coral='#be3f36'
export const counters=['El Chiringuito','La Tasqueta','Gofrola','La Pérgola']

// One sheet for the entrance sign, the visitor's map and the separate
// stands. The map is drawn directly from the paths and pools in the game.
export function parkSigns(view,plan){
 const areas={
   name:[0,0,1024,236],map:[0,236,546,405],office:[546,236,478,76],
   exit:[546,312,478,77],wild:[546,389,478,81],dunes:[546,470,478,86],
   wow:[546,556,478,85],space:[0,641,430,151],access:[430,641,288,151],
   pirate:[718,641,306,151]
 }
 for(let i=0;i<4;i++){
   areas['food'+i]=[(i%2)*360,792+Math.floor(i/2)*113,360,113]
   areas['way'+i]=[720,792+i*56,304,56]
 }
 const sheet=texture(c=>{
   c.textAlign='center';c.textBaseline='middle'
   c.lineJoin='round';c.lineCap='round'
   const r=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
   function word(col,font,x,y,w,text){
     c.font=font;c.fillStyle=col;c.fillText(text,x,y,w)
   }
   function line(col,w,points,fill=false){
     c.beginPath()
     for(const [j,[x,y]] of points.entries())j?c.lineTo(x,y):c.moveTo(x,y)
     if(fill){c.closePath();c.fillStyle=col;c.fill()}
     if(w){c.lineWidth=w;c.strokeStyle=col;c.stroke()}
   }
   const disk=(col,x,y,d)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,d,0,Math.PI*2);c.fill()}
   // Independently rotated capitals keep their broad blue outline
   // even at the last mip level visible from the service road.
   const tilt=[-.26,-.091,.028,-.097,.12,.17,.08,.23]
   for(const [j,ch] of [...'AQUARAMA'].entries()){
     c.save();c.translate(65+95.5*j,111-25*Math.cos((j-2.24)*.536));c.rotate(tilt[j])
     c.font='1000 142px Arial'
     for(const [col,w,x,y] of [[edge,29,2,6],['#f5f5e6',15,0,0],[blue,9,0,0]]){
       c.strokeStyle=col;c.lineWidth=w;c.strokeText(ch,x,y,97)
     }
     c.fillStyle='#4264b3';c.fillText(ch,0,0,97);c.restore()
   }
   c.save();c.translate(889,133);c.rotate(-.16)
   const rays=Array.from({length:18},(_,j)=>{
     const a=j*Math.PI/9,l=j%2?62:102
     return [Math.sin(a)*l,-Math.cos(a)*l*.892]
   })
   line('#e79822',6,rays,true);disk(sun,0,2,69)
   line(sun,0,rays,true)
   for(const k of [-1,1]){
     disk(edge,k*24,-8,17);disk(white,k*24-6,-15,4.7)
   }
   line(edge,5,[[-50,-17],[0,-11],[51,-18]])
   line(coral,4,[[-31,18],[-18,23],[0,26],[28,15],[16,34],[-2,41],[-16,36]],true)
   c.restore()
   r(blue,0,236,546,405);r('#fff0c1',8,246,530,385);r('#7dbb89',18,294,510,287)
   word(blue,'900 30px Arial',273,272,498,'AQUARAMA    ·    BENICÀSSIM')
   const plot=([x,z])=>[195+(z-1120)*2.09,551-(x+1077)*1.052]
   for(const [, ...route] of paths)line('#f9daa1',7,route.map(plot))
   for(const p of plan.basins)line('#32aaca',2,p.map(plot),true)
   for(const t of plan.slides)line(t.color,2.4,t.track.map(plot))
   for(const [j,[x,z]] of [[-988,1206],[-1000,1094],[-1016,1121],[-942,1204],[-918,1117]].entries()){
     const [a,b]=plot([x,z]);disk(blue,a,b,12);word(white,'bold 17px Arial',a,b,20,''+(j+1))
   }
   disk(coral,195,545,9);word(white,'800 16px Arial',192,569,152,'ESTÁS AQUÍ')
   word(blue,'bold 18px Arial',273,599,486,'1 Space Shot     2 Cala Pirata     3 Piscina de Olas')
   word(blue,'bold 17px Arial',273,619,466,'4 Los Lagos                 5 Toboganes')
   function panel(key,bg,col,text,font='900 41px Arial'){
     const [x,y,w,h]=areas[key]
     r(bg,x,y,w,h)
     r('#ffffff5c',x+3,y+3,w-6,3)
     word(col,font,x+w/2,y+h*.54,w*.91,text)
   }
   panel('office',white,blue,'ATENCIÓN AL CLIENTE','800 35px Arial')
   panel('exit',blue,white,'SALIDA  ·  EXIT')
   panel('wild',coral,white,'SALTO DEL DIABLO')
   panel('dunes',blue,white,'DUNAS SURF','italic 900 55px Arial')
   panel('wow','#188561',white,'W O W','italic 900 66px Arial')
   panel('space',edge,sun,'SPACE SHOT','italic 900 61px Arial')
   panel('access',blue,white,'P    ♿','bold 91px Arial')
   panel('pirate','#754430',white,'CALA PIRATA','900 37px Georgia')
   for(const [j,name] of counters.entries()){
     panel('food'+j,[coral,'#386d63','#a43655','#487f72'][j],white,name,'italic bold 40px Georgia')
     panel('way'+j,sun,'#8e2929',['Los Lagos     ›','‹    Cala Pirata','Gofres     ›','‹    Taquillas'][j],'900 28px Arial')
   }
 },1024)
 const signs=streetPlates(view,sheet,name=>areas[name])
 return {panel:signs.panel,finish:()=>{signs.flush().material.alphaTest=.43}}
}
