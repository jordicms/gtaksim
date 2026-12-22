import {comunes} from './huellas.js'
import {linderos} from './cercas.js'

// Linderos entre fincas (estimados). Se ha visto desde el paseo el murete
// blanco con verja verde de las 1664, 1665 y 1674; el resto es un seto o una
// tapia encalada de altura corriente.
const seto={seto:[1.7,.7]},tapia={wall:[1.35,.2,'#f3f0e8','viejo','#e4dfd3']}
const verja={wall:[.5,.22,'#f8f6f0'],top:[.95,'barras','#3f9a4d',1.75],noRim:true}
const sinCierre=new Set([5730,636])
// Entre la 1527 y la 1517 el lindero es un camino: no lleva valla.
export const limitesLindes=linderos(comunes.filter(([a,b])=>a+'-'+b!=='1527-1517'&&!sinCierre.has(a)&&!sinCierre.has(b)),{
 '1664-1665':verja,'1665-1674':verja,'1666-1674':verja,
 1653:seto,1652:seto,1651:seto,1672:seto,1671:seto,1670:seto,1669:seto,1668:seto,1667:seto,1632:seto,1631:seto,1542:seto,1543:seto,1544:seto,1610:seto,
 resto:tapia
})
