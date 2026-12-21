import {blank,pane} from '../../parcelasB3/casas.js'
import {house} from '../casas.js'

// Residential blocks behind the long cypress hedge. The west faces are
// photographed from the avenue; the garden and Cremallera faces repeat
// the same opening sizes and are marked as estimates in the record.
export const beige='#dcc7a4',cream='#efe3cb',tile='#b8693f',white='#f3f1ea'
export const step=3.152,five=[4,4*step],six=[4,4*step+.931]
export const skin={tone:beige,trim:cream,plain:false,teja:true,eave:.413}
const small=(t,j=0)=>pane(t,.913,j%2?'media':'persiana',.913,2.271,white)
const wide=(t,j=0)=>pane(t,1.587,j%2?'media':'persiana',.913,2.271,white)
const pipe=t=>[t,.087,white,null,0,4]
const line=w=>[1,2,3].map(n=>[.5,w,n*step-.071,.057,.031,cream])
const porch=(t,w)=>({t,w,d:1.413,wall:.931,guard:1.094,kind:'barras',rail:'#8c6f54',lining:beige,inside:'#cdb691',soffit:.187,relative:true,
 slots:[[.31,w*.37,.063,2.231,'cerrada','#d8d2c4'],[.77,w*.21,.911,1.361,'media',white]]})
const awning=(t,w)=>[1,2,3].map(n=>[t,w,n*step+2.779,.121,.271,tile])
export const pair=L=>({...skin,ground:[small(.317),small(.683,1)],upper:[small(.317),small(.683,1)],ledges:line(L),strips:[pipe(.043)]})
const tower={...skin,plain:true,teja:false,cap:['ático',0,.413,beige],ground:[],upper:[],overlays:[1,2,3].map(n=>[.5,1.413,n*step+.173,step-.347,white,'celosia',.052]),
 patches:[1,2,3].map(n=>[.5,1.413,n*step+.173,step-.347,'#938877'])}
export const long=(L,from=.13)=>({...skin,ground:[small(from),wide(.5,1),small(1-from,1)],upper:[small(from),wide(.5,1),small(1-from,1)],ledges:line(L),strips:[pipe(.047)]})
export const terrace=(L,t=.24)=>({...skin,ground:[wide(.71)],upper:[wide(.71),small(.92,1)],loggias:[porch(t,Math.min(3.387,L*.42))],
 ledges:[...line(L),...awning(t,Math.min(3.587,L*.44))]})
export const run=L=>({...skin,ground:[.09,.37,.63,.91].map(wide),upper:[small(.07),small(.413),small(.587,1),small(.93,1)],
 loggias:[porch(.24,3.387),porch(.76,3.387)],ledges:[...line(L),...awning(.24,3.587),...awning(.76,3.587)]})
const garage={tone:beige,trim:cream,plain:false,teja:true,eave:.347,ground:[.19,.5,.81].map(t=>pane(t,1.187,'media',.911,2.187,white))}
const shed=(L)=>({tone:beige,trim:cream,plain:false,teja:true,eave:.347,ground:L>3?[pane(.5,Math.min(1.613,L-1),'media',.911,2.187,white)]:[]})

export const boniche=[
 [18738,0,'-750.9,359.1/-754.3,354.5/5','45be',{...house([60,0,-750.9,359.1,30,-748.2,317.1],beige,five,[-757,350]),...pair(5.72)}],
 [18738,12,'-756.6,351.3/-759.9,346.8/5','45be',pair(5.58)],
 [18738,24,'-761.2,335.4/-761.2,333.3/5','45be',{...skin,upper:[small(.5)],ledges:line(2.1)}],
 [18738,25,'-761.2,333.3/-760.1,332.4/5','45be',{...skin,upper:[],ledges:line(1.42)}],
 [18738,27,'-761.3,331.1/-761.3,329.2/5','45be',{...skin,upper:[small(.5,1)],ledges:line(1.9)}],
 [18738,29,'-761.2,326.7/-748.2,317.1/5','45be',run(16.16)],
 [18738,34,'-749.6,315.2/-755,307.9/5','45be',terrace(9.08,.76)],
 [18738,36,'-743.3,299.3/-737.7,306.7/5','45bf',terrace(9.28)],[18738,38,'-736.3,308.7/-730.7,316.5/5','45bf',terrace(9.6)],[18738,39,'-730.7,316.5/-749.8,330.4/5','45bf',run(23.62)],
 [18738,48,'-753.8,338/-748.4,345.4/5','45bf',terrace(9.16)],[18738,54,'-746.2,348.4/-740.6,355.9/5','45bf',terrace(9.36)],[18738,55,'-740.6,355.9/-747.2,360.7/5','45bf',long(8.16)],
 [18740,0,'-754.3,354.5/-756.6,351.3/6','45be',{...house([12,0,-754.3,354.5,6,-750.7,347],beige,six,[-757,350]),...tower}],
 [18742,0,'-749.6,315.2/-744.7,311.7/6','45be',house([5,0,-749.6,315.2,2,-742.3,315.2],beige,six,[-757,350])],[18742,4,'-748.2,317.1/-749.6,315.2/6','45be',{...tower}],
 [18741,0,'-723.4,346.4/-725.1,344.3/6','45bf',house([12,0,-723.4,346.4,6,-724.6,339.3],beige,six,[-733.5,294.9])],[18741,11,'-720.6,344.4/-723.4,346.4/6','45bf',tower],
 [18743,0,'-706.2,332.1/-708.1,329.8/6','45bf',house([9,0,-706.2,332.1,4,-709,328.4],beige,six,[-733.5,294.9])],[18743,7,'-706.2,326.8/-703.5,330.2/6','45bf',tower],
 [18756,0,'-712.6,307/-714.9,308.7/6','45bf',house([12,0,-712.6,307,6,-720.2,307.7],beige,six,[-733.5,294.9])],[18756,11,'-715,303.8/-712.6,307/6','45bf',tower],
 [18757,0,'-725.9,289.2/-728,290.9/6','45bf',house([12,0,-725.9,289.2,6,-733.5,290.4],beige,six,[-733.5,294.9])],[18757,11,'-728,286.4/-725.9,289.2/6','45bf',tower],
 [18739,0,'-723.4,346.4/-730.9,351.8/5','45bf',{...house([74,0,-723.4,346.4,37,-728.5,290.4],beige,five,[-733.5,294.9]),...terrace(9.24)}],
 [18739,1,'-730.9,351.8/-736.3,344.4/5','45bf',long(9.16)],[18739,2,'-736.3,344.4/-729,338.9/5','45bf',terrace(9.14)],[18739,8,'-726.2,336.9/-718.7,331.2/5','45bf',terrace(9.42)],[18739,10,'-719.4,330.1/-713.4,325.7/5','45bf',long(7.44)],
 [18739,13,'-713,322.6/-720.4,312.6/5','45bf',terrace(12.44)],[18739,19,'-722.8,309.5/-733.5,294.9/5','45bf',run(18.1)],[18739,25,'-735.7,292.1/-741,284.5/5','45bf',long(9.27)],[18739,26,'-741,284.5/-733.6,278.8/5','45bf',long(9.34)],
 [18739,27,'-733.6,278.8/-728,286.4/5','45bf',terrace(9.44)],[18739,39,'-725.9,289.2/-715,303.8/5','45bf',run(18.22)],[18739,51,'-712.6,307/-700.7,322.9/5','45bf',run(19.86)],[18739,52,'-700.7,322.9/-706.2,326.8/5','45bf',long(6.74)],
 [18739,60,'-706.2,332.1/-714,337.7/5','45bf',terrace(9.6)],[18739,62,'-713.1,338.9/-720.6,344.4/5','45bf',terrace(9.3)],
 // Low tiled porches, each a separate BU. No use is read into them.
 [18746,0,'-759.9,346.8/-765.9,338.7/1','45be',{...house([12,0,-759.9,346.8,6,-760.8,339.5],beige,[1,2.887],[-762,343]),...garage}],[18746,1,'-765.9,338.7/-761.5,335.6/1','45be',shed(5.38)],
 [18751,0,'-755,307.9/-758.8,302.7/1','45be',{...house([5,0,-755,307.9,2,-758.3,301.7],beige,[1,2.887],[-757,305]),...shed(6.44)}],[18751,2,'-758.3,301.7/-747.5,293.8/1','45be',garage],[18751,3,'-747.5,293.8/-743.3,299.3/1','45be',shed(6.92)],
 [18754,0,'-761.3,329.2/-762.5,327.7/1','45be',{...house([3,0,-761.3,329.2,1,-762.5,327.7],beige,[1,2.887],[-762,328]),...shed(1.92)}]
]
