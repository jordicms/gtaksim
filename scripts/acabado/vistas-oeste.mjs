// Vistas del norte y el oeste del casco y de Montemolino, para foto.mjs:
//   node scripts/acabado/vistas-oeste.mjs [prefijo] > vistas-oeste.json
import {calle} from './desde-via.mjs'
import {vistas} from './vistas-casco.mjs'
const puntos={
 'nord-vinya':calle(23977315,.2),'nord-vinya-dalt':calle(23977315,.7,-1),'nord-santa-rita':calle(23977316,.3),'nord-santa-rita-dalt':calle(67497964,.3),
 'nord-moscatell':calle(23977351,.3),'nord-moscatell-baix':calle(23977351,.75,-1),'nord-alameda':calle(23977352,.2),'nord-alameda-dalt':calle(23977352,.8,-1),'nord-raim':calle(23977356,.2),
 'nord-tarde':calle(23977351,.5,1,2.4,1180),'nord-noche':calle(23977315,.4,1,2.4,1290),'nord-alameda-noche':calle(23977352,.3,1,2.4,1290),
 'oest-alfons':calle(24276874,.35,1,.6),'oest-alfons-mig':calle(24276874,.6,-1),'oest-alfons-ramal':calle(24882903,.3),'oest-muntaner':calle(25924252,.15),'oest-muntaner-baix':calle(25924252,.45,-1),
 'oest-tarrega':calle(25924247,.25),'oest-tarrega-baix':calle(25924247,.75,-1),'oest-abril':calle(25924254,.3),'oest-arrufat':calle(23996608,.3),
 'oest-tarde':calle(25924247,.5,1,2.4,1180),'oest-noche':calle(24276874,.4,1,2.4,1290),
 'monte-dalt':calle(33181252,.05),'monte-dalt-2':calle(33181252,.3,-1),'monte-mig':calle(33181252,.5),'monte-baix':calle(33181252,.74),'monte-baix-2':calle(33181252,.9,-1),
 'monte-molinas':calle(24276931,.3),'monte-molinas-2':calle(24276931,.8,-1),'monte-vallejo':calle(25924248,.1),'monte-marinus':calle(170245641,.3),
 'monte-tarde':calle(33181252,.6,-1,2.4,1180),'monte-noche':calle(33181252,.4,1,2.4,1290)
}
const pre=(process.argv[2]??'').split(',')
console.log(JSON.stringify(vistas(Object.fromEntries(Object.entries(puntos).filter(([k])=>pre.some(q=>k.startsWith(q)))))).replace(/],/g,'],\n'))
