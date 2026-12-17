import {footprint,offset} from './ratlla.js'
import {innLocal,desertInn,bruno,refugi} from './bancales.js'
import {diners} from './diners.js'

export const patio={left:-7.9,right:14.37,front:6.82,back:-.16,top:1.074}
export const steps={x:1.89,w:2.08,n:6,run:.372}
export const landing=patio.front-steps.n*steps.run
export const innPoint=(origin,x,z,a=0)=>{
 const p=offset(origin,x,z)
 p[2]+=a
 return p
}

function pavement(x,z){
 if(x< -2573||x> -2547||z<3028||z>3045)return 0
 const [u,v]=innLocal(refugi,x,z)
 // A short recessed bay widens the landing behind the canopy.
 if(v>=-3.34&&v<patio.back&&u>=3.24&&u<=5.57)return patio.top
 if(v<patio.back||v>=patio.front||u<patio.left||u>patio.right)return 0
 if(v>landing&&Math.abs(u-steps.x)<=steps.w/2)
   return Math.ceil((patio.front-v)/steps.run)*patio.top/steps.n
 return patio.top
}

// One set of seats, trees and railings serves the three slopes. All
// horizontal dimensions are local to the threshold, in metres. Only
// the third patio has a raised deck. Its steps share the walking mesh.
export function miradorPlan(map,obstacles,parked){
 const roads=new Set(map.roads?.map(r=>r.id))
 const sites=[],items=[],fields=[],bays=[],{guests,join}=diners()
 function plot(origin,id,bounds){
   sites.push({origin,id,bounds})
   const q=(x,z,a)=>innPoint(origin,x,z,a)
   function add(type,x,z,w,d,a=0,j=0,lift=0){
     const p=q(x,z,a)
     items.push({type,p,w,d,j,lift})
     if(w>0)obstacles.push({p:footprint(p,w,d),mirador:type})
     return p
   }
   function line(type,x1,z1,x2,z2,d,j=0,lift=0){
     return add(type,(x1+x2)/2,(z1+z2)/2,Math.hypot(x2-x1,z2-z1),d,Math.atan2(z1-z2,x2-x1),j,lift)
   }
   function chairs(rows,style=0,lift=0){
     for(const [i,[x,z,a=0]] of rows.entries()){
       const p=add('seat',x,z,1.81,.84,a,style,lift)
       if(i%4!==2)join(id,p,p,lift+.47,.601,12.12+.071*i,16.9-.04*i,true,i%3===1?-1:0)
     }
   }
   function car(x,z,a){
     const p=q(x,z,a)
     bays.push(p)
     parked.push({p:p.slice(0,2),a:Math.PI-p[2],seed:((bays.length*35+16)%103)/103,v:0,parked:true,mirador:id})
     obstacles.push({p:footprint(p,1.88,4.29),parked:true,mirador:'car'})
   }
   function trees(list){
     for(const [x,z,f=1] of list)add('pine',x,z,.56*f,.56*f,0,f)
   }
   function patch(kind,...points){fields.push([kind,points.map(([x,z])=>q(x,z).slice(0,2))])}
   return {add,q,line,chairs,car,trees,patch}
 }
 if(roads.has(318128063)){
   const {add,line,chairs,car,trees,patch}=plot(desertInn,'desierto-de-las-palmas',[-38,26,-37,108])
   // A narrow passage behind the long dining room leads to the
   // open lookout. The glazed terrace is at the head of the drive.
   for(const u of [3.28,7.08,10.88,14.68]){
     add('frame',u,1.83,.105,.105)
     add('frame',u,-6.29,.105,.105)
   }
   for(const v of [-4.26,-2.23,-.2])add('frame',14.68,v,.105,.105)
   line('glass',3.28,1.83,6.99,1.83,.084)
   line('glass',9.36,1.83,14.68,1.83,.084)
   line('glass',14.68,1.83,14.68,-6.3,.084)
   chairs([[5.12,.18],[11.03,.22],[12.68,-2.39,1.57],[5.49,-4.41],[8.95,-4.49],[12.4,-5.27]])
   chairs([[-14.28,-28.87],[-10.6,-28.91],[-6.9,-28.9],[-3.13,-28.87],[.65,-28.87],[4.35,-28.87],[7.98,-28.87],[11.58,-28.88]])
   for(const x of [-14.14,-6.97,.64,8])add('open',x,-28.02,.16,.16,0,1)
   for(const [x,z,j] of [[-2.28,.73,0],[2.28,.82,1],[-3.37,2.52,2],[4.47,2.6,2],[13.93,2.58,1],[9.63,-20.47,1],[-5.39,-20.55,0]])add('pot',x,z,.756,.747,0,j)
   for(const x of [-18.57,16.07]){
     line('lookout',x,-11.69,x,-31.37,.217)
     add('urn',x,-31.37,.54,.54)
   }
   line('lookout',-18.57,-31.37,16.07,-31.37,.275)
   line('lookout',-21.42,14.57,-21.42,-11.69,.211)
   line('lookout',-21.42,-11.69,-18.57,-11.69,.211)
   line('lookout',18.67,14.57,18.67,-11.69,.212)
   line('lookout',18.67,-11.69,16.07,-11.69,.212)
   for(const z of [6.8,10.02,13.21]){
     car(12.13,z,-Math.PI/2)
     car(-14.69,z,Math.PI/2)
   }
   line('stone',-11.28,16.22,-8.56,44.86,.31)
   line('stone',9.67,16.55,3.54,44.78,.31)
   add('beacon',-.72,16.99,.42,.42)
   // Street View ends beside a closed sliding gate. Draw the leaf
   // alongside the wall so both directions and the fork stay usable.
   const a=-.532
   for(const k of [-1,1])add('pier',-20.35+k*3.89*Math.cos(a),95.65-k*3.89*Math.sin(a),.62,.61,a,1)
   add('slider',-26.99,91.85,6.97,.156,a,1)
   line('chain',-24.07,93.04,-35.95,90.01,.261)
   trees([[-19.79,-7.2,.98],[-20.32,2.7,.87],[-10.48,17.74,1.12],[-.54,23.2,.95],[.42,30.18,.92],
     [9.97,27.2,1.13],[8.47,37.94,1.17],[-12.02,36.57,1.05],[-9.33,48.95,.86],[-8.26,55.28,1.07],
     [1.73,54.29,.81],[1.84,62.3,.93],[-2.63,70.54,.98],[-5.85,79.48,1.19],[-31.77,98.84,1.15],[-25.74,93.49,1.01]])
   // Pine groves outside the paving frame the arrival, leaving the
   // central sight line from the lookout over the valley.
   trees([[-27.89,11.44,.95],[-29.65,-4.73,.94],[-26.22,-12.66,1.29],[-22.61,-26.44,1.06],[-30.75,-30.99,1.04],
     [20.39,-14.5,.97],[22.14,-8.63,.93],[20.41,-2.14,1.19],[23.43,4.31,1.05],[21.96,15.92,.79],
     [18.38,20.44,.91],[14.73,34.41,1.05],[12.52,49.12,.97],[-15.46,47.48,1.18],[-13.06,54.44,1.04]])
   patch('scrub',[-23,-33],[-23,13],[-33,39],[-17,67],[-48,78],[-55,-35])
   patch('grassland',[2,18],[18,10],[38,16],[7,88],[-18,101])
   patch('garden',[-7,16],[8,16],[0,39],[-5,53])
 }
 if(roads.has(443045712)){
   const {add,line,chairs,car,trees,patch}=plot(bruno,'bruno',[-27,51,-35,31])
   // The road runs above the patio. Leave two distinct entrances
   // in the reed screen, at the narrow gate and at the car park.
   for(const [u,v,x,z] of [[-26.23,22.94,-10.51,25.51],[-10.51,25.51,4.6,22.74],[7.86,21.82,22.8,15.4],[22.8,15.4,36.65,9.34]]){
     line('reeds',u,v,x,z,.187)
   }
   for(const [u,v,a] of [[4.83,22.73,.34],[7.73,21.87,.34],[43.09,7.68,.22],[51.23,5.96,1.71]])add('pier',u,v,.56,.58,a)
   add('slider',5.04,21.23,2.37,.143,1.39,2)
   line('reeds',36.65,9.34,43.09,7.68,.197)
   add('slider',39.68,8.95,6.02,.17,.253)
   line('stone',51.23,5.96,50.64,-2.72,.325)
   line('stone',50.64,-2.72,36.44,-3.22,.325)
   add('lantern',8.44,20.15,.284,.274,1.24)
   line('lookout',-12.47,8.26,-12.47,-29.54,.235)
   line('lookout',-12.47,-29.54,14.41,-29.54,.235)
   line('lookout',14.41,-29.54,14.41,-3.19,.235)
   line('stone',14.41,-3.19,36.44,-3.22,.243)
   for(const z of [-28.58,-14.5,4.4])add('urn',-12.47,z,.561,.554)
   chairs([[-7.43,2.32],[-3.59,2.45],[-7.44,6.76],[-3.51,6.55],[4.13,6.64],[8.04,6.66]],1)
   for(const [x,z] of [[-8.76,2.62],[-4.8,2.97],[-8.76,6.47],[-4.84,6.97],[9.34,6.92]])add('closed',x,z,.584,.584,0,1)
   add('sofa',5.31,1.03,3.71,.827)
   add('sofa',8.9,2.11,2.89,.827,-Math.PI*.5)
   for(const x of [4.47,6.33])add('tea',x,2.54,1.15,.661)
   for(const x of [3.61,6.37])add('lounger',x,4.11,1.02,.94,Math.PI-.13)
   for(const [x,z,j] of [[-10.74,1.34,0],[-2.01,.71,2],[1.95,.73,0],[2.85,.61,1],[8.05,.64,2],[10.61,4.04,0],
     [11.54,4.86,1],[-11.01,6.29,1],[8.84,-27.1,2],[-8.44,-26.91,2]])add('pot',x,z,.758,.744,0,j)
   for(const u of [20.39,23.66,26.93,30.2,33.47])car(u,.44,0)
   trees([[-15.1,1.22,1.12],[-16.4,11.44,.85],[-9.66,11.66,1.22],[12.45,12.88,1.06],[15.4,1.1,.94],
     [-5.59,19.44,1.18],[-13.55,19.77,1.1],[-20,18.75,1.05],[-25.83,17.95,1.13],[-2.78,23.11,1.06],
     [9.66,18.63,.93],[17.31,14.73,1.14],[23.69,13.64,.98],[17.3,-1.23,.81],[-14,-15.71,1.12]])
   trees([[-21.08,14.01,.92],[-22.47,6.32,1.04],[-18.33,-6.8,1.14],[-20.6,-17.56,.96],
     [-22.78,-25.72,.88],[-15.47,-27.58,1.05],[16.77,-11.68,.74],[22.05,-6.39,.87],
     [30.44,-6.34,1.05],[37.34,-5.77,.89],[43.99,-4.71,1.09]])
   patch('garden',[-17,9],[13,9],[22,15],[3,24],[-27,24])
   patch('grassland',[14,-5],[44,1],[46,-11],[13,-32])
   patch('scrub',[-27,16],[-26,-38],[-10,-32],[-12,14])
 }
 if(roads.has(23997153)){
   const {add,line,chairs,car,trees,patch}=plot(refugi,'el-refugio',[-12,24,-19,42])
   const {left,right,front,top}=patio
   for(const [u,k,x,back] of [[left,-1,steps.x-steps.w/2,1.24],[right,1,steps.x+steps.w/2,0]]){
     line('lace',u,front,x,front,.236)
     line('lace',u,front,u,back,.236)
     line('lace',x,front,x,landing-.17,.225,1)
     add('urn',x,front,.385,.39,0,1,top)
     add('leaf',x-k*.148,front-.96,1.68,.112,-Math.PI/2,0,0)
     for(let i=1;i<=3;i++)add('urn',x+(u-x)*i/3,front,.373,.39,0,i===2?0:1,top)
   }
   line('lace',left,1.24,-6.28,1.24,.235)
   line('lace',right,0,10.65,0,.235)
   for(const x of [3.73,8.98,13.79])for(const z of [.58,6.27])add('awning',x,z,.124,.136,0,0,top)
   add('bar',12.89,3.23,1.04,3.76,0,0,top)
   chairs([[-3.41,2.76],[-1.53,4.88],[-5.04,5.08],[5.07,1.53],[5.1,4.92],[7.93,2.63],[8.2,5.16],[10.82,1.67],[10.89,4.62]],2,top)
   add('tree',-6.49,2.95,.48,.48,0,1.09,top)
   add('tree',-3.49,5.64,.431,.421,0,.96,top)
   add('bench',-7.33,4.58,2.29,.6,Math.PI/2,0,top)
   add('flag',.057,6.41,.148,.156,0,0,top)
   add('flag',-.45,6.39,.148,.156,0,1,top)
   add('pot',-1.42,1.89,.711,.683,0,1,top)
   add('lamp',-9.78,7.66,.25,.26)
   add('palm',-9.6,1.04,.74,.72,0,1.01)
   add('palm',15.84,5.71,.813,.8,0,1.033)
   trees([[-8.82,-3.54,1.08],[-10.48,-9.41,.96],[15.46,-5.67,1.12],[19.71,-4.78,.88],[22.63,4.93,1.01]])
   line('stone',-9.59,17.51,-.93,17.51,.293)
   line('stone',4.29,17.51,12.2,17.51,.293)
   line('stone',20.41,17.51,24,17.51,.293)
   for(const x of [-8.41,-5.67,-2.81,5.88,8.48,11.19,21.82])add('oleander',x,18.36,2.53,1.09,0,1)
   for(const x of [-.89,4.27,12.27,20.44])add('pier',x,17.51,.454,.473,0,2)
   for(const u of [-.77,2.68,6.13,9.58,13.03,16.48])car(u,28.33,Math.PI)
   trees([[-1.88,-18.14,1.11],[6.68,-17.85,1.04],[14.34,-17.43,.95],[17.71,-11.32,1.16],
     [21.72,-15.27,.85],[21.2,-7.4,1.03],[-7.68,-15.1,.92],[-4.47,26.86,.97],[21.87,27.23,.9]])
   line('stone',-9.78,.44,-9.78,-7.33,.279)
   line('stone',-9.78,-7.33,-7.32,-12.21,.273)
   line('stone',15.17,4.34,15.17,-2.78,.27)
   for(const [x,z] of [[-8.92,-.53],[-8.84,-5.93],[14.39,-1.67],[15.81,2.52],[18.06,5.97]])add('oleander',x,z,1.18,.88,1.57,.79)
   patch('garden',[-13,-18],[21,-21],[24,6],[14,7],[-10,6])
   patch('orchard',[-26,-31],[-12,-18],[-12,6],[-25,3])
   patch('grassland',[11,-23],[26,-26],[26,7],[20,5])
   patch('garden',[-10,1],[-8,1],[-7,-6],[-9,-12])
   patch('garden',[-8,17],[12,17],[12,21],[-9,21])
   patch('grassland',[-6,21],[-5,41],[24,40],[24,17])
 }
 if(!sites.length)return
 function reserved(x,z){
   if(x> -2502)return false
   for(const {origin,bounds:[u1,u2,v1,v2]} of sites){
     if(Math.abs(x-origin[0])>112||Math.abs(z-origin[1])>112)continue
     const [u,v]=innLocal(origin,x,z)
     if(u>=u1&&u<=u2&&v>=v1&&v<=v2)return true
   }
   return false
 }
 return {sites,items,fields,guests,bays,reserved,pavement:roads.has(23997153)?pavement:()=>0}
}
