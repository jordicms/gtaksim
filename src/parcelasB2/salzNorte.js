import {blank,pane} from '../parcelasB3/casas.js'
import {house,door,iron} from '../parcelasB4/casas.js'
import {flight} from '../parcelasB4/oeste/piezas.js'

// Mossén Oliver 31 and 29, back to back with the terracotta corner.
const naranja='#d59a74',ladrillo='#c08262',blanco='#e9edf0'
const alto=[3,9.513],step=3.171,pie31=[-1087.3,-191.5]

// CP 5793 · no. 31. The box is a BU of two storeys; a single band of white
// aluminium folds round each of them.
const cristal=w=>[pane(.5,w,'galeria',.713,2.413,blanco)]
const franja=L=>[0,1].map(n=>[.5,L-.013,n*step+2.587,.024,'#a5694f'])
const treintaUno=[
 [20707,3,'-1087.3,-191.5/-1083.7,-194.7/3','72o',house([20,0,-1074,-175.5,10,-1078.2,-189.2],naranja,alto,pie31,{trim:'#b5785a',plain:true,
   ground:[door(.187,.947,'#2c2b2d','portal',2.587),pane(.627,2.187,'reja',.06,2.587,'#1f1f21','#1f1f21')],recesses:[[0,.413,'#e2ddd3'],[1,.187,'#b5785a']],
   upper:[],cap:['ático',0,.613,ladrillo]},blank('#c9a184'))],
 [20710,0,'-1087.3,-191.5/-1088,-192.2/2','72o',flight([4,0,-1087.3,-191.5,2,-1084.4,-195.4],ladrillo,2,step,pie31,3,{...blank(ladrillo),ground:cristal(.787),upper:cristal(.787)},blank(ladrillo))],
 [20710,1,'-1088,-192.2/-1084.4,-195.4/2','72o',{...blank(ladrillo),...{trim:'#a5694f',plain:true,ground:cristal(4.587),upper:cristal(4.587),patches:franja(4.82),cap:['ático',0,.587,ladrillo]}}],
 [20710,2,'-1084.4,-195.4/-1083.7,-194.7/2','72o',{...blank(ladrillo),ground:cristal(.787),upper:cristal(.787)}]
]

// CP 5794 · no. 29. Faded render; the first floor is a faceted bay with a
// blue tile over every window. The third storey is set back and plain.
const vainilla='#e3d5a9',vino='#6a3038',azul='#8fa3b8'
const mirador=(w,m='persiana')=>({tone:vainilla,trim:vino,plain:true,ground:[pane(.5,w,m,.613,2.387,azul)],
 patches:[[.5,Math.min(.813,w),2.587,.387,'#ffffff','azulejo'],[.5,w+.387,.012,.213,vino]],cap:['ático',0,.187,'#c9b88c']})
const veintinueve=[
 [20714,10,'-1082.9,-195.5/-1079.5,-198.5/3','72p',house([20,0,-1074.2,-184.8,10,-1082.9,-195.5],vainilla,alto,[-1079.5,-198.5],{trim:vino,plain:true,dado:[vino,.813],
   ground:[pane(.273,1.813,'reja',.06,2.387,'#2a2627','#2a2627'),door(.813,.613,'#2a2627','portal',2.387)],recesses:[[0,.187,'#cdbf95'],[1,.247,'#cdbf95']],
   cap:['ático',0,.413,vainilla]},blank('#d8ceb4'))],
 [20712,0,'-1082.9,-195.5/-1082.8,-196.3/1','72p',flight([4,0,-1082.9,-195.5,2,-1080.4,-198.6],vainilla,1,step,[-1079.5,-198.5],3,mirador(.613),blank(vainilla))],
 [20712,1,'-1082.8,-196.3/-1080.4,-198.6/1','72p',{...blank(vainilla),...mirador(1.213)}],
 [20712,2,'-1080.4,-198.6/-1079.5,-198.5/1','72p',mirador(.687,'galeria')]
]
export const salzNorte=[...treintaUno,...veintinueve]
