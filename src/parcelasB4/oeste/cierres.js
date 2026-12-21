import {jardines,cortesJardines} from './jardines.js'
import {setosRomerets,cortesRomerets} from './setosRomerets.js'
import {tapiasMagnolia,cortesMagnolia} from './tapiasMagnolia.js'
import {tapiasFarja,cortesFarja} from './tapiasFarja.js'

// B4.5 y B4.6 · casillas -5,1 y -4,1.
// Mismas filas que limitesB4 y cortesB4.
export const limitesOeste=[...jardines,...setosRomerets,...tapiasMagnolia,...tapiasFarja]
export const cortesOeste=[...cortesJardines,...cortesRomerets,...cortesMagnolia,...cortesFarja]
