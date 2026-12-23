// Vistas de Sant Antoni, la iglesia, el Ajuntament y el final de Castelló para
// foto.mjs:  node scripts/acabado/vistas-calles-2.mjs [prefijo] > vistas-2.json
import {vistas} from './vistas-casco.mjs'
const puntos={
 'antoni-boca':[-899,-517,-934,-547,700,70],
 'antoni-llegada':[-922,-538.5,-890,-512,700,70],
 'antoni-moscatell':[-926,-540.5,-960,-561,700,70],
 'antoni-mig':[-957,-560.5,-992,-583,700,70],
 'antoni-raim':[-1006,-592.5,-972,-569,700,70],
 'antoni-dalt':[-1012,-595.8,-1047,-618,700,70],
 'antoni-esquina':[-996,-588,-989,-592,700,60],
 'antoni-farol':[-1010,-597,-1021,-601,700,50,1.7,3.2],
 'antoni-mig-noche':[-957,-560.5,-992,-583,1290,70],
 'antoni-tarde':[-957,-560.5,-992,-583,1180,70],
 'antoni-noche':[-926,-540.5,-960,-561,1290,70],
 'antoni-boca-noche':[-899,-517,-934,-547,1290,70],
 'esglesia-porta':[-958,-240,-932,-243,700,74,1.7,6],
 'esglesia-bayer':[-908,-227,-930,-243,700,78,1.7,6],
 'esglesia-creus':[-913,-226,-950,-236,700,70,1.7,4],
 'esglesia-facana':[-972,-262,-949,-249,700,74,1.7,8],
 'esglesia-volta':[-906,-236,-938,-250,700,70,1.7,8],
 'esglesia-nit':[-972,-262,-949,-249,1290,74,1.7,8],
 'esglesia-nit-2':[-906,-236,-938,-250,1290,70,1.7,8],
 'esglesia-tomas':[-976,-243,-935,-240,700,66,1.7,7],
 'esglesia-tarde':[-976,-243,-935,-240,1180,74,1.7,6],
 'esglesia-noche':[-958,-240,-932,-243,1290,74,1.7,6],
 'ajuntament':[-1040,-268,-1032,-283,700,78,1.7,4],
 'segarra-explanada':[-1056,-269,-1015,-266.5,700,70],
 'ajuntament-lado':[-1018,-268,-1034,-284,700,74,1.7,4],
 'ajuntament-tarde':[-1040,-268,-1032,-283,1180,78,1.7,4],
 'ajuntament-noche':[-1040,-268,-1032,-283,1290,78,1.7,4],
 'claudio':[-1000.4,199.2,-995.6,203.2,700,60],
 'claudio-noche':[-1000.4,199.2,-995.6,203.2,1290,60],
 'sud-492':[-1026,478,-1030,520,700,70],
 'sud-final':[-1031,505,-1044,556,700,70],
 'sud-vuelta':[-1043,548,-1030,500,700,70],
 'sud-boca':[-1022,503,-985,494,700,70],
 'sud-tarde':[-1031,505,-1044,556,1180,70],
 'sud-noche':[-1026,478,-1030,520,1290,70],
 'sud-noche-2':[-1043,548,-1030,500,1290,70]
}
const pre=process.argv[2]??''
console.log(JSON.stringify(vistas(Object.fromEntries(Object.entries(puntos).filter(([k])=>k.startsWith(pre))))).replace(/],/g,'],\n'))
