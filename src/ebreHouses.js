import {kit,white,ivory,wood} from './hotelGardens.js'
import {brickwork} from './brickwork.js'
import {ebre} from './bancales.js'
import {twins} from './montornes.js'

const iron='#404443',slate='#67717a',glazing='#3e5b68',sand='#d4c2aa',moss='#62814c'

// A stock recessed window in local metres. The same opening can be
// glazed, partially shuttered or closed. Its frame stays put.
export function sash({b},x,z,y,w,h,blind=0,paint=iron){
 b('#b5aa99',x,z,y,w+.142,h+.132,.139)
 b(paint,x,z+.059,y,w,h,.119)
 b(glazing,x,z+.121,y,w-.126,h-.115,.035)
 b('#76939c',x-w*.273,z+.144,y,w*.256,h-.239,.016)
 b(paint,x,z+.165,y,.043,h,.045)
 b(white,x,z+.088,y-h*.5,w+.253,.078,.304)
 if(!blind)return
 b(slate,x,z+.169,y+h*.5-blind*h*.5,w,blind*h,.073)
 const n=Math.max(2,Math.round(blind*h/.109))
 for(let i=1;i<=n;i++)b('#79818a',x,z+.214,y+h*.5-blind*h*i/n,w,.021,.022)
}

function paired(view,x,z,n){
 const f=kit(view,kit(view,ebre).q(x,z,-.012)),{q,b,floor,seto}=f
 const a=n===1,shade=a?'#c5bbaa':'#d4c7b5',paint=a?iron:'#59534b'
 // Identical 8 m plans, recessed by 1.14 m behind the smaller bay.
 b(shade,-.093,-4.389,6.491,8.337,.218,9.636)
 b(white,-.093,-4.419,6.616,8.355,.075,9.656)
 b('#71777b',-.093,-4.399,6.671,8.141,.053,9.447)
 b(white,-.097,-4.346,6.756,8.27,.157,.16)
 for(const i of [-1,1]){
   b(white,-.093+i*4.056,-4.385,6.782,.137,.263,9.654)
   b(white,-.093,-4.385+i*4.736,6.782,8.2,.263,.171)
 }
 b(shade,-.793,-.471,3.271,6.689,.184,2.489)
 b(white,-.793,.767,3.308,6.731,.218,.147)
 b(white,-.794,-1.043,3.412,6.674,.071,3.657)
 b(paint,-2.962,.481,1.614,.114,3.215,.107)
 b('#deceaf',-3.464,-.163,3.211,.154,6.45,2.24)
 b(white,-1.463,.68,3.916,3.217,.891,.194)
 b('#9ab7bd',-1.42,.746,4.089,3.186,.565,.064)
 b(iron,-1.42,.781,4.388,3.238,.057,.091)
 for(let i=-1;i<=1;i++)b(iron,-1.42+i*1.596,.781,4.067,.049,.688,.046)
 sash(f,2.147,.071,1.493,2.526,1.694,a?.26:.79)
 sash(f,2.147,.071,4.925,2.343,1.414,a?.86:.33)
 sash(f,-1.392,-1.071,4.788,2.391,2.274,a?.61:.113)
 b(paint,-1.11,.105,1.246,1.271,2.486,.093)
 for(let i=0;i<15;i++)b(a?wood:slate,-1.11,.168,.104+i*.155,1.156,.136,.054)
 b('#c8c0ab',-.7,.227,1.262,.042,.844,.062)
 for(const k of [-1,1]){
   const side=kit(view,q(k>0?3.924:-4.029,-4.357,k*Math.PI/2))
   for(let j=0;j<2;j++)for(const u of [-2.204,1.521])
     sash(side,u,0,1.563+j*3.179,1.437,1.548,j===1&&k>0?.51:.14)
 }
 const back=kit(view,q(-.09,-12.582,Math.PI))
 for(const u of [-1.958,1.774])sash(back,u,.039,1.26,3.297,2.188)
 floor('#cec4b4',-.72,3.271,3.596,5.92,.024)
 for(let j=0;j<5;j++)floor('#eee5d9',-.72,1.539+j*.867,2.503,.797,.034)
 for(let i=0;i<4;i++)seto(a?moss:'#7c8e50',2.509+i*.35,1.33,.576,.632,.918,.773,i*.844)
}

function brickHome(view,brick,tiles){
 const f=kit(view,ebre),{q,b,sign,floor}=f
 const lay=brick.at(f)
 // The hipped roofs also cover the pedestrian gate and the lower
 // garage. A deep lintel shades the brick piers on either side.
 for(const x of [35.876,39.119,40.695])lay(x,-4.882,1.143,.311,2.449,.516)
 b('#4f4038',38.292,-4.941,1.043,4.81,2.133,.096)
 for(let i=0;i<32;i++)b('#3a3530',35.893+i*.155,-4.846,1.084,.034,2.047,.082)
 for(const x of [36.72,38.302])for(const k of [-1,1])
   b('#775a43',x,-4.789,1.081,2.409,.049,.055,0,0,k*.904)
 for(const x of [37.487,39.862])b(iron,x,-4.779,1.048,.058,2.069,.048)
 b(ivory,38.308,-4.914,2.342,5.914,.197,2.021)
 const roof=q(38.308,-4.914)
 tiles.hip(roof,6.128,2.227,2.448,.544)
 sign('9',35.872,-4.591,1.63,.213,.186,ivory,iron)
 floor('#c4b099',36.12,-7.484,4.26,5.034,.036)
 // Keep courses continuous across the separate volumes of number 9.
 lay(34.643,-10.028,1.693,6.952,3.452,.402)
 lay(37.006,-16.409,4.945,6.68,3.093,.397)
 lay(42.093,-20.061,4.891,4.034,3.156,.338)
 for(const x of [34.902,37.994,40.92]){
   const z=x>40?-19.88:-16.188
   sash(f,x,z,4.899,1.008,1.548,x>40?.63:.26,wood)
   for(let i=-2;i<=2;i++)b(iron,x+i*.191,z+.282,4.848,.021,1.667,.025)
 }
 for(const i of [-1,1]){
   const side=kit(view,q(i>0?44.287:31.398,-24.11,i*Math.PI/2))
   for(let j=0;j<2;j++)for(const x of [-1.982,1.996])sash(side,x,.032,1.32+j*3.443,1.163,1.586,.167,wood)
 }
 b(white,34.503,-9.821,1.264,3.616,2.519,.171)
 for(let j=0;j<16;j++)b('#dbd8cf',34.503,-9.727,.141+j*.15,3.52,.027,.039)
 sash(f,32.142,-9.804,1.612,.923,1.38,.49,wood)
 b(ivory,34.81,-13.271,3.456,7.652,.266,7.113)
 b(ivory,37.993,-22.576,6.382,13.447,.214,13.033)
 tiles.hip(q(34.78,-13.21),7.89,7.28,3.61,1.194)
 tiles.hip(q(38.007,-22.608),13.58,13.16,6.64,2.133)
 lay(34.561,-24.823,7.779,.586,1.987,.613)
 b(iron,34.571,-24.82,8.655,.639,.377,.642)
 b('#b35c34',34.571,-24.82,8.883,.864,.124,.926)
}

function terraces(view){
 const f=kit(view,ebre),{b,q,floor}=f
 // White villa on 7 with its narrow stairwell. The large flat
 // deck, the raised skylight and a small rear shed are distinct.
 b(white,19.884,-25.893,6.529,10.691,.264,15.129)
 b('#e3dfd4',19.871,-25.676,6.694,10.377,.08,14.894)
 for(const x of [16.978,23.499]){
   for(const h of [1.579,4.866])sash(f,x,-18.241,h,2.448,1.872,h<2?.089:.36)
 }
 for(const k of [-1,1]){
   const side=kit(view,q(k>0?25.078:14.528,-25.7,k*Math.PI/2))
   for(const x of [-4.26,0,4.26])for(const h of [1.43,4.728])sash(side,x,.026,h,2.08,1.714,h<3?.21:.73)
 }
 b('#8fa4a1',20.791,-19.777,7.89,2.197,1.721,.126)
 b(white,20.744,-23.37,9.534,2.711,.166,7.448)
 b('#806347',20.719,-16.241,1.36,1.494,2.759,.119)
 b(white,20.728,-16.291,2.891,2.25,.214,.979)
 floor('#d2c7af',20.04,-10.673,2.828,11.948,.03)
 for(let i=0;i<3;i++)b(wood,15.241+i*1.492,-37.532,1.361,.116,2.64,.114)
 for(let j=0;j<10;j++)b(wood,16.75,-37.61-j*.36,2.68,3.34,.103,.188)
 // The street-facing parts of 5 use the common shop atlas. Complete
 // the less visible returns with the same window and roof profiles.
 floor('#dfd4be',-.012,-9.356,6.817,8.912,.029)
 for(const [x,z] of [[-8.67,-11.317],[4.897,-10.756]])sash(f,x,z,4.895,2.166,1.651,.27)
 const east=kit(view,q(7.319,-19.413,Math.PI/2))
 for(const x of [-4.959,-1.821,1.101,4.386])sash(east,x,.017,1.371,1.871,1.986,.28)
 // The opposite return steps in twice. Fit each recess to the face
 // that actually supports it, including the rear ground-floor bays.
 for(const [x,z] of [[-13.29,-18.18],[-9.249,-21.82],[-10.167,-25.58]])
   sash(kit(view,q(x,z,-Math.PI/2)),0,.038,1.371,1.871,1.986,.28)
 for(const [x,z] of [[-8.33,-27.681],[-4.893,-27.593],[-.32,-25.997],[4.824,-28.23]])
   sash(kit(view,q(x,z,Math.PI)),0,0,1.192,2.878,2.286,.18)
 for(const x of [-6.92,2.857])for(let i=0;i<4;i++)for(let j=0;j<2;j++){
   const u=x+i*1.091,z=-21.85+j*2
   b('#b3b0a7',u,z,6.814,1.091,.109,1.998,0,.159)
   b('#263d56',u,z,6.886,1.029,.073,1.941,0,.159)
 }
}

export function ebreHouses(view,tiles){
 const brick=brickwork(view,ebre,'#ac6742')
 for(const [x,z,n] of twins)paired(view,x,z,n)
 terraces(view)
 brickHome(view,brick,tiles)
 brick.finish()
}
