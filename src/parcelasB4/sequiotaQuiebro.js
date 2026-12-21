import {blank,pane} from '../parcelasB3/casas.js'
import {house,door,rail,iron,chalk} from './casas.js'

// The two bays with no ground floor on Querol and Sequiota join two
// projections already suspended over the shops. Four different BU, one
// fascia. The slight step at each existing soffit follows the grade.
const cream='#f0e2d0',melon='#c48967',sill='#ad9381',sea='#41735a'
const step=3.351,anchor=[-870.262,68.583],rises=[3,3*step]
const hidden={continuation:true,ground:[],upper:[]}
const stub={...blank(cream),trim:melon,commonFloors:true}
const under={...stub,groundOnly:true}
const balcony={...stub,upper:[pane(.337,1.012,'persiana',.882,2.38),pane(.809,.777,'vidrio',.124,2.524)],
 rails:[rail(.5,2.612,1.015)],shades:[[.5,2.418,.507,sea,1,1]],
 pots:[[.227,-.749,.514,2*step+.35],[.521,-.688,.808,2*step+.16]],
 ledges:[[.5,2.611,13.269,.138,1.041,melon]]}
const cornerDoor={...stub,upper:[pane(.556,1.142,'media',.103,2.484)],returnRail:true}
const side={...under,
 ground:[door(.647,1.984,'#c7ae9b','portal',2.338),pane(.241,.38,'lamas',1.091,1.47,iron)],
 recesses:[[0,.217,'#c0aa8c']],
 patches:[[.443,.292,.138,.187,'#41403e','lamas'],[.647,1.975,2.369,.249,'#615847','vitrinas']]}
const glass=w=>{
 const paneAt=(t,blind)=>pane(t,w/4-.061,blind,.119,3.124,'#bbc7c8')
 const lit=()=>[.125,.375,.625,.875].map(t=>paneAt(t,'vidrio'))
 return {tone:cream,trim:chalk,upper:lit(),rails:[rail(.5,w,.189)],slab:melon}
}
const rear={...stub,ground:[door(.544,2.211,'#746e6d','persiana',2.594)],
 recesses:[[0,.157,'#9b8a7a']],openGallery:true}
const overPress={tone:cream,trim:melon,commonFloors:true,plain:true,
 bays:[[0,0,hidden],[.5142,.932,glass(3.127)],[.615,0,hidden]]}
const facade=(w,step,windows)=>{
 const row=n=>windows.map(([t,l,a,b,c])=>pane(t,l,[a,b,c][n],.917,2.34,chalk))
 return {tone:cream,trim:sill,plain:true,ground:row(0),rows:[row(1),row(2)],
   patches:[0,1,2].map(n=>[.5,w,step*n,.193,melon]),
   ledges:[[.5,w,step*3-.129,.14,.123,melon]]}
}
const closed='persiana',half='media',open='vidrio'
const single=facade(3.007,step,[[.509,.939,closed,closed,half]])
const paired=facade(6.928,step,[[.244,1.185,closed,open,half],[.672,1.706,closed,closed,half]])
const four=facade(12.091,3.29,[[.109,1.282,closed,closed,open],[.361,1.337,closed,closed,open],
 [.634,1.324,closed,closed,half],[.871,1.04,closed,half,closed]])
const six=facade(16.388,9.76/3,[[.083,1.132,closed,closed,open],[.215,1.36,half,half,open],
 [.368,1.226,closed,half,closed],[.527,1.377,half,closed,open],[.721,1.071,closed,closed,half],[.924,1.467,closed,closed,open]])
export const sequiotaQuiebro=[
 [19850,16,'-870.4,68.6/-870.7,71.2/4','41gt',balcony],
 [19850,17,'-870.7,71.2/-871,74.2/4','41he',under],
 [19850,18,'-871,74.2/-871.2,75.7/4','41hf',cornerDoor],
 [19850,19,'-871.2,75.7/-872.1,75.2/4','41hf',blank(cream)],
 [19850,20,'-872.1,75.2/-878.2,71.9/4','41hj',side],
 [19850,21,'-878.2,71.9/-881.3,70.2/4','41hr',rear],
 [19850,22,'-881.3,70.2/-909.1,55.4/4','41hs',overPress],
 [19855,0,'-871,74.2/-870.7,71.2/3','41hf',house([4,2,-869.7,71.3],cream,rises,anchor,{cantilever:[step,0]})],
 [19855,2,'-869.7,71.3/-870,74.3/3','41he',single],
 [19854,0,'-878.7,72.8/-878.2,71.9/3','41ht',house([4,2,-872.1,75.2],cream,rises,anchor,{cantilever:[step,1],bearing:[.053,.111]})],
 [19854,3,'-872.6,76.1/-878.7,72.8/3','41ht',paired],
 [19853,3,'-881.8,71.1/-892.5,65.4/3','41gw',house([4,1,-892,64.5],cream,[3,9.87],anchor,four)],
 [19853,1,'-892,64.5/-881.3,70.2/3','41gw',hidden],
 [19852,5,'-895.3,63.9/-909.8,56.2/3','41hq',house([6,2,-910.5,54.7],cream,[3,9.76],anchor,six)],
 [19852,3,'-909.1,55.4/-894.8,63/3','41hq',hidden]
]
