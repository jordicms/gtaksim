import {blank,pane} from '../parcelasB3/casas.js'
import {joined,house,door,rail,shade,grill,chalk,iron} from './casas.js'

// The tiled band across the cantilever at 5 also skirts the two loggias.
// These and the recessed rooms at 19 and 21 use the existing wall cutout.
const honey='#d4b28b',pink='#edbda7',grey='#b2a590',cream='#fff9ef',maize='#dfb86e',sand='#e0c3a3'
const wood='#835238',sienna='#ac604a',rust='#be7763',sandstone='#dabd93',bronze='#877661'
const entry=(t,w,c=iron,y=2.457)=>pane(t,w,'carbon',.06,y,'#b09977',c)
const ledge=(t,w,y,c)=>[t,w,y,.105,.112,c]
const brown=(t,w)=>shade(t,w,'#956048',.829,2.483)
const ribbon=(w,x)=>[3.444,6.592,10.031].map(y=>[.5,w,y,.321,x,'jaspe'])
const fifth={tone:honey,
  loggias:[{t:.5,w:3.414,d:.986,kind:'baranda',rail:iron,lining:honey,inside:honey,wall:.488,guard:1.101,
   relative:true,slots:[[.263,1.321,.818,1.767,'media',wood],[.818,.683,.512,2.017,'vidrio',wood]]}],
  patches:ribbon(3.951,'#fbedd5')}
const five={
 ground:[entry(.108,.94),pane(.309,1.357,'galeria',.752,2.328,'#d7cdb5',cream),
   door(.594,2.681,'#b49a7e','persiana',2.441)],
 dado:['#eedabb',.831,'laja'],recesses:[[0,.139,honey],[2,.131,honey]],
 patches:[[.887,.976,1.703,.644,'#edd3af','jaspe']],
 bays:[[0,.997,fifth],[.393,0,{continuation:true}],[.941,0,{tone:honey}]]}
// Part 2 is the *upper* body above the shutter. Its rear face is buried
// against the stair core of part 1. Leave the strip under the door free.
const upperFive={...blank(honey),
 ground:[pane(.194,1.441,'media',.822,2.456,wood),brown(.819,1.413)],
 upper:[brown(.194,1.436),brown(.819,1.408)],
 patches:[[.5,5.531,-.012,.331,cream,'jaspe'],[.5,5.528,3.126,.321,cream,'jaspe'],
   [.5,5.528,6.566,.325,cream,'jaspe'],[.499,1.099,.864,1.862,cream,'jaspe'],[.499,1.099,4.323,1.89,cream,'jaspe']]}
const thirteen={
 ground:[door(.217,2.572,'#8e8477','persiana',2.528),entry(.865,.941)],
 upper:[pane(.251,.897,'nogal',1.117,2.024,'#cbc5b7'),pane(.682,.998,'nogal',1.047,2.118,'#bbad9a')],
 recesses:[[0,.326,'#ded1bc'],[1,.162,'#716255']]}
const party={...blank('#d0c0ab'),patches:[[.5,5.211,6.022,.794,sienna,'ladrillo']]}
const seventeen={trim:bronze,slab:bronze,surround:bronze,frame:bronze,
 ground:[grill(.299,1.45,'#706455',.816,2.419),entry(.804,1.082)],
 upper:[shade(.269,1.317,'#ad8c7d',1.068,2.472),shade(.797,1.168,'#a89281',.125,2.452)],
 rails:[rail(.797,1.876,.624,'#72656a'),rail(.269,1.356,.126,'#72656a','barras')],
 dado:['#e4d7b6',.654,'laja'],belt:bronze,cap:['barras',3,.676,'#5b5550'],
 patches:[[.5,6.024,6.254,.147,bronze],[.5,6.024,3.109,.117,bronze]]}
const green='#33594b',pale='#fff7e2'
const nineteen={
 ground:[entry(.094,1.01),pane(.708,2.412,'chapaVertical',.06,2.566,'#467456','barras')],
 recesses:[[0,.509,'#837f76'],[1,.201,grey]],
 bays:[[0,0,{tone:cream,trim:'#cbb29d',
   loggias:[{t:.497,w:4.863,d:1.776,wall:.157,soffit:.176,relative:true,
     slots:[[.528,1.441,.874,1.428,'persiana','#d7c099'],[.88,.722,.154,2.223,'media']],
     rail:'#544c46',lining:cream,inside:'#ebd2b6'}],
   strips:[[.05,.589,rust,'ladrillo'],[.943,.65,rust,'ladrillo']]}]],
 patches:[[.5,6.01,3.246,.134,grey]],trim:rust,cap:['barras',3,.83,iron]}
const twentyOne={trim:maize,
 ground:[entry(.09,.801,'#686352'),grill(.444,1.462,iron,.643,2.241),entry(.851,1.017,'#716e65')],
 recesses:[[0,.345,bronze],[2,.563,'#968169']],dado:['#e4cfa7',.659,'laja'],
 bays:[[0,0,{tone:maize,upper:[shade(.28,2.488)],
   loggias:[{t:.788,w:2.131,d:1.609,guard:0,lining:'#be8263',inside:'#dbc395',
     relative:true,slots:[[.456,1.074,.159,2.26,'media']]}]}]],
 folded:[{edge:[[.019,0],[.019,.16],[.27,.719],[.705,.734],[.977,.144],[.977,0]],rail:chalk,paint:'#bd9254'}],
 cap:['barras',3,.719,'#716356']}
const facet={tone:sand,upper:[pane(.5,1.217,'media',.912,2.529,cream)],
 patches:[[.5,1.698,3.414,.165,'#bc8567']],ledges:[ledge(.5,1.692,6.668,sienna)]}
const twentyFive={
 ground:[door(.338,2.947,'#625755','chapaVertical',2.522),entry(.836,.888)],
 recesses:[[0,.295,'#a39281'],[1,.621,'#a58369']],dado:[sandstone,.67,'laja'],
 bays:[[0,0,{tone:sand}],[.064,0,facet,1.014],[.28,1.014,{tone:sand,
   upper:[pane(.259,1.374,'media',.912,2.529,cream),pane(.757,1.374,'media',.912,2.529,cream)],
   patches:[[.5,4.167,3.405,.174,'#bc8567']],ledges:[ledge(.5,4.176,6.679,sienna)]}],[.981,1.014,{tone:sand},0]],
 trim:sand}
const ring19632=[[-854.7,11.7],[-853.7,1.6],[-846.7,2.1],[-846.9,6.1],[-847,7.2],[-848.1,7.1],
 [-848.7,12.1]]
export const querolImpares=[
 [19632,0,'-854.7,11.7/-854.7,11.1/3','41fc',joined([12,4,-853.7,1.6,8,-848.1,7.1],honey,[3,10.377],[-854.1,6.6],
   ring19632,{0:five})],
 [19633,0,'-854.7,11.1/-855.7,11/2','41fc',house([4,2,-855.1,5.5],honey,[2,6.918],[-854.1,6.6],
   {cantilever:[3.459,3],bearing:[.712,.91]})],
 [19633,1,'-855.7,11/-855.1,5.5/2','41fc',upperFive],
 [19633,3,'-854.1,5.6/-854.7,11.1/2','41fg',{continuation:true}],
 [19631,0,'-848.7,12.1/-848.5,10/1','F5510',house([5,2,-843.8,10.3],honey,[1,3.396],[-854.1,6.6])],
 [19590,0,'-857,34.2/-856.3,27.4/2','41ff',house([6,3,-851.6,27.8],grey,[2,6.789],[-856.7,30.96],thirteen)],
 [19590,5,'-852.2,34.6/-857,34.2/2','41er',{...blank('#dac09f'),finish:'mamposteria'}],
 [19589,0,'-852.2,34.6/-851.9,31.4/1','41er',house([4,2,-850,31.3],grey,[1,3.32],[-856.7,30.96])],
 [19588,0,'-858.4,48/-857.8,42/2','41eb',house([10,3,-852.7,43.9,6,-844.5,43.1],pink,[2,6.817],[-858.1,45],seventeen)],
 [19588,1,'-857.8,42/-852.6,42.4/2','41er',party],
 [19588,5,'-850.5,42.6/-844.5,43.1/2','41er',party],
 [19585,0,'-859,54/-858.4,48/2','41fi',house([7,3,-847.1,53.3],cream,[2,6.772],[-858.7,51],nineteen)],
 [19582,0,'-859.6,60/-859,54/2','41fj',house([13,4,-848.7,56.5,8,-845.8,54.9],maize,[2,6.751],[-859.3,57],twentyOne)],
 [19579,0,'-860.2,65.9/-859.6,60/2','41fj',house([15,5,-842.7,63.1,10,-851.3,66.5],sand,[2,6.809],[-859.9,63.02],twentyFive)]
]
