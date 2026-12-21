import {pane} from '../parcelasB3/casas.js'
import {house,door,chalk} from './casas.js'

// The single-storey house south of the yard. Two actual openings in
// the plinth. The diamond grille reuses ten cells of the rail atlas.
const mortar='#d6c1a8',brown='#805d4b',sand='#d4b494',white='#eae4db',grey='#bcbab3'
const frame=(x,w,top)=>[[x,w+.279,top,.143,brown],
 ...[-1,1].map(side=>[x+side*(w+.136)/20.518,.136,-.257,top+.257,brown])]
const left=.478-4.495/10.259,pier=.178,open=(8.99-pier*3)/2
const single={tone:mortar,surround:brown,
 ground:[pane(.234,1.687,'vidrio',1.25,2.643,'#65584b',white),
   pane(.524,1.127,'portal',.06,2.616,'#77665b',chalk),door(.792,2.249,grey,'cuatro',2.218)],
 dado:['#bda083',.436,'laja'],recesses:[[1,.195,brown],[2,.194,brown]],
 patches:[...frame(.524,1.127,2.609),...frame(.792,2.249,2.596),
   [.792,2.249,2.109,.492,'#4e4b46']],
 ledges:[[.478,9.095,3.454,.174,.913,brown],[.478,8.99,3.628,.38,.852,sand,.712],
   [.478,9.094,4.52,.109,.89,mortar,.697],
   ...[0,1,2].map(j=>[left+(pier*.5+(open+pier)*j)/10.259,pier,4.008,.512,.852,sand,.712])],
 overlays:[[.792,2.249,2.114,.484,grey,'barras',.052],
   ...[0,1].flatMap(j=>Array.from({length:5},(_,k)=>[
     left+((open+pier)*j+pier+open*(k+.5)/5)/10.259,open/5,4.006,.517,white,'rombos',.837]))]}

export const rombosQuerol=[
 [19718,2,'-877.1,132.8/-878.2,143/1','41ik',house([6,5,-884.7,142.5],mortar,[1,3.555],[-877.624,137.84],single)]
]
