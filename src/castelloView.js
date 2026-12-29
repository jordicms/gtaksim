import {box,tube,ball,cone,contactPatch,Batch} from './art.js'
import {offset} from './ratlla.js'
import {streetFrame} from './coastProps.js'
import {random} from './geo.js'
import {bahia,bahias,laneHalf,pavements,plaza,playPads} from './castello.js'
import {plazaFountain,playground} from './corts.js'
import {vivero,pesoPropio} from './acabado/piloto/zona.js'

const iron='#394344',aluminium='#a6aeab',stone='#cbbba3',milk='#f7f3e5',brick='#ac7260'
const walk='#e3d6c3',ash='#a39888',wood='#925634',teal='#146a72',glass='#35505c'

// All corners sample the ground independently. Even at Carrer Estadi the
// four-metre fall across the square leaves no floating deck or steps.
// Parada junto a la plaza de les Corts: bordillo y raya amarillos y BUS, que lee
// quien baja hacia la plaza. Medida a ojo en la foto de la calle.
function paradaCorts({at,paint,strip,slab}){
 const amarillo='#d8ad45',lado=(x,z)=>at(z,-x),punto=(d,z)=>at(z,-d).slice(0,2)
 slab(lado,3.42,362,.13,25,.02,amarillo,paint)
 slab(lado,6.05,356,.2,35,.03,amarillo,paint)
 const letras=[[[0,0],[0,1],[.8,1],[1,.85],[1,.63],[.8,.5],[0,.5],[.8,.5],[1,.38],[1,.14],[.82,0],[0,0]],
   [[0,1],[0,.1],[.16,0],[.84,0],[1,.1],[1,1]],[[1,.97],[.12,.97],[0,.83],[0,.59],[.13,.5],[.87,.5],[1,.41],[1,.12],[.87,0],[0,0]]]
 letras.forEach((g,i)=>{
   const p=([x,y])=>punto(3.98+i*.6+x*.4,376.4-y*1.7)
   for(let j=1;j<g.length;j++)strip(paint,p(g[j-1]),p(g[j]),.1,0,.045,amarillo)
 })
}
function streets({plan,paving,asphalt,paint,height,strip}){
 const {at}=plan
 function slab(where,u,v,w,l,dy,c,mesh=paving){
   const point=(i,j)=>{
     const [x,z]=where(i,j)
     return [x,height(x,z)+dy,z]
   }
   const nx=Math.ceil(w/4),nz=Math.ceil(l/4)
   for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
     const a=u+i*w/nx,b=u+(i+1)*w/nx,s=v+j*l/nz,t=v+(j+1)*l/nz
     mesh.quad(point(a,s),point(a,t),point(b,t),point(b,s),c)
   }
 }
 // Cada manzana, partida donde empieza y acaba su aparcamiento.
 const tramos=([a,b],k)=>{const z=[a,...k>0?bahias.flat().filter(z=>z>a&&z<b):[],b];return z.slice(1).map((q,i)=>[z[i],q])}
 for(const fila of pavements){
   for(const k of [1,-1])for(const [a,b] of tramos(fila,k)){
     const [desde,,left,right]=fila,w=k>0?left:right
     if(!w)continue
     const edge=laneHalf((a+b)*.5),parking=a>=287&&!(a>=349&&k===-1),hueco=bahia((a+b)/2,k)
     const curb=edge+hueco
     const where=(x,z)=>at(z,k*x)
     slab(where,edge-.16,a,w-edge+.16,b-a,-.018,walk)
     if(parking){
       slab(where,edge,a,2.7,b-a,-.006,'#d7d4ca',asphalt)
       for(let z=a+1.6;z<b-1;z+=5.84){
         slab(where,edge+.04,z,1.31,.1,.013,milk,paint)
         slab(where,edge+.04,z-.41,.12,.92,.013,milk,paint)
       }
     }
     if(hueco&&!parking){
       slab(where,edge,a,hueco,b-a,-.006,'#d7d4ca',asphalt)
       for(let z=a+.6;z<b-1.6;z+=2.9)slab(where,edge+.02,z,.1,1.7,.013,milk,paint)
       for(const z of [a-.1,b-.1])slab(where,edge,z,hueco+.21,.2,-.002,ash)
     }
     slab(where,curb,a,.21,b-a,-.003,ash)
     const gap=w-curb
     for(const d of [.48,3.8,7.15,10.48]){
       if(d>gap-.29)continue
       slab(where,curb+d,a,.32,b-a,-.005,brick)
     }
     for(let z=desde+1.28;z<b-.45;z+=4.24)if(z>a-.2)slab(where,curb+.21,z,gap-.21,.36,.006,brick)
   }
 }
 paradaCorts({at,height,paint,strip,slab})
 // Zona de carga y descarga a levante, antes del paso de Z 333,6: caja amarilla.
 {
   const este=(x,z)=>at(z,-x),[a,b,d,e]=[317.6,330,3.36,5.9],c='#dcae45'
   for(const x of [d,e])slab(este,x,a,.12,b-a,.014,c,paint)
   for(const z of [a,b])slab(este,d,z,e-d+.12,.12,.014,c,paint)
 }
 // Continue the pavement around the corners, below the marked zebra.
 function apron(a,b,width,side){
   strip(paving,a,b,width,side,-.027,walk,.2)
   for(const k of [-1,1])strip(paving,a,b,.31,side+k*(width*.5-.49),-.012,brick)
 }
 apron([-1011,288],[-1045,290.55],3.24,0)
 apron([-1018.6,340.1],[-1045,342.47],6.9,-.81)
 apron([-1023.7,399.71],[-1050.5,401.8],6.17,.92)
 apron([-1008.5,282.7],[-969.7,279.7],4.24,-1.3)
 apron([-1013.4,346.2],[-893,335.1],4.2,-4.24)
 apron([-1015.5,409.08],[-900,399.5],7.55,5.97)
 apron([-896.9,399.3],[-891,335.1],7.27,-5.75)
 // Les Corts, including a continuous paved walk around both ends.
 slab(plaza,-4.7,-3.6,112.3,56.84,-.015,'#ddd7ca')
 for(const u of [-2,1.03,9.12,102.2,105.15])slab(plaza,u,-3.3,.46,56.14,-.003,brick)
 for(const v of [-1.4,8.75,16,33.2,40.5,50.4]){
   slab(plaza,-4.59,v,14.17,.42,.004,brick)
   slab(plaza,102.1,v,5.46,.42,.004,brick)
 }
 for(const q of playPads){
   const at=(u,v)=>[0,1].map(i=>(q[0][i]*(1-u)+q[1][i]*u)*(1-v)+(q[3][i]*(1-u)+q[2][i]*u)*v)
   // Mesh the long rubber surface without shifting its surveyed corners.
   for(let j=0;j<5;j++)for(let k=0;k<3;k++){
     slab(at,k/3,j/5,1/3,1/5,.014,q===playPads[0]?'#8fa2a8':'#ae8067',paint)
   }
 }
 // Isaac Peral and Frares have loading aprons rather than garden fences.
 apron([-1378,448.48],[-1225,431.4],6.45,-5.37)
 apron([-1378,448.48],[-1225,431.4],6.3,5.36)
 apron([-1058.4,874.44],[-1020,882.5],10.62,-8.51)
 apron([-1058.4,874.44],[-1020,882.5],3.36,5)
}

function avenueTree({local,aparte,height,plants,rng},frame,{size,grass}){
 const h=size*.56,rad=size*.31
 // Con el acabado puesto, estos árboles se apartan para poder cambiarlos por los nuevos.
 const cambia=aparte&&pesoPropio(frame[0],frame[1])>.5,copa=cambia?aparte:local
 const p=(shape,c,...args)=>(shape===box?local:copa)(frame,shape,c,...args)
 if(cambia)vivero.huerto.puestos.push({p:[frame[0],height(frame[0],frame[1]),frame[1]],kind:'castello',ancho:1,alto:size*.2,claro:1.5})
 if(!grass){
   p(box,ash,0,0,.005,1.39,.075,1.39)
   p(box,'#795738',0,0,.029,1.13,.061,1.13)
 }
 p(tube,'#84776a',0,0,h*.5,.165,h+.31,.165)
 for(let j=0;j<4;j++){
   const a=j*2.39,x=Math.cos(a),z=Math.sin(a)
   p(tube,'#7b6d60',x*.34,z*.34,h-.36,.069,1.34,.069,-a,0,-.55)
 }
 // The inner volume only shows between the leaves: keep it in their shade.
 const shade=['#34471f','#3b481d','#314a22','#3d4c22'][Math.floor(rng()*4)]
 p(ball,shade,0,0,h+.76,rad*.72,rad*.54,rad*.71)
 for(let j=0;j<9;j++){
   const a=j*2.39,u=rad*(.77+rng()*.44)
   p(plants.Seto,0xffffff,Math.cos(a)*rad*.55,Math.sin(a)*rad*.55,h+.86+(rng()-.35)*1.12,u,u*.96,u,a)
 }
}

function seat(local,p,w,flat){
 const slat=(c,x,z,y,w,h,d)=>local(p,box,c,x,z,y,w,h,d)
 for(const k of [-1,1]){
   slat(iron,w*k*.363,0,.205,.117,.51,.48)
   if(!flat)slat(iron,w*k*.363,-.234,.59,.056,.71,.05)
 }
 for(let i=0;i<5;i++)slat(wood,0,(i-2)*.108,.462,w,.061,.092)
 if(!flat)for(let j=0;j<3;j++)slat(j===1?'#805139':wood,0,-.224,.627+j*.131,w,.109,.063)
}

function flowerpot({local,plants},p){
 local(p,box,iron,0,0,.31,.71,.75,.73)
 for(let j=0;j<6;j++)local(p,box,wood,0,.366,.137+.094*j,.65,.074,.032)
 local(p,plants.Seto,0xffffff,0,0,.88,.84,.61,.8)
 local(p,plants.Flor,0xffffff,.09,0,1.175,.61,.44,.53)
}

// White trough by the kerb, with shrubs taller than the box.
function trough({local,plants},p){
 local(p,box,'#efede6',0,0,.19,.44,.48,1.04)
 local(p,box,'#6b5a43',0,0,.425,.36,.02,.96)
 for(const [z,h,c] of [[-.24,.62,'#8fa070'],[.24,.84,'#7d9365']])local(p,plants.Seto,c,(z>0?.03:-.03),z,.42+h*.42,.5,h*.84,.5,z*9)
}

function terrace({local,height,letter},p,{type,span:w,length:d}){
 const sushi=type==='canopy',park=type==='pergola'
 const c=sushi?'#282929':park?'#939995':'#485156'
 const top=park?3.71:sushi?2.94:3.26
 const b=(...args)=>local(p,box,...args)
 const base=height(p[0],p[1])
 for(const k of [-1,1]){
   b(c,0,k*(d/2-.08),top,w,.192,.135)
   b(c,k*(w/2-.08),0,top,.145,.192,d)
   for(const x of park?[-13,-6.5,0,6.5,13]:[-w/2+.15,w/2-.15]){
     const z=k*(d/2-(park?.36:.15)),foot=height(...offset(p,x,z))-base-.13
     b(c,x,z,(top+foot)*.5,.105,top-foot,.105)
   }
 }
 for(let x=-w*.5+.27;x<w/2;x+=park?.39:.49)b(park?'#d1cab8':sushi?'#efe2c3':'#ddd6c9',x,0,top+.033,park?.26:.44,.076,d-.06)
 if(type==='pavilion'){
   const point=offset(p,0,d*.5+.006)
   const above=top-height(...point)+base
   b('#275d81',0,d*.5-.034,top-.109,w,.402,.074)
   // Keep the sign visible from the path beyond the terrace roof.
   letter('templat',point,above-.11,2.77,.393,0,'#275d81')
 }
 if(sushi){
   for(const k of [-1,1]){
     b(c,0,k*(d/2-.1),.967,w,.094,.084)
     for(let j=0;j<3;j++)b(wood,0,k*(d/2-.1),.26+j*.207,w,.119,.086)
   }
 }
}

function garden({local,height},p,{w,d,rust}){
 const c=rust?'#8f5a41':'#d3c9b8',y=height(p[0],p[1])
 const ground=(x,z)=>height(...offset(p,x,z))-y
 const nx=Math.ceil(w/2),nz=Math.ceil(d/2)
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
   const x=w*((i+.5)/nx-.5),z=d*((j+.5)/nz-.5)
   local(p,box,(i+j)%3?'#71813f':'#748643',x,z,ground(x,z)-.06,w/nx+.03,.45,d/nz+.03,0,-.021,-.043)
 }
 for(const k of [-1,1]){
   const edge=(x,z,a,b)=>{
     const h=ground(x,z)
     local(p,box,c,x,z,h+.18,a,.51,b,0,-.021,-.043)
     if(rust)local(p,box,'#84472e',x,z,h+.443,a+.19,.064,b+.19,0,-.021,-.043)
   }
   for(let j=0;j<nx;j++)edge(w*((j+.5)/nx-.5),k*d/2,w/nx+.004,.38)
   for(let j=0;j<nz;j++)edge(k*w/2,d*((j+.5)/nz-.5),.38,d/nz+.004)
 }
}

export function camper({local,shadow},p,{stripe}){
 const b=(...args)=>local(p,box,...args)
 const white='#fcf8ed',rubber='#242c32'
 local(p,shadow,0xffffff,0,0,.09,3.8,1,7.8)
 b(iron,0,0,.44,2.1,.29,5.08)
 b(white,0,-.56,1.66,2.23,2.39,4.23)
 b(white,0,1.97,.846,2.06,.87,1.43)
 b(white,0,1.625,1.57,2.04,.91,1.25)
 b(white,0,1.99,2.46,2.23,.83,1.19)
 b(white,0,2.61,2.46,2.22,.72,.26,.0,.135)
 b('#d5cebc',0,-1.34,2.94,1.08,.22,.93)
 b(white,0,-1.34,3.076,1.14,.074,.99)
 b(glass,0,2.314,1.702,1.87,.84,.075,0,-.296)
 b(iron,0,2.684,.78,.91,.38,.071)
 b(aluminium,0,2.716,.5,2.04,.14,.12)
 b(stripe,0,2.756,2.48,2.06,.146,.094)
 for(const k of [-1,1]){
   b(milk,k*.739,2.7,.857,.46,.184,.073)
   b('#e59f18',k*.941,2.701,.857,.077,.193,.089)
   b(stripe,k*1.122,-.56,1.06,.018,.174,4.2)
   b(ash,k*1.122,-.56,.86,.021,.077,4.2)
   b(glass,k*1.034,1.755,1.733,.047,.663,.735)
   b(iron,k*1.19,2.118,1.475,.28,.072,.054)
   b(rubber,k*1.299,2.11,1.62,.12,.258,.141)
   for(const z of [-1.77,.5]){
     b(iron,k*1.119,z,1.927,.081,.71,1.16)
     b(glass,k*1.162,z,1.927,.057,.61,1.058)
     b(aluminium,k*1.184,z,2.24,.104,.05,1.14)
   }
   for(const z of [-1.781,1.717]){
     local(p,tube,rubber,k*1.01,z,.355,.376,.247,.376,0,0,Math.PI/2)
     local(p,tube,aluminium,k*1.145,z,.356,.226,.064,.226,0,0,Math.PI/2)
   }
 }
}

function clinic({local}){
 const b=(p,...args)=>local(p,box,...args)
 const wall=[-937.85,410.05,.09]
 // The long wing looks over the plaza, with two horizontal rows of
 // windows separated by white masonry and the concrete column line.
 for(const x of [-9,-6,-3,0,3,6,9]){
   for(const y of [1.73,4.78]){
     b(wall,iron,x,-.093,y,2.72,1.68,.125)
     b(wall,glass,x,-.161,y,2.59,1.51,.051)
     b(wall,aluminium,x,-.19,y,.053,1.52,.045)
     b(wall,milk,x,-.157,y-.87,2.85,.108,.26)
   }
 }
 for(const x of [-10.36,-4.47,1.47,7.52]){
   b(wall,'#d7cbb8',x,-.44,2.93,.334,7.65,.32)
   b(wall,ash,x,-.37,.27,.54,1.18,.52)
 }
 b(wall,'#dedcd0',0,-.28,6.42,21.32,.19,1.13)
 const tower=[-954.55,411.55,.09]
 for(let j=0;j<3;j++)for(let i=0;i<8;i++){
   for(const k of [-1,1])b(tower,'#767777',k*3.04+.273*i,-.058,4.35+j*.21,.086,.093,.076)
 }
 for(const y of [1.55,4.85,7.85]){
   b(tower,iron,-6.11,1.66,y,.192,1.71,2.65)
   b(tower,glass,-6.24,1.66,y,.067,1.53,2.54)
   b(tower,'#cecec6',-6.272,1.66,y-.87,.174,.11,2.87)
 }
 // White vents and a service shutter face the opposite pavement of
 // Évian-les-Bains. No dwelling or repetitive shop at the back.
 const kiosk=[-982.35,362.35,.123]
 for(const x of [-4.3,-1.5,1.47,4.34]){
   b(kiosk,iron,x,-.071,1.41,.84,.52,.109)
   for(let j=0;j<5;j++)b(kiosk,aluminium,x,-.134,1.21+j*.088,.78,.033,.036)
 }
 b(kiosk,ash,.05,-.068,1.22,1.21,2.53,.125)
 for(let j=0;j<15;j++)b(kiosk,milk,.05,-.142,.17+j*.154,1.15,.12,.046)
 b(kiosk,milk,0,-.02,3.44,10.63,.18,.342)
 // Two short, higher volumes separate the workshop doors of Isaac Peral.
 for(const [x,z,width] of [[-1302.6,431.53,3.42],[-1289.57,430.08,4.84]]){
   const f=[x,z,.111]
   b(f,'#9b9082',0,.1,1.93,width*.9,4.21,.17)
   for(let i=0;i<26;i++)b(f,'#c7c3b9',0,.204,.123+i*.151,width*.873,.137,.049)
   b(f,iron,0,.094,5.31,width*.77,1.16,.101)
   for(let i=-2;i<=2;i++)b(f,glass,i*width*.145,.171,5.32,width*.13,.972,.031)
   b(f,ash,0,.093,6.47,width,.134,.38)
 }
}

// The white blade sits beside the balcony on the red brick pilaster.
function hotelBlade({paintedWall,local,height}){
 const frame=[-1003.1,15.25,1.505],x=2.216
 local(frame,box,'#5b4b42',x,.995,5.096,.642,3.54,.532)
 const panel=offset(frame,x,1.268)
 paintedWall((c,w,h)=>{
   c.fillStyle='#fffae8';c.fillRect(0,0,w,h)
   c.textAlign='center';c.textBaseline='middle'
   c.font='bold '+Math.floor(w*.74)+'px Georgia'
   c.fillStyle='#8b3b34'
   for(const [i,t] of [...'AVENIDA'].entries())c.fillText(t,w/2,(i+.57)*h/7,w*.93)
 },panel,height(...frame)+5.096,.617,3.483,112)
}

function schoolGarden({height,local,plants},p,{type,w,d,k}){
 const y=height(...p),ground=(x,z=0)=>height(...offset(p,x,z))-y
 const b=(...args)=>local(p,box,...args)
 if(type==='bed'){
   for(let i=0;i<4;i++)for(let j=0;j<4;j++){
     const x=w*(i-1.5)/4,z=d*(j-1.5)/4,h=ground(x,z)
     b('#769348',x,z,h-.059,w/4+.013,.246,d/4+.019)
     if(!j||j===3||i===(k===1?0:3)){
       local(p,plants.Seto,0xffffff,x,z,h+.438,1.51,.683+.12*(i%2),1.69,j)
       if((i+j)%3===1)local(p,plants.Flor,0xffffff,x,z,h+.737,.862,.552,.691,i)
     }
   }
   const x=k*.429,z=.571
   local(p,tube,wood,x,z,ground(x,z)+1.539,.121,3.54,.133)
   for(let j=0;j<6;j++){
     const a=2*Math.PI*j/5,h=j===5?4.12:3.34
     local(p,plants.Seto,0xffffff,x+(j===5?0:Math.cos(a)),z+(j===5?0:Math.sin(a)),ground(x,z)+h,1.95,1.93,2.13,a)
   }
   return
 }
 const dark='#323634'
 if(type==='gate'){
   for(const z of [-.654,.654])b(dark,0,z,.879,.078,1.658,.074)
   for(const h of [.111,.29,1.37,1.69])b(dark,0,0,h,.067,.053,1.35)
   for(let j=-4;j<=4;j++)b(dark,0,.135*j,.917,.029,1.614,.031)
   return
 }
 const n=Math.round(w/3.5),step=w/n
 for(let i=0;i<=n;i++){
   const x=k*(i*step-w*.5),h=ground(x)
   b('#aaa497',x,0,h+.749,.375,2.03,.389)
   b('#ddd6c9',x,0,h+1.79,.477,.094,.492)
   b('#ab5136',x,0,h+1.866,.511,.073,.532)
   if(i===n)continue
   const u=x+k*step*.5,t=ground(u)
   b('#eadfce',u,0,t+.199,step,.904,.255)
   b('#bbac98',u,0,t+.653,step,.097,.309)
   for(const v of [.75,1.49,1.61])b(dark,u,0,t+v,step,.046,.054)
   const r=(step-.34)/8
   for(let j=0;j<8;j++){
     const m=u+(j-3.5)*r
     for(const a of [-1,1])b(dark,m,0,t+1.119,.026,Math.hypot(r,.749),.038,0,0,a*Math.atan2(r,.749))
   }
 }
}

function avenueProps(view,item,p){
 const {type,k,w,flat}=item
 const {local,height,plants,palm,lights,letter,glass:panel}=view
 const [x,z]=p
 const b=(...args)=>local(p,box,...args)
 const t=(...args)=>local(p,tube,...args)
 const s=(...args)=>local(p,ball,...args)
 switch(type){
   case 'grille':case 'gate':case 'bed':schoolGarden(view,p,item);break
   case 'palm':palm(x,z,item.size);break
   case 'lot':{
     // Step the copings along the slope and keep the bottom buried.
     const n=12,step=w/n
     for(let j=0;j<n;j++){
       const u=(j+.5)*step-w*.5,[a,v]=offset(p,u,0)
       const h=height(a,v)-height(x,z)
       b(j%3?'#ece7db':'#e6e2d9',u,0,h+.89,step+.003,2.4,.175)
       b('#b5aea2',u,.021,h+.091,step,.26,.188)
       b('#b8ab94',u,0,h+2.106,step+.011,.061,.215)
     }
     b('#525358',-1.27,.096,1.056,.929,2.073,.081)
     for(const u of [-1.77,-.77])b('#a5a197',u,.107,1.063,.073,2.089,.091)
     b(ash,-1.27,.121,2.11,1.052,.074,.102)
     b(iron,-1.572,.165,1.063,.129,.036,.064)
     for(const u of [-4.26,3.54])letter('PROHIBIDO FIJAR CARTELES',offset(p,u,.108),1.31,2.43,.197,0,'#e7e2d8','#4b4844')
     break
   }
   case 'lamp':{
     // En la avenida son fernandinas, las mismas de Sant Tomàs (centre.js).
     if(item.fernandina){
       const h=4.07
       t(iron,0,0,h*.5,.062,h+.16,.062);t(iron,0,0,.46,.115,1.08,.115)
       for(const y of [.22,.97,1.13,h-.39])t('#344140',0,0,y,.14,.103,.14)
       t(iron,0,0,h-.28,.25,.075,.25)
       for(const u of [-1,1])for(const v of [-1,1])b(iron,u*.154,v*.154,h,.031,.54,.031)
       local(p,cone,iron,0,0,h+.37,.37,.31,.37)
       lights.push([x,height(x,z)+h,z,'tomas']);break
     }
     t('#70787a',0,0,3.54,.07,7.36,.07)
     t(iron,0,0,.57,.13,1.42,.13)
     b(iron,k*.5,0,7.16,1.18,.084,.085)
     b(iron,k*1.07,0,7.06,.92,.17,.42)
     const [u,v]=offset(p,k*1.07,0)
     lights.push([u,height(x,z)+6.95,v])
     break
   }
   case 'tree':avenueTree(view,p,item);break
   case 'bench':seat(local,p,w,flat);break
   case 'planter':flowerpot(view,p);break
   case 'post':t('#e0b63c',0,0,.43,.055,.94,.055);t('#e7c050',0,0,.905,.06,.03,.06);break
   case 'trough':trough(view,p);break
   case 'canopy':case 'pergola':case 'pavilion':terrace(view,p,item);break
   case 'garden':garden(view,p,item);break
   case 'camper':camper(view,p,item);break
   case 'ring':
     t('#b9a792',0,0,.207,1.26,.68,1.26)
     t('#e0d1b3',0,0,.583,1.285,.176,1.285)
     t('#796343',0,0,.67,.91,.061,.91)
     avenueTree(view,p,{size:6.62,grass:true})
     break
   case 'figure':{
     // An original small, seated bronze figure beside the stone ring.
     const bronze='#56534b',patina='#656b5e'
     b(stone,0,0,.166,.76,.53,.73)
     s(bronze,0,0,.567,.265,.165,.22)
     s(patina,0,.074,.882,.218,.314,.162,0,.27)
     t(bronze,0,.175,1.183,.073,.198,.077,0,.24)
     s(patina,0,.193,1.345,.135,.178,.158)
     s(bronze,0,.184,1.443,.149,.112,.156)
     for(const side of [-1,1]){
       t(patina,side*.138,.22,.59,.096,.44,.091,0,1.43)
       t(bronze,side*.147,.42,.338,.074,.48,.081,0,-.17)
       s(bronze,side*.16,.5,.1,.083,.061,.154)
       t(patina,side*.218,.209,.911,.059,.424,.06,0,-.58)
       t(bronze,side*.133,.367,.729,.054,.21,.062,0,-.69,-side*.98)
     }
     break
   }
   case 'veranda':
     b(stone,0,0,.091,4.52,.47,5.63)
     b('#6f7847',0,0,.34,4.47,.15,5.56)
     for(let i=0;i<31;i++)b(milk,-2.14+i*.144,-2.81,1.08,.042,1.77,.04)
     for(let i=0;i<39;i++)b(milk,2.24,-2.81+i*.144,1.08,.043,1.77,.04)
     for(const y of [.36,1.92]){
       b(milk,0,-2.81,y,4.51,.063,.071)
       b(milk,2.24,0,y,.07,.07,5.68)
     }
     palm(x+.3,z-.83,6.18)
     local(p,plants.Seto,0xffffff,-1.3,-1,1.21,2.41,2.84,2.24)
     break
   case 'utility':
     b('#945a45',0,0,1.165,13.3,3.01,4.35)
     b('#7b4632',0,0,2.711,13.43,.123,4.69)
     for(const k of [-1,1]){
       b('#724530',6.667,k*.87,1.21,.074,2.24,1.46)
       for(let j=0;j<14;j++)b('#94614b',6.712,k*.87,.365+.128*j,.062,.083,1.4)
     }
     break
   case 'shelter':
     b(iron,0,0,2.414,3.74,.139,1.69)
     for(const side of [-1,1])b(aluminium,side*1.622,-.54,1.129,.097,2.6,.09)
     local(p,panel,'#cfedef',0,-.53,1.29,3.24,2.04,.05)
     b(teal,0,-.5,1.28,3.2,.09,.04)
     b(iron,.02,-.26,.47,2.56,.092,.48)
     b(iron,.02,-.421,.246,2.17,.54,.092)
     b(milk,-1.21,-.495,1.574,.497,.83,.053)
     for(let i=0;i<8;i++)b(i%2?teal:brick,-1.21,-.461,1.863-.081*i,.353,.03,.021)
     letter('Av. Castelló · Carmelitano',p,2.56,3.46,.36,0,teal)
     break
   case 'fountain':plazaFountain(view,p);break
   case 'ship':case 'slide':case 'swing':case 'spring':playground(view,p,type);break
 }
}

export function castelloView(view){
 const plan=(view.map.street||view.map.inland)?.castello
 if(!plan)return
 const setup=streetFrame({...view,plan,rng:random(821),shadow:contactPatch()})
 const huerto=vivero.huerto,arbolado=huerto&&new Batch(huerto.grupo(view.scene),112)
 if(huerto)setup.aparte=streetFrame({...view,batch:arbolado}).local
 streets(setup)
 for(const item of plan.fixtures)avenueProps(setup,item,[...item.p,item.a])
 arbolado?.flush()
 hotelBlade(setup)
 clinic(setup)
}
