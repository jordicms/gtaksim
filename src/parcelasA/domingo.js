// Casa Domingo, as recorded on El Pouet in May 2019. This is the
// physical sign of a closed frontage, not an additional destination.
const white='#fbfaf3',red='#b86959',wood='#925336',stone='#c3a188'
const base={plain:true,ground:[],tone:white,trim:white,roofTone:'#d0bfae'}
const stucco={...base,dado:[red,.862]}
const half={...base,tone:'#ece1cd'}
const glass=(t,w)=>[t,w,'vidrio',.325,2.77]
const look={...half,ground:[glass(.507,2.244)],surround:white,
  ledges:[[.507,2.471,2.793,.126,.184],[.212,.063,-.543,3.54,3.144,white,3.077],
  [.754,.067,-.437,3.493,3.144,white,3.077]],
  valance:[.504,12.869,2.974,3.836,.303,64,white,'#f8f2e7']}
const right={...half,finish:'ladrillo',tone:'#dac6a8'}
const dining={
 ring:[[-77.135,-14.964],[-92.539,-16.179],[-92,-21.9],[-76.7,-21.2]],
 faces:{0:look,1:half,2:half,3:right}
}
export const domingo=[
 [403,0,'-103.2,-13.4/-103.9,-13.4/1','7bn',{...stucco,whole:[6,2,-108.8,-13.9,5,-102.9,-17.6],rest:base}],
 [403,1,'-103.9,-13.4/-108.8,-13.9/1','7bn',{...stucco,ground:[[.515,3.377,'persiana',.018,2.468,'#a4a7a4']],
   surround:white,ledges:[[.502,5.037,2.61,.198,.365,white],[.5,4.994,2.753,.059,.387,red]],
   rods:[[.5,4.805,3.502,1.215,.041,white,.164,[.49]]]}],
 [403,2,'-108.8,-13.9/-108.1,-22.7/1','7bn',stucco],
 [404,0,'-77.4,-11.4/-82.5,-11.6/1','7cg',{...base,whole:[7,3,-91.8,-12.7,6,-76.7,-21.2],envelope:dining}],
 [405,0,'-92.8,-12.7/-103.2,-13.4/2','7ch',{...stucco,whole:[5,3,-102.5,-22.4],rest:base,
   ground:[[.712,1.132,'reja',.799,1.996,white,white]],
   paves:[[.54,1.393,2.475,.569]],patches:[[.16,.262,2.172,.237,'#dadcd7','rejilla']],
   ashlar:[[.978,.384,.843,5.619,.075,0,stone]],skirt:[4.673,1.227,.512,.163,.321],
   blade:[.895,3.29,.87,.622,['#273965','#8f3543'],[['CASA',.339,.137],['DOMINGO',.118,.137]],'#f9e4c3']}],
 [405,1,'-103.2,-13.4/-102.9,-17.6/2','7bn',{...base,upper:[[.32,1.23,'nogal'],[.723,1.178,'nogal']],
   shutters:[[.502,2.133,3.988,1.641,wood,.386]],ledges:[[.5,4.472,6.392,.119,.413,white]]}],
 [405,3,'-102.5,-22.4/-92,-21.9/2','7bl',{...base,skirt:[4.585,1.227,.308,.162,.196]}],
 [405,4,'-92,-21.9/-92.8,-12.7/2','7cj',{...base,upper:[[.738,1.531,'vidrio',.672,2.299,white]],
   shutters:[[.738,1.531,3.908,1.638,wood,.343]],rods:[[.738,1.608,3.951,1.571,.167,white,.163]],
   ledges:[[.5,9.599,6.371,.17,.433,white]]}]
]
