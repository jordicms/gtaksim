import {kit} from '../hotelGardens.js'
import {offset} from '../ratlla.js'
import {supermarketRamp,eastDoor} from './compra.js'

const orange='#e38348',paper='#fcf9ef',gray='#818584'
function fascia(c,w,h,style){
 c.fillStyle=orange;c.fillRect(0,0,w,h)
 const mark=(x,y)=>{
   c.save();c.translate(x,y);c.rotate(-.8)
   c.strokeStyle=paper;c.lineWidth=h*.103;c.lineCap='round'
   c.shadowColor='#783411';c.shadowBlur=2;c.shadowOffsetY=3
   for(const side of [-1,1]){
     c.beginPath()
     c.ellipse(side*h*.124,0,h*.171,h*.113,0,side===1?Math.PI+1:1,side===1?3*Math.PI-.06:Math.PI*2-.06)
     c.stroke()
   }
   c.restore()
 }
 c.textBaseline='middle'
 c.shadowColor='#944326';c.shadowOffsetY=3
 c.fillStyle=paper
 if(style==='end'){
   mark(w-h*.703,h*.5)
   return
 }
 const x=style==='car'?w*.538:style==='rear'?w*.107:w*.103
 mark(x,h*.511)
 c.font='italic 900 '+Math.round(.585*h)+'px Arial'
 c.fillText('consum',x+h*.406,h*.492,w*.328)
 if(style==='rear')return
 c.shadowOffsetY=1
 c.font='bold '+Math.round(.214*h)+'px Arial'
 c.fillText('Supermercado  |  Supermercat',style==='car'?w*.064:w*.711,h*.52,w*.256)
}
function entrance(c,w,h){
 c.fillStyle='#c1c1bb';c.fillRect(0,0,w,h)
 c.textAlign='center';c.textBaseline='middle'
 c.font='bold '+Math.round(h*.293)+'px Arial'
 c.fillStyle='#af6226'
 c.fillText('Entrada',w*.235,h*.5,w*.331)
 c.fillText('Salida · Eixida',w*.778,h*.5,w*.379)
 c.fillStyle='#2860ac';c.fillRect(w*.5-h*.411,h*.089,h*.822,h*.822)
 c.font='bold '+Math.round(h*.754)+'px Arial';c.fillStyle=paper
 c.fillText('P',w*.5,h*.547,h*.81)
}

export function supermarketView(view,site){
 // Lettered tiles of the adjoining gate on the far side of the ramp.
 // Use the two strips below the intercoms, at the actual wall plane.
 const start=[-304.7,-60.4,-Math.atan2(-3.5,-59.6)]
 for(const [text,u] of [['RESIDENCIAL',27.948],['VILLA MAGNA',31.959]])
   kit(view,offset(start,u,.047)).sign(text,0,0,.664,1.584,.111,'#f8f2de','#856044')
 const {height,paving,paintedWall}=view
 const base=height(-417,-65)
 const banner=(x,z,a,w,style)=>{
   const p=offset([x,z,a],0,.162)
   paintedWall((c,w,h)=>fascia(c,w,h,style),p,base+6.309,w,1.803,1024)
 }
 banner(-437.6,-42.05,Math.PI*1.5+Math.atan2(.8,26.5),26.501,'avenue')
 banner(-429.451,-54.872,3.09153,17.093,'end')
 banner(-413.25,-27.6,-.050062,47.908,'rear')
 banner(-389.7,-39.65,1.60098,26.5,'car')
 paintedWall(entrance,[-389.327,-31.723,1.60098],base+1.336,5.861,.84,512)
 const east=kit(view,eastDoor)
 supermarketRamp(view,east)
 east.sign('Bienvenidos  |  Benvinguts',0,.167,base+2.811-east.y0,6.508,.621,'#e6e1d8','#c16c2c')
 east.sign('hola',-.591,.194,1.553,1.388,.623,'#556261',paper)
 // A single island of boxwood, bounded on all four sides by plazaPlan.
 const {b}=kit(view,site)
 const rack=[-423.784,-57.235,3.09021]
 view.letter('Bicicletas · Bicicletes',rack,base+1.663-height(...rack),2.351,.536,0,orange,paper)
 for(let j=0;j<4;j++){
   const u=1.336+.392*j
   b(gray,u,1.101,.541,.058,.992,.073)
   b('#c8cecb',u,1.358,.693,.383,.169,.644)
   b('#ef782f',u,1.661,.968,.431,.061,.084)
 }
 // Hatch private stalls with the same slope as the pedestrian floor.
 const stripe=(x,z,w,d,c=paper)=>{
   const p=(u,v)=>[x+u,height(x+u,z+v)+.052,z+v]
   paving.quad(p(-w/2,-d/2),p(-w/2,d/2),p(w/2,d/2),p(w/2,-d/2),c)
 }
 for(let j=0;j<10;j++){
   const z=-50.476+j*2.57
   stripe(-376.861,z,9.824,.08)
   if(j>0)stripe(-367.082+(z+40)*.027,z,4.759,.08)
   if(j<7)stripe(-387.415+(z+40)*.021,z,4.357,.079)
 }
 for(let j=0;j<6;j++)stripe(-385.863+j*2.562,-23.834+j*.111,.079,4.736)
 for(let j=0;j<8;j++)stripe(-376.861,-49.025+j*2.9,.069,2.911)
 const front=kit(view,[-364.3,-63.9,Math.PI-Math.atan2(1.3,26.2)])
 for(const [u,t] of [[5.721,1],[9.792,-1],[17.263,1]]){
   const top=(d)=>front.point(u,-d,0)[1]-front.y0
   for(let j=0;j<8;j++){
     const d=1.788+j*.892
     front.b(j===0||j===7?orange:paper,u,-d,top(d)+.135,.338,.327,.903)
   }
   if(t>0){
     const y=top(3.964)
     front.b('#434745',u,-3.964,y+.793,.322,1.184,.297)
     front.b('#9b9e9d',u,-3.959,y+1.464,.347,.321,.332)
     front.b(orange,u,-3.764,y+1.501,.229,.097,.097)
     front.b('#303635',u+.177,-3.933,y+1.288,.031,.052,.171)
   }else{
     for(let j=0;j<14;j++){
       const d=2.833+j*.415
       front.b(gray,u,-d,top(d)+.583,.037,.836,.037)
     }
     front.b(gray,u,-5.478,top(5.478)+.981,.05,.052,5.467,0,-.076)
   }
 }
}
