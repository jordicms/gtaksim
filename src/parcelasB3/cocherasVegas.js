import {blank,outline,pane} from './casas.js'

// The little gable is on the pool side. The three OTHER long
// outlines are cantilever carports, not single-storey houses.
// Keep a single file of piers back from the circulation aisle.
const plaster='#ead9ad',metal='#727373',zinc='#a5a295'
const canopy=(whole,points,n,stem,tilt,align)=>({whole,domestic:true,ground:[],plain:true,align,
 shelter:{points,n,top:2.471,stem,tilt,metal,colour:zinc}})
const east=[-256.6,-230.3],centre=[-249.7,-202.5]
const cabin=outline([6,0,-257.8,-232,2,-255.5,-214.8,4,-254.4,-211.6,5,-260.3,-212.4],plaster,east,[1,2.673])
// CP 1157, behind the pool. Finish the back of the towers already
// present in A. Keep the 6ah galleries and all the southern faces.
const peach='#edba94',white='#fbfaf4',align=[-219.5,-181.1],cream='#f7f0e2'
const base={...blank(peach),roofTone:'#c8855b',align}
const stair=whole=>({...outline(whole,white,align),roofTone:'#c8855b'})
function stripe(w,n=0){
 return {...base,patches:Array.from({length:10},(_,i)=>[.5,w,(i+1)*34.5/11+.962,1.606,white]),
   upper:Array.from({length:n},(_,i)=>pane((i+.5)/n,Math.min(w/n*.57,1.828),'media',1.056,2.381,white))}
}
export const cocherasVegas=[
 [446,0,'-264.9,-212.6/-270.5,-213.3/1','34dy',canopy([5,0,-264.9,-212.6,1,-270.5,-213.3,3,-267.9,-233.6,4,-262.3,-233.3],[3,4,0,1],4,.135,.282,east)],
 [459,0,'-257.8,-232/-253.4,-231.5/1','34dx',{...cabin,pitch:[.875,19.812,.495,'#debea3',.154,.154],patches:[[.519,.839,2.367,.207,'#81765c','persiana']]}],
 [459,1,'-253.4,-231.5/-255.5,-214.8/1','34dw',{...blank(plaster),ground:[pane(.172,1.189,'persiana',1.62,2.223,cream),pane(.891,1.071,'cerrada',.098,2.208,cream)]}],
 [459,5,'-260.3,-212.4/-257.8,-232/1','34ea',{...blank(plaster),ground:[pane(.43,1.23,'persiana',1.302,2.164,cream)]}],
 [460,0,'-251.4,-201.9/-269.9,-203.1/1','34du',canopy([7,1,-269.9,-203.1,2,-269.6,-208.5,3,-168.6,-202.5,4,-169,-197.1],[2,1,4,3],21,.845,-.244,centre)],
 [461,0,'-169.3,-197.2/-169.6,-192.2/1','34dw',canopy([4,2,-250.6,-196.9,3,-250.3,-201.9],[3,2,1,0],16,.135,.233,centre)],
 [462,0,'-204.3,-186.6/-207.2,-187.3/1','34dz',outline([4,2,-207,-188.4,3,-204,-188.2],cream,align,[1,3.124])],
 [463,2,'-204.3,-186.6/-204,-188.2/11','34dz',stripe(1.626)],
 [463,3,'-204,-188.2/-193,-185.9/11','34dz',stripe(11.226,4)],
 [464,0,'-205.2,-182.5/-208.3,-183.2/12','34dz',stair([8,4,-210.2,-187.9,7,-205.1,-182.9])],
 [464,4,'-210.2,-187.9/-207.2,-187.3/12','34dz',{...blank(white),upper:[pane(.48,.932,'galeria',.394,1.244)]}],
 [464,5,'-207.2,-187.3/-204.3,-186.6/12','34dz',{...blank(white),upper:[pane(.526,.914,'galeria',.39,1.226)]}],
 [467,0,'-205.2,-182.5/-205.2,-182.3/11','34dz',{...outline([15,3,-208.3,-181.9,5,-227.4,-188.7,8,-227.7,-190.7,10,-218.9,-189.7,14,-208.3,-183.2],peach,align,undefined,base),roofTone:'#c8855b'}],
 [467,6,'-230.3,-189.4/-230,-190.5/11','34dz',stripe(1.14)],
 [467,7,'-230,-190.5/-227.7,-190.7/11','34dz',stripe(2.31)],
 [467,8,'-227.7,-190.7/-219,-188.9/11','34dz',stripe(8.884,3)],
 [467,9,'-219,-188.9/-218.9,-189.7/11','34dz',stripe(.801)],
 [467,10,'-218.9,-189.7/-210.2,-187.9/11','34dz',stripe(8.881,3)],
 [468,0,'-227.9,-186/-230.9,-186.6/12','34dz',stair([7,3,-233.4,-188.6,6,-227.4,-188.7])],
 [468,3,'-233.4,-188.6/-233.1,-190/12','34dz',{...blank(white),upper:[pane(.493,.774,'galeria',.445,1.226)]}],
 [468,4,'-233.1,-190/-230.3,-189.4/12','34dz',{...blank(white),upper:[pane(.549,.997,'galeria',.389,1.224)]}],
 [472,1,'-241.1,-182.1/-239.2,-191.2/11','34dz',stripe(9.298,1)],
 [472,2,'-239.2,-191.2/-233.1,-190/11','34du',stripe(6.213,2)],
 [472,3,'-233.1,-190/-233.4,-188.6/11','34dz',stripe(1.429)]
]
