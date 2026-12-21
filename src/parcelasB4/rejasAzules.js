import {pane} from '../parcelasB3/casas.js'
import {joined,door,chalk} from './casas.js'

// The long, low wall wraps right under the sheet-metal return of the
// taller. One blue grille faces Querol. All three other windows and
// the scissor grille are on Sequiota, before the change of plinth.
const white='#fbfaf3',grey='#aeafab',blue='#234f98',ash='#a6a8a6'
const window=t=>pane(t,1.121,'vidrio',.905,1.948,'#89a4c4',blue)
const cornice={plain:false,eave:.125,trim:'#f9f8ef'}
const querol={...cornice,ground:[window(.516)],dado:[grey,.679]}
const sequiota={...cornice,medallion:[.123,1.996,1.419],dado:[grey,.679],
 ground:[window(.295),window(.518),door(.631,1.266,'#726f6d','carbon',2.409),window(.801)],
 recesses:[[2,.175,'#c7c2b9']],
 patches:[[.935,1.81,-.42,1.147,'#eee4d8','laja']],
 overlays:[[.631,1.261,.039,2.351,chalk,'tijera',.081]]}
const garage={...cornice,dado:['#eee4d8',.724,'laja'],
 ground:[door(.672,3.37,ash,'chapaVertical',2.677)],recesses:[[0,.211,'#dcd5c9']],
 patches:[[.672,3.37,2.692,.286,'#494744','lamas']],
 overlays:[.5795,.7645].map(t=>[t,.052,-.079,2.686,'#777372',null,-.187])}

const ring19626=[[-848.8,85.8],[-861.7,80.5],[-861.4,77.9],[-857.3,78.2],[-844.6,79.1],[-841.9,79.3],
 [-842.3,79.9],[-842.9,85.3],[-843.2,88.2]]
export const rejasAzules=[
 [19626,0,'-848.8,85.8/-861.7,80.5/1','41fn',joined([10,3,-857.3,78.2,6,-842.3,79.9],white,[1,3.862],[-850,85.36],
   ring19626,{0:sequiota,1:querol,8:garage})]
]
