import {kit} from '../hotelGardens.js'
import {pharmacySite} from './farmacia.js'

const pine='#1e5040',white='#fffcf4'
export function pharmacyCorner(view){
 const name=kit(view,[-279.03,-70.068,-.049])
 for(const x of [-.358,.358])name.b('#515857',x,-.034,.918,.049,1.827,.054)
 name.sign('PRIVADO',0,0,1.892,1.047,.383,white,'#344e5b')
 const normal=[-191.9,-74.4,-Math.atan2(3,60.5)]
 const {b,sign}=kit(view,normal)
 sign('FARMACIA',-1.719,.095,2.646,3.124,.512,pine,white)
 for(const [w,h] of [[.239,.074],[.074,.243]])b(white,-.412,.136,2.646,w,h,.043)
 const end=kit(view,pharmacySite)
 end.floor('#cab39c',1.375,1.39,7.752,2.729,.052,'#d7c6b0')
 end.floor('#c5b9ab',3.978,5.559,1.839,5.976,.05)
 end.sign('Capri',-5.92,8.398,1.84,1.619,.438,white,'#4e674f')
 end.b('#5c625e',-5.92,8.398,.876,.059,1.691,.084)
 // The smaller cross is on the other street, beside the low door
 // of the equipment store. It projects over the wall, inside CP 1095.
 // A gate panel rests perpendicular to the wall on the garden side.
 const gate=kit(view,[-194.981,-65.104,-.05])
 gate.b('#31404a',0,-.776,.752,.071,1.388,1.533)
 for(let j=0;j<11;j++)gate.b('#49545b',-.014,-.774,.156+j*.114,.088,.085,1.523)
 const k=kit(view,[-194.394,-65.964,normal[2]+Math.PI])
 k.b('#315e4f',0,0,1.846,.093,3.668,.093)
 k.b('#315e4f',.489,0,3.524,1.021,.096,.107)
 for(const [w,h] of [[1.077,.37],[.37,1.077]]){
   k.b(pine,.537,0,3.469,w,h,.197)
   k.b('#40bf68',.537,0,3.469,w-.102,h-.102,.223)
 }
}
