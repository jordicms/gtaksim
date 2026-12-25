// Vistas de Ferrandis junto a la Corte y de Miquel Peris, para foto.mjs:
//   node scripts/acabado/vistas-peris.mjs [prefijo] > vistas-peris.json
import {vistas} from './vistas-casco.mjs'
const puntos={
 'corte-rotonda':[-79,176,-110,215,700,70],
 'corte-hotel':[-104,206,-125,238,700,70],
 'corte-zebra':[-141,270,-160,305,700,70],
 'corte-cruce':[-180,331,-200,372,700,70],
 'corte-union':[-196,380,-204,430,700,70],
 'corte-union-2':[-206,430,-196,385,700,70],
 'corte-cosa':[-103,191,-120,172,700,74,1.7,2.3],
 'corte-habanero':[-80,170,-67,177,700,74,1.7,2.3],
 'corte-tarde':[-104,206,-125,238,1180,70],
 'corte-noche':[-104,206,-125,238,1290,70],
 'peris-estacio':[-817,-76,-815,-30,700,70],
 'peris-chornet':[-811,-24,-824,20,700,70],
 'peris-est':[-804,60,-803,15,700,70],
 'peris-sequiota':[-812,118,-815,70,700,70],
 'peris-colon':[-809,150,-806,200,700,70],
 'peris-tarrega':[-803,232,-806,180,700,70],
 'peris-albeniz':[-803,272,-815,296,700,70],
 'peris-sud':[-814,308,-818,345,700,70],
 'peris-sud-2':[-812,350,-818,322,700,70],
 'peris-tintoreria':[-812,345,-824,339,700,74,1.7,2.3],
 'peris-tarde':[-809,150,-806,200,1180,70],
 'peris-noche':[-811,-24,-824,20,1290,70]
}
const extra={
 'alto-corte-1':[-120,130,220.1,-120,0,220,700,60,-115,220],'alto-corte-2':[-185,130,340.1,-185,0,340,700,60,-180,330],
 'alto-peris-1':[-815,130,-10.1,-815,0,-10,700,60,-815,-15],'alto-peris-2':[-808,130,200.1,-808,0,200,700,60,-806,200]
}
const pre=process.argv[2]??'',si=o=>Object.fromEntries(Object.entries(o).filter(([k])=>k.startsWith(pre)))
console.log(JSON.stringify({...vistas(si(puntos)),...si(extra)}).replace(/],/g,'],\n'))
