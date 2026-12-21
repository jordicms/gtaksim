import {blank,pane} from '../../parcelasB3/casas.js'
import {house} from '../casas.js'
import {fourPitch} from './piezas.js'

// CP 5301. White walls and dark red at the corners, the window surrounds
// and the shutters. Two crossed ridges over the upper storey.
const lime='#f5f1e7',wine='#99332c',clay='#cfa673',one=[1,3.087],two=[2,6.143]
const red={frame:wine,surround:wine}
const corners=(L,n=1)=>[.17/L,1-.17/L].map(t=>[t,.313,wine,null,0,n])
const shut=(t,w=1.087,b=.913,h=2.227)=>pane(t,w,'mallorquina',b,h,'#9c4a3d')
const glass=(t,w,c='#fbf8ef',b=.273,h=2.387,m='galeria')=>pane(t,w,m,b,h,c)

export const cremaller2=[
 [18709,3,'-660.3,304.7/-654.9,304.3/1','46aw',house([8,0,-658.3,313.2,4,-654.9,304.3],lime,one,[-660.3,304.7],{...red,ground:[shut(.31),shut(.71)],strips:corners(5.41),hip:fourPitch([8.754,0,0.155,5.415],1.387,clay)})],
 [18709,2,'-660.1,309.5/-660.3,304.7/1','46aw',{...blank(lime),...red,ground:[shut(.5)],strips:corners(4.8)}],
 [18709,0,'-658.3,313.2/-658.4,309.5/1','46aw',{...blank(lime),ground:[glass(.5,1.413,wine,.06,2.387,'portal')]}],
 [18710,3,'-658.1,317.6/-658.3,313.2/2','46aw',house([15,0,-652.5,321.6,7,-654.6,309],lime,two,[-658.3,313.2],{...red,ground:[shut(.5,1.413)],upper:[shut(.5,1.413)],strips:corners(4.4,2)})],
 [18710,4,'-658.3,313.2/-655.2,313.1/2','46aw',{...blank(lime),ridge:[4.413,.987,2.206,.387,clay,undefined,6.913,0]}],
 [18710,8,'-652.9,308.9/-652.8,313/2','46ba',{...blank(lime),...red,upper:[shut(.5)],ridge:[2.387,.587,1.193,.313,clay,undefined,8.513,0]}],
 [18710,7,'-654.6,309/-652.9,308.9/2','46aw',{...blank(lime),...red,upper:[shut(.5,.813)]}],
 [18710,11,'-648.4,312.2/-648.2,318/2','46ba',{...blank(lime),...red,upper:[shut(.29),shut(.71)],strips:corners(5.8,2)}],
 [18711,1,'-661.1,321.9/-661.2,319.6/1','46aw',house([6,0,-654.6,321.6,3,-658,319.5],lime,one,[-661.2,319.6],{...red,ground:[shut(.5)],roofTone:'#c78a62'})],
 [18711,0,'-654.6,321.6/-661.1,321.9/1','46co',{...blank(lime),ground:[glass(.31,1.813),glass(.73,1.187,wine,.913,2.227,'mallorquina')]}],
 [18712,0,'-648.2,318/-648.4,321.4/1','46ba',house([5,0,-648.2,318,2,-652.5,321.6],lime,one,[-652.6,317.5],{...red,ground:[shut(.5)],roofTone:'#c78a62'})],
 [18713,1,'-644.9,312.1/-644.7,317.8/1','46ba',house([4,0,-648.4,312.2,2,-644.7,317.8],lime,one,[-648.4,312.2],{ground:[glass(.29,1.813),glass(.71,1.813)],strips:corners(5.7),roofTone:'#c78a62',
   ledges:[[.5,5.87,2.713,.213,.413,'#b8693f']]})],
 [18714,4,'-648.8,308.7/-648.4,312.2/1','46ba',house([5,0,-648.4,312.2,2,-652.8,313],lime,one,[-652.9,308.9],{...red,ground:[shut(.5)],roofTone:'#c78a62'})],
 [18714,3,'-652.9,308.9/-648.8,308.7/1','46aw',{...blank(lime),...red,ground:[shut(.5)]}]
]

// CP 5306. Pale yellow, two storeys, under one hipped roof. The porch at
// the south end is a separate BU.
const straw='#ecd9a3',cream='#fbf5e4',tile='#cf9068'
const blind=(t,w=1.187,b=.913,h=2.241)=>pane(t,w,'persiana',b,h,cream)
const pale={...blank(straw),trim:cream,frame:cream,surround:cream}
export const cremaller3=[
 [18731,8,'-663.9,341.6/-663.8,346.6/2','46cp',house([13,0,-671.6,350.6,6,-665.9,338.6],straw,two,[-671.6,338.9],{...pale,ground:[glass(.5,2.213)],upper:[blind(.29),blind(.71)],
   hip:fourPitch([8.504,3.843,3.039,5.001],1.613,tile)},pale)],
 [18731,5,'-671.6,338.9/-665.9,338.6/2','46ax',{...pale,ground:[blind(.29),blind(.71)],upper:[blind(.29),blind(.71)]}],
 [18731,2,'-672.2,346.9/-672.4,341.9/2','46ax',{...pale,ground:[blind(.5)],upper:[blind(.27),blind(.73)]}],
 [18731,0,'-671.6,350.6/-671.7,346.9/2','46ax',{...pale,ground:[blind(.5)],upper:[blind(.5)]}],
 [18731,4,'-671.4,341.9/-671.6,338.9/2','46ax',{...pale,upper:[blind(.5,.913)]}],
 [18731,6,'-665.9,338.6/-665.7,341.6/2','46cp',{...pale,ground:[pane(.5,1.087,'portal',.06,2.387,'#8a5b3f')],upper:[blind(.5)]}],
 [18731,10,'-667,346.7/-666.8,350.4/2','46bb',{...pale,ground:[blind(.5)],upper:[blind(.5)]}],
 [18731,9,'-663.8,346.6/-667,346.7/2','46bb',{...pale,upper:[blind(.5)]}],
 [18730,0,'-667.5,354/-671.5,354.2/1','46bb',house([4,0,-667.5,354,2,-671.6,350.6],straw,[1,2.913],[-671.6,350.6],{...pale,ground:[pane(.5,2.813,'vidrio',.273,2.313,'#7f8a84')],roofTone:'#c4835a',
   ledges:[[.5,4.213,2.747,.187,.387,tile]]})],
 [18730,1,'-671.5,354.2/-671.6,350.6/1','46bb',{...pale,ground:[pane(.5,2.413,'vidrio',.273,2.313,'#7f8a84')]}],
 [18730,3,'-667.6,350.4/-667.5,354/1','46bb',{...pale,ground:[pane(.5,2.413,'vidrio',.273,2.313,'#7f8a84')]}]
]

// CP 5302. A long low house with a tiled edge, and two small service
// volumes on the corner. The street wall was being rebuilt in 2024.
const chalk='#f4f0e6'
const eaves={...blank(chalk),trim:'#e9dfcc',plain:false,teja:true,eave:.347}
const long=(...ground)=>({...eaves,ground})
const sash=(t,w=1.313)=>pane(t,w,'media',.887,2.227,'#fbfaf6')
export const octubre1=[
 [18715,15,'-632,344.9/-641.2,345.4/1','46az',house([16,0,-641.2,345.4,8,-633.4,329],chalk,[1,3.063],[-645.1,329.5],{...eaves,ground:[sash(.17),glass(.5,2.387),sash(.83)]},eaves)],
 [18715,1,'-641.5,345.4/-641.7,338.4/1','46az',long(sash(.27),sash(.73))],[18715,5,'-644.8,336.6/-645,331.7/1','46cq',long(sash(.5))],
 [18715,7,'-645.1,329.5/-633.4,329/1','46cq',long(sash(.13),glass(.41,2.213),sash(.71),sash(.9,.813))],
 [18715,8,'-633.4,329/-633.1,336.1/1','46cq',long(glass(.33,2.413),sash(.79))],[18715,14,'-632.2,338.3/-632,344.9/1','46cq',long(glass(.31,2.213),sash(.77))],
 [18717,8,'-613.3,351.3/-616.6,351.4/1','46az',house([11,0,-611,348.9,5,-611.6,350],chalk,[1,2.687],[-616.7,349.1],{ground:[pane(.5,2.613,'chapaVertical',.06,2.287,'#dcdad3')]})],
 [18718,2,'-616.8,346.2/-610.8,346.2/1','46ba',house([8,0,-611,348.9,4,-610.7,346.4],chalk,[1,2.687],[-616.8,346.2],{ledges:[[.5,6.087,2.547,.139,.113,'#c68a63']]})],
 [18716,3,'-633.1,336.1/-633,338.1/1','46cq',house([4,0,-633,338.1,2,-634.4,336.2],chalk,[1,2.813],[-634.4,336.2],{})],
 [18719,2,'-614.5,339.6/-613.8,341.1/1','46cq',house([4,0,-614.8,341.7,2,-614.5,339.6],'#e8dfce',[1,2.313],[-615.6,340.2],{})]
]
export const romeretsChalets=[...cremaller2,...cremaller3,...octubre1]
