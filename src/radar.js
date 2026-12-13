import {dist,lineX,bearing} from './geo.js'
import {cos,sin,PI} from './sim.js'
export function radar(map,s){
 const layer=document.createElement('canvas'),g=layer.getContext('2d')
 const left=-6040,top=-4050,w=7540,h=9460,ratio=.42
 layer.width=Math.ceil(w*ratio);layer.height=Math.ceil(h*ratio);g.scale(ratio,ratio)
 const path=(g,p)=>{g.beginPath();for(const pt of p)g.lineTo(...pt)}
 const fill=(g,p,col)=>{path(g,p);g.fillStyle=col;g.fill()}
 const stroke=(g,p,col,width)=>{path(g,p);g.strokeStyle=col;g.lineWidth=width;g.stroke()}
 const dot=(g,p,r,c)=>{g.beginPath();g.arc(...p,r,0,2*PI);g.fillStyle=c;g.fill()}
 g.translate(-left,-top);g.fillStyle='#455a54';g.fillRect(left,top,w,h)
 for(const [offset,c] of [[-25,'#d7c592'],[0,'#1b8396']])fill(g,[[1400,top],...map.shore.map(([x,z])=>[x+offset,z]),[1600,top+h]],c)
 if(map.boundary)stroke(g,map.boundary,'#f3c679',6)
 for(const [kind,p] of map.surfaces||[])if(/forest|wood|orchard|park|garden/.test(kind))fill(g,p,'#38674d')
 for(const p of map.parks)fill(g,p,'#759d60')
 for(const {p} of map.buildings)fill(g,p,'#23343e')
 for(const p of map.pools)fill(g,p,'#488fa3')
 for(const {walk,p,w} of map.roads)stroke(g,p,walk?'#928e7d':'#e6e3d3',walk?2:Math.max(5,w))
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
 function draw(canvas,full=false,chosen=-1,flat=false){
  const c=canvas.getContext('2d'),[x,z]=s.player(),a=full?0:s.angle
  const W=canvas.width,H=canvas.height,k=full?Math.min(W/w,H/h):flat?Math.min(W,H)/126:1.86
  c.save();c.fillStyle='#1b3842';c.fillRect(0,0,W,H)
  c.translate(W/2,H*(flat?.66:.5));c.rotate(-a);c.scale(k,k)
  c.translate(...(full?[-left-w/2,-top-h/2]:[-x,-z]))
  c.drawImage(layer,left,top,w,h)
  c.lineCap=c.lineJoin='round'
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
   if(flat)for(const v of s.people)dot(c,v.p,.5,'#fff')
   for(const {p,a,seed} of [...(s.parked||[]),...s.traffic,...(s.foot?[{p:s.car,a:s.parkAngle,seed:1}]:[])]){
    c.save();c.translate(...p);c.rotate(a);c.fillStyle=seed===1?'#ff7538':'#152532';c.fillRect(-1.1,-2.2,2.2,4.4);c.restore()
   }
  }
  if(s.goal){
   const p=s.goal.p,f=full||flat?1:Math.min(1,175/k/Math.max(.1,dist(p,[x,z])))
   const q=[x+(p[0]-x)*f,z+(p[1]-z)*f]
   dot(c,q,12/k,'#432d21');dot(c,q,9/k,'#ffdc56')
  }
  c.translate(x,z);c.rotate(s.angle);c.scale(1/k,1/k)
  const arrow=[[0,-23],[15,17],[0,10],[-15,17],[0,-23]]
  stroke(c,arrow,'#102533',7);fill(c,arrow,flat?'#ff883e':'#fff');c.restore()
  if(!flat){
   const t=-bearing-a
   c.fillStyle='white';c.font='bold 23px Arial';c.textAlign='center';c.shadowColor='#122';c.shadowBlur=6
   c.fillText('N',full?32:W/2+sin(t)*182,full?40:H/2-cos(t)*182+7);c.shadowBlur=0
   if(full){c.save();c.translate(32,65);c.rotate(t);fill(c,[[0,-15],[8,9],[0,5],[-8,9]],'white');c.restore()}
  }
 }
 function select(u,v){
   const p=[left+w/2+(u-.5)*540/Math.min(540/w,950/h),top+h/2+(v-.5)*950/Math.min(540/w,950/h)]
   const id=map.sites.reduce((best,[,q],i)=>dist(p,q)<dist(p,map.sites[best][1])?i:best,0)
   if(dist(p,map.sites[id][1])*Math.min(540/w,950/h)<=13)return id
   const goal=s.net.snap(p,true,true)
   return {...goal,label:goal.e.r.name||'Punto del mapa'}
 }
 return {draw,select}
}
