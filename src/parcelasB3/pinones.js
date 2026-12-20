import {blank,outline,ivory,clay,blind,grille,canopy,pane} from './casas.js'

// Four gable ends across the two drives. The lean-to follows the
// separate cadastral volume on the east of each house. Garage doors
// face the drive. The gardens towards Martí are not shop fronts.
const pale='#f5f2e7',pink='#e4ac8d',ochre='#e7b374',tree='#68412b'
function pair(tone,align,depth,height=5.995){
 const bare=blank(tone),eave=height-.137
 const shed={...bare,pitch:[.927,depth,1,'#e1ab86'],ledges:[canopy(.5,3.319,.281,2.966)]}
 const side={...bare,ground:[grille(.328,1.097),grille(.753,1.108)],upper:[blind(.302,1.164),blind(.727,1.167)]}
 const main=whole=>outline(whole,tone,align,[2,height])
 const wing=whole=>outline(whole,tone,align,[2,height-.917])
 const front={...bare,trim:ivory,frame:ivory,surround:ivory,pitch:[1.656,depth,.502,'#d7a47f'],rafters:[.475,ivory,'#975634',.261],
   patches:[.132,.866].map(t=>[t,.323,eave-.38,.191,'#877256','rejilla'])}
 const garage=whole=>outline(whole,tone,align,[1,3.077])
 const shutter={...bare,ground:[pane(.499,3.176,'persiana',.036,2.471,'#f1e7d6')],surround:ivory}
 return {main,wing,front,side,shed,garage,shutter}
}
function bay(tone,c,open=false){
 // Begin after the 2.335 m return of the gable. Two superposed
 // loggias crossing at a corner would cut a self-intersecting footprint.
 const lower={from:0,to:0,t:.635,w:5.401,d:2.705,wall:0,walkIn:true,guard:0,soffit:.222,
   inside:tone,lining:tone,posts:[[.334,.228,.106],[.678,.228,.106]],
   slots:[[.342,2.331,.072,2.543,'galeria','#5e696e'],[.811,1.218,.124,2.499,'galeria','#879797']]}
 const high={from:1,to:1,relative:true,t:.635,w:5.401,d:2.611,wall:.125,guard:.868,kind:open?'balaustre':'madera',rail:c,
   soffit:.186,inside:tone,lining:tone,posts:[[.334,.182,.113],[.678,.182,.113]],
   slots:[[.304,2.077,.104,2.138,'media',ivory],[.745,1.657,.124,2.161,'galeria','#87867d']]}
 return {...blank(tone),trim:c,loggias:[lower,high],ledges:[canopy(.5,8.843,.682,2.787),[.5,8.839,4.876,.143,.439,c]]}
}
const west=pair(pale,[-611.3,-195.1],8.466),rose=pair(pink,[-587.4,-193.8],8.467)
const vine=pair(ivory,[-564.2,-192.5],8.396),east=pair(ochre,[-543.7,-192.3],8.74)
const deck=(c)=>({from:1,to:1,relative:true,t:.5,w:2.721,d:1.955,guard:.923,soffit:.149,kind:c===tree?'madera':'balaustre',rail:c,
  slots:[[.472,1.528,.116,2.056,'galeria','#848887']]})
const porch={from:0,to:0,t:.5,w:2.721,d:2.335,wall:0,walkIn:true,guard:0,soffit:.233,
  lining:'#f9e3cb',inside:'#bba899',slots:[[.51,1.734,.081,2.478,'galeria','#646d63']]}
export const pinones=[
 [22421,0,'-618.4,-187/-620.3,-187.1/2','32ar',west.main([5,2,-619.8,-195.6,4,-611.8,-186.6])],
 [22421,1,'-620.3,-187.1/-619.8,-195.6/2','32ar',west.side],
 [22421,2,'-619.8,-195.6/-611.3,-195.1/2','32ar',{...west.front,ground:[grille(.441,1.033),grille(.759,1.161)],upper:[blind(.352,1.209),grille(.741,1.022)],
   ledges:[canopy(.352,1.526,.437,5.429),canopy(.741,1.342,.441,5.415),canopy(.439,1.387),canopy(.764,1.421)],
   flues:[[.077,1.57,1.694,.627,'#d0a557','curva']]}],
 [22423,0,'-611.3,-195.1/-608.1,-194.9/2','32ar',{...west.wing([4,2,-608.6,-186.5,3,-611.8,-186.6]),...west.shed,loggias:[porch,deck(ivory)]}],
 [22423,1,'-608.1,-194.9/-608.6,-186.5/2','32az',bay(pale,ivory,true)],
 [22420,0,'-612,-183.1/-615.3,-183.3/1','32az',west.garage([6,3,-618.6,-182.8,5,-611.8,-186.6])],[22420,5,'-611.8,-186.6/-612,-183.1/1','32az',west.shutter],

 [22427,0,'-594.4,-185.7/-596.3,-185.8/2','32aq',rose.main([5,2,-595.9,-194.3,4,-587.9,-185.3])],
 [22427,1,'-596.3,-185.8/-595.9,-194.3/2','32az',rose.side],
 [22427,2,'-595.9,-194.3/-587.4,-193.8/2','32v',{...rose.front,ground:[grille(.679,1.092)],upper:[pane(.762,.753,'carbon',1.136,2.232)],
   ledges:[canopy(.762,1.173,.322,5.329)]}],
 [22429,0,'-587.4,-193.8/-584.1,-193.6/2','32aq',{...rose.wing([4,2,-584.6,-185.1,3,-587.9,-185.3]),...rose.shed,trim:tree,loggias:[porch,deck(tree)],
   ledges:[[.5,3.542,4.863,.17,.479,tree],canopy(.5,3.493,.522,2.886)]}],
 [22429,1,'-584.1,-193.6/-584.6,-185.1/2','32ba',bay(pink,tree)],
 [22426,0,'-588.1,-181.8/-591.3,-182/1','32ba',rose.garage([6,3,-594.7,-181.4,5,-587.9,-185.3])],[22426,5,'-587.9,-185.3/-588.1,-181.8/1','32ba',rose.shutter],
 [22426,3,'-594.7,-181.4/-594.4,-185.7/1','32az',rose.shutter],

 [22434,0,'-571.2,-184.4/-573.1,-184.5/2','32w',vine.main([5,2,-572.7,-193,4,-564.7,-184.1])],
 [22434,1,'-573.1,-184.5/-572.7,-193/2','32ba',{...vine.side,ridge:[8.503,1.643,4.255,.316,'#dfaf85',[[.271,3.887,.951,2.477,4,1],[.384,5.665,4.674,7.898,6,2]]]}],
 [22434,2,'-572.7,-193/-564.2,-192.5/2','32w',{...vine.front,pitch:null,upper:[blind(.731,.914,1.075,2.259)],ground:[blind(.283,1.158),grille(.731,.971)],
   ledges:[canopy(.731,1.244,.299,5.318),canopy(.731,1.298),canopy(.283,1.343)]}],
 [22437,0,'-564.2,-192.5/-561,-192.3/2','32w',{...vine.wing([4,2,-561.4,-183.9,3,-564.7,-184.1]),...vine.shed,upper:[blind(.514,2.868,.32,1.921)],
   ground:[pane(.507,2.743,'galeria',.24,2.571,'#a9b0a7')]}],
 [22437,1,'-561,-192.3/-561.4,-183.9/2','32w',{...blank(ivory),upper:[.173,.491,.815].map(t=>blind(t,2.49,.332,1.935)),
   ground:[pane(.5,7.836,'galeria',.141,2.591,'#809598')]}],
 [22432,0,'-564.9,-180.5/-568.1,-180.7/1','32ba',vine.garage([6,3,-571.5,-180.2,5,-564.7,-184.1])],[22432,3,'-571.5,-180.2/-571.2,-184.4/1','32ba',vine.shutter],

 [22440,0,'-544.7,-183.5/-553.1,-184/2','32as',east.main([9,4,-543.8,-191.7,8,-544.2,-183.5])],
 [22440,1,'-553.1,-184/-552.6,-192.8/2','32bb',east.side],
 [22440,2,'-552.6,-192.8/-543.7,-192.3/2','32as',{...east.front,upper:[blind(.199,1.123,.833,2.299),blind(.747,.831,1.083,2.218)],
   ground:[grille(.185,1.191),grille(.758,.887)],ledges:[canopy(.747,1.192,.353,5.297),canopy(.205,1.415,.307,5.372),canopy(.758,1.256)]}],
 [22441,0,'-543.7,-192.3/-540.3,-192.1/2','32as',{...east.wing([6,3,-544.2,-183.5,5,-543.8,-191.7]),...east.shed,trim:ivory,loggias:[porch,deck(ivory)]}],
 [22441,1,'-540.3,-192.1/-540.8,-183.3/2','F6226',bay(ochre,ivory,true)],
 [22442,0,'-544,-187.6/-544.6,-187.7/2','32as',east.main([4,2,-544.4,-191.8,3,-543.8,-191.7])]
]
