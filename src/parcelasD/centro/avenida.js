// Ferrandis Salvador entre Z 529 y Z 724: survey.js deducía una valla por
// tramo. Aquí ya hay cierres medidos por finca, así que esos tramos se retiran.
// La entrada de las Escoles de la Mar, Z 550–564, sigue como estaba.
const tramos={'-1':[[528.9,712]],'1':[[529.6,550],[564,724.2]]}
const nada={'-1':[],'1':[]}
export const avenidaDCentro=map=>map.buildings?.length>20301?tramos:nada
