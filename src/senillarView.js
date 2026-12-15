import {courtFrame,courtStone,stairFlights} from './arcadeView.js'
import {kit} from './hotelGardens.js'
import {offset} from './ratlla.js'
import {tube,ball} from './art.js'

const white='#fbfaf4',ivory='#f2e9d7',ink='#333c40',steel='#727677'
const leaf='#527638',fern='#82a745',sea='#2f8087',honey='#d6ac6a'

// The fronts at the ends of the two apartment blocks have recessed
// central windows and pairs of clipped, sometimes glazed balconies.
function twins(view,sites){
 const {torreSur,torreNorte}=sites
 for(const [p,x,w,seed] of [[torreSur,-2.052,12.486,4],[torreNorte,0,13.512,8]]){
   const {b}=kit(view,p),length=(w-2.856)/2
   const frame='#77776f',stucco='#eee0c7'
   for(let j=0;j<8;j++){
     const y=3.246+j*3.13
     b(stucco,x,.092,y+1.529,w,3.126,.276)
     b(white,x,.145,y,w+.059,.155,.405)
     b(frame,x,.249,y+1.77,1.22,1.446,.134)
     b('#40545c',x,.336,y+1.77,1.086,1.296,.057)
     b(white,x,.38,y+1.773,.054,1.313,.089)
     for(const side of [-1,1]){
       const t=x+side*(1.428+length/2),q=(j*7+seed+side*2)%9
       b('#54483a',t,.276,y+1.217,length*.748,2.38,.139)
       b('#384d56',t,.387,y+1.216,length*.706,2.26,.072)
       for(let n=-1;n<=1;n++)b(white,t+n*length*.176,.468,y+1.215,.056,2.327,.095)
       if(q===0||q===4||q===6)b('#d7cdb5',t,.585,y+1.913,length*.722,1.106,.094)
       b(white,t,.556,y,length+.072,.235,1.278)
       b(white,t-side*.177,1.314,y,length-.294,.235,.424)
       b(white,t-side*.193,1.481,y+.51,length-.355,.92,.123)
       b(white,t+side*(length*.5-.164),1.308,y+.512,.54,.923,.132,side*.742)
       b(white,t+side*(length*.5-.018),.593,y+.512,.129,.914,1.066)
       b(white,t-side*(length*.5-.072),.896,y+.51,.156,.919,1.254)
       b(steel,t-side*.18,1.495,y+1.068,length-.358,.053,.054)
       for(let i=0;i<4;i++)b(steel,t+length*(i/3-.5)*.88-side*.166,1.488,y+.974,.027,.194,.038)
       if(q===3||q===7||q===8||j===1&&side===1){
         b(q%2?'#566c74':'#829090',t-side*.176,1.388,y+2.013,length-.397,2.02,.079)
         b('#d5dad3',t-side*.175,1.454,y+2.786,length-.391,.058,.081)
         for(let n=0;n<6;n++)b('#d5dad3',t-side*.177+(length-.432)*(n/5-.5),1.456,y+1.998,.054,2.06,.053)
       }
       if(j===7)b(white,t,.71,y+3.031,length+.147,.231,1.875)
     }
   }
 }
}

export function senillarView(view,sites){
 twins(view,sites)
 const c=view.plan.surf
 const frame=courtFrame(view,c)
 const {b,add,sign}=frame,{origin:o,floor:y,deck,landing,depth,hi}=c
 const {edge,front}=landing
 const bush=(color,x,z,v,w,h,l)=>add(o,ball,color,x,z,v,w,h,l)
 const pole=(color,x,z,v,r,h)=>add(o,tube,color,x,z,v,r,h,r)
 courtStone(frame)
 stairFlights(frame)

 // The landing joins both flights. The trim below the slab covers the
 // retaining wall where the stair garden and the surf court meet.
 const span=hi-edge
 b(white,-(depth+front)/2,(edge+hi)/2,(y+deck)/2,depth-front,deck-y,span)
 b('#d5b79a',-(depth+front)/2,(edge+hi)/2,deck-.033,depth-front,.067,span)
 for(let j=1;j<=6;j++)b('#ebd2b3',-front-.82*j,(edge+hi)/2,deck,.025,.012,span)
 b(white,-depth/2,edge,(y+deck)/2,depth,deck-y,.27)
 b(white,-(depth+front)/2,hi,deck-.305,depth-front,.83,.31)
 for(const u of [edge,hi]){
   for(let n=0;n<6;n++)pole(ink,-front-n*1.196,u,deck+.467,.028,.954)
   for(const v of [.245,.507,.925])b(ink,-(front+depth)/2,u,deck+v,depth-front,.059,.046)
 }
 b(ivory,-depth-.067,(hi+edge)*.5,deck-.694,.19,1.67,span)
 for(const u of [edge+1.235,hi-1.235]){
   b(white,-depth+.087,u,deck+.478,.333,1.013,2.573)
   for(let j=-1;j<2;j++)bush(j?fern:leaf,-depth+.065,u+j*.746,deck+1.164,.345,.391,.471)
 }
 // White rendered planters follow the treads. The two flights have
 // separate handrails and remain accessible at the top and the bottom.
 for(const [u,w] of [[11.606,.565],[16.378,1.492],[21.183,.611]]){
   for(let i=0;i<11;i++){
     const x=-(i+.5)*front/11,h=.427+Math.min(deck,(i+1)*.243)
     b(white,x,u,(h+y)/2,front/11+.012,h-y,w)
     b(white,x,u,h,front/11+.021,.105,w+.083)
     const a=i%3===0?fern:leaf
     bush(a,x,u,h+.15,.245,.224,w*.355)
     if(w>1){
       bush(i%4?a:fern,x+.064,u-.429,h+.193,.224,.197,.256)
       bush(i%3?fern:leaf,x,u+.416,h+.147,.261,.19,.272)
     }
   }
 }
 for(const u of [11.605,21.178]){
   pole(ink,-.262,u,1.09,.042,1.05)
   bush(white,-.262,u,1.625,.205,.211,.205)
 }
 // Close the end of the landing while leaving the common balcony in view.
 for(let i=0;i<=7;i++)pole(steel,-depth+.199,edge+i*span/7,deck+.489,.032,.981)
 for(const h of [.223,.452,.96])b(steel,-depth+.199,(hi+edge)/2,deck+h,.055,.064,span)

 // Continuous fascia over both businesses. The turf is below the pavement.
 b(white,-depth+.289,-.461,deck-.105,1.491,.354,23.57)
 b(white,-depth+.914,-.461,deck+.123,.319,.561,23.57)
 for(let j=0;j<=16;j++)pole(steel,-depth+.856,-12.1+1.452*j,deck+.624,.026,.598)
 for(const h of [.43,.64,.936])b(steel,-depth+.864,-.433,deck+h,.058,.039,23.435)
 b('#62864c',-6.554,5.818,y+.009,8.739,.025,5.182)
 for(let j=-2;j<=2;j++)b('#6d934f',-6.587,5.819+j*1.031,y+.031,8.707,.013,.434)
 for(let j=0;j<5;j++){
   const u=9.036+.391*j,v=1.207
   bush([sea,'#ea8552',white,'#4ba2b0',honey][j],-9.16,u,y+v,.111,1.148,.215)
   b(white,-9.047,u,y+1.358,.018,.156,.318)
   b(ink,-9.052,u,y+.778,.017,.682,.244)
 }
 b(white,-depth+1.147,5.793,deck+.032,.209,.714,6.809)
 sign('maui    SUP & SURF',offset(o,-depth+1.274,5.793),deck+.052,6.657,.583,white,sea)
 // Canvas canopy and narrow restaurant entrance at the northern end.
 b('#383330',-depth+1.136,-6.094,deck+.039,.226,.721,6.212)
 sign('PIZZERÍA   L’ETRUSQUINO',offset(o,-depth+1.264,-6.094),deck+.07,5.973,.564,'#39302d',white)
 for(let j=0;j<6;j++){
   const u=-11.079+1.983*j
   b(j%2?white:'#eeeade',-5.676,u,y+2.787,9.97,.108,2.013,0,0,-.055)
   b(ivory,-.69,u,y+2.445,.061,.2,1.982)
   b('#b5aa94',-5.685,u-.99,y+2.827,9.957,.056,.073,0,0,-.055)
   if(!(j%2))for(const x of [-4.6,-7.711]){
     pole(ink,x,u,y+2.47,.016,.411)
     bush('#ffe4a8',x,u,y+2.237,.254,.161,.255)
   }
 }
 b(white,-.627,-6.107,y+2.447,.122,.129,11.91)
 for(const u of [-12.024,-8.92,-3.242,-.594])b(white,-.618,u,y+1.207,.13,2.417,.123)
 for(const u of [-.039,1.863]){
   b(white,-1.339,u,y+.79,1.765,1.615,.799)
   for(let j=0;j<7;j++){
     const a=j*2.39
     add(o,ball,j%3?fern:leaf,-1.326+Math.cos(a)*.453,u+Math.sin(a)*.31,y+1.898,
       .108,.56,.105,a,Math.sin(a)*.716,Math.cos(a)*.654)
   }
 }
}
