import {fleet} from './coches.js'
export {fleet,polestar,streetColor,streetModel,trafficModel} from './coches.js'

export const paints=[
 ['Mandarina','#ff6306'],['Coral','#e14938'],['Azul bruma','#477891'],['Turquesa','#18a699'],
 ['Marfil','#ffeac6'],['Grafito','#273444'],['Limón','#ffca31'],['Lavanda','#987aba']
]
// Allow full steering lock during tight low-speed manoeuvres. Fade it
// progressively above 15 km/h to preserve directional stability at speed.
export function steeringGain(car,speed){
 const k=Math.max(0,Math.min(1,(Math.abs(speed)-4.2)/3.6))
 return car.lock+(car.turn-car.lock)*k*k*(3-2*k)
}
export const byId=id=>fleet.find(car=>car.id===id)
export const profileKey='brisa-garaje-1'
export function preferences(value){
 const colors={}
 for(const v of fleet){
   const i=value?.colors?.[v.id]
   colors[v.id]=Number.isInteger(i)&&paints[i]?i:v.color
 }
 return {id:byId(value?.id)?.id||'gt',colors}
}

// Only damage sustained by the front or a side affects the powertrain or
// steering. A dented rear plate alone must not disable the engine.
export function faults(s){
 const parts=s.panels
 if(!parts||s.lab)return {loss:0,pull:0}
 const loss=Math.max(0,((parts[0]?.depth||0)-.42)/.58)
 const side=(parts[3]?.depth||0)-(parts[2]?.depth||0)
 return {loss,pull:Math.sign(side)*Math.max(0,Math.abs(side)-.35)*.12}
}
