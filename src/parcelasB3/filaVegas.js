import {vegasProfiles} from '../parcelasA/vegas.js'
import {blank,outline,pane,canopy} from './casas.js'

// The nine strips are survey components, not nine numbered doors.
// Group the adjacent strips by the windows, doors and lamps in
// F1097. 34es supersedes 34er where the terrace has been enclosed.
const white='#fbfaf3',iron='#363635',grey='#aeafab',shutter='#e5e6e2'
const row=[-337.6,-221.4],centre=[-346.8,-204.1]
const front={...blank(white),roofTone:'#c89b72',trim:white}
const home=p=>({...outline(p,white,row,[2,6.237],front),roofTone:'#c89b72'})
const bars=(t,w=1.328)=>pane(t,w,'vidrio',.952,2.184,'#ccd5d9',white)
const door=t=>pane(t,.907,'carbon',.066,2.33,white,iron)
const over=(t,w=1.82)=>canopy(t,w,.487,5.668,'#e1ba95')
const light=t=>[[t,.196,2.623,.153,.279,iron],[t,.164,2.542,.077,.247,'#eee9d9']]
const blind=(t,w=1.194)=>pane(t,w,'persiana',.874,2.198,shutter)
const inset=(t,w,d,window,base=.814)=>({t,w,d,wall:base,guard:.988,kind:'barras',rail:white,soffit:.186,relative:true,
 inside:'#dfd9cf',lining:'#eae4dd',slots:[window]})
const bay=(t,blind)=>inset(t,2.099,1.683,[.518,1.474,.921,1.351,blind],.768)
const back=(whole,t,shade)=>({...whole?home(whole):front,ground:[bars(t,1.688)],
   loggias:[inset(.504,3.019,1.772,[t,1.612,.831,1.435,shade],.739)]})
const end={...front,cap:['ático',0,.379,white]}
const core=whole=>outline(whole,white,centre)
const common=k=>({...vegasProfiles[k],align:centre})
export const filaVegas=[
 // From Escoin towards Àfrica along the street.
 [145,0,'-313.2,-218.9/-316.7,-219.3/2','34em',home([4,2,-316,-226.3,3,-312.5,-225.9])],
 [145,2,'-316,-226.3/-312.5,-225.9/2','34em',{...front,ground:[bars(.364)],upper:[pane(.561,1.292,'vidrio',.945,2.244)],cap:end.cap,ledges:light(.767)}],
 [145,3,'-312.5,-225.9/-313.2,-218.9/2','34em',{...end,upper:[pane(.674,1.832,'vidrio',.154,2.303)],rails:[[.678,1.901,.211,'barras',iron]]}],
 [146,0,'-316.7,-219.3/-320.2,-219.6/2','34em',home([4,2,-319.5,-226.6,3,-316,-226.3])],
 [146,2,'-319.5,-226.6/-316,-226.3/2','34em',{...front,ground:[door(.243),bars(.673,1.024)],upper:[bars(.517)],ledges:[...light(.236),over(.517)],hoods:[[.517,2.018,5.699,.532,.136,'#c89d77',false]]}],
 [134,0,'-320.2,-219.6/-323.7,-220/2','34eq',home([4,2,-323,-227,3,-319.5,-226.6])],
 [134,2,'-323,-227/-319.5,-226.6/2','34eq',{...front,ground:[bars(.315)],loggias:[bay(.39,'media')],upper:[blind(.842,.728)]}],
 [136,0,'-323.7,-220/-327.1,-220.4/2','34eq',home([4,2,-326.4,-227.3,3,-323,-227])],
 [136,2,'-326.4,-227.3/-323,-227/2','34eq',{...front,ground:[door(.692),bars(.288,.947)],ledges:light(.594),loggias:[bay(.652,'cerrada')]}],
 [138,0,'-327.1,-220.4/-330.6,-220.7/2','34eq',home([4,2,-329.9,-227.7,3,-326.4,-227.3])],
 [138,2,'-329.9,-227.7/-326.4,-227.3/2','34eq',{...front,ground:[bars(.626)],upper:[blind(.49,1.488)],ledges:[over(.487,1.963)]}],
 [141,0,'-330.6,-220.7/-334.1,-221.1/2','34er',home([4,2,-333.4,-228,3,-329.9,-227.7])],
 [141,2,'-333.4,-228/-329.9,-227.7/2','34er',{...front,ground:[door(.241),bars(.743,1.071)],upper:[pane(.48,1.128,'vidrio',.891,2.239,'#94a1aa',iron)],
   ledges:[...light(.261),over(.477,1.487)],loggias:[inset(.868,.816,1.713,[.523,.632,.918,1.284,'media'])]}],
 [143,0,'-334.1,-221.1/-337.6,-221.4/2','34er',home([4,2,-336.9,-228.4,3,-333.4,-228])],
 [143,2,'-336.9,-228.4/-333.4,-228/2','34er',{...front,ground:[bars(.341,1.272)],loggias:[inset(.517,2.945,1.287,[.52,2.157,.886,1.324,'media'])],
   patches:Array.from({length:8},(_,j)=>[.511,2.184,4.619+j*.086,.088,j%2?'#af7352':'#efe0b3'])}],
 [148,0,'-337.6,-221.4/-341.1,-221.8/2','34es',home([4,2,-340.4,-228.7,3,-336.9,-228.4])],
 [148,2,'-340.4,-228.7/-336.9,-228.4/2','34es',{...front,ground:[door(.229),bars(.666,1.21)],upper:[blind(.31,1.036),blind(.703,1.112)],
   cap:['ático',0,.466,white],ledges:[...light(.342),...light(.742)]}],
 [150,0,'-341.1,-221.8/-344.6,-222.1/2','34es',home([4,2,-343.8,-229.1,3,-340.4,-228.7])],
 [150,1,'-344.6,-222.1/-343.8,-229.1/2','34es',end],
 [150,2,'-343.8,-229.1/-340.4,-228.7/2','34es',{...front,loggias:[bay(.357,'vidrio')],upper:[blind(.842,.676)],ledges:[over(.343,2.211),over(.841,1.101)]}],
 [140,0,'-340.4,-228.7/-343.8,-229.1/1','34es',{...outline([4,2,-343.7,-230.6,3,-340.2,-230.2],white,row,[1,3.084]),roofTone:grey}],
 [140,2,'-343.7,-230.6/-340.2,-230.2/1','34es',{...front,ground:[pane(.549,2.157,'persiana',.673,2.137,white)],ledges:light(.236)}],

 // Garden row. Match the depth of the galleries in A on the
 // equivalent survey components. Individual blinds here are inferred.
 [147,0,'-313.2,-218.9/-313.5,-216/2','34em',{...home([4,2,-317,-216.3,3,-316.7,-219.3]),...end}],
 [147,1,'-313.5,-216/-317,-216.3/2','34em',back(null,.581,'cerrada')],
 [135,0,'-317,-216.3/-320.5,-216.7/2','34em',back([4,2,-320.2,-219.6,3,-316.7,-219.3],.403,'media')],
 [137,0,'-320.5,-216.7/-324,-217/2','34eq',back([4,2,-323.7,-220,3,-320.2,-219.6],.622,'cerrada')],
 [139,0,'-324,-217/-327.4,-217.4/2','34eq',back([4,2,-327.1,-220.4,3,-323.7,-220],.397,'vidrio')],
 [142,0,'-327.4,-217.4/-330.9,-217.7/2','34eq',back([4,2,-330.6,-220.7,3,-327.1,-220.4],.58,'cerrada')],
 [144,0,'-330.9,-217.7/-334.4,-218.1/2','34er',back([4,2,-334.1,-221.1,3,-330.6,-220.7],.427,'media')],
 [149,0,'-334.4,-218.1/-337.9,-218.4/2','34er',{...back([4,2,-337.6,-221.4,3,-334.1,-221.1],.602,'media'),solar:[[.641,3.12,2,3,1.09,1.796,.121,.121]]}],
 [151,0,'-337.9,-218.4/-341.4,-218.8/2','34es',back([4,2,-341.1,-221.8,3,-337.6,-221.4],.379,'cerrada')],
 [152,0,'-341.4,-218.8/-344.9,-219.1/2','34es',back([4,2,-344.6,-222.1,3,-341.1,-221.8],.621,'media')],
 [152,1,'-344.9,-219.1/-344.6,-222.1/2','34es',end],

 // The internal stair and the block behind it use the companion
 // building of A as a reference. Their profile is visible in 34es.
 [153,0,'-337,-202.9/-338.9,-203.1/4','34es',core([4,2,-338.4,-207.1,3,-336.5,-206.9])],[153,3,'-336.5,-206.9/-337,-202.9/4','34es',common('side')],
 [154,0,'-337,-202.9/-335,-202.6/4','34es',core([4,2,-335.5,-198.7,3,-337.5,-198.9])],[154,1,'-335,-202.6/-335.5,-198.7/4','34es',common('side')],
 [155,0,'-338,-194.9/-339.9,-195.2/4','34es',{...core([4,2,-339.4,-199.1,3,-337.5,-198.9]),...common('town')}],[155,3,'-337.5,-198.9/-338,-194.9/4','34es',common('side')],
 [156,0,'-346.8,-204.1/-344.8,-203.8/5','34es',core([4,2,-345.3,-199.9,3,-347.3,-200.1])],[156,3,'-347.3,-200.1/-346.8,-204.1/5','34es',common('stair')],
 [157,0,'-342.8,-195.5/-347.8,-196.1/4','34es',{...core([14,0,-342.8,-195.5,4,-344.8,-203.8,7,-341.4,-207.4,12,-339.4,-199.1]),...common('brick')}],
 [157,1,'-347.8,-196.1/-347.3,-200.1/4','34es',common('slits')],[157,5,'-346.8,-204.1/-346.4,-208/4','34es',common('slits')],[157,6,'-346.4,-208/-341.4,-207.4/4','34es',common('brick')],
 [157,7,'-341.4,-207.4/-338.4,-207.1/4','34es',common('town')],[157,13,'-339.9,-195.2/-342.8,-195.5/4','34es',common('brick')]
]
