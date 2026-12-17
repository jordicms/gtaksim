import galleries from '../data/balconadas.json' with {type:'json'}
import {highBalconies} from './highBalconies.js'
import peaks from '../data/cumbreras.json' with {type:'json'}
import {roofFamilies} from './roofFamilies.js'
import {verandaFinishes} from './verandas.js'
import {patioFinishes} from './patioRows.js'
import {fraresHomes} from './fraresHomes.js'
import {gualHomes} from './gualHomes.js'
import {salinesHomes} from './salines.js'
import plans from '../data/familias.json' with {type:'json'}
import {retailBlocks} from './shops.js'
import {residentialFronts} from './rowHomes.js'

// Keep the inferred elevations out of the street directory, shop
// placement and pavement plans. The same geometry drives web and offline.
export function cityBlocks(map,solid){
 const {buildings,labels,fronts:surveyed}=retailBlocks(map,solid)
 gualHomes(buildings,surveyed)
 fraresHomes(buildings,surveyed)
 const fronts=residentialFronts(buildings,surveyed,plans)
 salinesHomes(buildings,fronts)
 patioFinishes(map,buildings,fronts,plans)
 verandaFinishes(map,buildings,fronts)
 roofFamilies(map,buildings,fronts,surveyed,peaks)
 highBalconies(map,buildings,fronts,galleries)
 return {buildings,labels,fronts,surveyed}
}
