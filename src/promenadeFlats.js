// The corner of each cadastral volume is stable across sector boundaries.
// Both wings, the core and the balcony returns keep one family of finishes.
const portals=[
 ['233.9,3111','225.4,3116.2','222.5,3111.5','249.8,3136.5','238.3,3137.1'],
 ['374.7,3339.4','358,3348.8','366.6,3344.5','370.3,3332.5','346.7,3356','375.5,3338.9','395.9,3374.4','385.9,3380.7','388.6,3379','391.8,3367.3','368.2,3390.8','392.9,3369.1'],
 ['458.1,3543.8','472.6,3539','493,3535.9'],
 ['483.8,3590.3','515.7,3581.6','527.5,3597']
]
const elevations=new Map(portals.flatMap((starts,i)=>starts.map(key=>[key,i+12])))
export const apartmentBand=(x,z)=>z>=3111&&z<=3597&&x>=222.5&&x<=527.5?elevations.get(x+','+z):undefined
const tones=['#fff3eb','#fffefd','#f1e7de','#ffefd8']
export const towerTone=band=>tones[band-12]
const roofs=['#d19576','#e5c4a4','#ac8575','#ead4b5']
export const towerRoof=band=>roofs[band-12]

const pearl='#fffaf1',copper='#bb7250',metal='#724b39',red='#9b4336'
const dark='#5c4439',clay='#e0a07e',glass='#385763',bronze='#685750'
const redGlass='#95786a',moss='#487652',ochre='#a2693d'

function wall(writer,p,i,base){
 const a=p[i],b=p[(i+1)%p.length]
 const w=Math.hypot(b[0]-a[0],b[1]-a[1])
 const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2
 const dx=(b[0]-a[0])/w,dz=(b[1]-a[1])/w
 const yaw=-Math.atan2(dz,dx)
 // Clockwise in (X,Z). The metres along the wall end at the next
 // cadastral corner. Positive depth always faces out of the building.
 function tile(c,u,d,y,width,h,depth,pitch=0){
   writer.block(c,x+u*dx+d*dz,base+y,z+u*dz-d*dx,width,h,depth,yaw,pitch)
 }
 return {tile,w,salt:Math.round((x+z)*14)}
}
// The terraces of Las Rocas and the two southern volumes have measured
// widths. Share one anonymous bay at a time, never an address or entrance.
export function terraceParts(w,rock){
 const centre=rock?3.11:.39
 const bay=(w-centre-.342)*.5
 return {centre,bay,...terracePalette(rock)}
}
export function terracePalette(rock){
 return {cells:rock?4:5,rail:rock?metal:dark,trim:rock?clay:'#ffebcd',
   stripe:rock?copper:bronze,glazing:rock?redGlass:'#615555',frame:pearl,glass,
   fabric:rock?'#b26a48':ochre,hem:rock?metal:dark}
}
export function terraceShutter(k,salt,side,rock){
 const key=(k*43+salt+side*7)%29
 const shade=rock?(key%2?'#b68a6e':'#d7b08c'):(key%2?'#efe0c8':'#d6bd99')
 return {key,enclosure:key%4===0,drop:key%5===0?0:.23+(key%7)*.306,shade}
}
function terrace(row,h,band){
 const {tile:b,w,salt}=row
 const rock=band===12
 const {centre,bay,cells,rail,trim,stripe,glazing,fabric,hem}=terraceParts(w,rock)
 const floors=11,step=h/floors
 b('#cfb89e',0,.085,1.56,w,.31+step,.225)
 b('#40575b',0,.218,1.343,w-.57,2.733,.047)
 for(const i of [-1,0,1]){
   b(pearl,i*(w-.51)*.5,.645,1.63,.43,3.257,1.607)
   b(trim,i*(w-.212)*.5,.436,h*.5,.262,h,.935)
 }
 for(let k=1;k<=floors;k++){
   const y=k*step
   b(pearl,0,.687,y,w+.172,.239,1.728)
   b(stripe,0,1.558,y-.017,w+.147,.08,.048)
   if(k===floors)break
   for(const side of [-1,1]){
     const u=side*(bay+centre)*.5
     const {key,enclosure,drop,shade}=terraceShutter(k,salt,side,rock)
     // Some galleries are already enclosed. The dividing muntins
     // stay the same width on both sides of the central stair.
     const pane=enclosure?1.309:.278
     b(rail,u,pane-.069,y+1.566,bay-.098,2.997,.193)
     for(let i=0;i<cells;i++){
       const t=u+(i-(cells-1)*.5)*(bay-.187)/cells
       b((i+k+salt)%3===0?'#687a81':glass,t,pane+.044,y+1.522,(bay-.201)/cells-.065,2.737,.046)
     }
     if(drop){
       b(shade,u,pane+.109,y+2.993-drop*.5,bay-.123,drop,.055)
       b(rail,u,pane+.148,y+2.985-drop,bay-.12,.071,.055)
       for(let j=.18;j<drop;j+=.209)b('#ac987d',u,pane+.146,y+3.014-j,bay-.145,.019,.016)
     }
     for(const edge of [-1,1])b(trim,u+edge*(bay-.121)*.5,.819,y+step*.5,.144,step-.16,1.467)
     b(glazing,u,1.383,y+.616,bay-.076,.811,.073)
     b(rail,u,1.472,y+1.113,bay,.093,.132)
     for(const j of [-2,-1,0,1,2])b(rail,u+j*bay/5,1.46,y+.619,.053,.936,.078)
     if(!enclosure&&key%3===0){
       const drop=.662+(key%5)*.216
       b(fabric,u,1.592+drop*.26,y+2.955-drop*.409,bay-.049,drop,.085,-.55)
       b(hem,u,1.613+drop*.52,y+2.915-drop*.834,bay-.076,.139,.111)
     }
   }
 }
 b(pearl,0,1.526,h+.264,w+.288,.589,.174)
 if(rock){
   // Long perforated sun screen between the two runs of terraces.
   b('#794e3b',0,1.14,h*.5,centre,h,.149)
   for(const side of [-1,1])b(copper,side*1.351,1.581,h*.5,.363,h,.226)
   for(let i=-5;i<=5;i++)b(pearl,i*.228,1.62,h*.5,.123,h,.134)
   for(let j=.087;j<h;j+=.181)b(pearl,0,1.639,j,2.287,.092,.116)
 }else b(trim,0,.667,h*.5,.422,h,1.716)
}

// Follow every facet instead of spanning the chevrons with a straight
// slab. Continue each coping and rail slightly past its two mitres.
function mirador({tile:b,w,salt},h,band,main){
 const vista=band===13
 const thickness=vista?.27:.173
 const color=vista?red:dark
 const front=vista?.388:.28
 const n=Math.max(1,Math.round(w/(vista?.872:.79)))
 for(let i=0;i<=n;i++)b(color,(i/n-.5)*(w-.055),front-.177,h*.5,.069,h,.097)
 for(let k=1;k<=11;k++){
   const y=k*h/11
   b(vista?pearl:'#f0d7b9',0,.106,y,w+thickness,.196,front+.318)
   if(k===11)continue
   b(color,0,front-.047,y+1.031,w+thickness,.083,.086)
   if(vista){
     b(red,0,front-.044,y+.287,w+thickness,.073,.078)
     for(let j=0;j<n;j++)b(red,((j+.5)/n-.5)*w,front-.043,y+.644,.049,.815,.064)
     if(main&&(k*5+salt)%11<4){
       const d=.983+((k+salt)%5)*.229
       b(moss,0,front+.191*d,y+2.934-d*.454,w-.157,d,.074,-.404)
       b('#335940',0,front+.389*d,y+2.894-d*.922,w-.121,.137,.107)
     }
   }else{
     b(bronze,0,front-.041,y+.219,w+.127,.068,.084)
     if((k+salt)%4===0)b('#ceb797',0,.192,y+2.136,w-.088,1.534,.076)
     else if((k+salt)%9===0)b('#ede1c7',0,.191,y+2.61,w-.136,.718,.068)
   }
 }
 b(vista?pearl:'#ffecd3',0,.127,h+.245,w+thickness,.522,.43)
}

export function apartmentTrim(writer,p,base,h,band){
 const key=p[0].join(',')
 if(band===12){
   if(p.length===4&&(key==='233.9,3111'||key==='249.8,3136.5'))terrace(wall(writer,p,2,base),h,band)
 }else if(band===13){
   if(p.length===5&&h===34.5){
     const first=key==='392.9,3369.1'?0:2
     for(let i=first;i<first+3;i++)mirador(wall(writer,p,i,base),h,band,i===first+1)
   }
 }else if(band===14){
   if(p.length===75)for(let i=23;i<50;i++)mirador(wall(writer,p,i,base),h,band,false)
 }else if(band===15){
   if(p.length===29||p.length===27)terrace(wall(writer,p,p.length===29?9:1,base),h,band)
 }
}
