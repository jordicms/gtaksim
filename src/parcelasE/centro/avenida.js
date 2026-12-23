// Ferrandis Salvador entre Z 1433 y Z 1836: terrers.js deducía una valla por
// tramo. Donde ya hay cierre medido por finca, esos tramos se retiran.
const tramos={'-1':[1455,1836],'1':[1433,1792.5]}
export const avenidaECentro=(map,side,z)=>map.buildings?.length>20301&&z>tramos[side][0]&&z<tramos[side][1]
