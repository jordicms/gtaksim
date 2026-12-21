import {pane} from '../parcelasB3/casas.js'
import {joined,house,door,rail,shade,chalk,iron} from './casas.js'

// CP 5511. BU part 5 only contains a 3.8 m patch behind the party
// wall. The missing outline follows CP 16 to 21, not the parked cars.
// The central opening on the *roof* is not a gap through the block.
const white='#fbfaf3',grey='#b2afab',ash='#a49c93',buff='#e1d0b6',ochre='#ce9978'
const grille=(t,w)=>pane(t,w,'vidrio',3.042,4.118,'#bdd0d3','#fdf8ed')
const upper=(w,spec)=>({tone:buff,strips:[[.5,w,ochre,'ladrillo',2,3]],belt:ash,...spec})
const arches=(l,r,width)=>upper(width,{
 rows:[[pane(l,1.203,'media',.197,2.273),pane(r,1.218,'media',.197,2.273)],
   [pane(l,1.253,'luneta',.867,2.69),pane(r,1.249,'luneta',.867,2.69)]],
 rails:[rail(l,1.209,.151,iron,'barras',1,1),rail(r,1.211,.151,iron,'barras',1,1)],
 shades:[[.494,width*.644,.291,white,1,1]]})
const lights=(l,r)=>upper(4.136,{
 rows:[[pane(l,2.764,'galeria',.898,2.283)],[pane(r,2.693,'galeria',.827,2.151)]],
 shades:[[l,2.813,.168,white,1,1],[r,2.716,.121,white,2,2]]})
const peris={
 tone:white,trim:'#f9f0e2',tallShop:1.393,teja:true,plain:false,eave:1.276,
 // Unrendered brick, iron door, narrower blind, recessed number 42,
 // shop shutter and the separate grey wicket and vehicle door.
 ground:[door(.126,2.475,grey,'persiana',2.94),door(.255,1.029,iron,'forja',2.31),
   door(.344,1.973,grey,'persiana',2.812),pane(.551,1.947,'vidrio',.06,2.991,'#a19381',iron),
   door(.667,1.153,grey,'persiana',2.744),door(.773,.994,grey,'cerrada',2.14),
   door(.899,2.871,grey,'chapaVertical',2.271),
   grille(.337,1.535),grille(.663,1.117),grille(.771,1.552),grille(.896,1.967),
   pane(.43,.543,'lamas',2.244,2.732,iron)],
 recesses:[[3,1.064,'#ac967d'],[4,.426,'#afa291'],[6,.515,'#d7cdbf']],
 patches:[[.115,4.468,-2.059,5.183,'#d68551','ladrillo'],[.36,5.274,-2.059,5.183,'#e1cfb8','travertino']],
 bays:[[0,.87,arches(.327,.591,5.964)],[.307,.224,lights(.465,.436)],
   [.52,.82,lights(.476,.427)],[.733,.194,arches(.345,.649,5.188)]]
}
const p42=[[-819.5,127.9],[-818,147.3],[-826.2,146.7],[-825.9,143.6],[-823.4,143.8],
 [-823.8,138.5],[-828.9,138.1],[-828.8,135.3],[-825.4,135.6],[-825.6,130.4],
 [-829.4,130.4],[-829.6,127.1]]
const salmon='#ebaf93',limestone='#e9d8bd'
const p40={tone:limestone,trim:chalk,tallShop:.385,plain:true,
 ground:[pane(.164,1.517,'vidrio',.06,2.637,white,white),door(.636,2.944,white,'seccional',2.368),
   pane(.636,2.947,'lamas',2.599,3.151,'#aaa59a','#efe6cf')],
 recesses:[[0,.628,'#d0bd9e'],[1,.234,'#e5d8c8']],
 wallFinish:'sillar',
 bays:[[0,.783,{tone:salmon,belt:limestone,trim:chalk,
   loggias:[{t:.508,w:3.021,d:1.836,wall:.135,guard:1.06,kind:'calado',rail:'#888784',lining:'#dda38a',inside:'#b67d69'}],
   shades:[[.502,3.181,.612,chalk,1,2]]}],
 [.423,.931,{tone:salmon,belt:limestone,upper:[shade(.506,1.084,white,.154,2.337),pane(.724,1.126,'media',.162,2.354)],
   ledges:[[.572,3.734,3.111,.245,.164,limestone],[.572,3.734,6.182,.229,.152,limestone]],
   patches:[[.558,3.927,8.678,.316,limestone]]}]]}

// The two opposite bodies are separated by a lower band. Keep the BU
// stair cores (4 and 5 floors) and the dedicated Kilkenny frontage.
const eastPin=[-819.04,137.461],westPin=[-863.5,132.45]
const pRear=[[-839.7,126.2],[-829.6,127.1],[-829.4,130.4],[-829.11,130.42],
 [-828.8,135.3],[-837.2,134.6],[-837.4,137.3],[-828.9,138.1],[-829.1,143.4],[-825.9,143.6],
 [-826.2,146.7],[-840.1,145.7],[-839.5,135.6],[-840,132.9]]
const pWest=[[-858.24,124.75],[-845.9,125.6],[-847.4,145.1],[-856.2,144.5],[-855.9,141.5],
 [-859.1,141.2],[-859,136],[-849.7,136.8],[-849.5,133.7],[-858.8,132.9]]
const core='#eee3ce'
export const arcosPeris=[
 [19639,0,'-826,127.4/-825.6,130.4/1','41cd',
   joined([4,3,-829.6,127.1],buff,[3,10.795],eastPin,p42,{0:peris})],
 [19638,0,'-829.3,146.5/-829.1,143.4/1','41cd',
   joined([4,2,-825.9,143.6],core,[3,10.693],eastPin,pRear,{})],
 [19640,0,'-837.2,134.6/-828.8,135.3/4','F5511',house([4,3,-837.4,137.3],core,[4,13.118],eastPin)],
 [19635,0,'-854.7,124.8/-854.9,127.8/1','41co',
   joined([4,2,-858,127.6],core,[4,12.784],westPin,pWest,{9:{continuation:true}})],
 [19637,0,'-859.3,144.2/-859.1,141.2/1','41cp',house([5,2,-855.9,141.5],core,[1,3.446],westPin)],
 [19641,0,'-858.8,132.9/-849.5,133.7/5','41co',house([4,3,-859,136],core,[5,14.874],westPin)],
 [19636,0,'-847.4,145.1/-845.9,125.6/1','F5511',house([9,6,-840.1,145.7],core,[1,3.716],westPin)],
 [19660,6,'-820.2,118.4/-819.5,127.9/3','41cf',
   house([10,1,-830.1,122.4,8,-826,127.4],salmon,[3,9.761],[-819.85,123.15],p40)]
]
