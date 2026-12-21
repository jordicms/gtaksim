import {blank,pane} from '../parcelasB3/casas.js'
import {house} from './casas.js'
import {frame,post} from './marquesinas.js'

const white='#fbfaf6',grey='#89837e',silt='#bcb1a3',steel='#45454b',glass='#b2c9d2'
const E=[-605.8,162.3],F=[-586.6,164.9],G=[-564,163.8]
const inner={continuation:true},above={...blank(white),partyTop:3.157}
const light=(x,w,y=.107,h=2.587)=>pane(x,w,'carbon',y,h,glass)
const entry=(x,w)=>pane(x,w,'portal',.153,2.294,'#8e8477')
const backGlass={...blank(white),trim:steel,ground:[light(.541,2.559)],upper:[light(.541,2.561,.867,2.672)]}
function gallery(width,slots,widths,c){
 const windows=slots.map((x,j)=>light(x,widths[j]))
 return {...blank(white),trim:steel,ground:windows,upper:windows.map(([x,w])=>light(x,w,.827,2.663)),
   patches:[[.5,width,2.558,1.397,c]]}
}

// Heights refer to the open spaces below a roof. A BU containing
// a garden awning is not a second dwelling or an enclosed ground floor.
function parking(w,d,h,extension=0){
 const frameH=h-.154
 return frame({
   feet:[post(.112,.109-extension,.081,frameH,steel),post(w-.122,.102-extension,.093,frameH,steel),
     [0,w,d-.166,d,h-.154,white]],
   plates:[[0,w,-extension,d,frameH,h,white]],
   panes:[[.065,-.013-extension,w-.123,-.013-extension,frameH,frameH+.044,steel,null,true]]
 })
}

// F5702 / F5703. An open, double-height terrace in two bays turns
// back under the taller rear wing. F5704 has the same two steps in BU,
// but its doors and the exact positions of its legs are estimates.
function terrace(w,v,d,b,z,h,first=false,shade=false){
 const y=h-.296,leg=(x,d)=>post(x,d,.102,y,steel)
 const feet=[leg(.078,d-.067),leg(z+.064,d-.066),leg(z+.071,b-.083)]
 const plates=[[0,w,.158,d,y,h,white],[z,v,d,b,y,h,white]]
 if(first){
   feet.push(leg(.092,2.993))
 }else{
   plates.push([w,v,3.799,d,y,h,white,[0,3]])
 }
 const panes=[]
 for(const [x,a,k] of [[.008,.224,d],[z,d,b]]){
   panes.push([x,a,x,k,y,y+.123,steel])
   if(shade)panes.push([x+.081,a+.026,x+.081,k-.051,.203,y,'#807c73','persiana'])
 }
 // The return of the street screen uses a single collision strip.
 // Its white masonry and the embrasure are drawn by the main BU.
 return frame({feet,plates,panes,barriers:[[0,w,0,.219]]})
}

// The slope stops before the right-hand corner on each elevation.
// The position of the tall black slit is measured from that corner.
// Only the short window in the upper wall is visible in F5704.
const gable=(projection,rise,slope,opening,vent,recess,split=false,solar=false)=>({
 rake:{projection,rise,slope,opening,vent,recess,split,solar,tone:white}
})
const slopingE=gable(3.274,1.414,.846,[-1.661,-.209,.117,5.463],[1.628,1.847,1.802,2.291],.891,true)
const slopingF=gable(3.199,1.283,.839,[-2.461,-1.052,.496,3.175],[3.849,1.031,4.307,4.967],.297,false,true)
const slopingG=gable(3.599,1.263,.822,[0,0,0,0],[3.522,1.123,4.266,4.953],.283,false,true)
export const patiosPaseo=[
 [20419,2,'-611,166.1/-608.1,166.7/1','42bb',house([4,0,-609.4,173.4],white,[1,2.622],E,parking(2.943,6.818,2.622,4.725))],
 [20420,7,'-605.8,162.3/-600.6,163.3/2','42bi',house([9,1,-603,175.7,4,-608.1,166.7],white,[2,6.043],E,slopingE)],
 [20420,0,'-602.4,172.3/-603,175.7/2','F5702',backGlass],
 [20420,3,'-609.4,173.4/-608.1,166.7/2','42bb',{...blank(grey),partyTop:2.622,upper:[light(.274,.493,1.012,1.901)]}],
 [20420,4,'-608.1,166.7/-607.3,162.7/2','42bb',{...blank(grey),ground:[light(.292,.921,.432,2.164)],upper:[light(.284,.94,.845,2.048)]}],
 [20420,5,'-607.3,162.7/-606,162.9/2','42bi',{...blank(grey),ground:[entry(.51,.884)]}],
 [20420,8,'-600.6,163.3/-602.4,172.3/2','F5702',gallery(8.846,[.37,.694,.89],[2.569,2.176,1.213],silt)],
 [20421,0,'-600.6,163.3/-597.4,164/1','F5702',house([6,3,-600.2,169.4],white,[1,6.043],E,terrace(3.276,3.151,5.934,9.149,1.559,6.043,true))],
 [20422,2,'-592.9,170.1/-588.3,170.3/1','42br',house([4,0,-588.6,176.9],white,[1,2.627],F,parking(4.605,6.601,2.627,8.35))],
 [20423,8,'-586.6,164.9/-581.1,165.1/2','42br',house([11,0,-581.4,174.5,4,-588.3,170.3],white,[2,6.069],F,slopingF)],
 [20423,0,'-581.4,174.5/-581.6,178/2','F5703',backGlass],
 [20423,3,'-588.6,176.9/-588.3,170.3/2','42br',{...blank(white),partyTop:2.627}],
 [20423,5,'-588.3,169.3/-586.8,169.4/2','42br',above],
 [20423,6,'-586.8,169.4/-586.6,166/2','42br',above],
 [20423,9,'-581.1,165.1/-581.2,168.8/2','F5703',inner],
 [20423,10,'-581.2,168.8/-581.4,174.5/2','F5703',gallery(5.447,[.329,.759],[1.723,1.335],grey)],
 [20424,2,'-588.3,169.3/-588.1,165.9/1','42br',house([4,0,-586.6,166],white,[1,3.157],F,{ground:[entry(.28,1.106)]})],
 [20424,0,'-586.6,166/-586.8,169.4/1','42br',inner],
 [20424,1,'-586.8,169.4/-588.3,169.3/1','42br',inner],
 [20425,0,'-579.9,165.1/-577.9,165.2/1','F5703',house([8,4,-580.1,174.6],white,[1,6.069],F,terrace(2.003,3.075,6.381,9.453,1.744,6.069,false,true))],
 [20426,0,'-579.9,165.1/-580.1,168.9/2','F5703',house([4,2,-581.2,168.8],white,[2,6.069],F,gallery(3.587,[.56],[2.412],grey))],
 [20426,1,'-580.1,168.9/-581.2,168.8/2','F5703',{...blank(white)}],
 [20426,2,'-581.2,168.8/-581.1,165.1/2','F5703',inner],
 [20426,3,'-581.1,165.1/-579.9,165.1/2','F5703',inner],
 [20427,2,'-571.1,169.3/-565.7,169.5/1','F5704',house([4,0,-565.9,176.1],white,[1,2.682],G,parking(5.244,6.593,2.682))],
 [20428,10,'-564,163.8/-558.6,163.9/2','F5704',house([14,0,-558.9,173.3,5,-565.7,167.7],white,[2,6.101],G,slopingG)],
 [20428,0,'-558.9,173.3/-559,176.8/2','F5704',backGlass],
 [20428,3,'-565.9,176.1/-565.7,169.5/2','F5704',{...blank(white),partyTop:2.682}],
 [20428,5,'-565.7,167.7/-564.2,167.8/2','F5704',above],
 [20428,6,'-564.2,167.8/-564.1,165.4/2','F5704',above],
 [20428,11,'-558.6,163.9/-558.8,167.7/2','F5704',inner],
 [20428,12,'-558.8,167.7/-558.8,170.1/2','F5704',gallery(2.252,[.534],[1.699],grey)],
 [20428,13,'-558.8,170.1/-558.9,173.3/2','F5704',gallery(3.065,[.508],[2.317],grey)],
 [20429,0,'-557.5,164/-555,164/1','F5704',house([9,3,-557.4,170.1,6,-558.8,170.1],white,[1,6.101],G,terrace(2.493,3.857,6.166,9.331,2.453,6.101))],
 [20430,2,'-565.7,167.7/-565.6,165.3/1','F5704',house([5,4,-565.3,165.3],white,[1,3.157],G,{ground:[entry(.35,1.048)]})],
 [20430,0,'-564.1,165.4/-564.2,167.8/1','F5704',inner],
 [20430,1,'-564.2,167.8/-565.7,167.7/1','F5704',inner],
 [20431,0,'-557.5,164/-557.6,167.7/2','F5704',house([4,2,-558.8,167.7],white,[2,6.101],G,gallery(3.481,[.557],[2.133],grey))],
 [20431,1,'-557.6,167.7/-558.8,167.7/2','F5704',{...blank(white)}],
 [20431,2,'-558.8,167.7/-558.6,163.9/2','F5704',inner],
 [20431,3,'-558.6,163.9/-557.5,164/2','F5704',inner]
]
