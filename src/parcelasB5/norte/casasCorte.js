import {blank,pane} from '../../parcelasB3/casas.js'
import {house,door,rail} from '../../parcelasB4/casas.js'

// Semi-detached houses west of La Corte. B3 already signs their backs and
// both halves by Las Vegas. These rows only add the street and the drives.
const lime='#faf7ef',clay='#b56a44',pine='#c08a4a',maroon='#7c4331'
const two=[2,6.5]
const roof={...blank(lime),plain:false,trim:clay,teja:true,eave:.413}
const shut=(t,w,c,b=.913,h=2.313)=>pane(t,w,'mallorquina',b,h,c)
const skirt=(t,w)=>[[t,w,2.987,.187,.713,clay],[t,w-.113,3.173,.087,.413,'#cf8a62']]
export const casasCorte=[
 // CP 1289 · number 38. Ochre shutters, a tiled skirt over the porch.
 [969,3,'-167.5,-272.5/-168,-266.8/2','51ca',{...house([5,0,-170,-267,2,-169.8,-272.7],lime,two,[-169.8,-272.7],{},roof),...roof,ground:[shut(.61,2.013,pine,.06,2.413)],upper:[shut(.27,1.613,pine),shut(.71,1.213,pine,.12,2.413)],
   rails:[rail(.71,2.813,.713,maroon,'barras',1,1)],ledges:skirt(.5,5.613)}],
 [969,2,'-169.8,-272.7/-167.5,-272.5/2','51ca',{...roof,upper:[shut(.5,.813,pine)]}],
 [968,2,'-181.1,-273.7/-169.8,-272.7/2','F1289',{...roof,ground:[door(.31,1.013,pine),shut(.71,1.213,pine)],upper:[shut(.23,1.087,pine),shut(.71,1.087,pine)]}],
 // CP 1290 · number 40. Plum shutters and one rough stone pillar.
 [971,0,'-170,-267/-170.6,-260.7/2','51cb',{...house([6,0,-170,-267,3,-172.1,-267.1],lime,two,[-169.8,-272.7],{},roof),...roof,ground:[shut(.47,2.087,maroon,.06,2.413)],upper:[shut(.29,1.313,'#e8dcc6'),shut(.73,1.313,'#e8dcc6',.12,2.413)],
   rails:[rail(.61,3.813,.713,maroon,'barras',1,1)],ledges:skirt(.5,6.213),strips:[[.063,.487,'#a99b88','mamposteria',0,1]]}],
 [971,1,'-170.6,-260.7/-172.6,-260.9/2','51cb',{...roof,upper:[shut(.5,.813,maroon)]}],
 [972,6,'-172.6,-260.9/-181.7,-261.6/2','F1290',{...roof,ground:[door(.31,1.013,maroon),shut(.71,1.213,maroon)],upper:[shut(.23,1.087,maroon),shut(.71,1.087,maroon)]}],
 // CP 1291 · number 42.
 [974,2,'-166.4,-254.5/-166.8,-250.2/2','51cc',{...house([6,0,-171.5,-253.1,3,-166.8,-250.2],lime,two,[-169.8,-272.7],{},roof),...roof,ground:[pane(.5,2.413,'galeria',.187,2.387,lime)],upper:[shut(.5,1.813,maroon,.12,2.413)],
   rails:[rail(.5,3.013,.613,lime,'barras',1,1)]}],
 [974,1,'-171.3,-254.8/-166.4,-254.5/2','51cc',{...roof,ground:[shut(.31,1.187,maroon)],upper:[shut(.31,1.187,maroon),shut(.77,1.013,maroon)]}],[974,3,'-166.8,-250.2/-168.8,-250.3/2','51cc',{...roof,upper:[shut(.5,.813,maroon)]}],
 [973,4,'-178.9,-253.7/-171.5,-253.1/2','F1291',{...roof,ground:[door(.27,1.013,maroon),shut(.69,1.213,maroon)],upper:[shut(.27,1.087,maroon),shut(.73,1.087,maroon)]}],[973,7,'-168.8,-250.3/-169,-247.1/2','51cc',{...roof,upper:[shut(.5,1.087,maroon)]}],
 // Pool shed of Europa 2, behind its tall white louvres.
 [1215,1,'-156.5,-307.5/-156.8,-303.5/1','51cd',house([4,0,-161.5,-307.9,2,-156.8,-303.5],'#d69a4e',[1,2.587],[-161.8,-303.9],{plain:false,teja:true,eave:.313},{...blank('#d69a4e'),plain:false,teja:true,eave:.313})],
 [1215,0,'-161.5,-307.9/-156.5,-307.5/1','51cd',{...blank('#d69a4e'),plain:false,teja:true,eave:.313,ground:[pane(.31,1.013,'mallorquina',.06,2.187,lime),pane(.71,1.013,'media',.913,2.087,lime)]}]
]
