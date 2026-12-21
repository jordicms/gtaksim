import {blank,outline,pane,canopy} from './casas.js'

// Las Vegas 3 and 5. The view above the shared boundary shows both
// short upper boxes at different depths. The vine covers the porch
// of the blue house only. Leave the extension of the roof over the
// dark glazing clear of the white balcony further back.
const white='#fbfaf3',blue='#71aaca',teak='#5a483f',tile='#d7996f'
const a=[-286.7,-222.1],b=[-303.4,-223],wall=blank(white)
const shutter=(t,w,c=white)=>pane(t,w,'mallorquina',.829,2.323,c)
const low=(p,h=3.128,d=a)=>outline(p,white,d,[1,h])
const box=(p,d=a)=>outline(p,white,d,[2,6.037])
const open={from:0,to:0,walkIn:true,guard:0,wall:0,soffit:.251,lining:white,inside:'#ece7db'}
export const porchesVegas=[
 [441,0,'-283.2,-212.9/-286.9,-211.4/1','F1154',{...low([11,0,-283.2,-212.9,4,-286.7,-222.1,8,-278.9,-217.1,10,-285.8,-219.6]),ledges:[canopy(.5,4.087,1.441,2.534,'#b48266')]}],
 [441,1,'-286.9,-211.4/-290.1,-219.7/1','34eg',{...wall,ground:[shutter(.472,1.399)]}],
 [441,2,'-290.1,-219.7/-286.4,-221.2/1','34eg',{...wall,ground:[shutter(.465,1.731)],ridge:[8.878,1.196,4.089,.249,'#e1ba95']}],
 [441,4,'-286.7,-222.1/-279.9,-224.8/1','34eg',{...wall,trim:white,pitch:[.927,3.575,.388,'#e1ba95',.19,.25],
   ledges:[[.5,7.378,2.695,.163,.183,blue]],
   loggias:[{...open,t:.5,w:6.948,d:2.332,posts:[[.37,.314,.034],[.712,.314,.034]],
     slots:[[.189,1.752,.722,1.528,'mallorquina',white],[.488,1.015,.082,2.196,'liston',blue],[.824,1.204,.779,1.457,'mallorquina',white]]}]}],
 [441,5,'-279.9,-224.8/-278.2,-220.5/1','34ef',{...wall,ground:[shutter(.188,.977)]}],
 [441,6,'-278.2,-220.5/-277.1,-217.8/1','34ef',{...wall,ground:[shutter(.527,1.394)]}],
 [442,0,'-282.3,-213.2/-283.2,-212.9/2','F1154',box([7,3,-280.6,-221.6,6,-279.2,-214.4])],
 [442,1,'-283.2,-212.9/-285.8,-219.6/2','34eg',{...wall,upper:[shutter(.481,1.279)]}],
 [442,2,'-285.8,-219.6/-280.6,-221.6/2','34eg',{...wall,upper:[shutter(.287,1.28),shutter(.731,1.28)],
   ledges:[[.5,5.793,5.881,.163,.193,white]]}],
 [442,3,'-280.6,-221.6/-278.9,-217.1/2','34ef',{...wall,flues:[[.722,.633,1.47,.669,blue,'huecos']]}],
 [443,0,'-279.2,-214.4/-278.1,-211.7/1','F1154',low([4,2,-281.3,-210.5,3,-282.3,-213.2],2.891)],

 [444,0,'-300.6,-217/-302.6,-221.4/2','34ek',box([4,2,-299.1,-222.9,3,-297.2,-218.5],b)],
 [444,1,'-302.6,-221.4/-299.1,-222.9/2','34ek',{...wall,upper:[pane(.491,1.827,'luna',.168,2.348,teak)],
   rails:[[.493,3.543,1.276,'barras',teak,1,1]]}],
 [444,2,'-299.1,-222.9/-297.2,-218.5/2','34ej',{...wall,upper:[shutter(.624,1.245,teak)]}],
 [445,0,'-296.7,-226/-294,-219.6/1','34ej',{...low([13,0,-296.7,-226,4,-294.3,-214.1,9,-302.9,-212.6,12,-303.4,-223],3.176,b),ground:[shutter(.337,1.298,teak)]}],
 [445,1,'-294,-219.6/-295.7,-218.8/1','34ej',wall],
 [445,4,'-294.3,-214.1/-296.7,-213/1','F1155',{...wall,ground:[shutter(.458,1.243,teak)]}],
 [445,8,'-299.7,-213.9/-302.9,-212.6/1','F1155',{...wall,ledges:[canopy(.5,3.511,.989,2.63,white)]}],
 [445,9,'-302.9,-212.6/-306.4,-220.6/1','34em',{...wall,ground:[shutter(.629,1.359,teak)]}],
 [445,10,'-306.4,-220.6/-302.9,-222.1/1','34el',{...wall,ground:[pane(.469,2.631,'galeria',.149,2.55,teak)],
    ledges:[[.404,3.636,2.527,.264,1.765,white]],ridge:[8.382,1.029,3.719,.269,tile]}],
 [445,12,'-303.4,-223/-296.7,-226/1','34ek',{...wall,pitch:[1.27,7.016,.677,tile,.283,.317],trim:teak,
    ledges:[[.5,7.587,2.752,.287,1.518,white]],
    loggias:[{...open,t:.5,w:6.998,d:1.482,posts:[[.425,.19,.012]],
      slots:[[.208,2.435,.117,2.48,'galeria',teak],[.701,3.43,.117,2.48,'galeria',teak]]}]}]
]
