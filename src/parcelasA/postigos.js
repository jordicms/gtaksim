// Torre Sant Vicent 38. The end of the garage roof carries the balcony.
// Only the two western leaves and the entrance are visible in 4h.
// 4ai and 4ak are the other angle, through the gap in the pines.
const white='#fbf8ee',wood='#652a26',stone='#d2bd99',iron='#4d302c'
const home={tone:white,trim:stone,plain:true,ground:[],dado:[stone,.476,'mamposteria']}
export const postigos=[
 [22348,0,'-587.5,-98.8/-589.9,-99/1','4n',{...home,storeys:[1,3.151],continuous:true,ground:[[.687,2.833,'liston',.062,2.46,wood]],
   patches:[[.68,2.867,2.481,.349,'#3d2923','galon'],[.065,.322,0,2.992,stone,'mamposteria']],
   ledges:[[.78,3.836,2.936,.199,.158,stone]]}],
 [22348,1,'-589.9,-99/-589.5,-104/1','4h',{...home,finish:'mamposteria',tone:stone}],
 [22349,0,'-586.1,-98.7/-587.5,-98.8/2','4n',{...home,storeys:[2,6.186],continuous:true,upper:[[.453,1.635,'mallorquina',.098,2.297,wood]],
   rails:[[-.319,3.546,.346,'barras',iron]],railPiers:[[-.119,.185,.347,stone],[.828,.18,.347,stone]],
   patches:[[.65,.917,.315,2.713,stone,'mamposteria']],ledges:[[.247,.354,.173,2.803,.189,stone]]}],
 [22349,8,'-572.2,-97.6/-586.1,-98.7/2','4ai',{...home,frame:'#6b5144',surround:stone,
   ground:[[.113,1.206,'carbon',.275,2.365],[.298,1.043,'portal',.17,2.342,'#83433a'],
      [.365,.249,'carbon',.428,2.267],[.612,1.757,'mallorquina',.23,2.352,wood]],
   upper:[[.113,1.163,'carbon',.935,2.111],[.644,2.198,'carbon',.917,2.106]],
   shutters:[[.113,1.206,.248,2.134,wood,.518],[.113,1.163,4.01,1.212,wood,.546],[.644,2.198,3.991,1.209,wood,.548]],
   lights:[[.267,.484,3.963,1.242,iron],[.339,.484,3.963,1.242,iron]],
   hoods:[[.303,2.194,2.591,1.176,.364]],stoops:[[.302,3.219,1.032,.201]],
   pitch:[1.743,9.606,.418,'#e8c6a9',1.45,.135],rafters:[.662,white,'#645148',.779]}],
 [22349,7,'-571.4,-108.1/-572.2,-97.6/2','4aj',home]
]
