// Vistas de la Torre Sant Vicent y las calles hacia la playa, para foto.mjs:
//   node scripts/acabado/vistas-torre.mjs [prefijo] > vistas-torre.json
import {vistas} from './vistas-casco.mjs'
const puntos={
 'torre-placa':[-22,-49,-75,-56,700,70],
 'torre-alameda':[-105,-54,-50,-51,700,70],
 'torre-alameda-2':[-150,-56,-95,-54,700,70],
 'torre-corte':[-176,-59,-235,-64,700,70],
 'torre-farmacia':[-215,-63,-180,-72,700,70],
 'torre-mig':[-300,-67,-360,-71,700,70],
 'torre-maria':[-365,-71,-395,-86,700,70],
 'torre-consum':[-400,-73,-445,-62,700,70],
 'torre-jaume':[-448,-76,-510,-80,700,70],
 'torre-piscina':[-600,-87,-660,-80,700,70],
 'torre-pavello':[-690,-90,-740,-78,700,70],
 'torre-peris':[-752,-101,-700,-95,700,70],
 'torre-locals':[-95,-54.5,-84,-61,700,74,1.7,2.2],
 'torre-giulianis':[-48,-51,-38,-62,700,74,1.7,2],
 'torre-angelo':[-54,-52,-62,-39,700,74,1.7,2.4],
 'torre-quiosc':[-20,-51,-27,-42,700,74,1.7,1.9],
 'torre-farmacia-2':[-196,-62,-191,-78,700,74,1.7,2.4],
 'torre-pardo':[-380,-73,-391,-87,700,74,1.7,2.4],
 'torre-piscina-2':[-652,-92,-650,-70,700,74,1.7,2.6],
 'torre-pavello-2':[-722,-98,-726,-70,700,74,1.7,3],
 'placa-artola':[-14,-142,-20,-95,700,70],
 'placa-audire':[-34,-84,-44,-86,700,74,1.7,2.2],
 'placa-torre':[-16,-66,-34,-20,700,70],
 'placa-secretos':[-30,20,-42,30,700,74,1.7,2.4],
 'placa-saona':[-28,42,-40,52,700,74,1.7,2.4],
 'placa-parc':[-33,75,-28,30,700,70],
 'placa-pont':[-50,112,-55,150,700,70],
 'placa-tarde':[-16,-66,-34,-20,1180,70],
 'placa-noche':[-28,42,-40,52,1290,74,1.7,2.4],
 'torre-tarde':[-105,-54,-50,-51,1180,70],
 'torre-noche':[-105,-54,-50,-51,1290,70],
 'torre-noche-2':[-300,-67,-360,-71,1290,70]
}
const extra={
 // La Torre de Sant Vicent por sus cuatro lados, las letras y desde el aire.
 'monument-front':[-26.05,2.5,17.17,-5.42,5.9,12.77,1010,62,-26.05,17.17],
 'monument-sxvi':[-21.62,2.6,-5.49,-2.89,5.6,8.45,1000,62,-21.62,-5.49],
 'monument-mar':[18.92,2.5,23.04,0.2,6.7,9.1,640,62,18.92,23.04],
 'monument-porta':[-16.9,2.6,13.59,-4.7,4.7,10.27,1010,60,-16.9,13.59],
 'monument-nord':[0.77,2.6,-12.11,0.2,6.5,9.1,1080,62,0.77,-12.11],
 'monument-lletres':[-17.2,2.5,6.58,-11.8,1.7,18.54,1010,62,-17.2,6.58],
 'monument-aire':[-22.19,25.8,-10.46,0.2,4.7,9.1,1000,55,-25.94,-8.01],
 'monument-nit':[-26.05,2.5,17.17,-5.42,5.9,12.77,1290,62,-26.05,17.17],
 // Desde arriba, para ver el suelo.
 'alto-placa':[-20,120,-40.1,-20,0,-40,700,60,-22,-49],'alto-parc':[-20,130,70.1,-20,0,70,700,60,-35,60],
 'alto-dalt-1':[-690,130,-90.1,-690,0,-90,700,60,-690,-95],'alto-dalt-2':[-560,130,-85.1,-560,0,-85,700,60,-560,-83],
 'alto-baix-1':[-400,130,-75.1,-400,0,-75,700,60,-400,-73],'alto-baix-2':[-260,130,-65.1,-260,0,-65,700,60,-260,-65]
}
const pre=process.argv[2]??''
const si=o=>Object.fromEntries(Object.entries(o).filter(([k])=>k.startsWith(pre)))
console.log(JSON.stringify({...vistas(si(puntos)),...si(extra)}).replace(/],/g,'],\n'))
