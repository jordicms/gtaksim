import {blank,pane} from '../parcelasB3/casas.js'
import {house,joined,door,grill,rail,shade,chalk,iron} from './casas.js'

// The projecting ring on the lane sits above an accessible recess. Its
// fourth upper course is not another storey on the main block (F5723).
const datum=[-765.82,98.31],sand='#e0c3ab',pink='#eac1a3',green='#aeb8a1',blue='#2c4971'
const courses=[5,15.557],behind=blank(sand)
const blind=[.143,.297,.453,.662,.817]
const opening=(t,y,p,c)=>[t,1.241,p,y,2.482,c]
function flank(){
 return {
   ...blank(sand),dado:[pink,3.151],
   ground:[grill(.204,1.19,blue),door(.31,.946,blue),grill(.552,1.222,blue),grill(.786,1.263,blue),door(.908,.926,blue)],
   upper:blind.map((t,i)=>shade(t,i===3?1.574:1.318)),
   strips:blind.map((t,i)=>[t,i===3?1.697:1.439,green]),
   rows:[blind.map(t=>opening(t,.925,'media',chalk)),blind.map(t=>shade(t,1.236)),
     blind.map((t,i)=>i===1||i===3?shade(t,1.341):opening(t,.88,'media',chalk))],
   rails:[rail(.046,1.631,.656,'#674f49')],
   patches:[[.5,19.193,15.14,.36,'#dbc7ab']]}
}
const balconyWindow=pane(.046,1.103,'media',.12,2.436)
const lane=flank()
const lobby={...blank(pink),surround:'#d6c6b7',
 ground:[grill(.188,1.441,blue),door(.482,1.031,chalk,'galeria'),grill(.79,1.472,blue)]}
const balcony={from:1,to:4,t:.5,w:6.601,d:1.272,wall:.13,soffit:.114,guard:1.052,
 kind:'barras',rail:'#dee2d9',bay:2,inside:'#ebcfaf',lining:'#c3ae99',posts:[[.493,.079,.075]],
 blinds:[['persiana','galeria'],['media','cerrada'],['persiana','media'],['vidrio','galeria']]}
const balconies={...lobby,trim:chalk,loggias:[balcony],shades:[[.254,3.047,.687,'#3b5f80',4,4,11]],
 patches:[[.746,3.16,12.474,2.823,'#dbe1db','galeria'],[.237,2.918,6.37,.898,'#88b7b9','mate']]}

const cream='#f1d89c',base='#838686',khaki='#c8ad85',rust='#c99775',brown='#704f38'
const wall={...blank(cream),dado:[base,.493]}
const roof={...wall,cap:['baranda',3,.829,'#665c53'],trim:cream}
const ground={...wall,ground:[door(.13,.774,iron,'carbon'),grill(.431,1.777,iron,.669),door(.671,.924,brown,'nogal')],
 upper:[pane(.152,.651,'carbon',1.731,2.596),pane(.409,2.664,'galeria',.816,2.268),pane(.808,1.426,'media',.095,2.395)],
 rails:[rail(.812,2.284,.746,iron,'mate')],cap:['baranda',4,.829,'#595459'],trim:cream,
 patches:[[.671,1.157,.005,2.519,'#617881']],ledges:[[.411,2.714,3.742,.098,.388,'#887361']]}
const ring30=[[-789.4,99.4],[-789.2,96.1],[-788.9,92.3],[-782.7,92.6],[-782.8,94.8],
 [-779.8,95],[-779.9,95.3],[-777.4,95.5],[-777.6,100.2]]
// The 30 entrance, window and balcony straddle different BU vertices.
// Retain the surveyed return. Join just the straight section into one lintel.
const h30=[2,6.091],mark30=[-783.7,99.9]
export const eliesB4=[
 // Two gables behind the festival office. No doors towards the car park.
 [20468,1,'-787.8,39.1/-788.4,20.5/1','41d',house([11,5,-782.8,17.7,8,-770.4,27.1],khaki,[1,3.123],[-788.4,20.5],{
   twinGable:[2.194,9.332,8.587],dado:['#bc9d75',.631],patches:[[.273,3.112,.386,1.003,'#d2beab','pintada']]})],
 [20469,5,'-760,19.6/-759.2,28.6/2','41m',house([6,2,-767,26.8,4,-771,20.5],'#e1cfad',[2,6.249],[-759.2,28.6],{
   ground:[door(.132,1.635,iron,'carbon'),grill(.497,1.506,iron,.778),grill(.827,1.491,iron,.775)],
   upper:[shade(.201,1.78),shade(.503,1.792),pane(.806,1.757,'media')],
   dado:['#e4d7b8',.843,'sillar'],patches:[[.649,6.219,.867,1.851,rust,'ladrillo'],[.14,1.892,2.535,.198,'#6a5942']],
   cap:['ático',0,.497,'#deccaa'],plain:false,eave:.161})],
 // Four inhabited levels above the ground. The small rooftop room keeps
 // the higher BU datum without extending a sixth level over the whole site.
 [20471,4,'-777.2,92.9/-755.3,94.1/6','41r',house([9,1,-777.6,100.2,7,-775.1,100.4],sand,courses,datum,{
   ...flank(),ground:[grill(.278,1.304,blue),grill(.547,1.377,blue),grill(.784,1.167,blue)],
   rails:[],strips:blind.map(t=>[t,1.369,green])},behind)],
 [20471,6,'-755.7,101.4/-775.1,100.4/6','41n',{...blank(pink),ground:flank().ground,groundOnly:true}],
 [20471,5,'-755.3,94.1/-755.7,101.4/6','F5723',{ground:[],continuation:true}],
 [20471,1,'-777.6,100.2/-777.4,95.9/6','41f',{...behind,patches:[[.5,4.281,9.023,6.522,'#f1e8d1']]}],
 [20470,4,'-753.9,94.7/-754.3,101.5/5','F5723',house([5,1,-755.7,101.4,2,-755.3,94.1],pink,courses,datum,balconies)],
 [20470,1,'-755.7,101.4/-755.3,94.1/5','F5723',{ground:[],continuation:true}],
 [20472,0,'-755.7,101.4/-755.8,102.4/4','41r',house([4,2,-775.2,101.4],sand,[4,12.446],datum,{cantilever:[3.111,3]})],
 [20472,1,'-755.8,102.4/-775.2,101.4/4','41j',{...lane,ground:[balconyWindow,...lane.upper],
   rows:lane.rows.map(slots=>[balconyWindow,...slots]),dado:undefined,
   strips:blind.map((t,i)=>[t,i===3?1.697:1.439,green,null,0,4]),rails:[rail(.046,1.631,.608,'#674f49','barras',0,3)],
   patches:[[.5,19.193,12.054,.348,'#dbc7ab']]}],
 [20472,3,'-775.1,100.4/-755.7,101.4/4','41j',{ground:[],continuation:true}],
 [20473,0,'-762.6,96.4/-759.1,96.6/6','41j',house([4,2,-759.2,99],sand,[6,17.092],datum)],
 // A mostly blind ochre end. The matching doors are on the side lane.
 [20474,1,'-791.2,96/-790.9,92.1/1','41f',house([5,3,-789,92.3],cream,h30,mark30,roof,wall)],
 [20475,0,'-782.6,100/-783.7,99.9/3','41q',joined([13,5,-782.7,92.6,11,-777.6,100.2],cream,h30,mark30,ring30,{0:roof,1:wall,8:ground})],
 [20476,0,'-777.4,95.5/-779.9,95.3/3','F5724',house([6,3,-779.7,92.8],cream,h30,mark30)],
 // The small shed has a blue-green vehicle door only on the lane.
 [19564,1,'-791.1,103.7/-787.3,103.8/1','41f',house([4,3,-787.6,109.5],'#c1a982',[1,3.019],[-790.6,105],{
   ground:[door(.488,2.822,'#abd4c7','galeria',2.352)],pitch:[.541,5.451,.47,'#d99563']})],
 [19563,5,'-779.6,106.1/-774.8,106.4/1','F5483',house([10,1,-779.4,116.1,7,-775.1,110.2],'#c4ae8c',[1,3.076],[-779.4,104.3],{
   ground:[door(.189,1.049,brown,'nogal'),pane(.637,1.703,'persiana')],plain:true,
   ledges:[[.538,4.837,2.725,.346,1.389,'#baa78a']]})]
]
