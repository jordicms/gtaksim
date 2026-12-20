// The corner wings of the three high blocks are outside the opaque part
// of their footprints. The back of the blue tower faces the car sheds.
// Only photographs showing a continuous series justify a repeated bay.
const white='#fbfaf3',pine='#637964',green='#405945',blue='#506394',sand='#d6ab86'
const base={tone:white,plain:true,ground:[],roofTone:'#c3866c'}
const windowAt=(t,w=1.392,name='cerrada',lo=1.051,head=2.411,metal)=>[t,w,name,lo,head,white,metal]
const wide=(t,w=2.148,name='media')=>windowAt(t,w,name,.142,2.573)
const short=t=>windowAt(t,1.116,'media',1.366,2.193)
const shut=(t,w=1.493)=>windowAt(t,w,'cerrada',.822,2.293)
const door=(t,w=1.049,name='persiana')=>windowAt(t,w,name,.045,2.47)
const band=(c,align)=>({...base,align,courses:[c,.532,.786,.265]})
const bay=(size,depth,colour,rail,covers,awning,extra)=>({size,depth,colour,rail,covers,awning,...extra})
const stripes=(levels,side,l,r,drop,kind='rayas')=>levels.map(i=>[i,side,l,r,drop,kind])
const ornate=(t,w)=>[t,w,white,'roseton']
const pane='galeria',silver='media'
const v=band(pine,[-248.9,-45.2])
const fascia={...v,upper:[wide(.424),short(.843)]}
const G=([a,b],covers,awning=[],extra)=>bay([a,b],[2.124,2.273],pine,green,covers,awning,{post:white,...extra})
const sold={...v,dado:['#e8cda5',3.014],patches:[[.5,4.997,-.381,1.144,'#ba967c','piedra']]}
const endV={...v,upper:[wide(.409,1.776,'cerrada')]}
const middle={...v,courses:null,ground:[windowAt(.236,.547,'rejilla',1.729,2.189)],strips:[ornate(.5,1.543)],
 patches:Array.from({length:9},(_,i)=>[.5,4.172,(i+1)*3.14+.493,.395,pine])}
const glazed={...v,upper:[wide(.285,2.346),wide(.739,1.793,'cerrada')],
 terraces:[{shape:[[0,1.961],[1,1.961]],edge:pine,rail:green,cover:[{6:pane,7:silver,8:pane}],
 shades:[[0,3,.475,2.082],[0,9,.284,2.078]]}]}
const greenFront=[
 [76,1,'-266.7,-35.6/-266.5,-38.7/10','6cc',{...endV,ground:[windowAt(.359,1.365,'cerrada',1.081,2.207,'barras')],cornerSlab:G([6.128,3.027],{3:[pane,pane],5:[pane,pane],6:[,pane],9:[pane,pane]})}],
 [76,2,'-266.5,-38.7/-266.3,-42.9/10','F1084',{...middle,strips:[],upper:[short(.53)]}],
 [76,3,'-266.3,-42.9/-266.2,-46.1/10','F1084',{...endV,ground:[door(.49,.988)]}],
 [76,4,'-266.2,-46.1/-260,-45.8/10','6bx',{...v,cornerSlab:G([3.148,6.178],{2:[pane,[0,.36]],5:[, [.495,.992]]},
    [...stripes([1,4,7,9],2,.169,.877,.192),...stripes([2,5,8],1,.087,.945,.238)]),
    upper:[wide(.266),wide(.714,1.954,'cerrada')],ground:[door(.411,.816,'lacado'),shut(.767,1.577)]}],
 [76,5,'-260,-45.8/-254.9,-45.5/10','6cb',{...v,strips:[ornate(.216,1.536)],upper:[windowAt(.788,1.192)],ground:[shut(.541,1.972)]}],
 [76,6,'-254.9,-45.5/-248.9,-45.2/10','6bx',{...glazed,ground:[shut(.332,1.668),door(.754)]}],
 [76,7,'-248.9,-45.2/-232.8,-44.4/10','6ca',{...v,strips:[ornate(.098,1.332),ornate(.944,1.287)],
   upper:[windowAt(.247),windowAt(.398,1.088),windowAt(.557,1.263,'media'),windowAt(.771,1.482)],
   ground:[door(.195,1.787,'galeria'),shut(.388,1.573),door(.604),shut(.779,1.62),shut(.915,1.731)]}],
 [76,8,'-232.8,-44.4/-227.6,-44.1/10','6by',{...sold,upper:[wide(.306,2.131),wide(.742,1.612,'cerrada')],ground:[door(.437,2.073,'nogal')],
    ashlar:[[.437,2.445,.029,2.688,.225,.086,'#ad9277','piedra']]}],
 [76,9,'-227.6,-44.1/-227.7,-40.9/10','6ch',{...sold,cornerSlab:G([5.173,3.129],{1:[pane,pane],3:[,pane],6:[[0,.564],pane],7:[,pane],9:[pane,pane]},
   [...stripes([1],1,.079,.971,1.661),...stripes([4,8],2,.08,.921,.41)]),upper:[wide(.55,2.146)]}],
 [76,10,'-227.7,-40.9/-227.8,-36.7/10','6ch',middle],
 [76,11,'-227.8,-36.7/-227.9,-33.6/10','6ch',{...endV,upper:[wide(.403,1.796)]}],
 [76,12,'-227.9,-33.6/-233.4,-33.9/10','6ch',{...fascia,cornerSlab:G([3.081,5.475],{2:[,pane],5:[pane,pane],7:[,pane]},stripes([3,5,8],2,.071,.849,.29))}],
 [76,13,'-233.4,-33.9/-241.9,-34.3/10','6cy',{...v,strips:[ornate(.85,1.257)],upper:[short(.193),short(.432),short(.687)]}],
 [76,14,'-241.9,-34.3/-241.4,-42.2/10','6cy',base],[76,15,'-241.4,-42.2/-244.4,-42.4/10','6cy',base],[76,16,'-244.4,-42.4/-244.6,-38.4/10','6cy',base],[76,17,'-244.6,-38.4/-244.2,-38.4/10','6cy',base],[76,18,'-244.2,-38.4/-244.4,-34.4/10','6cy',base],
 [76,19,'-244.4,-34.4/-245.8,-34.5/10','6cy',{...v,strips:[ornate(.492,1.283)]}],
 [76,20,'-245.8,-34.5/-251.7,-34.8/10','6cy',{...glazed,terraces:[{shape:[[0,1.9],[1,1.9]],edge:pine,rail:green,cover:[{1:pane,5:pane,9:pane}]}]}],
 [76,21,'-251.7,-34.8/-260.5,-35.3/10','6cy',{...v,upper:[short(.276),short(.539),short(.799)]}],
 [76,0,'-260.5,-35.3/-266.7,-35.6/10','6cy',fascia],
 [75,0,'-241.9,-34.3/-244.4,-34.4/11','6cy',{...v,strips:[ornate(.5,1.399)],courses:[pine,.531,.785,.261,1,10]}],
 [75,1,'-244.4,-34.4/-244.2,-38.4/11','6cy',base],[75,2,'-244.2,-38.4/-244.6,-38.4/11','6cy',base],[75,3,'-244.6,-38.4/-244.4,-42.4/11','6cy',base],[75,4,'-244.4,-42.4/-241.4,-42.2/11','6cy',base],[75,5,'-241.4,-42.2/-241.9,-34.3/11','6cy',base]
]

// Remolins. A central pierced panel on each floor of the blue building,
// a narrow vertical screen near the outer balcony, never a solid core
// painted over the railings.
const b=band(blue,[-282.4,6.2])
const B=(a,d,covers)=>bay([a,d],[1.889,1.961],white,white,covers)
const wing={...b,upper:[wide(.351,2.233),windowAt(.776,1.168)]}
const nose=(reverse)=>({...b,upper:[wide(reverse?.796:.188,1.992),windowAt(reverse?.251:.74,1.051)],
 strips:[ornate(reverse?.454:.509,2.599)]})
const blueFront=[
 [83,0,'-282.4,6.2/-290.3,5.8/11','6cr',{...b,upper:[wide(.316,2.323,'cerrada'),windowAt(.823,1.195,'media',.913,2.076)],
    ground:[shut(.273,1.61),windowAt(.841,1.258,'media',1.168,2.266)]}],
 [83,1,'-290.3,5.8/-289.6,-6.2/11','6cz',{...b,cornerSlab:B(5.842,3.594,{2:[[.676,1],pane],6:[[.625,1],pane],10:[pane,pane]}),
   upper:[wide(.129),short(.397),short(.619),wide(.874)]}],
 [83,2,'-289.6,-6.2/-279,-5.6/11','6bw',{...nose(true),cornerSlab:B(3.419,5.635,{3:[pane,pane],7:[,pane],8:[pane,pane]})}],
 [83,3,'-279,-5.6/-268.3,-5.1/11','6bw',nose(false)],
 [83,4,'-268.3,-5.1/-269,6.9/11','6cy',{...b,cornerSlab:B(5.306,3.63,{2:[,pane],4:[pane,pane],5:[pane,pane],9:[pane, [.036,.541]]}),
    upper:[wide(.152),short(.406),short(.561),wide(.852)],
    strips:[ornate(.648,1.038)]}],
 [83,5,'-269,6.9/-280,6.3/11','6cr',{...wing,cornerSlab:B(3.417,6.449,{2:[pane,[0,.369]],3:[,[.589,.996]],4:[pane,[0,.563]],5:[,[0,.588]],
     6:[pane,[0,.434]],10:[pane,[0,.592]]}),
   strips:[ornate(.891,1.71)],upper:[wide(.336),windowAt(.728,1.239,'media',.913,2.076)]}],
 [83,6,'-280,6.3/-279.8,2.6/11','6cr',base],[83,7,'-279.8,2.6/-282.2,2.5/11','6cr',base],[83,8,'-282.2,2.5/-282.4,6.2/11','6cr',base],
 [84,0,'-282.4,6.2/-282.2,2.5/12','6cr',base],[84,1,'-282.2,2.5/-279.8,2.6/12','6cr',base],[84,2,'-279.8,2.6/-280,6.3/12','6cr',base],
 [84,3,'-280,6.3/-282.4,6.2/12','6cr',{...b,strips:[ornate(.5,2.107)],vent:[1.24,1.087],courses:[blue,.524,.793,.251,1,11]}]
]

const cream={...base,align:[-224.4,25.2],tone:'#efdbbc',courses:[sand,.462,.454,.13]}
const S=(a,d,covers)=>bay([a,d],[2.034,2.325],sand,white,covers,[],{lip:.316})
const back={...cream,upper:[windowAt(.074,1.31),windowAt(.235,1.39,'media'),short(.366),short(.487),windowAt(.632),windowAt(.846,1.184)]}
const creamFront=[
 [92,0,'-239.7,24.4/-244.7,24.1/11','6ct',{...cream,upper:[wide(.498,2.37)]}],
 [92,1,'-244.7,24.1/-244.1,12.4/11','6ct',{...cream,cornerSlab:S(4.847,3.674,{1:[pane,pane],2:[pane,pane],3:[,pane],4:[pane,pane],8:[,pane]}),
  upper:[wide(.15),short(.382),short(.61),wide(.853,2.01)]}],
 [92,2,'-244.1,12.4/-230.5,13/11','6ch',{...back,cornerSlab:S(3.297,5.044,{1:[pane,pane],2:[pane,pane],3:[,pane],4:[pane,pane],7:[,pane]}),
  upper:[wide(.21),windowAt(.507),short(.691),short(.863)]}],
 [92,3,'-230.5,13/-205.6,14.3/11','6ch',{...back,upper:[windowAt(.063),short(.154),short(.241),windowAt(.315),short(.451),windowAt(.572),windowAt(.705),wide(.867)],
    strips:[ornate(.615,1.081),ornate(.763,1.339)]}],
 [92,4,'-205.6,14.3/-206.2,26.1/11','6cx',{...cream,cornerSlab:S(5.056,4.031,{2:[,pane],4:[pane,pane],7:[pane,pane],8:[,pane]}),
   upper:[wide(.14),windowAt(.393),windowAt(.597,1.224,'media'),wide(.846)]}],
 [92,5,'-206.2,26.1/-219.3,25.4/11','6cw',{...cream,patches:[[.782,.492,1.865,.362,white,'rejilla'],[.85,.492,1.865,.362,white,'rejilla']],cornerSlab:S(4.19,7.517,{1:[pane,[0,.472]],4:[,[0,.466]],6:[pane,pane],9:[pane,pane]}),
   upper:[wide(.248,2.249),windowAt(.507,1.68),short(.731),short(.885)],ground:[door(.647,.974,'nogal')],
   strips:[ornate(.632,1.459)]}],
 [92,6,'-219.3,25.4/-218.9,16.7/11','6cu',base],[92,7,'-218.9,16.7/-224,16.4/11','6cu',base],[92,8,'-224,16.4/-224.4,25.2/11','6cu',base],
 [92,9,'-224.4,25.2/-239.7,24.4/11','6cu',{...cream,upper:[short(.117),windowAt(.263),wide(.556),wide(.854,1.857,'cerrada')],
   strips:[ornate(.355,1.077)],terraces:[{span:[.403,1],shape:[[0,1.852],[1,1.852]],edge:sand,rail:white,cover:[{1:pane,4:pane,7:pane,10:pane}]}]}],
 [91,0,'-219.3,25.4/-224.4,25.2/12','6cu',{...cream,courses:[sand,.46,.442,.125,1,11],strips:[ornate(.5,2.105)]}],
 [91,1,'-224.4,25.2/-224,16.4/12','6cu',base],[91,2,'-224,16.4/-218.9,16.7/12','6cu',base],[91,3,'-218.9,16.7/-219.3,25.4/12','6cu',base]
]

// Light parking roofs on T-shaped supports. Long double sheds have
// a single centre line. The four corners at the bend are explicit.
const zinc='#a3a099',red='#af7751',metal='#47535a'
const roof=(points,n,stem,front=0,fall=0,top=2.551)=>({
 points,n,stem,front,fall,top,tilt:.067,colour:red,metal
})
const shed=(points,n,stem,fall)=>({...roof(points,n,stem,.578,fall,2.482),colour:zinc,metal:'#426999'})
const awning=(whole,shelter,align)=>({...base,whole,shelter,align})
const canopies=[
 [74,0,'-300.2,-60.2/-302.3,-24.5/1','6bv',awning([4,2,-306.9,-24.8],shed([0,3,2,1],8,.733,-.696),[-300.2,-60.2])],
 [78,0,'-285.4,-59.6/-287.3,-23.2/1','6bw',awning([4,2,-296.1,-23.7],shed([0,3,2,1],8,.496,-.673),[-285.4,-59.6])],
 [77,0,'-277,-26.8/-281.4,-27.1/1','6bw',awning([4,2,-279.9,-54.4],shed([3,2,1,0],6,.281,-.298),[-275.5,-54.2])],
 [85,0,'-205,-22.1/-216.4,-23.2/1','6ch',awning([10,7,-193.9,-26.3],roof([1,2,7,8],5,.764,0,-.153))],
 [86,0,'-191.7,11.8/-197.1,11.7/1','6cy',awning([6,3,-193.4,-16.8],roof([0,1,3,4],6,.246,.529,.167))],
 [87,0,'-206.2,-16.9/-199.7,-16.6/1','6cy',awning([6,4,-211.4,-10.4],roof([1,2,3,5],3,.496))],
 [88,0,'-213,6.7/-212.4,-2.4/1','6cy',awning([4,2,-201.9,-1.4],roof([0,1,2,3],3,.494))],
 [89,0,'-218,-2.4/-218.9,9.5/1','6cy',awning([6,2,-223,9.3],roof([4,0,1,2],3,.552))],
 [90,0,'-216.9,-14/-217.1,-9/1','6bw',awning([7,3,-300.1,30.9],{sections:[
   roof([0,1,[-249.14,-10.8],[-248.99,-15.86]],7,.185,0,.272),
   {...roof([[-248.99,-15.86],[-249.14,-10.8],2,[-296.9,-18.41]],10,.185,.002,.408,2.823),colour:zinc},
   {...roof([[-296.9,-18.41],5,4,3],11,.738,.008,-.25,3.23),colour:zinc}
 ]})]
]
export const franjas=[...greenFront,...blueFront,...creamFront,...canopies]
