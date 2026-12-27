import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import vista from './vista.js'

// Plaça de l'Estació, de Les Creus a Leopoldo Querol. La sección sale de
// src/viario/station.js; los ramales que el juego pinta de corrido llevan aquí
// el eje de los datos para que el asfalto sepa hacia dónde va.
export default tramo({
 id:'estacio',nombre:'Plaça de l’Estació',via:'de l\'Estació',caras:{...caras,...torres},vista,
 zona:[-882,-762,-204,-42],fondo:20,
 vias:[23920891,586081313,105892228,69908686,62295049,62295055,664892724,62295052,62295058,62295067,441532831,69908684,105892227],
 suelo:{losa:'grande',ejes:[
   {id:664892724,w:4.4,p:[[-852.5,-199.2],[-851.1,-203.3],[-848.6,-210.1],[-845.8,-226.1]]}
 ]},
 // La Pau, 13 y Josep Barberà, 30 hacen esquina con la plaza.
 locales:{direccion:/Estaci[oó], (2|5|8|9|11|15)(?!\d)|La Pau, 13|Barber.*, 30/,esquinas:['casa-vicente'],vueltas:['silvestre-side']},
 vida:{calzadas:{x0:-882,x1:-762,z0:-204,z1:-42},vencejos:-862}
})
