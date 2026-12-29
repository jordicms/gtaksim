import {Batch,box,tube,ball,label} from './art.js'
import {random,lineX} from './geo.js'
import {borde} from './ratllaSur.js'
import {ratllaSur,plazaMar,ROJO,CREMA,TIERRA,GRAVA,CESPED} from './ratllaSurView.js'
import {beachPoint as pos,coastLength as length,coastAngle as heading,footbridges,zebras,shelters,parkedCoast,coastalCoordinates,bermRise} from './airfield.js'

// In the game the avenue is straight. The beach, in contrast, widens and
// narrows with the mapped waterline. La sección es la de la reforma de 2025: coches en
// línea, palmeras y grava, carril bici rojo, paseo claro y césped antes de la arena.
export function serradal({map,scene,lights,palm,pine,plants,height,asphalt,paving,paint,gravel,strip,props}){
 const rng=random(26119),pick=a=>a[Math.floor(rng()*a.length)]
 const b=new Batch(scene,215),small=new Batch(scene,89)
 const off='#fbf6e5',metal='#788688',cream='#e7d4b8',iron='#3d514e'
 const sea=length-22,inland=length-35
 function item(batch,shape,c,t,r,y,w,h,d,az=0,rx=0,rz=0){
   const [x,z]=pos(t,r)
   batch.add(shape,c,x,y+height(x,z),z,w,h,d,-heading+az,rx,rz)
 }
 function block(...args){item(b,box,...args)}
 function trim(...args){item(small,box,...args)}
 function tree(t,r,h){palm(...pos(t,r),h)}
 function planta([x,z],h,especie){
   if(props?.palmeral)props.palmeral.planta({x,y:height(x,z),z,h,especie,giro:z*2.3,vence:.05*Math.sin(z*1.7)})
   else palm(x,z,h)
 }
 function post(c,t,r,h,y=0,radius=.076){item(b,tube,c,t,r,y+h/2,radius,h,radius)}
 const pave=(surface,w,d,y,c,from=0,to=length)=>strip(surface,pos(from),pos(to),w,d,y,c)
 pave(asphalt,7.24,0,.002,0xffffff,-.6)
 pave(paint,.116,3.43,.019,off,1,sea)
 for(let t=10;t<sea;t+=9)pave(paint,.13,0,.024,off,t,t+4.4)
 pave(paving,3.67,5.46,.089,'#ebdfce',9,inland)
 pave(asphalt,2.7,-4.85,.004,'#ffffff',4,sea)
 pave(gravel,2,-7.2,.101,TIERRA,4,sea)
 pave(paving,3.75,-10.15,.102,ROJO,4,sea)
 pave(paving,4.2,-14.1,.1,CREMA,4,sea)
 for(let t=6;t<sea;t+=4.4){
   pave(paint,.1,-3.56,.024,off,t,t+2.2)
   pave(paint,.1,-10.15,.115,off,t,t+2)
 }
 for(let t=7;t<sea-12;t+=13)if(!(t>90&&t<104||t>172&&t<184))pave(gravel,.95,-7.66,.113,GRAVA,t+1,t+11)
 for(const [d,end] of [[3.68,inland],[-6.2,sea],[-8.24,sea],[-16.2,sea]]){
   for(let t=d>0?9:4;t<end;t+=13){
     const n=Math.min(13,end-t)
     // Los autocares cruzan la grava y el paseo por los extremos de la plaza.
     if(d<-4&&t+n>94&&t<194&&(d<-16||t<104||t>172))continue
     block('#d6cfbd',t+n*.5,d,d<-16?-.03:-.01,.17,.27,n+.008)
   }
 }
 for(let t=19;t<sea-3;t+=13)planta(pos(t,-6.8),7.4+rng()*2.6,'abanico')
 function light(t,r,dir){
   const tall=dir?7.77:3.64
   post(dir?metal:iron,t,r,tall)
   post('#a5a89d',t,r,.69,.08,.113)
   block(iron,t,r+dir*.43,tall,dir?1.07:.47,.149,.38)
   const [x,z]=pos(t,r+dir*.55)
   lights.push([x,height(x,z)+tall-.084,z])
 }
 for(let t=31;t<length-24;t+=34)light(t,-7.95,1)
 for(let t=17;t<length-43;t+=52)light(t,5.84,-1)
 // Determine the distance to the beach along a line perpendicular to the
 // road, rather than assuming a constant distance to the edge of the map.
 const shore=t=>{
   let low=14,high=460
   for(let i=0;i<14;i++){
     const [x,z]=pos(t,-(low+high)*.5)
     if(x<lineX(map.shore,z))low=(low+high)*.5
     else high=(low+high)*.5
   }
   return low
 }
 const beach=(t,lateral,h)=>{const [x,z]=pos(t,-lateral);return [x,height(x,z)+h,z]}
 const berm=bermRise
 const fade=t=>Math.max(0,Math.min(1,(t-sea)/880))
 // Beyond the last playable metre the dunes curve back to the mapped
 // shoreline. Let the sand join the existing wet strip under the aircraft.
 const rear=t=>borde(t)+fade(t)**1.39*(shore(t)-borde(t)-14)
 for(let t=4;t<length+870;t+=4){
   const end=t+4
   const point=(v,k)=>beach(v,rear(v)+Math.min(11,shore(v)-borde(v)-3)*k,berm(v,k)*(1-fade(v))-.095-fade(v)**9*.21)
   const far=(t)=>beach(t,shore(t)-4,-.115-fade(t)**12*.2)
   for(let j=0;j<4;j++){
     const k=j/4,l=k+.25
     gravel.quad(point(t,k),point(t,l),point(end,l),point(end,k),j<2?CESPED:'#c3b475',2,2)
   }
   gravel.quad(point(t,1),far(t),far(end),point(end,1),'#eed3a5',4,4)
   if(t>sea){
     if(t>length+58&&fade(t)<.94){
       const w=rear(t)
       if(t%16===0)pine(...pos(t,-w+1.24),6.35+Math.sin(t*.035)*2.1)
       if(t%12===0)tree(t,-w-2,4.7+Math.sin(t*.115)*1.78)
     }
     continue
   }
   const access=Math.abs((t+40)%173-86)<7
   if(!access){
     const h=.37+rng()*.49
     item(b,plants.Seto,0xffffff,t,-borde(t)-4.4,h*.77,1.22,h,2.48)
     for(let i=0;i<3;i++){
       const d=rng()
       item(b,ball,pick(['#909c48','#819146','#b2b953','#897f40']),t+rng()*4,-borde(t)-3.9-d*4,berm(t,.4+d*.3)-.085,.64+rng()*.44,rng()*.51+.22,1.06,2*rng())
     }
     if(rng()<.24)planta(pos(t,-borde(t)-2),3.4+rng()*2.6,rng()<.5?'canaria':'abanico')
   }
   if(t%32===0)light(t,t>94&&t<196?-15.9:-15.75,0)
 }
 for(const t of footbridges){
   const m=shore(t)
   for(let d=16.4;d<m-9;d+=.67){
     const y=.12+Math.max(0,Math.min(.57,(d-16.2)*.095,(33.2-d)*.086))
     trim('#c49e6f',t,-d,y-.06,.64,.14,1.67)
   }
   for(const k of [-1,1])for(let d=16.7;d<m-9;d+=3.8)post('#947450',t+k*1.35,-d,1.09,.12,.068)
   const x=t+5
   post(iron,x,-15.5,1.42,.09,.062)
   block('#2b8ea0',x,-15.5,1.66,.08,.78,.62)
   post('#607a60',t-3.2,-15.4,.93,.12,.31)
   block('#c8c8b3',t-7,-14.6,.49,.59,.16,2.17)
   for(const k of [-1,1])block('#aaa799',t-7+k*.72,-14.6,.22,.51,.51,.16)
 }
 // Tactile paving, zebras and shelters face the green cycle lane.
 for(const t of zebras){
   for(let j=0;j<8;j++){
     const x=-3.11+j*.89
     pave(paint,.46,x,.042,off,t-1.71,t+1.71)
   }
   pave(paving,4.5,-5.9,.115,CREMA,t-2,t+2)
   for(let j=0;j<4;j++)pave(paint,.46,-8.75-j*.93,.122,off,t-1.63,t+1.63)
   for(const r of [3.98,-3.98,-12.4]){
     pave(paving,.61,r,.143,'#dbaf65',t-1.63,t+1.63)
     for(let i=0;i<14;i++)trim('#af7a4c',t+i*.222-1.5,r,.15,.41,.021,.024)
   }
   post(iron,t-3.42,6.15,2.44,0,.051)
   block('#2473ac',t-3.42,6.15,2.48,.66,.653,.062)
   for(let i=0;i<5;i++)trim(off,t-3.463,6.15,2.304+.083*i,.517-.092*i,.087,.026)
   trim(iron,t-3.49,6.15,2.4,.046,.183,.017,0,0,.28)
   item(small,ball,iron,t-3.49,6.09,2.52,.041,.046,.024)
 }
 for(const t of shelters){
   block('#437f86',t,6.78,1.29,.109,2.31,4.24)
   block('#e8e4d7',t,6.68,1.2,.06,1.38,4)
   for(const k of [-1,1]){
     post(iron,t+k*2,6.64,2.58,.1,.079)
     block('#6a4931',t+k*1.06,6.29,.29,.45,.48,.12)
     block('#ba8166',t,6.33+k*.136,.575,.243,.11,3.54)
   }
   block('#285762',t,6.061,2.689,1.79,.154,4.54)
   block('#f1d183',t,5.143,2.644,.136,.153,4.56)
   block('#617d82',t,6.64,1.07,.116,.115,4.21)
   for(let j=0;j<5;j++)trim('#568684',t-1.47+.73*j,6.615,1.46,.083,.15,.46)
   const [x,z]=pos(t,5.059)
   label(scene,'EL GRAU  ·  BENICÀSSIM',x,height(x,z)+2.446,z,-heading-Math.PI/2,3.55,.379,'#31585e')
 }
 // Raya entre plaza y plaza.
 for(const v of parkedCoast.slice(2)){
   const [t]=coastalCoordinates(v.p)
   pave(paint,2.2,-4.75,.03,off,t+2.76,t+2.84)
 }
 // Walls and villas. A red tiled roof, a recessed porch or a white
 // terrace alternate behind low screens, iron gates and oleanders.
 const wallColor=['#fbecd6','#f3e7d8','#dfc09e','#bec3a5','#f8f6e9']
 const shades=['#71846f','#425e55','#647570','#524338','#52768b']
 for(let t=17,j=0;t<inland-22;j++){
   const span=Math.min(inland-t,20+Math.floor(rng()*12)),centre=t+span/2
   const color=pick(wallColor),slat=pick(shades),base=1.02+.45*rng()
   const wall=span-4.1
   block(color,t+wall/2,7.38,base*.5-.16,.36,base+.5,wall)
   block(off,t+wall/2,7.38,base+.09,.49,.09,wall+.02)
   for(let i=0;i<wall;i+=4)block(off,t+i,7.34,.88,.51,2.1,.4)
   for(let u=0;u<4;u++)trim(j%3?slat:off,t+wall/2,7.38,base+.216+u*.125,.122,.079,wall)
   for(const v of [wall,span-.2])block(off,t+v,7.39,.94,.46,2.18,.4)
   block(slat,t+wall+1.93,7.47,.85,.115,1.73,3.68)
   for(let i=0;i<10;i++)trim('#384848',t+wall+1.92,7.38,.11+i*.162,.038,.027,3.66)
   trim('#b18f54',t+wall-.34,7.14,1.26,.105,.23,.17)
   for(let v=1;v<wall;v+=3.12){
     item(b,plants.Seto,0xffffff,t+v,8.84,1.18,1.24,1.45*rng()+.96,2.03)
     if(j%4===0)item(b,plants.Flor,0xffffff,t+v,8.76,1.88,.89,.73,1.44)
   }
   const x=centre-2.03,r=17+rng()*6,w=Math.min(span-7,12+rng()*5),depth=8+rng()*4
   const levels=j%3?2:1,top=levels*3.11
   block(color,x,r+depth*.5,top*.5-.14,depth,top+.45,w)
   block('#c5a489',x,r,top,.33,.32,w+.42)
   for(let level=0;level<levels;level++){
     const y=level*3.12+1.59
     for(let i=-1;i<=1;i++){
       const z=x+w*i*.284
       block(off,z,r-.112,y,.32,1.98,2.83)
       block('#4b6670',z,r-.289,y,.07,1.68,2.47)
       for(let n=-1;n<=1;n++)trim(slat,z+n*1.17,r-.369,y,.07,1.72,.092)
       if(j%4===0)trim(slat,z,r-.36,y+.52,.16,.68,2.57)
     }
   }
   if(j%3!==1){
     const rise=depth*.155
     for(const side of [-1,1])block(j%4?'#b66c4e':'#d18b63',x,r+depth*(.5+side*.27),top+.14+rise*.5,depth*.595,.211,w+.84,0,0,-side*.28)
     block('#a7543f',x,r+depth*.5,top+.14+rise,.23,.22,w+.85)
   }else block(off,x,r+depth*.5,top+.23,depth+.69,.44,w+.72)
   block(off,x,r-1.18,3.08,3.52,.23,w*.88)
   for(let n=-1;n<=1;n++)block(off,x+w*n*.386,r-2.46,1.49,.31,3.26,.35)
   if(levels===2){
     block(slat,x,r-2.82,4.14,.093,.092,w*.867)
     for(let n=-17;n<=17;n++)trim(slat,x+n*w*.0245,r-2.82,3.69,.048,.96,.043)
   }
   if(j%2)tree(t+1,12,6+rng()*3)
   pine(...pos(t+span-1,18),6.2+rng()*5)
   for(let n=0;n<3;n++)pine(...pos(x+rng()*20,38+rng()*59),5.5+rng()*7.2)
   t+=span
 }
 for(const [t,name] of [[48,'Aeroclub  ↑  1,7 km'],[721,'El Grau  ↑  1 km'],[1491,'Aeroclub  ↑  220 m']]){
   const [x,z]=pos(t,5.19)
   post(metal,t,5.19,2.63)
   block(iron,t,5.19,2.51,3.06,.91,.103)
   label(scene,name,x+Math.sin(heading)*-.061,2.52,z+Math.cos(heading)*.061,-heading,2.95,.779,'#256c72')
 }
 const punto=(t,d,h)=>{const [x,z]=pos(t,-d);return [x,height(x,z)+h,z]}
 plazaMar({item:(...a)=>item(b,...a),pave,post,box,asphalt,paving,gravel,paint,punto,rng,palmera:(t,r,h,e)=>planta(pos(t,r),h,e)})
 ratllaSur({height,batch:b,small,asphalt,paving,gravel,paint,props,plants,palmera:planta,
   light(p,dir){const [t,d]=coastalCoordinates(p);light(t,d,dir)}})
 b.flush();small.flush()
}
