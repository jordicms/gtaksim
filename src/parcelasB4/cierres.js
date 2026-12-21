import {tapiaElies} from './tapiaElies.js'
import {villaAzul} from './villaAzul.js'

export const limitesB4=[
 ...tapiaElies,villaAzul
].map(row=>({b4:true,pierLip:.014,...row}))

// Remove the stamped portion only, in both the drawing and collision map.
// Do not carry on to the adjacent CP or remove a complete OSM way by id.
export const cortesB4=[
 ['b',12928,0,'-761,7/-760.6,11.3',0,1,'41l'],
 ['b',12929,0,'-760.6,11.3/-760.3,15.6',0,1,'41l'],
 ['b',12930,0,'-789.4,65.7/-789.2,62.2',0,1,'41c'],
 ['b',12931,0,'-758.6,36.5/-758.2,41.5',0,1,'41b'],
 ['b',12932,0,'-758.2,41.5/-757.8,46.4',0,1,'41b'],
 ['b',12933,0,'-757.8,46.4/-757.4,51.4',0,1,'41b'],
 ['b',12934,0,'-757,56.3/-756.6,61.3',0,1,'41b'],
 ['b',12935,0,'-756.6,61.3/-756.2,66.2',0,1,'41b']
]
