import {gate,posts,planks,hedge} from '../parcelasA/lindes.js'
import {bend,screen,piers} from './perimetros.js'

// A low stone plinth with two horizontal timbers through two bends.
// Only the stone and clipped trees continue along the Europa frontage.
const stone='#dbc7aa',white='#fbf9f2',wood='#946743',slate='#454953'
const ha=[-409.6,-343.7],hb=[-444.5,-345.8],hc=[-447.9,-341.3],hd=[-446.5,-324],he=[-442.3,-319.6]
const hf=[-411.4,-318.2],hg=[-376.5,-316.5],hh=[-374.8,-341.7]
const dry=[.812,.314,stone,'tosca']
const screenWall=(w,t=2.531)=>({wall:dry, ...screen([[0,w]],t,.785,.386,.092)})
const post=u=>[u,.539,1.495,stone,null,'talud']
const slats=(l,r)=>planks(l,r,.993,2,.341,.144,wood,.091,.121)
function curve(id,points,rails=true){
 return bend(id,1181,'33aq',points,{}).map((s,i)=>{
   const w=Math.hypot(s.a[0]-s.b[0],s.a[1]-s.b[1])
   return {...s,...screenWall(w),piers:i===1?[post(w*.507)]:[],bands:rails?slats(0,w):[]}
 })
}
const grille=(u,w,extra={})=>gate(u,w,1.761,slate,'rombos',.201,{back:'#4c4e5b',repeat:Math.ceil(w/.86),...extra})
const wall=[.524,.219,white],pine=(u,h=3.38)=>[u,1.194,h,'cypress',.519]
const pi=(us)=>piers(us,white,1.957,.47)
export const piedraEuropa=[
 {id:'america-pasamanos',plot:1181,source:'33bb',a:ha,b:hb,...screenWall(34.953),reserve:5.468,
   bands:slats(0,34.952),piers:posts(.281,34.576,8).map(([u])=>post(u)),
   fronds:[[4.417,3.126,6.758,.965],[10.272,3.502,7.474,1.12]]},
 ...curve('america-curva',[hb,[-446.2,-345],[-447.4,-343.5],hc]),
 {id:'jaume-piedra',plot:1181,source:'33ar',a:hc,b:hd,wall:dry,reserve:8.891,
   bands:[...slats(0,8.376),...slats(15.852,17.355)],
   piers:[post(.353),post(4.44),post(8.413),post(12.994),post(15.914)],
   ...screen([[0,8.143],[15.979,17.356]],2.462,.849,.418,.078),
   entries:[gate(10.714,3.914,1.499,wood,'liston',.237,{scribed:true,pad:[10.145,'#d7c8b7']}),
     gate(14.448,2.273,1.496,wood,'liston',.237,{pad:[8.389,'#dbc9b4']})],
   trees:[[5.061,4.173,4.938,'copa',.987]]},
 ...curve('europa-piedra',[hd,[-445.6,-321.8],[-444.1,-320.4],he],false),
 // The old generated wicket of BU 557 faced this unbroken section.
 // Keep its pavement record, while both real doors face Jaume I.
 {id:'europa-seto',plot:1181,source:'33co',a:he,b:hf,...screenWall(30.93,2.747),yard:557,keepKerb:true,reserve:5.114,
  piers:posts(.343,30.605,7).map(([u])=>post(u)),fronds:[[9.124,2.61,7.382,1.073],[16.77,2.287,7.048,.975]]},
 {id:'america-rombos',plot:1182,source:'33bf',a:hh,b:ha,wall,top:[.841,'alambre','#4c6446'],noRim:true,yard:563,keepKerb:true,reserve:4.455,
   piers:pi([23.292,24.968,27.133,31.401]),entries:[grille(24.133,1.115,{pad:[5.928,'#dfba8f']}),
     grille(29.267,3.719,{single:true,pad:[4.598,'#dbad7e']})],
   ...screen([[0,23.159],[25.16,26.996],[31.464,34.852]],2.132,.641,.226,.083),
   trees:[pine(15.641),pine(17.068,3.716),pine(18.731,3.869),pine(20.661,4.788),pine(22.116,3.556),
     pine(25.566,4.086),pine(26.347,4.798),pine(33.149,4.463)]},
 {id:'europa-patio',plot:1184,source:'33bz',a:hf,b:hg,wall,top:[.822,'alambre','#526944'],noRim:true,reserve:4.539,
   piers:pi([.284,5.014,11.38,13.144]),entries:[gate(2.64,4.212,1.734,slate,'puntas',.165,
     {back:'#414650',single:true,pad:[10.677,'#dc9d77'],scribed:true}),grille(12.262,1.165,{pad:[5.173,'#dfae88']})],
   beams:[[2.636,5.099,2.518,.291,.176,.318,white]],
   ...screen([[5.152,11.182],[13.348,34.926]],2.042,.864,.248,.085),fronds:[[29.143,5.938,7.718,1.173],[31.636,4.001,5.611,1.054]]},
 hedge('america-piscina-lado',1182,'33bj',[-375.7,-329],[-374.8,-341.7],2.152,.49),
 hedge('europa-palmas-lado',1184,'33cn',hg,[-375.7,-329],2.178,.573)
]
