import {pane} from '../parcelasB3/casas.js'
import {door,rail} from './casas.js'

// The exposed wall begins beyond the public door. The party boundary
// on the lower roof is not the break between the two painted units.
const corner=[-827.7,94.65],charcoal='#525253',shutter='#977152',grille='#262529'
const chimneys={tone:charcoal,plain:true,storeys:[1,3.64],align:corner,
 whole:[8,4,-838.4,85.6],rest:{ground:[],tone:charcoal,plain:true},
 roofTone:'#a79d8f',flues:[[.419,1.282,2.211,.372,'#bdbbb2','metal'],[.56,1.16,1.886,.273,'#cfccc5','metal']]}
const paneB=t=>pane(t,1.642,'nogal',1.117,2.716,'#bfa588',grille)
const peris={tone:'#e0bd8f',trim:'#956343',plain:true,dado:[charcoal,3.639],
 commonFloors:true,ground:[paneB(.429),paneB(.696),door(.91,.97,shutter,'nogal',2.593)],
 recesses:[[2,.367,'#6e5946']],
 upper:[pane(.427,.939,'mallorquina',1.087,2.551,shutter),
   pane(.702,1.067,'nogal',.075,2.494),pane(.912,.808,'mallorquina',1.041,2.538,shutter)],
 rails:[rail(.702,1.843,.642,grille,'forja')],slab:'#b89879',
 ledges:[.641,.763].map(t=>[t,.131,3.121,.295,.391,'#775f50'])}

export const raconet=[
 [19624,0,'-833.8,92.1/-843.2,88.2/1','41fo',chimneys],
 [19625,6,'-821.6,97.2/-833.8,92.1/2','41ft',{whole:[10,0,-835.3,85.8,3,-830.4,87.6,5,-822.3,88.1],
   align:corner,storeys:[2,7.36],enclosed:true,raconet:true}],
 [19625,5,'-822.3,88.1/-821.6,97.2/2','41fq',peris]
]
