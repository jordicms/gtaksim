// node scripts/viario-b4/portones.mjs [boca …] > portones.csv
// Entra con cada coche desde su carril, frena ante la hoja cerrada y
// deshace el giro marcha atrás. Sin argumentos ensaya todas las bocas.
import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {survey} from '../../src/survey.js'
import {simulation} from '../../src/sim.js'
import {diff,dist,move} from '../../src/geo.js'
import {overlap} from '../../src/contact.js'
import {fleet} from '../../src/vehicles.js'

// Bocas de docs/fidelidad/parcelas/b4/viario.md: [vía, X y Z, luz].
export const bocas={
 'elies-arcadas':[23957917,[-760.507,13.058],3.126],'elies-chapa':[23957917,[-760.143,17.692],3.291],
 'elies-festival':[23957917,[-759.019,30.987],3.949],'elies-azul':[23957917,[-757.973,44.255],2.411],
 'peris-19608':[246433480,[-825.482,48.452],2.947],'peris-19610':[246433480,[-824.684,59.041],2.741],
 'peris-19639':[223025596,[-819.348,129.859],2.871],'querol-19706':[24011190,[-875.826,119.961],2.694],
 // Tablas de viario-este.md y viario-oeste.md.
 'querol-46':[24011190,[-883.794,195.905],2.978],'querol-52':[24011190,[-888.223,241.332],2.613],
 'jaume-108':[169409386,[-460.015,47.65],3.401],'jaume-112':[169409386,[-458.78,84.725],2.551],
 'jaume-23':[169409386,[-443.077,110.175],2.652],'jaume-torre':[467794277,[-440.539,180.1],3.6],
 'gregal-12':[24019527,[-300.474,90.914],2.755]
}
// Luz inferior a 2,1 m. La furgoneta mide 1,96 m de ancho. Se comprueba el
// paso recto, a pie y en toda la luz.
export const estrechas={
 'jaume-114':[169409386,[-458.618,88.3],2.001],'gregal-14':[24019527,[-304.4,90.69],2],
 'gregal-12-pie':[24019527,[-296.59,91.14],.8],'paso-69':[169409386,[-459.2,68.95],2.75]
}
export function maniobra(map,car,boca,coche){
 const [id,gate]=bocas[boca],{size:[largo],lock}=coche
 const r=map.street.viario.b4.runs.get(id),{s,offset}=r.project(...gate),k=Math.sign(offset)
 const unico=map.roads.find(o=>o.id===id).one,rumbo=r.angle(s)+(k<0?Math.PI:0)
 car.garage.id=coche.id
 car.free()
 car.travel(car.net.snap(gate,true))
 // En las calles de un carril se abre el giro contra el lado opuesto.
 car.car=r.at(s-k*(1/lock-.25),k*(unico?-.6:1.3))
 car.angle=rumbo
 car.speed=0
 car.near=car.net.snap(car.car)
 car.goldRun=true // Sin tráfico nuevo durante el ensayo.
 const vecinos=car.parked.filter(v=>dist(v.p,gate)<14)
 const out={boca,coche:car.vehicle.id,roces:0}
 for(const ida of [true,false]){
   const desde=car.car
   for(let i=0;i<700;i++){
     const giro=diff(car.angle,rumbo),lado=r.project(...car.car).offset*k
     const alto=ida?Math.abs(offset)-lado<largo+.28:giro<.013
     // En batería retrocede recto un metro para no barrer al vecino. En
     // Querol gira desde el principio, sin subir a la acera de enfrente.
     const right=ida?giro<1.52:!alto&&dist(desde,car.car)>(Math.abs(offset)>7?1:0)
     car.tick(1/60,{up:ida&&!alto&&car.speed<1.5,down:!ida&&!alto&&car.speed>-1.5,brake:alto,right})
     if(car.damage||car.crash||car.worst||vecinos.some(v=>overlap(car.car,car.angle,v,car.vehicle.size)))out.roces++
     if(alto&&!car.speed)break
   }
   const giro=diff(car.angle,rumbo)
   if(ida)Object.assign(out,{llegada:dist(move(car.car,car.angle,largo),gate),giro})
   else Object.assign(out,{salida:Math.abs(giro),carril:r.project(...car.car).offset*k})
 }
 out.velocidad=Math.abs(car.speed)
 return out
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
 const map=JSON.parse(readFileSync('data/benicassim.json'))
 map.street=survey(map)
 const car=simulation(map),pedidas=process.argv.slice(2)
 console.log('boca,coche,roces,distancia_final_m,giro_grados,desvio_salida_grados,posicion_salida_m')
 for(const b of pedidas.length?pedidas:Object.keys(bocas))for(const c of fleet){
   const m=maniobra(map,car,b,c)
   console.log([b,m.coche,m.roces,m.llegada.toFixed(2),(m.giro*180/Math.PI).toFixed(0),(m.salida*180/Math.PI).toFixed(1),m.carril.toFixed(2)].join())
 }
}
