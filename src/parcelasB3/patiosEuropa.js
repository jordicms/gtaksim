import {blank,outline,pane,grille,canopy} from './casas.js'

// The large white wall on Europa is NOT the entrance. The upper
// shutter and the garage turn towards the small cul-de-sac (34cp).
const white='#fbfaf3',wall=blank(white),shade='#ece4d7',tile='#dcb187'
const dark='#665045',rock='#b29e88',grey='#999391'
const home=[-223.5,-294],patio=[-224.9,-277.6],bars=[-209.8,-276.2]
const h=(p,a=home,k=5.798)=>outline(p,white,a,[2,k])
const l=(p,a=home,k=3.032)=>outline(p,white,a,[1,k])
const low=(t,w)=>pane(t,w,'mallorquina',.652,2.127,white)
const trim=(t,w,y,c=white)=>[t,w,y,.352,.164,c,false]
const slider=(t,w)=>pane(t,w,'galeria',.156,2.385,grey)
const small=(t,w=1.177)=>pane(t,w,'persiana',.837,2.235,'#bebeb6')
const stonePier={post:.36,soffit:.222,inside:shade,pier:['mamposteria',rock]}
export const patiosEuropa=[
 [947,0,'-226.9,-286.1/-233.3,-286.5/1','34cq',l([6,3,-223.5,-294,5,-226.7,-289.6])],
 [947,1,'-233.3,-286.5/-232.9,-294.5/1','34co',{...wall,ground:[small(.521)],hoods:[trim(.5,8.35,2.831)]}],
 [947,2,'-232.9,-294.5/-223.5,-294/1','34cq',{...wall,hip:[7.956,.979,.396,0,0,undefined,3.911,tile]}],
 [947,3,'-223.5,-294/-223.7,-289.5/1','34cq',{...wall,ground:[small(.407,2.253)]}],
 [948,0,'-223.5,-294/-232.9,-294.5/2','34cq',h([4,2,-232.7,-298,3,-223.3,-297.5])],
 [948,2,'-232.7,-298/-223.3,-297.5/2','34co',{...wall,pitch:[.982,3.557,0,'#e1bf9c',.216,.223],
   ledges:[canopy(.5,9.814,.271,5.711)],hoods:[trim(.5,9.641,2.759)],
   dado:['#b8b2a7',2.68,'sillar']}],
 [948,3,'-223.3,-297.5/-223.5,-294/2','34cp',{...wall,upper:[low(.478,1.485)],ground:[pane(.497,2.968,'persiana',.069,2.213,white)],
    ledges:[[.499,4.649,5.615,.178,1.241,white]],hoods:[trim(.486,3.817,5.826)]}],
 [949,0,'-223.7,-289.5/-223.9,-286/1','34cq',{...l([4,2,-226.9,-286.1,3,-226.7,-289.6]),cornerPorch:{width:3.294,depth:2.819,post:.292,soffit:.254,inside:shade,
    windows:[[.949,1.125,.548,2.188,'vidrio','#8b9b9e'],[2.319,1.129,.584,1.866,'persiana',white]],
    stair:['front',1.329,1.648,3,.306,.179,'piedra','#c58b72','barras',white]}}],
 [949,3,'-226.7,-289.6/-223.7,-289.5/1','34cq',{...wall,porticoSide:true}],

 // F1285. The house is well inside its paved yard. Its low porch
 // wraps around to the pool. The balcony looks down the yard.
 [950,0,'-233.1,-261.2/-236.3,-261.4/1','34cr',l([5,2,-238.1,-261.5,4,-232.9,-263.7],patio,2.345)],
 [951,0,'-224.9,-277.6/-223.9,-277.5/1','34cr',l([5,2,-224.4,-271.5,4,-225.2,-274.2],patio,2.988)],
 [951,1,'-223.9,-277.5/-224.4,-271.5/1','34cr',{...wall,loggias:[{from:0,to:0,t:.495,w:5.846,d:.915,walkIn:true,soffit:.241,guard:0,wall:0,lining:white,
    inside:shade,posts:[[.09,.322,.03],[.93,.327,.023]],slots:[[.465,1.278,.086,2.212,'nogal',dark]]}],
    ledges:[[.088,.342,-.11,2.848,.045,rock],[.919,.364,-.12,2.836,.045,rock]]}],
 [952,0,'-225.2,-274.2/-231.4,-274.6/2','34cr',h([6,3,-234.5,-272.9,5,-224.9,-277.6],patio,5.965)],
 [952,3,'-234.5,-272.9/-234.1,-278.3/2','34cr',{...wall,upper:[small(.63)]}],
 [952,4,'-234.1,-278.3/-224.9,-277.6/2','34cr',{...wall,ground:[grille(.711,1.118)],upper:[small(.492)],hoods:[trim(.729,1.684,2.487)]}],
 [952,5,'-224.9,-277.6/-225.2,-274.2/2','34cr',{...wall,upper:[pane(.527,1.517,'persiana',.265,2.238,white)],hoods:[trim(.515,2.091,5.324,dark)],
    pitch:[1.37,9.186,.245,tile,2.113,.097],rails:[[.741,4.947,1.151,'balaustre',white,1,1]],
    railPiers:[[.06,.224,1.122,white],[1.423,.219,1.122,white]]}],
 [953,0,'-225.6,-268.8/-225.1,-268.7/1','34cr',l([6,3,-228.5,-265.5,5,-228.2,-269],patio)],
 [953,1,'-225.1,-268.7/-225.4,-265.3/1','34cr',{...wall,porticoSide:true}],
 [953,2,'-225.4,-265.3/-228.5,-265.5/1','34cr',{...wall,cornerPorch:{...stonePier,width:2.963,depth:3.315}}],
 [954,0,'-228.4,-266.9/-234.9,-267.3/1','34cr',{...l([9,4,-231.4,-274.6,8,-228.2,-269],patio),ground:[slider(.376,2.642)],hip:[6.233,.862,.196,0,2.515,undefined,3.195,tile]}],
 [954,6,'-225.4,-271.6/-225.6,-268.8/1','34cr',{...wall,ground:[slider(.473,1.754)]}],

 // F1286. Grey shutter over a very short canopy. The low wing
 // towards the western edge of the yard is perpendicular to it.
 [955,0,'-198.6,-258.9/-202.7,-259.1/1','34cr',{...l([7,3,-204.4,-265.7,6,-197.9,-268.3],bars),ground:[slider(.491,2.731)]}],
 [955,5,'-198.7,-268.4/-197.9,-268.3/1','34cr',{...wall,hoods:[trim(.497,5.886,2.815)]}],
 [956,0,'-204,-275.8/-206.1,-276/1','34cr',l([4,2,-206.1,-276.8,3,-204,-276.7],bars,2.741)],
 [956,2,'-206.1,-276.8/-204,-276.7/1','34cr',{...wall,hoods:[trim(.5,2.274,2.467)]}],
 [957,0,'-204,-275.8/-204.1,-274.8/2','34cr',h([4,2,-206.2,-275,3,-206.1,-276],bars,5.747)],
 [957,2,'-206.2,-275/-206.1,-276/2','34cr',{...wall,upper:[small(.498,1.016)],ground:[pane(.519,1.278,'liston',.065,2.38,white)]}],
 [958,0,'-204.4,-265.7/-210.5,-266.1/2','34cr',{...h([10,5,-204.1,-274.8,9,-204.2,-268.7],bars,5.759),upper:[small(.378)]}],
 [958,1,'-210.5,-266.1/-209.8,-276.2/2','34cr',{...wall,upper:[small(.519)]}],
 [958,2,'-209.8,-276.2/-206.1,-276/2','34cr',{...wall,pitch:[1.586,9.484,-.541,tile,7.823,.029],ledges:[[.512,3.819,5.576,.177,.195,white]]}],
 [958,6,'-204,-275.8/-198.3,-275.4/2','34cr',{...wall,ledges:[[.5,5.724,5.651,.131,.158,white]]}],
 [958,7,'-198.3,-275.4/-198.7,-268.4/2','34cr',{...wall,ground:[slider(.49,3.277)],upper:[small(.252),small(.674)]}]
]
