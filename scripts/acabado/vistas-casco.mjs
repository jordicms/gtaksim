// Vistas del casco para foto.mjs. Se apuntan a ras de suelo y aquí se les pone
// la cota de la calle:  node scripts/acabado/vistas-casco.mjs > casco.json
//   nombre:[x,z, miraX,miraZ, hora, campo, alto del ojo, alto al que mira]
import {readFileSync} from 'node:fs'
import {survey} from '../../src/survey.js'
export const puntos={
 'bayer-les-creus':[-905.7,-214,-900.5,-150,700,68],
 'bayer-teatre':[-907,-243,-913,-320,700,68],
 'bayer-trinquet':[-912,-312,-917,-380,700,68],
 'bayer-correus':[-916.5,-362,-910,-290,700,68],
 'bayer-88':[-919,-392,-923.5,-455,700,68],
 'bayer-sud':[-899.8,-140,-905,-215,700,68],
 'bayer-suelo':[-901,-168,-903.5,-182,700,60,1.6,.1],
 'bayer-noche':[-905.7,-214,-900.5,-150,1290,68],
 'bayer-tarde':[-919,-392,-912,-310,1180,68],
 'bayer-esquina':[-923.6,-446,-925.5,-474,700,70],
 'dolors-boca':[-981,-226,-1012,-197,700,68],
 'dolors-mig':[-1009,-199,-1034,-170,700,68],
 'dolors-placeta':[-1037,-166,-1056,-122,700,70],
 'dolors-vuelta':[-1054,-126,-1037,-170,700,70],
 'dolors-sud':[-1057.5,-113,-1070,-38,700,68],
 'dolors-55':[-1066,-60,-1077,0,700,68],
 'dolors-noche':[-1037,-166,-1056,-122,1290,70],
 'dolors-tarde':[-1066.5,-58,-1057,-112,1180,68],
 'segarra-boca':[-977,-264.8,-1010,-266.5,700,70],
 'segarra-mig':[-1026,-267.3,-1060,-269.2,700,70],
 'segarra-vuelta':[-1056,-269,-1015,-266.5,700,70],
 'segarra-noche':[-1050,-271.8,-1020,-262,1290,72],
 'segarra-tarde':[-1026,-267.3,-1060,-269.2,1180,70],
 'dolors-piropo':[-1055.5,-148,-1060,-148,700,75,1.7,2],
 'esglesia-bayer':[-906,-232,-935,-243,700,72],
 'creus':[-958,-240,-920,-236,700,72]
}
export function vistas(lista=puntos){
 const {height}=survey(JSON.parse(readFileSync('data/benicassim.json'))),n=v=>+v.toFixed(2)
 return Object.fromEntries(Object.entries(lista).map(([k,[x,z,u,v,hora=700,campo=66,ojo=1.7,mira=2.4,jx=x,jz=z]])=>
   [k,[x,n(height(x,z)+ojo),z,u,n(height(u,v)+mira),v,hora,campo,jx,jz]]))
}
if(process.argv[1]?.endsWith('vistas-casco.mjs'))console.log(JSON.stringify(vistas()).replace(/],/g,'],\n'))
