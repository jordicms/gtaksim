import {observedFronts,clearBuried} from './parcelasA/frentes.js'
import {elevations} from './parcelasA/alzados.js'
import {steppedRows} from './painterRows.js'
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
import {residentialFronts,sideWalls} from './rowHomes.js'
import {planSignature} from './roofPlan.js'
import raised from '../data/rellanos.json' with {type:'json'}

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
 fronts.painters=steppedRows(buildings,surveyed)
 if(raised.signature===planSignature(map.buildings))sideWalls(fronts,buildings,surveyed,raised.rows,true)
 // Append only after the BU indices, shops and family assignments are fixed.
 const observed=observedFronts(map)
 buildings.push(...observed)
 fronts.elevations=elevations(buildings,fronts.joints)
 for(const b of observed)if(b.faces)fronts.elevations.set(b,b.faces)
 fronts.buried=clearBuried(fronts,observed,fronts.elevations)
 return {buildings,labels,fronts,surveyed}
}
