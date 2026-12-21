import {blank,outline,pane,canopy,ivory} from './casas.js'

// The arched corner, not the rectangular service wing, looks across
// Europa. The tall end walls carry no invented balconies. On Àfrica
// the low walls curl back up to the blank staircase ends.
const white='#fbfaf4',terra='#c68b67',warm='#e6d9c6',wall=blank(white),shade='#cfb89e'
const a=[-342.2,-303.5],b=[-343.3,-290],c=[-318.6,-292.5],d=[-307.8,-303.9]
const low=(w,datum,h=3.154)=>outline(w,white,datum,[1,h])
const high=(w,datum,h=6.294)=>outline(w,white,datum,[2,h])
const shutter=(t,w)=>pane(t,w,'mallorquina',.786,2.211,white)
const brow=(t,w,y=5.583)=>canopy(t,w,.472,y,terra)
const grille=(t,w)=>pane(t,w,'media',.711,2.356,white,'#414145')
const slit=(t,h)=>[t,.393,h,1.171,'#929795','vidrio']
const arch=(w,deep,rise,t=.5,net=true)=>({from:0,to:0,t,w,d:deep,walkIn:true,guard:0,wall:0,soffit:.301,arc:[rise,white,.063,.193],
   inside:net?'#b8b4ad':'#826652',lining:white,slots:net?[[.5,w-.063,.086,2.746,'barras',ivory]]:[]})
const porch=(width,depth,arches)=>({width,depth,arches,post:.298,soffit:.292,inside:warm,
   windows:[[width*.511,width*.627,.079,2.373,'galeria','#88a399']]})
export const calEuropa=[
 [506,0,'-334.2,-296.8/-339.8,-297.1/2','34av',{...high([11,5,-342.2,-303.5,10,-334,-300.8],a),upper:[shutter(.472,1.294)],ground:[shutter(.588,1.765)],ledges:[brow(.47,1.759)]}],
 [506,2,'-339.8,-299.9/-342.4,-299.9/2','34au',{...wall,ledges:[[.528,2.742,2.837,.267,.452,white]]}],
 [506,3,'-342.4,-299.9/-342.2,-302.9/2','34au',{...wall,loggias:[arch(2.297,.254,1.061,.511)]}],
 [506,5,'-342.2,-303.5/-337.4,-303.4/2','34au',{...wall,upper:[shutter(.456,1.265)],ground:[shutter(.408,1.831)],ledges:[brow(.463,1.732)],
   flues:[[.68,3.555,1.204,.397,white,'curva']]}],
 [506,7,'-337.4,-303.8/-332.5,-303.5/2','34bg',{...wall,upper:[shutter(.562,1.451)],ground:[shutter(.374,1.628)],ledges:[brow(.56,2.004),brow(.379,2.073,2.471)]}],
 [506,8,'-332.5,-303.5/-332.6,-300.7/2','34bg',{...wall,upper:[shutter(.417,1.081)],ledges:[brow(.416,1.686)]}],
 [507,0,'-332.5,-303.5/-332.4,-304/1','34bg',low([7,3,-328.5,-296.5,6,-332.6,-300.7],a,3.193)],
 [507,1,'-332.4,-304/-328,-303.8/1','34bf',{...wall,porticoSide:true,aboveCorner:true,shoulders:[[0,1,1.048,.433]]}],
 [507,2,'-328,-303.8/-328.5,-296.5/1','34bg',{...wall,cornerPorch:porch(3.166,3.94,[1.076,1.419]),
   ledges:[brow(.243,3.494,2.988)]}],
 [508,0,'-330.3,-296.6/-334.2,-296.8/1','34av',{...low([5,2,-334,-300.8,4,-330.2,-300.5],a),ground:[pane(.419,2.681,'galeria',.163,2.441,'#ad9b88')]}],

 [502,0,'-334.7,-285.9/-339.8,-286.1/2','34aw',{...high([12,6,-341.4,-292,11,-334.6,-288.4],b),upper:[shutter(.278,1.349)],ground:[shutter(.549,1.772)],ledges:[brow(.28,1.841)],
    solar:[[.054,1.084,6,3,1.173,1.157,.102,.136]]}],
 [502,2,'-339.8,-286.9/-343.5,-287.1/2','34aw',{...wall,upper:[shutter(.737,1.195)],ground:[pane(.357,1.301,'portal',.067,2.384,'#49362c')],ledges:[brow(.339,2.464,2.428)]}],
 [502,3,'-343.5,-287.1/-343.3,-290/2','34aw',{...wall,loggias:[arch(2.043,1.328,.975,.524,false)]}],
 [502,5,'-341.5,-289.9/-341.4,-292/2','34au',{...wall,upper:[shutter(.438,1.083)]}],
 [502,6,'-341.4,-292/-336.1,-291.8/2','34au',{...wall,upper:[shutter(.655,1.168)],flues:[[.292,4.131,1.329,.417,white,'curva']]}],
 [503,0,'-332.1,-291.6/-336.1,-291.8/1','34au',low([8,4,-325.2,-290.3,7,-328,-291.4],b,2.728)],
 [503,3,'-325,-294/-325.2,-290.3/1','34aw',{...wall,ground:[pane(.494,3.089,'persiana',.122,2.347,'#f1e5d7')]}],
 [504,0,'-331,-284.5/-334.8,-284.7/1','34aw',{...low([7,3,-334.6,-288.4,6,-330.8,-288.8],b),ground:[pane(.517,2.596,'galeria',.136,2.486,'#a4a597')]}],
 [504,1,'-334.8,-284.7/-334.7,-285.9/1','34aw',{...wall,shoulders:[[0,1,-2.513,.349,.184,.922]]}],
 [505,0,'-341.4,-292/-341.5,-289.9/1','34aw',low([4,2,-343.3,-290,3,-343.2,-292.1],b,3.349)],
 [505,2,'-343.3,-290/-343.2,-292.1/1','34aw',{...wall,ground:[shutter(.48,1.121)],shoulders:[[0,1,2.556,.369,.221,.893]]}],

 // Recessed house with a cypress on one side. The high shutter is
 // on the face sixty centimetres behind the right-hand plane.
 [509,0,'-315.6,-291.4/-316,-286.7/2','34bi',high([13,6,-320.4,-285.1,12,-316.3,-291.5],c)],
 [509,7,'-323.2,-285.6/-322.8,-290.8/2','34bg',{...wall,upper:[shutter(.551,1.257)],ledges:[brow(.546,1.746)]}],
 [509,8,'-322.8,-290.8/-318.7,-290.7/2','34bh',{...wall,upper:[shutter(.326,1.362)],ledges:[brow(.326,1.989)],flues:[[.55,3.912,1.053,.454,white,'huecos']]}],
 [509,10,'-318.6,-292.5/-316.2,-292.3/2','34bh',{...wall,upper:[shutter(.509,1.658)],ledges:[brow(.509,2.196)]}],
 [510,0,'-318.6,-292.5/-318.5,-294.4/1','34bh',low([9,4,-314.6,-296,8,-316.2,-292.3],c)],
 [510,3,'-322.4,-296.3/-314.6,-296/1','34bh',{...wall,ground:[shutter(.162,1.913)],loggias:[{...arch(4.052,1.452,1.178,.642,false),
   slots:[[.493,3.917,.093,2.62,'galeria','#9eadae']]}],
   ledges:[brow(.488,7.994,2.91),[.622,4.502,2.742,.142,.863,'#f1d8ae']]}],
 [511,0,'-318.6,-292.5/-318.7,-290.7/1','34bh',low([5,2,-322.8,-290.8,4,-318.5,-294.4],c)],

 // Two narrow stair lights at different levels facing Europa.
 [512,0,'-301.8,-297.7/-306.5,-297.8/2','34bh',high([11,5,-307.9,-301.2,10,-301.7,-299.4],d)],
 [512,3,'-310.4,-298.4/-310.1,-301.3/2','34bh',{...wall,upper:[shutter(.529,1.163)],flues:[[.657,.907,1.104,.391,white,'curva']]}],
 [512,5,'-307.9,-301.2/-307.8,-303.9/2','34bh',{...wall,upper:[shutter(.494,1.064)]}],
 [512,6,'-307.8,-303.9/-299.4,-303.4/2','34bk',{...wall,upper:[shutter(.166,1.502)],ground:[grille(.164,1.437)],
   patches:[slit(.351,2.565),slit(.452,1.279)],ledges:[[.578,.451,.055,6.192,.234,white]],
   flues:[[.578,.216,1.005,.452,white,'curva']]}],
 [512,7,'-299.4,-303.4/-299.5,-300.1/2','34bk',{...wall,ground:[grille(.391,1.312)],upper:[pane(.458,1.515,'persiana',.713,2.184,white)]}],
 [513,0,'-299.4,-303.4/-295.2,-303.2/1','34bk',{...low([6,3,-297.6,-296.1,5,-299.5,-300.1],d,3.369),porticoSide:true,aboveCorner:true,shoulders:[[0,1,1.228,.156,.223,.737]]}],
 [513,1,'-295.2,-303.2/-295.5,-296/1','34bk',{...wall,cornerPorch:porch(3.948,3.761,[1.271,1.101]),
    ledges:[[.251,4.075,3.116,.152,.236,white]],shades:[[.251,3.871,1.937,'#f9eacc',0,0,9]]}],
 [514,0,'-297.6,-296.1/-301.8,-296.3/1','34bk',{...low([7,3,-301.7,-299.4,6,-297.5,-299.9],d),ground:[pane(.517,2.418,'galeria',.144,2.42,'#897557')]}]
]
