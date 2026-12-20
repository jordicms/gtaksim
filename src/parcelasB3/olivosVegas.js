import {blank,outline,pane,canopy} from './casas.js'

// The upper row over the olive tree runs across two Catastro shapes.
// The outer stair, enclosed corner and basement do not repeat with it.
const white='#fbf8ed',wood='#955834',gold='#debc84',tile='#d9b78e'
const datum=[-432.8,-262],base=w=>outline(w,white,datum,[2,6.364])
const low=w=>outline(w,white,datum,[1,3.126])
const wall=blank(white),chair='#fff8e9',grey='#c2cdc7'
const shutter=(t,w=1.301,s=.853)=>pane(t,w,'mallorquina',s,2.284,wood)
const lattice=(t,w=1.227)=>pane(t,w,'media',.831,2.232,grey,white)
const window=(t,w=1.569)=>pane(t,w,'galeria',.486,2.357,'#ccdad7')
const teak=(t,w)=>pane(t,w,'mallorquina',.167,2.392,'#b7794c')
const porch=(t,w,d)=>({from:0,to:0,walkIn:true,t,w,d,wall:0,guard:0,soffit:.251,lining:white,
 inside:'#b3a282',slots:[[.496,w*.511,.183,2.208,'mallorquina',wood]]})
export const olivosVegas=[
 [531,0,'-424.9,-249.9/-427.9,-250.1/1','33da',{whole:[4,2,-427.6,-253.6,3,-424.7,-253.4],align:datum,domestic:true,ground:[],plain:true,shelter:{points:[1,0,3,2],top:2.732,n:1,metal:wood,colour:'#b9ad9e'}}],
 [532,0,'-432,-276.3/-433.2,-276.3/2','33do',base([5,2,-432.9,-281.3,4,-431.7,-276.2])],
 [532,1,'-433.2,-276.3/-432.9,-281.3/2','33do',{...wall,upper:[window(.5,4.676)],ground:[lattice(.167,1.14),lattice(.672,1.396)],
   ledges:[canopy(.5,5.136,.349,3.012,white)]}],
 [533,0,'-431.6,-271.2/-432.3,-271.3/2','33do',base([6,3,-431.7,-276.2,5,-430.8,-271.2])],
 [533,1,'-432.3,-271.3/-432,-276.3/2','33dn',{...wall,ground:[lattice(.364),lattice(.72)],upper:[shutter(.348),shutter(.72)]}],
 [534,0,'-430.8,-271.2/-430.1,-271.1/2','33dn',base([5,2,-430.4,-266.1,4,-431.6,-271.2])],
 [534,3,'-431.9,-266.2/-431.6,-271.2/2','33dn',{...wall,ground:[lattice(.283),lattice(.697)],upper:[shutter(.25),shutter(.648)]}],
 [535,0,'-419.3,-259.4/-424.3,-259.7/2','33da',{...base([9,4,-414.1,-262.1,8,-414.3,-259.2]),ground:[teak(.475,2.413)],upper:[teak(.446,2.173)],
   rails:[[.493,4.692,.96,'balaustre',chair]],shades:[[.553,2.402,1.133,gold,1,1]]}],
 [535,6,'-404.2,-260/-414.2,-260.6/2','33cz',{...wall,upper:[shutter(.172,1.396),shutter(.763,2.167)],
   ground:[shutter(.187),teak(.479,1.425),teak(.858,1.549)],
   ledges:[canopy(.742,5.258,1.667,2.966,tile)],shades:[[.482,3.936,.841,gold,0,0,7]]}],
 [535,8,'-414.3,-259.2/-419.3,-259.4/2','33cz',{...wall,upper:[teak(.299,1.398),shutter(.689,1.543)],ground:[teak(.331,1.574)],
   rails:[[.499,4.989,1.149,'baranda',white]],shades:[[.469,4.277,.864,gold,1,1,7]]}],
 [536,0,'-428.4,-260/-428.3,-261.7/2','33cz',base([25,4,-431.9,-266.2,10,-431.4,-281.2,19,-403.4,-272.9,24,-424.3,-259.7])],
 [536,2,'-432.8,-262/-432.6,-266.3/2','33dp',{...wall,upper:[shutter(.269,1.12),shutter(.688,1.174)],ground:[lattice(.373)]}],
 [536,10,'-431.4,-281.2/-420.4,-280.6/2','33do',{...wall,ridge:[12.509,1.103,6.704,.339,tile,null,0,1.611],
   flues:[[.403,3.074,1.947,.494,white,'huecos']]}],
 [536,11,'-420.4,-280.6/-421.1,-269.4/2','33do',{...wall,upper:[shutter(.251),shutter(.666)]}],
 [536,19,'-403.4,-272.9/-404.1,-261.5/2','33cy',{...wall,pitch:[1.235,19.431,.452,tile,1.412,0],
   upper:[shutter(.208),shutter(.682)],ground:[lattice(.599)]}],
 [536,20,'-404.1,-261.5/-414.1,-262.1/2','33cz',{...wall,ledges:[canopy(.5,10.231,2.141,6.189,white)]}],
 [536,22,'-414.2,-260.8/-424.2,-261.5/2','33cz',{...wall,ledges:[canopy(.5,10.274,2.122,6.168,white)]}],
 [537,0,'-424.3,-259.7/-424.4,-258/2','33da',base([4,2,-428.6,-258.2,3,-428.4,-260])],
 [537,1,'-424.4,-258/-428.6,-258.2/2','33da',{...wall,upper:[shutter(.578,1.418)],shades:[[.581,2.154,.586,'#efc17d',1,1]]}],
 [538,0,'-419.3,-259.4/-419.5,-255.5/1','33da',low([8,4,-428.7,-256.5,7,-424.3,-259.7])],
 [538,1,'-419.5,-255.5/-424.5,-255.8/1','33da',{...wall,loggias:[porch(.505,4.587,2.515)],ledges:[canopy(.513,5.069,.335,3.067,wood)]}],
 [538,3,'-424.5,-256.3/-428.7,-256.5/1','33cz',{...wall,ground:[lattice(.484,1.782)]}],
 [539,0,'-428.7,-256.5/-433.2,-256.8/2','33dc',{...base([6,3,-428.3,-261.7,5,-428.6,-258.2]),upper:[shutter(.581,1.672)],ground:[lattice(.474,1.646)],
    rails:[[.493,4.234,1.121,'balaustre',chair]],shades:[[.475,3.794,1.095,gold,0,0,7]],
    hip:[7.282,1.02,.332,.369,3.963,undefined,3.551,tile],flues:[[.817,3.243,2.021,.441,white,'huecos']]}],
 [539,1,'-433.2,-256.8/-432.8,-262/2','33dc',{...wall,upper:[shutter(.284),shutter(.736)],ground:[lattice(.624,1.392)]}]
]
