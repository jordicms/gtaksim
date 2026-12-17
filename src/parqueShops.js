import {displayTrim} from './shopDraw.js'

const white='#fbfaf2',chalk='#e0dbc7',ink='#213649',green='#537867',clay='#ad533c',
 blue='#235598',sky='#7ac1d7',yellow='#ffd952',pink='#b33356',wood='#714336'
export const parquePanels={
 aquarama:tickets,'agua-piedra':service,'agua-puesto':retail,'agua-helado':retail,
 'agua-lockers':lockers,'agua-aseos':service,'agua-burguesa':retail,
 'agua-mesas':retail,'agua-grill':retail,'agua-lateral':service,'agua-rejilla':service
}

function courses({wall,r},rows=6){
 wall(clay)
 for(let j=0;j<20;j++){
   r('#75392755',0,j*9,512,1)
   for(let i=0;i<19;i++)r('#873d2e66',28*i+14*(j%2),j*9,1,9)
 }
 const top=256-rows*12
 r('#c2ac8f',0,top,512,rows*12)
 for(let j=0;j<rows;j++){
   let x=0,i=0
   while(x<512){
     const w=12+(j*19+i*7)%27
     r(['#997969','#cead8d','#876657','#b89677','#a78064'][(j+3*i)%5],x,top+12*j,Math.min(w-1,512-x),11)
     x+=w;i++
   }
 }
 r('#e5d0ac',0,top,512,4)
}

function tickets(t){
 const {r,pane,frame,write,menu}=t
 courses(t)
 r('#4d342e99',29,41,454,44)
 r(white,36,55,440,9)
 for(const x of [44,272]){
   pane(x,83,194,88,white,3)
   r('#46657d55',x+2,86,190,84)
   frame('#d3d9d4',x-3,81,200,93,4)
   r(chalk,x-4,164,203,10)
   r(blue,x+49,63,96,23)
   write('TAQUILLA '+(x===44?'1':'2'),x+97,75,82,12,white)
   r('#bdd1d4',x+73,138,48,26)
   r(ink,x+82,145,30,19)
   r(yellow,x+8,97,32,41)
   write('i',x+24,117,15,28,blue,'Georgia')
   menu(x+149,92,37,55,'€')
 }
 r(blue,167,18,178,34)
 write('AQUARAMA',256,36,155,23,white,'Arial Black','900')
 for(const x of [24,241,474])r(wood,x,79,9,92)
}

function service(t,id){
 const {r,pane,write,frame}=t
 courses(t)
 if(id==='agua-piedra'){
   t.blind(117,57,278,199,green,28)
   r(chalk,104,50,304,8)
   return
 }
 const bath=id==='agua-aseos',n=bath?8:id==='agua-rejilla'?3:12
 for(let j=0;j<n;j++){
   const x=(j+.21)*512/n,w=512/n*.58
   const door=bath&&(j===2||j===5)
   if(door){
     r(ink,x,64,w,192)
     r(green,x+2,68,w*.66,188)
     r(blue,x-3,23,w+6,32)
     write('WC',x+w/2,39,w,16,white)
   }else{
     pane(x,63,w,51,chalk,2)
     frame(wood,x,63,w,51,2)
     for(let k=0;k<6;k++)r('#c1c3b4',x,65+k*8,w,1.9)
   }
 }
}

function lockers(t){
 const {r,write}=t
 courses(t)
 r(white,31,43,450,201)
 for(let j=0;j<18;j++)for(let k=0;k<4;k++){
   const x=36+24.57*j,y=51+k*47
   r([blue,'#358ca8','#47869b','#3e739e'][(j+2*k)%4],x,y,23,45)
   r(white,x+5,y+5,10,5);r(ink,x+3,y+22,3,7)
   for(let i=0;i<3;i++)r(ink,x+5,y+36+i*2,13,.83)
 }
 r(yellow,160,14,192,37)
 write('CONSIGNA',256,32,170,22,blue)
}

const stalls={
 'agua-helado':['Bartolado',pink,'HELADOS'],
 'agua-puesto':['Tienda',blue,'VERANO'],
 'agua-grill':['La Burguesa',wood,'A LA PLANCHA'],
 'agua-mesas':['La Burguesa',pink,'BEBIDAS'],
 'agua-burguesa':['La Burguesa',pink,'HAMBURGUESAS']
}
function retail(t,id){
 const {r,pane,write,stock,frame,rack,menu}=t
 const [name,col,label]=stalls[id]
 courses(t)
 pane(23,58,466,123,wood,5)
 r('#1a232fa6',27,61,458,117)
 if(id==='agua-puesto')rack(36,71,273,104,9)
 else for(let j=0;j<3;j++)stock(36+j*91,73,87,82,[yellow,blue,white,sky,pink])
 frame(chalk,20,55,472,129,5)
 r(col,116,8,280,54)
 write(name,256,33,240,39,white,'Georgia','bold italic')
 menu(329,76,68,91,'Carta')
 r(white,413,73,59,94)
 r(col,413,73,59,14)
 write(label,442,81,56,8,white)
 for(let j=0;j<3;j++)for(let k=0;k<3;k++){
   const x=418+j*18,y=92+k*24
   r([yellow,pink,blue][(j+k)%3],x,y,13,16);r(ink,x,y+17,10,1.4)
 }
 r(col,25,177,462,64)
 for(let i=0;i<44;i++)r('#38213044',26+10.45*i,179,2,61)
 r(chalk,13,172,486,11)
 write(label,256,212,180,18,white)
}

export function parqueTrim(id,b,depth){
 const {header,shade,light}=displayTrim(b,depth)
 header(chalk,5,256,512,.138)
 if(id==='aquarama'){
   shade(green,24,1.09,256,473,'#405f55',.296)
   const d=Math.min(1.09,depth)
   for(let j=0;j<39;j++)b('#80a090',27+j*12.01,22,d*.5+.056,3.8,4.92,d,0,.296)
   for(const x of [141,369]){
     b(chalk,x,171,.197,208,8,.35)
     for(const u of [-100,100])b(wood,x+u,126,.079,4,91,.092)
   }
   light([69,444],48)
 }else if(stalls[id]){
   const col=stalls[id][1]
   shade(col,7,.81,256,504,col,.23)
   for(let k=0;k<16;k++)b(white,11+k*31.4,5,.464,15.7,4.9,.804,0,.23)
   b(chalk,256,177,.205,482,7,.362)
 }else header('#d6c1a8',184,256,512,.088)
}
export function parqueBalcony(){
 // Only the open gallery over the turnstiles has a second level.
 return false
}
