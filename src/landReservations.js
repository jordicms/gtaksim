import {clubGarden} from './evening.js'
import {inPromenade} from './heliopolis.js'
import {inCorte} from './corte.js'
import {inTorreon} from './torreon.js'
import {inTerrers} from './terrers.js'
import {core} from './town.js'
import {onSummit} from './visits.js'
import {collides} from './geo.js'

export const detailed=(x,z)=>inPromenade(x,z)||inTerrers(x,z)||inCorte(x,z)||inTorreon(x,z)||core(x,z)||x< -5280&&onSummit(x,z)||z>396&&z<1045&&x>-212&&x<-118||z<150&&z>-1670&&x>-76&&x<10

// Use the same set of protected sites when surveying a plot offline
// and when adding ground, trees or walls at run time.
export function protectedLand(map){
 const {town,villas,corte,castello,evening,summer,eurosol,ribalta,plaza,nord,pinar,tomas,bayer,rail,patios,hotels,sports}=map.street||map.inland||{}
 return (x,z)=>patios?.reserved(x,z,.64)||
    town?.naves?.reserved(x,z)||
    town?.ocio?.reserved(x,z)||
    town?.parque?.reserved(x,z)||
    town?.montornes?.reserved(x,z)||
    town?.miradores?.reserved(x,z)||
    town?.sala?.reserved(x,z)||
    town?.kart?.reserved(x,z)||
    town?.torres?.reserved(x,z)||
    town?.gual?.reserved(x,z)||
    town?.aquatic?.reserved(x,z)||
    town?.clot?.reserved(x,z)||
    town?.salines?.reserved(x,z)||
    rail?.reserved(x,z)||bayer?.reserved(x,z)||tomas?.reserved(x,z)||pinar?.reserved(x,z)||
    nord?.reserved(x,z)||plaza?.reserved(x,z)||ribalta?.reserved(x,z)||sports?.reserved(x,z,.63)||hotels?.reserved(x,z)||
    eurosol?.reserved(x,z)||summer?.reserved(x,z)||castello?.reserved(x,z)||evening&&clubGarden(x,z)||
    map.airfield&&(x>820&&z>4393||x> -882&&z>4324&&!collides(map.boundary,x,z,0))||
    detailed(x,z)||z<-70&&villas?.nearPath(x,z,1.66)||z>170&&z<410&&x> -212&&x<50&&corte?.nearPath([x,z],1.66)
}
