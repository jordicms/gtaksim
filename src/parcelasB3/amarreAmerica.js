import {blank,outline,pane,ivory} from './casas.js'

// The two neighbouring garages face different streets. The dark
// opening on Amèrica lines up with BU 942 just inside the boundary.
// The white garage on Europa has a taller body above it (34cy).
const white='#fbfaf3',grey='#e6e5de',slate='#3c424c',wood='#925335'
const south=[-257.7,-254.4],north=[-254.9,-299.6]
const wall=blank(white),roller=(t,w,c=slate)=>pane(t,w,'persiana',.861,2.184,c)
const trim=(t,w,y,d=.227)=>[t,w,y,.227,d,grey]
const tile=(t,w,y)=>[t,w,y,.48,.218,white,false]
const rear=(t,w)=>pane(t,w,'galeria',.111,2.264,'#858d90')
const sill={dado:['#c17d64',.432]}
export const amarreAmerica=[
 [940,0,'-247.4,-249/-247.5,-247.5/1','34cl',{whole:[4,2,-258.1,-248.2,3,-258,-249.7],align:south,domestic:true,ground:[],plain:true,
    shelter:{points:[2,1,0,3],top:3.083,n:2,metal:grey,colour:white}}],
 [941,0,'-247.2,-259.2/-255.3,-259.7/1','34ck',outline([9,4,-252.1,-262.4,8,-246.9,-259.2],white,south,[1,3.027])],
 [942,0,'-257.7,-254.4/-260.8,-254.6/1','34cm',outline([5,2,-260.5,-260.1,4,-256.1,-254.3],white,south,[1,2.611])],
 [942,1,'-260.8,-254.6/-260.5,-260.1/1','34ck',{...wall,loggias:[{from:0,to:0,t:.464,w:3.547,d:.424,walkIn:true,guard:0,wall:0,soffit:.301,inside:slate,lining:white}],
   ledges:[trim(.493,5.311,2.297,.125)]}],
 [943,0,'-247.4,-249/-258,-249.7/2','34cl',{...outline([9,4,-255.8,-259.8,8,-247,-253.8],white,south,[2,6.382]),upper:[roller(.241,1.47),roller(.788,1.371)],
    ground:[rear(.34,3.266),rear(.725,3.23)],ledges:[trim(.5,10.94,6.181)]}],
 [943,1,'-258,-249.7/-257.7,-254.4/2','34cm',{...wall,ground:[pane(.337,1.031,'liston',.066,2.42,slate),roller(.77,1.185)],
    upper:[roller(.65,1.363)],ledges:[trim(.469,5.146,6.164),trim(.177,2.618,3.091,2.411),[.418,.302,-.281,3.451,2.431,white,2.173]]}],
 [943,3,'-256.1,-254.3/-255.8,-259.8/2','34ck',{...wall,upper:[roller(.392,1.324)],ledges:[trim(.39,4.421,3.152),trim(.5,5.668,6.183)]}],
 [943,5,'-255.3,-259.7/-247.2,-259.2/2','34ck',{...wall,upper:[roller(.219,1.358),roller(.704,.789)]}],
 [943,6,'-247.2,-259.2/-247.5,-253.9/2','34cl',{...wall,upper:[roller(.58,1.417)],ground:[rear(.441,2.42)]}],
 [943,8,'-247,-253.8/-247.4,-249/2','34cl',{...wall,ground:[rear(.493,2.833)],ledges:[trim(.472,5.278,3.107)]}],

 [944,0,'-251.1,-290.1/-255.3,-290.3/2','34ci',{...outline([4,2,-254.9,-299.6,3,-250.8,-299.4],white,north,[2,5.76]),upper:[roller(.409,1.312,white)]}],
 [944,1,'-255.3,-290.3/-254.9,-299.6/2','34cy',{...wall,...sill,upper:[pane(.312,1.441,'media',.672,2.135,white),roller(.733,1.444,white)],
    ledges:[trim(.5,9.522,5.618)]}],
 [944,2,'-254.9,-299.6/-250.8,-299.4/2','34cz',{...wall,...sill,ground:[pane(.519,3.012,'liston',.057,2.318,white)],
    hip:[9.274,.661,.262,0,0,undefined,2.024,'#d7c2a8']}],
 [944,3,'-250.8,-299.4/-251.1,-290.1/2','34cn',{...wall,ledges:[trim(.493,9.534,5.622)]}],
 [945,0,'-248,-290/-251.1,-290.1/1','34ci',{...outline([5,2,-250.8,-299.4,4,-243.5,-289.8],white,north,[1,3.33]),ground:[rear(.434,2.252)]}],
 [945,2,'-250.8,-299.4/-243.3,-299.1/1','34cg',{...wall,...sill,ground:[pane(.561,1.48,'media',1.076,2.404,white,'#8e928c')],
    hip:[9.42,.994,.319,1.757,0,undefined,4.266,'#d19f76']}],
 [946,0,'-243.3,-299.1/-241.5,-299/1','34cn',{...outline([7,3,-242.1,-287.2,6,-243.5,-289.8],white,north,[1,3.33]),porticoSide:true}],
 [946,1,'-241.5,-299/-241.8,-291.4/1','34cn',{...wall,cornerPorch:{width:3.968,depth:1.756,post:.283,soffit:.301,inside:'#f2e7da',
    stair:['side',1.03,1.091,4,.32,.161,'piedra','#ba785d','barras','#655445'],
    windows:[[2.636,1.651,.67,2.135,'nogal',wood],[.946,1.395,.697,2.119,'galeria','#bcb299',true]]},
    ledges:[trim(.735,4.177,3.186)]}],
 [946,3,'-242.1,-287.2/-248.2,-287.7/1','34ci',{...wall,ground:[pane(.5,3.212,'galeria',.311,2.552,ivory)],hoods:[tile(.5,6.266,3.071)],
    hip:[2.997,.564,.2,0,0,undefined,1.516,'#d8a785']}]
]
