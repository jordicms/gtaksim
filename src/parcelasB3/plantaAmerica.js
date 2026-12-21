import {blank,outline,pane,ivory} from './casas.js'

// The two neighbouring entrances meet at the garages. The paired
// half-round openings on the street are recessed, not flat windows.
const milk='#fbf7e9',wood='#694433',clay='#b99b80',white='#f9f8f2'
const a=[-437.9,-362.7],b=[-413.5,-360.7],c=[-387.8,-355.5],d=[-364.7,-356.2]
const lower=(w,datum,t=milk,h=3.186)=>outline(w,t,datum,[1,h])
const brown=(t,w=1.36)=>pane(t,w,'mallorquina',.872,2.273,wood)
const glass=(t,w,y=.167,h=2.65)=>pane(t,w,'luna',y,h,'#8eabaa')
const door=(t,w)=>pane(t,w,'liston',.025,2.371,wood)
const smooth=blank(white),warm=blank(milk)
const arc=(t,w,r)=>({from:0,to:0,walkIn:true,t,w,d:2.368,guard:0,wall:0,soffit:.301,
 arc:[r,ivory,.082,.217],lining:milk,inside:'#b4a07d',slots:[[.465,1.647,1.049,1.755,'mallorquina',wood]]})
const blade='#b69d86',sand='#d6c5ad'
export const plantaAmerica=[
 [1009,0,'-419.7,-374.4/-423.4,-374.7/1','33bd',{...lower([5,2,-423,-379.4,4,-419.7,-374.7],a,white,2.661),ground:[pane(.487,2.672,'lacado',.07,2.265,'#ab7755')]}],
 [1010,0,'-433.5,-362.4/-437.9,-362.7/1','33ba',{...lower([13,6,-438.2,-374.1,12,-423.5,-361.8],a,milk,3.72),ground:[pane(.366,1.678,'mallorquina',1.312,2.754,wood),pane(.801,1.217,'liston',.492,2.828,wood)],
   hip:[11.469,1.441,.351,2.436,10.049,undefined,5.526,clay],flues:[[.824,2.967,2.063,.621,white,'huecos']]}],
 [1010,2,'-437.8,-364.4/-440.4,-364.5/1','33ba',{...warm,ground:[brown(.682)],shades:[[.662,2.291,.887,'#64845c',0,0,9]]}],
 [1010,3,'-440.4,-364.5/-440.1,-369.8/1','33bp',{...warm,ground:[brown(.548)]}],
 [1010,11,'-423.3,-364.7/-423.5,-361.8/1','33bc',{...warm,ground:[brown(.49)]}],
 [1010,12,'-423.5,-361.8/-433.5,-362.4/1','33bc',{...warm,loggias:[arc(.374,3.376,1.236),arc(.79,4.259,1.424)],ground:[],
   ledges:[[.5,10.293,3.553,.188,.384,ivory]]}],
 [1006,0,'-409.4,-360.5/-413.5,-360.7/1','33bd',{...lower([11,5,-414.9,-367.4,10,-401,-360.2],b),ground:[brown(.472,1.641)],hip:[12.268,1.522,.32,2.881,8.448,undefined,5.668,clay],
   flues:[[1.63,3.134,2.286,.597,white,'huecos']]}],
 [1006,2,'-413.5,-362/-416.4,-362.1/1','33bd',{...warm,ground:[brown(.518,1.466)]}],
 [1006,3,'-416.4,-362.1/-416.2,-367.4/1','33bd',{...warm,ground:[door(.36,1.515)]}],
 [1006,10,'-401,-360.2/-409.4,-360.5/1','33bd',{...warm,ground:[brown(.225,1.968),door(.547,1.415)]}],
 [1007,0,'-416.2,-374.6/-419.7,-374.7/1','33bd',{...lower([4,2,-419.3,-379.2,3,-416,-378.9],b,white,2.726),ground:[pane(.517,2.821,'persiana',.118,2.383,'#b18575')]}],
 [1008,0,'-401,-360.2/-401.1,-357.3/1','33bd',lower([4,2,-409.5,-357.7,3,-409.4,-360.5],b)],
 [1008,1,'-401.1,-357.3/-409.5,-357.7/1','33bd',{...warm,hip:[4.289,.878,.368,0,0,undefined,2.064,clay],loggias:[arc(.222,3.299,.901),arc(.714,4.236,.973)]}],

 // The outer chord of the one-storey part carries the glass parapet
 // below the two recessed openings. The slab turns over the garden.
 [1015,0,'-384,-355.8/-387.7,-354.4/1','33bh',{...lower([14,1,-387.7,-354.4,6,-388.1,-364.5,9,-380.9,-358.1,13,-379.8,-357.5],c,white,3.217),ground:[glass(.498,2.564,.446,2.693)],aqua:true}],
 [1015,1,'-387.7,-354.4/-390.2,-354.6/1','33bk',{...smooth,ground:[glass(.471,1.701,.151,2.719)]}],
 [1015,13,'-379.8,-357.5/-384,-355.8/1','33bh',{...smooth,ground:[glass(.46,2.789,.124,2.659)]}],
 [1016,0,'-369.1,-364.9/-371.9,-365/1','33bh',lower([4,2,-371.8,-366.9,3,-368.9,-366.7],c,white,2.386)],
 [1017,0,'-379.1,-363.5/-375.6,-363.2/1','33bh',lower([5,2,-375.9,-359.1,4,-379.5,-358],c,white,3.217)],
 [1017,2,'-375.9,-359.1/-379.5,-357.7/1','33bh',{...smooth,loggias:[{from:0,to:0,walkIn:true,t:.5,w:3.333,d:3.183,soffit:.327,
    guard:0,wall:0,inside:white,lining:ivory,slots:[]}]}],
 [1018,0,'-379.5,-358/-380.9,-358.1/2','33bh',outline([8,4,-388.1,-364.5,7,-379.1,-363.5],white,c,[2,6.438])],
 [1018,1,'-380.9,-358.1/-387.8,-355.5/2','33bh',{...smooth,upper:[glass(.232,2.296),glass(.693,2.219)]}],
 [1018,7,'-379.1,-363.5/-379.5,-358/2','33bk',{...smooth,upper:[glass(.49,2.438)]}],

 // One level in the original BU. Both 33bl and the Catastro picture
 // show the second floor over the ribbon window and three different
 // depths along the upper front. Keep the low service volume at 1011.
 [1011,0,'-365.6,-352.2/-365.8,-349.9/1','33bl',lower([4,2,-367.1,-349.9,3,-367,-352.3],d,white,2.142)],
 [1012,0,'-363.8,-363.3/-364.1,-358.5/1','33bl',outline([4,2,-366.5,-358.7,3,-366.2,-363.5],sand,d,[2,6.423])],
 [1012,1,'-364.1,-358.5/-366.5,-358.7/1','33bl',{...blank(sand),upper:[pane(.642,1.078,'liston',.356,2.291,blade)]}],
 [1013,0,'-359.7,-355.6/-363.1,-355.8/1','33bl',{...lower([6,3,-362.5,-356,5,-359.6,-356.4],d,sand,3.019),ground:[pane(.356,1.432,'liston',.185,2.647,'#806146')]}],
 [1014,0,'-363.1,-356.1/-364.7,-356.2/1','33bl',{...outline([18,9,-351.5,-365.5,17,-362.5,-356],white,d,[2,6.663]),upper:[glass(.49,.703,.862,1.583)]}],
 [1014,2,'-364.6,-358/-366.5,-358.2/1','33bl',{...smooth,patches:[[.443,1.545,3.124,3.467,sand]],sunScreens:[[.49,.707,3.664,2.183,blade,.154,.123]]}],
 [1014,10,'-351.7,-361.7/-352.3,-353.7/1','33bo',{...smooth,upper:[glass(.627,2.134)],ledges:[[.5,8.456,3.158,.218,.323,white]]}],
 [1014,11,'-352.3,-353.7/-357.4,-354/1','33bo',{...smooth,ground:[glass(.609,3.117,1.379,2.275)],sunScreens:[[.5,4.913,3.475,2.619,blade,.231,.13]],
   ledges:[[.5,5.116,2.964,.326,.27,white],[.5,5.116,6.076,.588,.27,white]]}],
 [1014,12,'-357.4,-354/-359.8,-354.2/1','33bo',{...smooth,ground:[glass(.196,.941,1.379,2.275)],ledges:[[.5,2.558,2.964,.326,.27,white]],
    sunScreens:[[.437,2.128,3.475,2.619,blade,.231,.13]]}],
 [1014,15,'-359.6,-356.4/-362.4,-356.6/1','33bl',{...smooth,ledges:[[.56,2.959,3.112,3.508,1.089,sand]]}]
]
