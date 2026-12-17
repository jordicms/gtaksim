import {planeStand} from '../../airfield.js'
import {jump,trips} from '../../trips.js'

export const locations=[
 ['centro','Sant Tomàs'],['vitrinas-bayer','Bayer'],['ferrandis','Ferrandis Salvador'],
 ['heliopolis','Heliòpolis'],['voramar','Voramar'],['local-aquarama','Aquarama'],
 ['horquilla','Desert de les Palmes'],['centro-noche','Sant Tomàs de noche'],['vuelo','Vuelo sobre la costa']
]

// Fast-forward only the simulation before sampling. The actual pilot
// supplies the flight path, bank, speed, clearance and altitude.
export function gotoScene(s,id){
 const trip=trips.find(t=>t.id===(id==='vuelo'?'aeroclub':id))
 if(!trip)throw Error('Vista desconocida '+id)
 s.resetTrafficClock()
 jump(s,trip)
 if(id==='vuelo'){
   s.foot=planeStand.slice()
   if(!s.pilot.board())throw Error('No se pudo embarcar')
   s.pilot.tour()
   for(let i=0;i<18000&&s.flight.leg<5;i++)s.tick(1/60)
   if(s.flight.leg!==5||s.flight.h<26)throw Error('No se alcanzó Heliòpolis')
 }else s.tick(1/60)
 // Keep the game's quick-travel view, including elevated garden visits.
 if(trip.first||trip.shop)return {mode:3,lift:trip.lift??0}
 return {mode:trip.overlook?1:0,lift:0}
}
