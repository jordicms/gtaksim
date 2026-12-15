import {yaw} from './geo.js'
import {offset} from './ratlla.js'

// A seat belongs to a table, which can be on a patio at a different
// elevation from the road. Keep the floor reference on the actor.
export function diners(){
 const guests=[]
 function join(venue,origin,table,sitting,gap,from,to,across=false,only=0){
   for(const k of [-1,1]){
     if(only&&only!==k)continue
     const p=offset(table,across?k*gap:0,across?0:k*gap).slice(0,2)
     guests.push({type:'diner',venue,p,a:yaw(p,table),table:table.slice(0,2),sitting,origin:origin.slice(0,2),
       seed:((guests.length+1)*.71937)%1,v:0,from,to})
   }
 }
 return {guests,join}
}
