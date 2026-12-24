import {piscinas} from './laderas/piscinas.js'
import {circuit,kartPoint} from './kartTrack.js'
import {entrance,fromDoor} from './ferrocarril.js'
import {airport,planeStand,standAngle,stripStart,stripEnd,gateWalk,runwayPoint} from './airfield.js'
import {tideLine} from './strand.js'
import {dist,lineX,bearing} from './geo.js'
import {stopsIn,venues} from './venues.js'
import {cos,sin,PI} from './sim.js'
export function radar(map,s,mobile=false){
 const pass=(map.street||map.inland)?.pass
 const layer=document.createElement('canvas'),g=layer.getContext('2d')
 const left=-6040,top=-4050,w=map.airfield?9270:7540,h=map.airfield?11680:9460,ratio=mobile?.22:map.airfield?.33:.42
 layer.width=Math.ceil(w*ratio);layer.height=Math.ceil(h*ratio);g.scale(ratio,ratio)
 const path=(g,p)=>{g.beginPath();for(const pt of p)g.lineTo(...pt)}
 const fill=(g,p,col)=>{path(g,p);g.fillStyle=col;g.fill()}
 const stroke=(g,p,col,width)=>{path(g,p);g.strokeStyle=col;g.lineWidth=width;g.stroke()}
 const dot=(g,p,r,c)=>{g.beginPath();g.arc(...p,r,0,2*PI);g.fillStyle=c;g.fill()}
 g.translate(-left,-top);g.fillStyle='#455a54';g.fillRect(left,top,w,h)
 for(const [offset,c] of [[-25,'#d7c592'],[0,'#1b8396']])fill(g,[[left+w+800,top],...tideLine(map.shore).map(([x,z])=>[x+offset,z]),[left+w+800,top+h+600]],c)
 const planeIcon=[[0,-23],[3,-17],[3,-6],[21,1],[21,5],[3,2],[2,14],[8,18],[8,20],[0,19],[-8,20],[-8,18],[-2,14],[-3,2],[-21,5],[-21,1],[-3,-6],[-3,-17],[0,-23]]
 if(map.airfield){
   fill(g,airport.aerodrome[0][1],'#809559')
   for(const [,p] of airport.apron)fill(g,p,'#bab9af')
   for(const [,p] of airport.taxiway)stroke(g,p,'#e1d8b7',7)
   for(const [,p] of [...airport.hangar,...airport.cabins])fill(g,p,'#23343e')
   stroke(g,[stripStart,stripEnd],'#313c43',28)
   for(let j=40;j<851;j+=38)stroke(g,[runwayPoint(j),runwayPoint(j+18)],'#fffbda',2.2)
   stroke(g,gateWalk,'#e6d3ac',5)
 }
 if(map.boundary)stroke(g,map.boundary,'#f3c679',6)
 for(const [kind,p] of map.surfaces||[])if(/forest|wood|orchard|park|garden/.test(kind))fill(g,p,'#38674d')
 for(const p of map.parks)fill(g,p,'#759d60')
 if(map.airfield)for(const {p} of map.airfield.rural)fill(g,p,'#314442')
 const kart=(map.street||map.inland)?.town?.kart
 if(kart?.yard)fill(g,kart.yard,'#769957')
 for(const {p} of map.buildings)fill(g,p,'#23343e')
 for(const p of piscinas(map).aros)fill(g,p,'#488fa3')
 for(const {walk,p,w,kind} of map.roads)if(!kart||kind!=='raceway')stroke(g,p,walk?'#928e7d':'#e6e3d3',walk?2:Math.max(5,w))
 if(kart)stroke(g,circuit.pts.map(({x,z})=>kartPoint(x,z).slice(0,2)),'#374650',circuit.width)
 if(map.street){
   const {pos,runs,marks}=map.street
   for(const d of [-6.4,6.4,4.48]){
     stroke(g,Array.from({length:649},(_,i)=>pos(396.6+i,d)),d===4.48?'#b85c4e':'#c3b9a2',1.96)
   }
   for(const {a,b,k,style} of runs){
     if(style==='park')fill(g,[pos(a,-7.4),pos(b,-7.4),pos(b,-17),pos(a,-17)],'#86a35d')
     else stroke(g,[pos(a,k*7.42),pos(b,k*7.42)],'#293d43',.8)
   }
   for(const {z} of marks)stroke(g,[pos(z,-5.55),pos(z,5.55)],'#ffffff',2.4)
 }
 function plan(c,width,height,flat){
   const {place:v,p:[x,z]}=s.room,[w,d]=v.half
   const aim=s.culture.focus()
   const k=Math.min(width,height)/(flat?2*d+2:Math.hypot(w,d)*2.34)
   c.save();c.fillStyle='#10232f';c.fillRect(0,0,width,height)
   c.translate(width/2,height/2);c.scale(k,k)
   c.fillStyle='#456161';c.fillRect(-w,-d,w*2,d*2)
   c.strokeStyle='#eeddba';c.lineWidth=.14;c.strokeRect(-w,-d,w*2,d*2)
   c.fillStyle='#213038'
   for(const [,a,b,l,m] of v.solids)c.fillRect(a-l/2,b-m/2,l,m)
   for(const [id,,p] of stopsIn(v)){
     const active=id===aim?.[0]
     const color=active?'#ffda56':id==='exit'?'#61edd2':'#efe7cb'
     const r=active?.48:.31
     dot(c,p,r+.11,'#172334');dot(c,p,r,color)
     if(flat){
       c.fillStyle='#fff5df';c.font='bold .38px Arial';c.textAlign='center'
       c.fillText(id==='talk'?v.person:id==='exit'?'Salir':id==='locker'?'Consigna':id==='lights'?'Luces':id,
         Math.max(-w+.87,Math.min(w-.87,p[0])),p[1]+(p[1]<-d+.95?1:-.79))
     }
   }
   c.translate(x,z);c.rotate(s.angle)
   const marker=[[0,-.8],[.54,.56],[0,.32],[-.54,.56],[0,-.8]]
   stroke(c,marker,'#142839',.21);fill(c,marker,'#fff')
   c.restore()
 }
 function draw(canvas,full=false,chosen=-1,flat=false){
  const c=canvas.getContext('2d'),[x,z]=s.player(),a=full?0:s.angle
  const W=canvas.width,H=canvas.height
  const flightScale=s.flight?1+Math.min(11,s.flight.h/11):1
  const k=full?Math.min(W/w,H/h):(flat?Math.min(W,H)/126:1.86)/flightScale
  if(s.room&&!full)return plan(c,W,H,flat)
  c.save();c.fillStyle='#1b3842';c.fillRect(0,0,W,H)
  c.translate(W/2,H*(flat?.66:.5));c.rotate(-a);c.scale(k,k)
  c.translate(...(full?[-left-w/2,-top-h/2]:[-x,-z]))
  c.drawImage(layer,left,top,w,h)
  c.lineCap=c.lineJoin='round'
  if(map.airfield&&flat&&z>4180){
    // Redraw at player scale. A scaled copy of the overview would smear
    // individual taxi markings and the last few metres of the walkway.
    fill(c,airport.aerodrome[0][1],'#809559')
    for(const [,p] of airport.apron)fill(c,p,'#bab9af')
    for(const [,p] of airport.taxiway){
      stroke(c,p,'#485359',6)
      stroke(c,p,'#f9c550',.39)
    }
    for(const [,p] of [...airport.hangar,...airport.cabins])fill(c,p,'#293c42')
    stroke(c,[stripStart,stripEnd],'#313c43',27)
    for(let j=40;j<851;j+=38)stroke(c,[runwayPoint(j),runwayPoint(j+18)],'#fffbda',1.19)
    for(const r of [-12.4,12.4])stroke(c,[runwayPoint(0,r),runwayPoint(885,r)],'#f5f0d7',.51)
    stroke(c,map.airfield.road.p,'#525755',7.23)
    dot(c,gateWalk[0],15.3,'#454e51')
    stroke(c,gateWalk,'#e6d3ac',4.4)
    for(const [,q] of airport.helipad)if(q.length>1){
      fill(c,q,'#a9b5b1');stroke(c,[...q,q[0]],'#ffffff',.5)
    }
  }
  if(map.airfield&&!s.flight&&!full&&dist([x,z],planeStand)<180){
    c.save();c.translate(...planeStand);c.rotate(standAngle);c.scale(.7/k,.7/k)
    stroke(c,planeIcon,'#092832',5);fill(c,planeIcon,'#fff6ca');c.restore()
  }
  if(s.flight&&['cruise','outgoing','home'].includes(s.flight.mode)){
    const {path,progress}=s.flight,points=[]
    for(let d=progress;d<path.length;d+=22)points.push(path.at(d).p)
    points.push(path.at(path.length).p)
    c.save();c.setLineDash([12/k,9/k]);stroke(c,points,'#ffec92',3/k);c.restore()
  }
  if(s.route.length){
   stroke(c,s.route,'#604536',12/k);stroke(c,s.route,'#ffda56',7/k)
  }
  if(full){
   for(const [i,t] of s.stops.entries()){
    if(i===13&&chosen!==13)continue
    const p=map.sites[i][1]
    dot(c,p,13/k,'#102b38');dot(c,p,11/k,chosen===i?'#ffda56':'#faf4df')
    c.fillStyle='#0c2431';c.font='bold '+13/k+'px Arial';c.textAlign='center';c.fillText(i+1,p[0],p[1]+4/k)
   }
   if(chosen?.p){
     dot(c,chosen.p,16/k,'#102b38');dot(c,chosen.p,12/k,'#ffda56');dot(c,chosen.p,4/k,'#102b38')
   }
  }else{
   for(const {door} of venues)if(dist(door,[x,z])<99){
     dot(c,door,9/k,'#0d2931');dot(c,door,6/k,'#79f8cf')
   }
   if(pass&&(dist(pass.center,[x,z])<160||dist(pass.comba.center,[x,z])<164)){
     const {road,walk,half,stations}=pass
     c.save();c.lineCap='butt'
     if(flat){
       for(const {p} of pass.banks)fill(c,p,'#627558')
       const route=stations.map(t=>road(t))
       stroke(c,route,'#ede5cf',8.94)
       stroke(c,route,'#576267',8)
       for(const k of [-1,1])stroke(c,stations.map(t=>road(t,2.85*k)),'#fff7dd',.2)
       stroke(c,route,'#fff7dd',.21)
       if(s.bridge?.under(s.foot||s)){
         const roads=pass.comba.lower.p
         stroke(c,roads,'#e1bd6e',7.05)
         stroke(c,roads,'#4b595c',6.63)
         stroke(c,roads,'#fff7dd',.19)
       }
     }
     for(const k of [-1,1]){
       stroke(c,[walk(k*(half+2.35)),walk(k*half)],'#f5dd9f',4.27)
       stroke(c,[walk(k*half,-2.36),walk(k*half,2.36)],'#2b4147',.74)
     }
     if(s.underpass){
       stroke(c,pass.path.p,'#153f44',5.38)
       stroke(c,pass.path.p,'#83decb',4.25)
     }else{
       c.setLineDash([1.13,1.36])
       stroke(c,pass.path.p,'#f8cb7c',.84)
     }
     c.restore()
   }
   if(flat&&s.bayDoor&&dist(entrance,[x,z])<110){
     fill(c,[fromDoor(-1.72,.1),fromDoor(-1.72,-6.14),fromDoor(1.72,-6.14),fromDoor(1.72,.1)],'#899494')
     for(const {p} of (map.street||map.inland).rail.walls)fill(c,p,'#ece8da')
     stroke(c,[fromDoor(-1.62,0),fromDoor(1.62,0)],s.bayDoor.open>.85?'#51e5b3':'#29323d',.54)
   }
   if(flat)for(const v of s.people)if(!s.bridge?.different(s.foot||s,v))dot(c,v.p,.5,'#fff')
   // En pequeño solo caben los de alrededor: el resto de la ciudad no se pinta.
   const cabe=(Math.hypot(W,H)/2+(flat?H*.16:0))/k+4
   for(const v of [...(s.cerca??s.parked??[]),...s.traffic,...(s.foot?[{p:s.car,a:s.parkAngle,active:true,model:s.vehicle}]:[])]){
    const {p,a,own,active,model}=v
    if(Math.abs(p[0]-x)>cabe||Math.abs(p[1]-z)>cabe)continue
    if(s.bridge?.different(s.foot||s,active?s:v))continue
    if(s.underpass&&Math.abs(pass.station(...p))<4.35&&pass.lift(...p)>0)continue
    c.save();c.translate(...p);c.rotate(a);c.fillStyle=own?'#67fadc':model?.paint||(active?'#ff7538':'#152532')
    if(model?.bike)c.fillRect(-.5,-1.1,1,2.2)
    else c.fillRect(-1.1,-2.2,2.2,4.4)
    if(flat&&model?.electric){
      c.fillStyle='#213648';c.fillRect(-.82,-.97,1.64,2.55)
      c.fillStyle='#db3042';c.fillRect(-.89,1.81,1.78,.26)
    }
    c.restore()
   }
  }
  if(s.personal&&(full||dist(s.personal.p,[x,z])*k<197)){
    const p=s.personal.p
    dot(c,p,12/k,'#0d242f');dot(c,p,9/k,'#67fadc')
    c.save();c.translate(...p);c.rotate(a);c.scale(1/k,1/k)
    c.font='bold 14px Arial';c.fillStyle='#0d242f';c.textAlign='center';c.fillText('P',0,5);c.restore()
  }
  for(const v of s.incidents.hazards(s,full)){
    if(!full&&dist(v.p,[x,z])>100)continue
    c.save();c.translate(...v.p);c.rotate(a);c.scale(1/k,1/k)
    const tri=[[0,-13],[12,9],[-12,9],[0,-13]]
    stroke(c,tri,'#122033',5);fill(c,tri,v.assistance?'#77e4cc':'#ffd45c')
    c.fillStyle='#132232';c.fillRect(-1.5,-6,3,7);c.fillRect(-1.5,3,3,3)
    c.restore()
  }
  if(s.goal){
   const p=s.foot&&s.goal.trail?s.goal.walk:s.goal.p,f=full||flat?1:Math.min(1,175/k/Math.max(.1,dist(p,[x,z])))
   const q=[x+(p[0]-x)*f,z+(p[1]-z)*f]
   dot(c,q,12/k,'#432d21');dot(c,q,9/k,'#ffdc56')
  }
  if(s.showGhost&&s.race?.ghost){
   dot(c,s.race.ghost.p,11/k,'#102b38')
   dot(c,s.race.ghost.p,8/k,'#54ffdb')
  }
  c.translate(x,z);c.rotate(s.angle);c.scale(1/k,1/k)
  const arrow=s.flight?planeIcon:[[0,-23],[15,17],[0,10],[-15,17],[0,-23]]
  stroke(c,arrow,'#102533',7);fill(c,arrow,flat?'#ff883e':'#fff');c.restore()
  if(!flat){
   const t=-bearing-a
   c.fillStyle='white';c.font='bold 23px Arial';c.textAlign='center';c.shadowColor='#122';c.shadowBlur=6
   c.fillText('N',full?32:W/2+sin(t)*182,full?40:H/2-cos(t)*182+7);c.shadowBlur=0
   if(full){c.save();c.translate(32,65);c.rotate(t);fill(c,[[0,-15],[8,9],[0,5],[-8,9]],'white');c.restore()}
  }
 }
 const sheetHeight=map.airfield?700:950
 function select(u,v){
   const p=[left+w/2+(u-.5)*540/Math.min(540/w,sheetHeight/h),top+h/2+(v-.5)*sheetHeight/Math.min(540/w,sheetHeight/h)]
   const id=map.sites.reduce((best,[,q],i)=>dist(p,q)<dist(p,map.sites[best][1])?i:best,0)
   if(dist(p,map.sites[id][1])*Math.min(540/w,sheetHeight/h)<=13)return id
   const goal=s.net.snap(p,true,true)
   return {...goal,label:goal.e.r.name||'Punto del mapa'}
 }
 function project(p){
   const canvas=document.getElementById('aerial')
   const w=canvas.width,h=canvas.height,a=s.angle,k=Math.min(w,h)/126
   if(s.room){
     const k=Math.min(w,h)/(s.room.place.half[1]*2+2)
     return [w/2+p[0]*k,h/2+p[1]*k]
   }
   const x=p[0]-s.player()[0],z=p[1]-s.player()[1]
   return [w/2+k*(x*cos(a)+z*sin(a)),h*.66+k*(z*cos(a)-x*sin(a))]
 }
 return {draw,select,project}
}
