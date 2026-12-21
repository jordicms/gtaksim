import {blank,outline,pane,ivory,blind} from './casas.js'

// From Amèrica the tall narrow part of CP 1335 is the second
// gable over the entrance, not a row of third-floor windows.
// Keep the two existing junctions in the footprint for the porch.
const white='#fbfaf5',grey='#b4b1b2',cold='#7b7877',cream='#f2d9bf',red='#b28965'
const a=[-248.4,-323.5],b=[-212.7,-316.7],c=[-187.4,-311.5]
const low=(w,h=4.359)=>outline(w,grey,a,[1,h])
const dull=blank(grey),wood='#946546'
const jamb=t=>[t,.094,1.255,2.245,.188,grey]
const shut=(t,w)=>blind(t,w,1.548,3.271)
const ochre='#e6ac6c',mustard=blank(ochre)
const regular=(t,w)=>pane(t,w,'vidrio',.898,2.282,white,ivory)
const upright=t=>[t,.339,.089,5.898,.316,'#c4854a']
const folds=(t,w)=>[t,w,5.52,.118,.268,white]
export const linterna=[
 [1222,0,'-244.7,-317.2/-244.9,-317.2/1','34ac',low([18,9,-248.8,-317.6,17,-244.6,-318.4])],
 [1222,5,'-245.2,-316.8/-248.5,-317.1/1','34ab',{...dull,ground:[pane(.542,1.655,'galeria',.334,3.046,white)]}],
 [1222,10,'-249,-317.6/-248.4,-323.5/1','34ac',{...dull,ground:[shut(.527,.682),shut(.841,.735)],
   archMould:[.142,1.554,3.502,grey],patches:[[.142,1.563,1.282,2.221,'#c3c0be']],
   ledges:[jamb(.002),jamb(.283),[.672,4.316,4.157,.205,.28,white]]}],
 [1223,0,'-240.2,-322.7/-245.4,-323.2/3','34ac',low([4,2,-245.3,-324.5,3,-240,-324],6.223)],
 [1223,1,'-245.4,-323.2/-245.3,-324.5/3','34ac',{...dull,pitch:[.671,5.33,.587,cold,.547,.688],frontons:[[.539,2.532,6.119,.646,.085,grey,cold]],
   ledges:[[.523,2.634,6.065,.16,.29,white]]}],
 [1224,0,'-232.4,-320.4/-236.4,-320.8/1','34af',{...low([18,9,-238.1,-328.2,17,-231.8,-327.4],3.928),ridge:[8.028,1.472,3.328,.28,cold,null,3.707,.2]}],
 [1225,0,'-245.4,-323.2/-248.4,-323.5/2','34ac',low([11,5,-247.4,-328.5,10,-245.3,-324.5])],
 [1225,1,'-248.4,-323.5/-247.9,-328.4/2','34ac',{...dull,ground:[shut(.428,.976),shut(.91,.606)],pitch:[1.732,8.498,1.113,cold,.632,6.496],
   ledges:[[.454,4.584,4.157,.205,.277,white]],frontons:[[1.093,11.771,4.37,1.762,.062,grey,cold]],
   flues:[[1.854,5.717,1.902,.599,grey,'huecos']]}],
 [1225,7,'-247.3,-328.9/-239.6,-328.2/2','34i',{...dull,ground:[pane(.364,1.683,'persiana',.595,3.45,white)]}],
 [1226,0,'-240.4,-319.6/-245.7,-320.1/2','34ab',low([4,2,-245.4,-323.2,3,-240.2,-322.7])],

 // The two eaves are at different depths above the palms.
 [1247,0,'-214.4,-316.8/-220.3,-317.2/2','34ah',{...outline([4,2,-219.8,-325.2,3,-213.9,-324.8],cream,b,[2,6.392]),
   ground:[regular(.255,1.493),regular(.746,1.478)],upper:[pane(.257,1.291,'media',.792,2.119,white),blind(.761,1.328)],
   ledges:[[.5,6.416,6.083,.277,.674,white],folds(.254,1.568),folds(.759,1.535)],
   hip:[8.081,1.07,.518,0,1.873,undefined,3.909,red]}],
 [1247,1,'-220.3,-317.2/-219.8,-325.2/2','34ah',{...blank(cream),upper:[regular(.397,1.42)],ledges:[[.5,8.255,6.083,.277,.67,white]]}],
 [1248,0,'-201.1,-317/-204.5,-317.2/1','34ai',outline([4,2,-204.3,-320.3,3,-200.9,-320.1],cream,b,[1,3.118])],
 [1249,0,'-212.7,-316.7/-214.4,-316.8/2','34ah',outline([11,5,-204.1,-323,10,-210.1,-316.6],cream,b,[2,6.392])],
 [1249,7,'-204.5,-317.2/-204.6,-314.9/2','34ai',{...blank(cream),ledges:[[.442,4.819,6.08,.281,.651,white]]}],
 [1249,8,'-204.6,-314.9/-210.2,-315.2/2','34ai',{...blank(cream),ground:[regular(.75,1.733),regular(.22,1.759)],
   hip:[9.694,1.314,.571,2.268,0,undefined,3.748,red],flues:[[.604,3.168,2.405,.647,'#d7bb9c','huecos']],
   ledges:[[.312,8.492,6.073,.283,.681,white],[.387,6.475,5.681,.183,.263,ivory]],
   loggias:[{t:.487,w:5.186,d:1.291,from:1,to:1,relative:true,wall:.214,soffit:.244,guard:1,kind:'baranda',rail:white,inside:'#cb9169',
      lining:cream,slots:[[.267,1.959,.12,2.321,'persiana',white],[.739,1.743,.12,2.322,'media',white]]}]}],
 [1250,0,'-210.2,-315.2/-212.8,-315.4/1','34ah',{...outline([4,2,-212.7,-316.7,3,-210.1,-316.6],cream,b,[1,3.206]),loggias:[{from:0,to:0,t:.516,w:2.271,d:1.006,guard:0,wall:0,soffit:.378,
    walkIn:true,lining:cream,inside:'#dec2a9',slots:[[.498,1.459,.314,2.291,'nogal',wood]]}],
    patches:[[.5,2.353,3.276,.887,white,'baranda']]}],

 // Only the part visible over the shared green screen at the cell limit.
 [1214,0,'-178.6,-310.9/-187.4,-311.5/2','34al',{...outline([11,5,-169.2,-317.3,10,-169.8,-310.2],ochre,c,[2,6.163]),ground:[regular(.431,1.696)],upper:[regular(.424,1.688),regular(.844,1.022)],
   ledges:[[.507,9.496,5.938,.217,.526,'#ffdea2']],hip:[7.129,.939,.422,0,.346,undefined,3.465,'#be8151']}],
 [1214,1,'-187.4,-311.5/-186.8,-318.7/2','34al',{...mustard,ledges:[[.504,7.874,5.938,.217,.548,'#ffdea2']]}],
 [1214,10,'-169.8,-310.2/-178.6,-310.9/2','34al',{...mustard,ground:[regular(.131,.451),regular(.296,.478),regular(.47,.489)],upper:[regular(.132,.451),regular(.295,.478),regular(.47,.489),regular(.8,1.544)],
   ledges:[upright(.043),upright(.211),upright(.385),upright(.553),[.511,9.274,5.963,.192,.527,ivory]],
   ridge:[7.89,1.03,4.34,.318,'#b67e52']}],
 [1216,0,'-173,-317.6/-182,-318.3/1','34al',outline([4,2,-181.8,-320.8,3,-172.8,-320.1],ochre,c,[1,3.066])],
 [1217,0,'-169.9,-309.7/-175.1,-310.1/1','34al',{...outline([6,3,-178.6,-309.9,5,-169.8,-310.2],ochre,c,[1,3.16]),ground:[regular(.375,1.713)]}],
 [1217,2,'-175.2,-309.6/-178.6,-309.9/1','34al',{...mustard,ground:[pane(.481,1.585,'liston',.044,2.439,wood)]}],
 [1218,0,'-173.2,-308.5/-167.3,-308/1','34al',{whole:[4,2,-167.6,-304,3,-173.5,-304.5],domestic:true,align:c,plain:true,ground:[],
   shelter:{points:[3,2,1,0],n:1,top:2.631,tilt:.123,colour:'#b88d67',metal:'#976551'}}]
]
