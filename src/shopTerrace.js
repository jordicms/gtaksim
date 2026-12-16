import {seatingDepth} from './shopStands.js'

// Project the tables inside their reserved footprint. They are part of
// the same streamed instance packet as the frames and retractable shades.
export function terrace(store,block,{width,h,height}){
 const {id,corner,seed,tables=[],palette:[back,,accent]}=store
 if(corner)return
 const slate='#30373b',cream='#eee1cb',white='#fffcf0',metal='#727776',wood='#94623d'
 const onBeach=['bora-bora','botavara','jimena','mares-benicassim','pizzeria-san-luis','saona','villalmar','habanero','columbretes','jota-s','torreon','la-rosa-de-los-vientos'].includes(id)
 const timber=id==='la-manduca'||id==='meson-estafeta'||id==='bruno'
 const bistro=store.trade==='helados'||store.trade==='cafe'
 const casino=id==='nou-casino'
 const cafe=id==='cafe-rebeca'||id==='la-corretgera'||casino
 const curb=seatingDepth(id)>1.9,bar=id==='koppo'||id==='kofu'
 const frame=casino?'#b9c9cc':curb?slate:timber?wood:onBeach?white:seed%2?metal:slate
 const fabric=casino?'#759bad':curb||id==='nieves'?slate:onBeach?'#31757b':bistro?back:timber?'#935e3d':seed%2?cream:accent
 // The ground of the procedural plots sits just below the pavement. A
 // narrow strip finishes the threshold, leaving the street mesh intact.
 const apron=Math.min(store.reach,1.56)
 if(apron>.77&&(tables.length||onBeach||['hotel','restaurante','camping'].includes(store.trade))){
   const col=onBeach?'#dfd2b6':timber?'#d8bea0':'#c8beac'
   // Carry the tile edge down through the sloping infill below it.
   block(col,0,-.165,apron/2,width-.02,.581,apron)
   const pieces=Math.ceil(width/.69)
   for(let i=1;i<pieces;i++)block('#978e7c',(i/pieces-.5)*width,.126,apron/2,.014,.006,apron)
   for(let j=.52;j<apron;j+=.52)block('#a79989',0,.126,j,width-.04,.006,.014)
   block('#a49482',0,.064,apron,width,.137,.03)
 }
 function plant(x,z,y,h){
   block('#ae6c47',x,y+h*.17,z,h*.32,h*.34,h*.32)
   block('#d99567',x,y+h*.32,z,h*.38,h*.077,h*.38)
   for(let i=0;i<5;i++){
     const a=i*1.257,k=i%2?1:.73
     block(i%2?'#578144':'#415f3b',x+h*Math.sin(a)*.11,y+h*(.38+k*.26),z+h*Math.cos(a)*.11,h*.143,h*k*.59,h*.13,.43,0,a)
   }
 }
 const place=block
 for(const [j,x] of tables.entries()){
   const block=store.steps?(c,x,y,...args)=>place(c,x,y+store.steps[j],...args):place
   const z=seatingDepth(id),chair=seed%2?1:-1
   // Keep the plinth and any balusters inside the surveyed footprints.
   if(curb){
     block(cafe?'#c5ae99':bar?'#c5bcae':'#647642',x,-.174,z,1.68,.584,.703)
     if(!bar&&!cafe){
       for(const k of [-1,1])block(wood,x+k*.815,.469,z+.314,.052,.77,.063)
       for(const h of [.356,.724])block(wood,x,h,z+.314,1.665,.087,.063)
     }
   }
   const leg=bistro?metal:slate,top=cafe?'#f0e2d2':bar?slate:id==='nieves'?'#9a3937':timber?wood:onBeach?'#ede7d6':seed%3?'#d9bd95':'#563d31'
   block(leg,x,.154,z,.366,.054,.365)
   block(leg,x,.508,z,.072,.69,.072)
   block(leg,x,.821,z,.527,.054,.548)
   block(top,x,.865,z,.633,.054,.631)
   if(timber||bar)for(let k=-1;k<=1;k++)block(bar?'#151618':'#5a3b2b',x+.161*k,.895,z,.012,.008,.615)
   if(casino){
     // The mast goes through the centre of the table. The other end of
     // each rib meets the canvas lip without a post in the walking aisle.
     const y=2.298
     block(frame,x,1.613,z,.047,1.562,.047)
     block(white,x,y+.094,z,.114,.137,.114)
     for(const side of [-1,1]){
       block(white,x+side*.497,y-.084,z,1.018,.044,1.96,0,-side*.174)
       block('#d3cab8',x+side*.493,y-.131,z,1.024,.029,.03,0,-side*.174)
       block(cream,x+side*.98,y-.225,z,.031,.13,1.96)
       for(const end of [-1,1]){
         block('#fff5df',x+side*.493,y-.138,z+end*.976,1.011,.125,.032,0,-side*.174)
         block(frame,x+side*.337,y-.2,z+end*.335,.923,.029,.037,0,side*.116,-side*end*.785)
       }
     }
     block('#cc5741',x+.161,.942,z,.121,.092,.049)
   }else if(j%2||bistro)plant(x,z,.895+(store.steps?.[j]??0),.245)
   else{
     for(const k of [-1,1]){
       block('#f9eee1',x+k*.184,.908,z,.171,.033,.15)
       block('#b0c1bf',x+k*.138,.962,z+.18,.072,.157,.071)
     }
     block(accent,x,.984,z-.136,.126,.184,.076)
   }
   for(const k of [-1,1]){
     const centre=x+k*.568
     const turn=-k*chair*.091
     const seat=(col,u,y,v,w,t,d,a=0)=>block(col,centre+u*k,y,z+v,w,t,d,0,a*k,turn)
     seat(fabric,0,.578,0,.452,.091,.483)
     for(const q of [-1,1]){
       seat(frame,-.151,.35,q*.178,.041,.488,.041,-.122)
       seat(frame,.157,.629,q*.178,.046,1,.04,.063)
     }
     for(const y of [.887,1.059])seat(fabric,.144,y,0,.054,.132,.468,.025)
     if(!bistro)for(const q of [-1,1])seat(frame,.04,.765,q*.21,.362,.033,.043)
   }
 }
 if(id==='cafe-rebeca'&&tables.length>=2){
   // Folded canvas above the aisle. The feet stand in the end seats.
   const ends=[tables[0]-.694,tables.at(-1)+.694]
   const w=ends[1]-ends[0],x=(ends[0]+ends[1])*.5,z=seatingDepth(id)+.32
   const frame='#503d32',y=Math.min(2.69,h-.31)
   for(const u of ends){
     block(frame,u,y*.5,z,.081,y,.081)
     block(frame,u,y,z*.5,.087,.09,z)
   }
   for(const d of [z,.12])block(frame,x,y,d,w,.111,.077)
   for(let j=0;j<6;j++){
     const d=(j+.5)*z/6
     block('#e8d9bf',x,y-.068,d,w-.075,.072,z/6+.041,j%2?.28:-.28)
     block('#9a8b78',x,y-.131,d,w-.076,.028,.046)
   }
   for(let j=0;j<2;j++)plant(ends[j],z-.17,.13,.8)
 }
 if(id==='nieves'){
   // The open centre remains passable. All uprights stand within
   // the two reserved table footprints, outside the through path.
   const d=1.19,y=Math.min(2.42,h-.36),w=width-.47
   block(white,0,y+.045,d/2,w,.086,d+.11,.065)
   block('#345899',0,y-.075,d,w,.148,.065)
   block(white,0,y-.01,d+.018,w,.049,.097)
   for(const x of tables){
     const u=x+Math.sign(x)*.708
     block(white,u,y/2,d-.09,.09,y,.092)
     block(white,u,y-.072,d/2,.084,.093,d)
     plant(u,d-.143,.117,.702)
   }
 }else if(id==='bruno'||id==='desierto-de-las-palmas'||id==='el-refugio'){
   const d=Math.min(1.48,store.reach)
   if(d>.87){
     const n=Math.ceil(width/.225),w=width/n
     const y=Math.min(h-.25,2.77),slope=.22
     for(let j=0;j<n;j++){
       const x=width*((j+.5)/n-.5)
       block(j%3?'#ab583d':'#bb7354',x,y-.128,.5*d,w+.008,.075,d*1.04,slope)
       block('#d17b4c',x-w*.42,y-.084,.5*d,w*.42,.067,d*1.04,slope)
     }
     block('#6a4329',0,y-.346,d*.95,width-.1,.103,.112)
     for(const k of [-1,1])block(wood,k*(width*.5-.24),y-.484,.375,.104,.128,.932,-.71)
   }
 }else if(id==='bora-bora'||id==='pizzeria-san-luis'||id==='villalmar'){
   const w=width-.276,d=Math.min(store.reach,1.54)
   const y=height-.11
   block(white,0,y,d,w,.125,.12)
   for(let i=0,n=Math.ceil(w/.399);i<=n;i++)block(white,w*(i/n-.5),y+.08,d/2,.061,.084,d+.081)
   for(const k of [-1,1]){
     const u=k*w/2
     block(white,u,y/2,d,.102,y,.112)
     block(white,u-k*.306,y-.36,d,.894,.061,.077,0,k*.81)
     block(white,u,y+.09,d/2,.124,.152,d+.139)
     if(id==='bora-bora'){
       block(cream,u,.47,.59,.22,.93,1.19)
       block('#93c7b9',u,.82,1.23,.153,.39,.085)
     }
   }
 }else if(id==='la-manduca'||id==='saona'||id==='torreon'){
   for(const k of [-1,1])plant(k*(width/2-.254),.54,.104,.95)
 }
}
