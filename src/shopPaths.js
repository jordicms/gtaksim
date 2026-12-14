import {buildingIndex,dist,move} from './geo.js'
import catalog from '../data/locales.json' with {type:'json'}

// Keep procedural shrubs, trees and garden walls out of both the door
// and its viewing cone. Surveyed paths and building walls stay in place.
function path({walk,p,look,wall}){
 const w=wall?Math.min(3.75,.39*(wall[4]-wall[3])):1.55
 const point=k=>move(p,look,0,w*k)
 const eye=k=>move(walk,look,-.66,1.04*k)
 return {p:[point(-1),point(1),eye(1),eye(-1)]}
}
const visible=buildingIndex(catalog.filter(o=>dist(o.p,o.walk)<29).map(path))
export const storefrontView=(x,z,r=0)=>visible(x,z,r)
