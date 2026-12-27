import {fila} from '../../parcelasC/casco/cierres.js'
import {vallas} from './vallas.js'
import {lindes,cortesLindes,calles} from './lindes.js'

// F sur · Heliòpolis sur y la Ratlla. vallas.js dice cómo es cada cierre y
// lindes.js, por dónde pasa y dónde abre. Al paseo de Ferrandis Salvador ya le
// ponen su valla heliopolis.js, bassot.js y ratlla.js: ese frente no se repite.
// Los pasos de servicio que salen de él se llaman en el mapa como el pueblo.
const delPaseo=(cp,j,[a])=>a[0]>600&&/Ferrandis|^Benicàssim$/.test(calles.get(cp)?.[j]??'')||/Ferrandis/.test(calles.get(cp)?.[j]??'')
// Óscar Esplá, Fortea e Iturbi acaban en fondo de saco dentro del linde de 3593:
// por el oeste el cierre va junto a las casas, no por el linde.
const fondo=(cp,[a,b])=>cp===3593&&(a[0]+b[0])/2<426
export const limitesFSur=[...lindes].flatMap(([cp,[lines,gates,yards]])=>lines.flatMap((line,j)=>delPaseo(cp,j,line)||fondo(cp,line)?[]:[fila(cp,vallas.get(cp),line,j,gates.filter(g=>g[0]===j),yards[j],'f-sur')]))
// La esquina de 3605 sale en el Catastro hasta media calzada de Sant Joan de
// Moró: la tapia sigue recta, como en la ortofoto.
const interiores=[[3593,[[417.2,3951],[420.6,3982]]],[3593,[[423.6,4000.5],[427,4030.5]]],[3605,[[-222.25,3399.2],[-217.6,3419.5]]],
 // Moreno Torroba: los dos linderos no van en la misma línea y quedaba una rendija.
 [3074,[[370.34,4257.41],[370.44,4257.7]]]]
for(const [i,[cp,l]]of interiores.entries())limitesFSur.push(fila(cp,vallas.get(cp),l,90+i,[],undefined,'f-sur'))
// Riu Millars: la puerta de coches empieza a 90 cm de la esquina y salían dos pilares casi
// pegados. Es un solo machón.
const millars=limitesFSur.find(r=>r.id==='f-sur-3737-0')
millars.piers=[[.452,.874,...millars.piers[0].slice(2)],...millars.piers.slice(2)]
export const cortesFSur=cortesLindes
