import {blank,pane} from '../parcelasB3/casas.js'
import {house,door,grill,rail,chalk,iron} from '../parcelasB4/casas.js'
import {flight,mouth,vent} from '../parcelasB4/oeste/piezas.js'

// Carrer de la Comba, 2 to 16, from the plot beside Ausiàs March uphill.
// Every upper floor hangs over the pavement and is a BU of its own.
const alone=(L,h)=>[L,h]
const cement='#c9b795',maroon='#8c2f2b'

// CP 5642 · no. 2, one low storey with a lattice over the roof.
const crema='#ecd9bf',lattice='#b8674a'
const dos={trim:'#d9b89a',plain:true,dado:['#e3c3ac',.34],
 ground:[mouth(.19,1.043,'#a29a8e',2.213,'chapaVertical'),grill(.643,1.487,iron,.893,2.107)],cap:['calado',0,.713,lattice]}

// CP 5643 · no. 4. The bar keeps its shutter down in both photographs and
// is not in the business list, so it is drawn without any sign.
const ocre='#e9bd80'
const cuatro={trim:'#f1d3a0',plain:true,dado:['#b5613f',.613,'ladrillo'],
 ground:[door(.107,1.337,'#e9e8e1','portal',2.587),pane(.463,1.913,'arco',.06,2.487,maroon),pane(.813,1.647,'rombos',.973,2.087,maroon)],
 patches:[[.463,2.713,.06,2.787,'#a99a83','mamposteria']],
 upper:[pane(.217,.913,'carbon',.063,2.213,'#efe6d5'),pane(.497,.913,'carbon',.063,2.213,'#efe6d5'),pane(.813,.913,'carbon',.063,2.213,'#efe6d5')],
 rails:[rail(.5,8.113,.947,maroon)],slab:'#e4b77c',ledges:[[.893,.813,3.487,.587,.787,'#dedcd4',.413]],cap:['calado',0,.713,'#c98458']}

// CP 5644 · no. 6.
const seis={trim:'#d8d2b0',plain:true,dado:['#d9d3a6',1.013,'crema'],
 ground:[pane(.243,1.487,'vidrio',.987,2.187,'#c9c6ba',chalk),pane(.693,2.587,'portal',.06,2.487,'#e6e8e6',chalk)],cap:['calado',0,.713,lattice]}

// CP 5645 · no. 8. White box over two storeys, with glass on both returns.
const marfil='#efeeea'
const ocho={trim:'#d5d4cf',plain:true,ground:[door(.253,.887,'#e9ebe9','portal',2.413),pane(.681,2.413,'seccional',.06,2.487,'#f4f4f1')],
 dado:['#e1dfda',.213],boxes:[[.473,4.413,.813,marfil,1,2,'media',3.013]],cap:['ático',0,.413,marfil]}

// CP 5646 · no. 10. Blue mosaic below, a white box with salmon courses.
const mosaico='#8f9bb0',salmon='#d9a38c',azul='#6d93a8'
const diez={trim:salmon,plain:true,groundOnly:true,patches:[[.5,4.087,-.6,3.587,mosaico,'cuadro']],
 ground:[pane(.361,2.013,'reja',.06,2.387,azul),pane(.833,.813,'reja',.06,2.387,azul)]}
const vuelo10={trim:salmon,plain:true,ground:[pane(.493,2.787,'galeria',.987,2.313,'#6b5241')],
 patches:[[.5,3.987,.012,.287,salmon],[.5,3.987,2.713,.213,salmon]],teja:true,cap:['remate',0,.413,'#f1f0ec']}

// CP 5647 · no. 12. Balconies to the west, a box to the east.
const tostado='#d0aa8a',claro='#e3cba4'
const bajo12={trim:claro,plain:true,groundOnly:true,dado:['#8c4631',.513],patches:[[.5,6.087,-.05,3.087,'#e8dfbd']],
 ground:[mouth(.223,2.087,'#3f3f41',2.487,'chapaVertical'),pane(.571,1.113,'persiana',.987,2.187,'#7a5142'),door(.867,1.187,'#7b4e30','liston',2.387)]}
const caja12={trim:claro,plain:true,ground:[pane(.5,2.413,'galeria',.913,2.387,'#6a4b3a')],upper:[pane(.5,2.413,'galeria',.913,2.387,'#6a4b3a')],
 ledges:[[.5,3.687,.013,.153,.043,claro],[.5,3.687,3.087,.153,.043,claro]],cap:['ático',0,.687,tostado]}
const balcon12={trim:claro,plain:true,rows:[[pane(.5,1.587,'galeria',.063,2.287,'#5c4338')],[pane(.5,1.587,'galeria',.063,2.287,'#7a5142')]],
 rails:[rail(.5,2.587,.713,iron)],slab:claro,shades:[[.5,2.413,.613,'#d8c39d',2,2]],cap:['ático',0,.687,tostado],
 roofFrame:[.5,2.413,1.287,3.613,'#3a3b3d',3]}

// CP 5648 · no. 14. White, with ribbed clay bands under the openings.
const barro='#d3976e',cal='#f1efe9'
const bajo14={trim:cal,plain:true,groundOnly:true,dado:['#c98c69',.987],
 ground:[mouth(.247,2.013,'#76594a',2.413,'chapaVertical'),door(.787,1.213,'#9a4f2b','liston',2.387)]}
const bandas=L=>[0,1].flatMap(n=>[[.5,L-.013,n*3.057+.153,.613,barro,'liston'],[.5,L-.013,n*3.057+2.713,.187,barro,'liston']])
const ventana14={trim:cal,plain:true,ground:[pane(.5,1.587,'mallorquina',.963,2.187,'#4e3a31')],upper:[pane(.5,1.587,'mallorquina',.963,2.187,'#7b3f2f')],
 patches:bandas(3.41),ledges:[[.5,1.887,5.327,.087,.287,'#a8583c']],cap:['ático',0,.413,cal]}
const balcon14={trim:cal,plain:true,loggias:[{from:0,t:.5,w:2.587,d:.893,wall:.713,guard:.413,kind:'barras',rail:'#f4f3ee',lining:cal,inside:'#e7e2d6',soffit:.313,
 relative:true,slots:[[.363,1.287,.063,2.187,'galeria','#8a6a52'],[.827,.687,.913,1.213,'media','#e9e6de']]}],patches:bandas(2.83),cap:['ático',0,.413,cal]}

// CP 5649 · no. 16. Rounded terraces at both ends and paired windows.
const arena='#cbb894',verde='#6f7f6c',porton='#1f4a3c'
const bajo16={trim:verde,plain:true,dado:['#c9b7a0',.887,'laja'],groundOnly:true,
 ground:[mouth(.187,1.887,porton,2.413,'chapaVertical'),door(.593,.987,'#2c4a3c','portal',2.413),pane(.787,.613,'liston',.413,1.313,porton)]}
const faja=(L,n)=>Array.from({length:n},(_,k)=>[.5,L-.013,k*3.087+.012,.213,verde])
const corredor=(w,n=0)=>({from:n,t:.5,w,d:.547,wall:.247,guard:.787,kind:'balaustre',rail:'#f2efe4',lining:arena,inside:'#b8a482',soffit:.287,
 relative:true,slots:[[.413,1.213,.063,2.187,'cerrada','#e7e3d7'],[.847,.513,.913,1.187,'media','#e9e6de']]})
const par=[[.147,.947],[.313,.947],[.687,.947],[.853,.947]].map(([t,w])=>pane(t,w,'persiana',.587,2.187,chalk))
const centro16={trim:verde,plain:true,ground:par,upper:par,patches:faja(7.15,2),rails:[],
 shades:[[.23,2.413,.413,'#d6cfa8',1,1,7],[.77,2.413,.413,'#d6cfa8',1,1,7]],teja:true}
const oeste16={trim:verde,plain:true,loggias:[corredor(2.987)],patches:faja(3.53,2),shades:[[.5,2.787,.613,'#d9d6c4',1,1,8]],teja:true}
const este16={trim:verde,plain:true,ground:[mouth(.553,2.587,porton,2.713,'chapaVertical')],
 loggias:[corredor(2.987,1)],patches:[1,2].map(k=>[.5,3.507,k*3.087+.012,.213,verde]),shades:[[.5,2.787,.613,'#d9d6c4',2,2,8]],teja:true}

// CP 5650 · no. 20, six storeys and the dark sheet on the party wall.
const melocoton='#e6cbae',losa='#f3efe4',chapa='#7b7d80',baranda20='#2f5a4a'
const bajo20={trim:losa,plain:true,dado:['#a39b91',.813,'sillar'],groundOnly:true}
const shut=(t,b=.887,m='persiana')=>pane(t,1.187,m,b,2.213,chalk)
const cintas=(L,n)=>Array.from({length:n},(_,k)=>[.5,L-.013,k*3.053+.012,.247,losa])
const ventanas20={trim:losa,plain:true,ground:[shut(.327),shut(.873)],upper:[shut(.327),shut(.873)],patches:cintas(4.03,4)}
const balcon20={trim:losa,plain:true,patches:cintas(3.82,4),
 loggias:[{from:0,t:.687,w:2.113,d:.953,wall:.247,guard:.887,kind:'barras',rail:baranda20,lining:melocoton,inside:'#d6b998',soffit:.213,
  relative:true,slots:[[.5,1.413,.063,2.187,'cerrada','#dcd8cc']]}]}
const esquina20={trim:losa,plain:true,rows:[...[1,2,3,4].map(()=>[pane(.5,1.187,'galeria',.063,2.187,chalk)])],
 rails:[rail(.5,1.813,1.187,baranda20)],slab:losa}

const lado=(tone,extra={})=>({...blank(tone),...extra})
export const comba=[
 [20092,17,'-1159.4,-231.8/-1164.4,-232.1/1','72a',house([18,0,-1164.4,-232.1,9,-1158.1,-248.3],crema,alone(1,3.337),[-1159.4,-231.8],dos,blank(cement))],
 [20092,16,'-1158.9,-238.1/-1159.4,-231.8/1','72a',lado('#c8c0ae',{cap:['ático',0,.513,'#c8c0ae']})],
 [20093,19,'-1165.5,-232.2/-1173.8,-232.8/2','72b',house([20,0,-1173.8,-232.8,10,-1163.3,-247.3],ocre,[2,6.187],[-1165.5,-232.2],cuatro,blank('#d9b98a'))],
 [20094,0,'-1172.1,-240.8/-1172.4,-236.4/3','72b',house([5,0,-1172.1,-240.8,2,-1174.2,-236.5],'#d9b98a',[3,8.713],[-1165.5,-232.2],{},blank('#d9b98a'))],
 [20098,8,'-1174.5,-232.9/-1179.4,-233.2/1','72c',house([9,0,-1179.4,-233.2,4,-1173.4,-248.2],'#eee8c9',[1,3.413],[-1174.5,-232.9],seis,blank(cement))],
 [20099,7,'-1179.4,-233.2/-1184.4,-233.6/3','72d',house([8,0,-1184.4,-233.6,4,-1182.6,-238.9],marfil,[3,9.587],[-1179.4,-233.2],ocho,blank(cement))],
 [20104,13,'-1184.8,-233.6/-1188.9,-234.1/2','72e',house([15,0,-1189.3,-234.1,7,-1183.8,-241.9],cal,[2,6.187],[-1184.8,-233.6],diez,blank(cal))],
 [20103,0,'-1184.8,-233.6/-1184.9,-232.8/1','72e',flight([4,0,-1184.8,-233.6,2,-1188.9,-233.3],cal,1,3.087,[-1184.8,-233.6],3,lado(cal,{ground:[pane(.5,.413,'galeria',.987,2.213,'#6b5241')]}),blank(cal))],
 [20103,1,'-1184.9,-232.8/-1188.9,-233.3/1','72e',{...blank(cal),...vuelo10}],
 [20106,19,'-1189.9,-234.2/-1193.6,-234.6/3','72f',house([22,0,-1196.9,-235,11,-1195.7,-252.8],tostado,[3,9.387],[-1189.9,-234.2],{...bajo12,ground:[pane(.287,1.113,'persiana',.987,2.187,'#7a5142'),door(.727,1.187,'#7b4e30','liston',2.387)]},blank('#c6a27c'))],
 [20106,20,'-1193.6,-234.6/-1196.2,-234.9/3','72f',lado(tostado,{...balcon12,dado:bajo12.dado,ground:[mouth(.5,2.087,'#3f3f41',2.487,'chapaVertical')],patches:[[.5,2.607,-.05,3.087,'#e8dfbd']]})],
 [20105,0,'-1193.7,-233.7/-1193.6,-234.6/2','72f',flight([4,0,-1193.7,-233.7,2,-1189.9,-234.2],tostado,2,3.129,[-1189.9,-234.2],1,blank(tostado),blank(tostado))],
 [20105,3,'-1190,-233.3/-1193.7,-233.7/2','72f',{...blank(tostado),...caja12}],
 [20109,14,'-1200.3,-235.4/-1203.7,-235.7/3','72g',house([16,0,-1204.2,-235.8,8,-1196.4,-242.4],cal,[3,9.187],[-1200.3,-235.4],{...bajo14,ground:[bajo14.ground[0]].map(([,...r])=>[.5,...r])},blank('#d8d2c5'))],
 [20109,12,'-1196.8,-236/-1200.2,-236.3/3','72g',lado(cal,{...bajo14,ground:[door(.433,1.213,'#9a4f2b','liston',2.387)]})],
 [20108,0,'-1200.4,-234.5/-1203.8,-234.8/2','72g',flight([4,0,-1200.4,-234.5,2,-1203.7,-235.7],cal,2,3.062,[-1200.3,-235.4],2,ventana14,blank(cal))],
 [20107,0,'-1200.3,-235.4/-1200.2,-236.3/2','72g',flight([5,0,-1200.3,-235.4,2,-1196.8,-236],cal,2,3.062,[-1200.3,-235.4],2,blank(cal),blank(cal))],
 [20107,4,'-1197.5,-235/-1200.3,-235.4/2','72g',{...blank(cal),...balcon14}],
 [20112,3,'-1204.9,-235.9/-1208.4,-236.3/3','72h',house([4,0,-1208.4,-236.3,2,-1204.9,-236.5],arena,[3,9.261],[-1204.9,-235.9],este16,blank(arena))],
 [20114,9,'-1208.4,-236.3/-1215.5,-237.1/3','72h',house([14,0,-1219.6,-237.6,7,-1204.9,-236.5],arena,[3,9.261],[-1204.9,-235.9],bajo16,blank(arena))],
 [20114,11,'-1215.4,-237.7/-1218.9,-238.2/3','72h',lado(arena,{dado:bajo16.dado})],
 [20111,0,'-1219,-237.6/-1218.9,-238.2/2','72h',flight([4,0,-1219,-237.6,2,-1215.4,-237.7],arena,2,3.087,[-1204.9,-235.9],1,blank(arena),blank(arena))],
 [20111,3,'-1215.5,-237.1/-1219,-237.6/2','72h',{...blank(arena),...oeste16}],
 [20113,0,'-1215.6,-236.2/-1215.5,-237.1/2','72h',flight([4,0,-1215.6,-236.2,2,-1208.4,-236.3],arena,2,3.087,[-1204.9,-235.9],1,blank(arena),blank(arena))],
 [20113,3,'-1208.5,-235.3/-1215.6,-236.2/2','72h',{...blank(arena),...centro16}],
 [20119,7,'-1222.3,-238/-1226.1,-238.4/5','72i',house([11,0,-1232.7,-239.2,5,-1219.6,-237.6],melocoton,[5,15.387],[-1222.3,-238],{...bajo20,ground:[mouth(.293,1.987,'#8d8b88',2.513,'chapaVertical'),grill(.787,.987,chalk,.987,2.187)]},blank(melocoton))],
 [20119,8,'-1226.1,-238.4/-1230.1,-238.9/5','72i',lado(melocoton,{...bajo20,ground:[mouth(.247,1.587,'#46698a',2.413,'chapaVertical'),door(.727,1.013,'#2b2b2d','portal',2.413)]})],
 [20119,9,'-1230.1,-238.9/-1232,-239.2/5','72i',lado(melocoton,esquina20)],
 [20117,0,'-1230.2,-237.9/-1230.1,-238.9/4','72i',flight([4,0,-1230.2,-237.9,2,-1226.1,-238.4],melocoton,4,3.077,[-1222.3,-238],1,blank(melocoton),blank(melocoton))],
 [20117,3,'-1226.2,-237.4/-1230.2,-237.9/4','72i',{...blank(melocoton),...ventanas20}],
 [20118,0,'-1226.2,-237.4/-1226.1,-238.4/4','72i',flight([4,0,-1226.2,-237.4,2,-1222.3,-238],melocoton,4,3.077,[-1222.3,-238],1,blank(melocoton),blank(melocoton))],
 [20118,3,'-1222.4,-237/-1226.2,-237.4/4','72i',{...blank(melocoton),...balcon20}],
 [20120,1,'-1232.2,-242.1/-1229.7,-256.8/6','72i',house([17,0,-1232.3,-241.9,8,-1216.5,-255.2],melocoton,[6,18.387],[-1222.3,-238],{...blank(chapa),finish:'chapaVertical'},{...blank(melocoton),cap:['barras',2,.913,'#3b5c86']})],
 [20121,0,'-1224.9,-241.1/-1228.2,-241.5/7','72i',house([6,0,-1224.9,-241.1,3,-1226.5,-245.9],melocoton,[7,21.187],[-1222.3,-238],{},blank(melocoton))]
]
