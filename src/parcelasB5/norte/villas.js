import {blank,pane} from '../../parcelasB3/casas.js'
import {house,door,shade} from '../../parcelasB4/casas.js'
import {hidden,fourPitch} from '../../parcelasB4/oeste/piezas.js'

// Villas and low blocks north of the towers, from La Corte to the sea.
const milk='#f8f5ec',iron='#4c4d4f'
const one=[1,3.5],two=[2,6.5]

// CP 1328 · Villamar. Two joined blocks raised on pillars, one stair core
// and a wide house by the promenade. Cream render and tiled eaves.
const cream='#efe5cb',step=3.2,four=[4,12.8],o=[-121.4,-299.2]
const eave={teja:true,eave:.487}
const pilotis=(L,n)=>Array.from({length:n},(_,j)=>[(j+.5)/n,L/n-.587,.02,2.613,'#8f8674'])
const ribbon=L=>[1,2,3].map(k=>[.5,L-.013,k*step-.087,.147,.037,'#fbf6e8'])
const pairs=(L,n)=>({tone:cream,trim:milk,plain:false,...eave,ground:[],patches:pilotis(L,Math.max(1,Math.round(L/3.7))),ledges:ribbon(L),
 upper:Array.from({length:n},(_,j)=>pane((j+.5)/n,j%2?.787:1.313,j%2?'media':'persiana',j%2?1.187:.913,2.287,milk))})
const plainBlock={...blank(cream),plain:false,...eave}
export const villamar=[
 [1194,3,'-136.3,-299.6/-136.4,-307.6/4','51ad',{...house([10,0,-121.4,-299.2,5,-136.2,-307.8],cream,four,o,{},plainBlock),...pairs(8,3)}],
 [1194,0,'-121.4,-299.2/-136.1,-299/4','51ad',pairs(14.7,5)],[1194,6,'-136.2,-308.2/-123.7,-308.3/4','51ae',pairs(12.5,4)],
 [1193,5,'-110.7,-308.4/-99.2,-308.6/4','F1328',{...house([19,0,-118.9,-299.2,9,-99,-304.3],cream,four,o,{},plainBlock),...pairs(11.5,4)}],[1193,2,'-119,-308.3/-111.2,-308.4/4','51ae',pairs(7.8,3)],
 [1193,18,'-111.1,-299.3/-118.9,-299.2/4','51ad',pairs(7.8,3)],[1193,15,'-99.1,-299.4/-110.7,-299.3/4','F1328',pairs(11.6,4)],[1193,8,'-99,-308/-99,-304.3/4','F1328',pairs(3.7,1)],[1193,12,'-99,-303.6/-98.9,-299.9/4','F1328',pairs(3.7,1)],
 [1197,1,'-121.5,-308.1/-119.3,-308.1/5','51ae',{...house([5,0,-121.4,-299.2,2,-119.3,-308.1],cream,[5,15.8],o,{},hidden),tone:cream,ground:[],upper:[pane(.5,.613,'media',1.187,2.187,milk)]}],
 [1197,3,'-118.9,-299.2/-121.3,-299.2/5','51ad',{tone:cream,trim:milk,plain:false,ground:[door(.5,1.187,'#6b5a48')],upper:[pane(.5,.813,'celosia',.413,2.613,milk)]}],
 // The seaward house. Arches and terraces at the garden level.
 // Garden store between the two blocks, not seen from any street.
 [1195,1,'-78.2,-302.3/-78.1,-299.1/1','F1328',house([4,0,-84.4,-302.2,2,-78.1,-299.1],cream,one,[-84.4,-302.2],{...plainBlock,ground:[door(.5,.913,'#6b5a48')]},plainBlock)],
 [1196,4,'-64.6,-304.4/-64.5,-293.6/2','51bc',{...house([18,0,-89.1,-296.5,9,-65.2,-288.9],cream,two,[-64.6,-304.4],{},plainBlock),tone:cream,trim:milk,plain:false,...eave,ground:[],upper:[pane(.23,2.087,'galeria',.187,2.387,milk),pane(.77,2.087,'galeria',.187,2.387,milk)],
   loggias:[{t:.5,w:9.613,d:1.613,from:0,to:1,wall:.147,guard:1.013,kind:'barras',rail:milk,lining:cream,inside:'#d8c9a6',soffit:.313,posts:[[.27,.287],[.73,.287]],relative:true,slots:[[.2,1.813,.187,2.387,'galeria',milk],[.5,1.813,.187,2.387,'galeria',milk],[.8,1.813,.187,2.387,'galeria',milk]]}],
   ledges:[[.5,10.713,3.087,.187,.053,milk]]}],
 [1196,8,'-65.3,-292.3/-65.2,-288.9/2','51bc',{...plainBlock,ground:[shade(.5,1.413,milk)],upper:[shade(.5,1.413,milk)]}],[1196,2,'-70.9,-307.4/-70.9,-304.4/2','51bc',{...plainBlock,ground:[shade(.5,1.187,milk)],upper:[shade(.5,1.187,milk)]}],
 [1196,3,'-70.9,-304.4/-64.6,-304.4/2','F1328',{...plainBlock,upper:[shade(.27,1.087,milk),shade(.73,1.087,milk)],ground:[pane(.5,2.413,'galeria',.187,2.387,milk)]}],
 [1196,1,'-89.2,-307/-70.9,-307.4/2','F1328',{...plainBlock,ground:[shade(.13,1.187,milk),door(.37,1.087,'#6b5a48'),shade(.61,1.187,milk),shade(.86,1.187,milk)],upper:[.13,.37,.61,.86].map(t=>shade(t,1.187,milk))}],
 [1196,9,'-65.2,-288.9/-75.2,-288.8/2','F1328',{...plainBlock,ground:[shade(.23,1.187,milk),shade(.71,1.187,milk)],upper:[shade(.23,1.187,milk),shade(.71,1.187,milk)]}],[1196,0,'-89.1,-296.5/-89.2,-307/2','F1328',{...plainBlock,ground:[shade(.29,1.187,milk),shade(.71,1.187,milk)],upper:[shade(.29,1.187,milk),shade(.71,1.187,milk)]}]
]

// CP 1327. Orange villa with a two-storey gallery to the sea; its garage
// closes the corner of the plot on La Corte.
const rust='#d9853f',straw='#ecc98a',q=[-85.5,-336.7]
const cornice=(L,h)=>[[.5,L-.013,h,.187,.087,straw]]
const wood='#6d4128'
const french=(t,w=1.213)=>pane(t,w,'mallorquina',.087,2.387,straw)
export const villaNaranja=[
 [1188,1,'-69,-336.4/-69.2,-323.3/2','51bd',{...house([4,0,-72.5,-336.4,2,-69.2,-323.3],rust,two,q,{},{...blank(rust),plain:false}),trim:straw,cap:['ático',0,.587,straw],
   loggias:[{t:.5,w:12.613,d:2.387,from:0,to:1,wall:.127,guard:1.013,kind:'barras',rail:iron,lining:rust,inside:rust,soffit:.387,posts:[.143,.314,.486,.657,.829].map(t=>[t,.187]),relative:true,
     slots:[[.13,1.213,.087,2.387,'arco',straw],[.5,1.513,.087,2.487,'portal',wood],[.87,1.213,.087,2.387,'arco',straw]]}],ledges:[...cornice(13.1,3.113),...cornice(13.1,6.213)]}],
 [1188,0,'-72.5,-336.4/-69,-336.4/2','51bd',{...blank(rust),trim:straw,plain:false,cap:['ático',0,.587,straw],patches:[[.6,1.813,.147,2.687,'#7a4a2b'],[.6,1.813,3.387,2.687,'#7a4a2b']],ledges:[...cornice(3.5,3.113),...cornice(3.5,6.213)]}],
 [1188,2,'-69.2,-323.3/-72.7,-323.3/2','51bd',{...blank(rust),trim:straw,plain:false,cap:['ático',0,.587,straw],patches:[[.4,1.813,.147,2.687,'#7a4a2b'],[.4,1.813,3.387,2.687,'#7a4a2b']],ledges:[...cornice(3.5,3.113),...cornice(3.5,6.213)]}],
 [1190,1,'-85.7,-323.6/-85.5,-336.7/2','F1327',{...house([5,0,-80.3,-323.5,3,-72.5,-336.4],rust,two,q,{},{...blank(rust),plain:false}),trim:straw,plain:false,ground:[french(.21),pane(.5,1.413,'portal',.06,2.487,wood),french(.79)],upper:[french(.21,1.087),french(.5,1.087),french(.79,1.087)],
   ledges:[...cornice(13.1,3.113)],hip:fourPitch([13,0,0,13.1],1.713,'#c98a5f',.487)}],
 [1190,2,'-85.5,-336.7/-72.5,-336.4/2','F1327',{...blank(rust),trim:straw,plain:false,ground:[french(.23),french(.71)],upper:[french(.23),french(.71)],ledges:cornice(13,3.113)}],
 [1190,4,'-72.7,-323.3/-80.3,-323.5/2','F1327',{...blank(rust),trim:straw,plain:false,ground:[french(.5)],upper:[french(.27),french(.73)],ledges:cornice(7.6,3.113)}],
 [1191,1,'-80.4,-319.6/-94.8,-319.8/1','F1327',house([5,0,-80.3,-323.5,3,-94.7,-323.7],rust,one,[-80.3,-323.5],{plain:false,trim:straw,teja:true,eave:.387,ground:[french(.17,.913),french(.5,.913),french(.83,.913)]},{...blank(rust),plain:false,teja:true,eave:.387})],
 [1189,1,'-93,-340.1/-89,-340/2','F1327',house([4,0,-93.2,-334.1,2,-89,-340],rust,two,[-93,-340.1],{plain:false,trim:straw,cap:['ático',0,.413,straw],upper:[french(.5,.913)],ground:[pane(.5,1.013,'portal',.06,2.287,wood)]},{...blank(rust),cap:['ático',0,.413,straw]})],
 [1189,2,'-89,-340/-89.2,-334/2','F1327',{...blank(rust),cap:['ático',0,.413,straw],ground:[french(.5)],upper:[french(.29,.913),french(.71,.913)]}],
 [1192,1,'-128.4,-341.2/-137.3,-341.3/1','51ag',house([5,0,-128.3,-344.5,2,-137.3,-341.3],rust,[1,3.187],[-137.3,-341.3],{plain:false,teja:true,eave:.287,ground:[pane(.29,2.813,'chapaVertical',.06,2.387,'#8f9aa5'),french(.77,.913)]},{...blank(rust),plain:false,teja:true,eave:.287})],
 // Garage on the pavement: sectional door, a tiny window and two vents.
 [1187,4,'-142.6,-314.1/-142,-319.7/2','51ae',house([7,0,-128.3,-314.1,5,-142,-319.7],rust,[2,6.013],[-142.6,-314.1],{trim:straw,plain:false,teja:true,eave:.313,
   ground:[pane(.547,2.913,'liston',.05,2.413,'#6d7a86')],upper:[pane(.187,.587,'media',.613,1.413,'#efe6d3',iron)],frame:straw,patches:[[.547,3.313,2.413,.147,'#c67637'],[.587,.213,4.187,.213,'#8d5a30'],[.513,.187,5.287,.187,'#3f3a34']]},{...blank(rust),plain:false,teja:true,eave:.313})],
 [1187,5,'-142,-319.7/-128.4,-319.7/2','51ae',{...blank(rust),plain:false,teja:true,eave:.313,ground:[shade(.31,1.087,straw),shade(.71,1.087,straw)],upper:[shade(.31,1.087,straw),shade(.71,1.087,straw)]}]
]

// CP 1326. White cottage with a stepped gable, balusters and a grey
// porch on dark posts. A plain white garage behind the gate of La Corte.
const w='#f7f6f1'
const bal=n=>['balaustre',n,.713,milk]
export const casaBalaustres=[
 [1185,0,'-68.3,-354.6/-68.2,-345.8/1','51be',{...house([5,0,-68.3,-354.6,3,-72.8,-354.7],w,[1,3.387],[-68.3,-354.6],{},{...blank(w),plain:false}),plain:false,trim:milk,ground:[],
   loggias:[{t:.5,w:8.413,d:3.187,from:0,to:0,wall:.187,guard:1.027,kind:'balaustre',rail:milk,lining:w,inside:w,soffit:.387,posts:[[.013,.113],[.313,.113],[.687,.113],[.987,.113]],relative:true,
     slots:[[.19,1.087,.713,2.287,'mallorquina','#3c3a37'],[.5,1.613,.213,2.413,'portal','#2f2e2c'],[.81,1.087,.713,2.287,'mallorquina','#3c3a37']]}],
   ledges:[[.5,9.187,3.013,.113,.487,'#8b8d8c'],[.5,9.013,3.187,.113,.313,'#9b9d9b']]}],
 [1185,1,'-68.2,-345.8/-72.7,-345.7/1','51be',{...blank(w),plain:false,patches:[[.47,3.013,.287,2.587,'#c9c6bd']]}],[1185,3,'-72.8,-354.7/-68.7,-354.6/1','51be',{...blank(w),plain:false,patches:[[.53,3.013,.287,2.587,'#c9c6bd']]}],
 [1186,0,'-72.7,-345.7/-87.3,-345.7/1','F1326',house([4,0,-72.7,-345.7,2,-87.2,-354.7],w,[1,4.087],[-72.7,-345.7],{plain:false,trim:milk,cap:bal(7),ground:[shade(.19,1.087,milk),shade(.5,1.087,milk),shade(.81,1.087,milk)]},{...blank(w),plain:false,trim:milk,cap:bal(5)})],
 [1186,2,'-87.2,-354.7/-72.8,-354.7/1','F1326',{...blank(w),plain:false,trim:milk,cap:bal(7),ground:[shade(.23,1.087,milk),shade(.71,1.087,milk)]}],[1186,1,'-87.3,-345.7/-87.2,-354.7/1','F1326',{...blank(w),plain:false,trim:milk,cap:bal(5),ground:[pane(.5,1.187,'portal',.06,2.387,'#5a4a3c'),shade(.17,.913,milk),shade(.83,.913,milk)]}],
 [1184,2,'-135.8,-351.1/-135.8,-355/1','51af',house([6,0,-125.5,-354.9,3,-135.8,-355],w,[1,2.813],[-135.8,-355],{plain:false,trim:milk,cap:['ático',0,.213,milk],ground:[pane(.5,2.713,'liston',.05,2.287,'#d9dad8')]},{...blank(w),cap:['ático',0,.213,milk]})],
 [1184,1,'-125.5,-351.2/-135.8,-351.1/1','51af',{...blank(w),cap:['ático',0,.213,milk],ground:[shade(.37,1.087,milk)]}]
]

// CP 1325. The round house (BU 1183) is Villa El Barco, already a model of
// its own in src/landmarks.js, and gets no rows here.
