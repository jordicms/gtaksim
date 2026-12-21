import {pane} from '../parcelasB3/casas.js'
import {joined,house,door,rail,shade,grill,iron} from './casas.js'

// Peris 4. The fanlight and the attic arch are on the axis of the
// polygonal oriel. The neighbouring garage is only one floor high.
const tin='#77756a',ivory='#fffdf7',ochre='#a88968',lime='#eadfc8'
const align=[-828.53,10.52]
const garage={
 ground:[door(.684,2.462,'#b3aca3','persiana',2.441)],
 dado:['#dac4a6',.912,'sillar'],
 rosettes:[[.182,1.267,1.018,1.212]],
 ledges:[[.5,4.809,2.963,.107,.079,ivory],[.5,4.809,3.813,.115,.129,ivory]],
 patches:[[.5,4.785,3.073,.746,'#635947']],
 friezes:[[.5,4.785,3.098,.691,'calado']],
 cap:['calado',0,1.095,ivory]}
function pane4(w){
 const b=3.973
 return {tone:ivory,trim:lime,upper:[shade(.5,w,tin,.507,2.572)],
   rosettes:[[.5,w,b+.096,.351],[.5,w,b+2.622,.313]],
   patches:[[.5,w+.128,b+3.037,.068,ochre],[.5,w+.128,b-.014,.084,ochre]]}
}
const four={
 tone:ivory,trim:lime,tallShop:-.847,dado:['#e4cfb9',1.731,'sillar'],
 ground:[grill(.344,1.042,'#dcd7c2',.81,2.611),door(.754,1.205,'#95806b','arco',2.596)],
 aboveBays:.919,
 bays:[[0,0,{tone:ivory,upper:[shade(.579,.966,tin,.109,2.724)],rails:[rail(.579,1.05,.107,'#9b987e','forja')]}],
   [.594,0,pane4(.454),.571],[.664,.571,pane4(1.007)],[.864,.571,pane4(.44),0],[.943,0,{}]],
 rosettes:[[.164,.478,1.809,6.094],[.535,.487,1.808,6.104]],
 friezes:[[.344,.566,7.243,.566,'ojo'],[.756,.569,7.245,.569,'ojo']],
 corona:[[.755,1.846,2.107,lime,iron]],
 ledges:[[.5,5.222,7.816,.138,.143,'#996445'],[.282,1.373,7.941,.824,.028,lime,-.185],
   [.282,1.509,8.738,.067,.067,lime,-.231]],
 patches:[[.284,1.092,8.038,.574,ivory],[.072,.66,7.934,.9,iron,'forja'],[.49,.769,7.934,.89,iron,'forja']]}
const ring=[[-841.6,12.6],[-841.4,10.4],[-841.2,7.5],[-831.6,8.1],[-828.7,8.3],[-828.3,13.5]]
export const mosaicoPeris=[
 [19599,0,'-841.6,12.6/-841.4,10.4/2','41et',joined([8,4,-828.7,8.3,7,-828.3,13.5],ivory,[2,7.099],align,ring,{4:four})],
 [19598,2,'-829.1,3.5/-828.7,8.3/1','41ex',house([4,0,-831.6,8.1],ivory,[1,3.896],align,garage)],
 [19597,0,'-844,12.4/-843.8,10.3/1','F5496',house([6,3,-841.6,12.6],ivory,[1,3.331],align)]
]
