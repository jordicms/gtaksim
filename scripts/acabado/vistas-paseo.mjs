// Vistas del Passeig Marítim para foto.mjs, apuntadas sobre el eje del paseo:
//   node scripts/acabado/vistas-paseo.mjs [prefijo] > paseo.json
//   nombre:[z,d, miraZ,miraD, hora, campo, alto del ojo, alto al que mira]
// `d` son metros al mar (positivos) o a las casas (negativos).
import {readFileSync} from 'node:fs'
import {survey} from '../../src/survey.js'
export const puntos={
 'artola-140':[-140,0,-180,-1,700,70],
 'artola-200':[-200,1,-240,-3,700,70],
 'artola-300':[-300,1,-340,-3,700,70],
 'artola-364':[-352,2,-372,-6,700,70],
 'artola-430':[-430,1,-470,-3,700,70],
 'artola-528':[-515,1,-545,-4,700,70],
 'artola-600':[-600,1,-640,-3,700,70],
 'artola-680':[-680,1,-716,-4,700,70],
 'artola-mar':[-420,-2,-450,12,700,70],
 'artola-suelo':[-430,0,-436,1,700,60,1.6,0],
 'artola-noche':[-300,1,-340,-3,1290,70],
 'artola-tarde':[-430,1,-470,-3,1180,70],
 'artola-sofia':[-534,2,-515,-7,700,70],
 'artola-jimena':[-664,2,-674,-8,700,70],
 'artola-farol':[-452,1,-459,3.4,1290,50,1.7,2.6],
 'artola-acceso':[-372,-1,-362,6,700,70,1.7,.4],
 'artola-banco':[-262,.5,-268,-4,1130,60,1.6,.6],
 'coloma-gelats':[-880,0,-875,8,700,70],
 'coloma-730':[-725,0,-770,-1,700,70],
 'coloma-770':[-760,1,-800,-4,700,70],
 'coloma-830':[-820,1,-850,-5,700,70],
 'coloma-900':[-893,2,-930,-4,700,70],
 'coloma-1000':[-1000,1,-1040,-4,700,70],
 'coloma-1100':[-1100,1,-1140,-4,700,70],
 'coloma-1200':[-1200,1,-1240,-4,700,70],
 'coloma-1300':[-1300,1,-1340,-4,700,70],
 'coloma-1400':[-1400,1,-1440,-4,700,70],
 'coloma-1500':[-1500,1,-1540,-4,700,70],
 'coloma-1590':[-1590,1,-1620,-5,700,70],
 'coloma-noche':[-1100,1,-1140,-4,1290,70],
 'voramar-1650':[-1648,0,-1690,2,700,70],
 'voramar-1690':[-1690,0,-1730,3,700,70],
 'voramar-vuelta':[-1735,0,-1690,0,700,70]
}
const map=JSON.parse(readFileSync('data/benicassim.json')),town=survey(map),plan=town.villas
export const en=(z,d)=>{const [x]=plan.at(z,d);return [x,town.height(x,z)]}
export const vistas=(puntos,prefijo='')=>Object.fromEntries(Object.entries(puntos).filter(([n])=>n.startsWith(prefijo)).map(([n,[z,d,c,e,hora=700,campo=70,ojo=1.7,alto=2.2]])=>{
 const [x,y]=en(z,d),[u,v]=en(c,e)
 return [n,[x,y+ojo,z,u,v+alto,c,hora,campo,x,z]]
}))
if(process.argv[1]?.endsWith('vistas-paseo.mjs'))console.log(JSON.stringify(vistas(puntos,process.argv[2])))
