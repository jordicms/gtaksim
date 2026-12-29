// Farolas de poste de Miquel Peris, el Clot, Violant de Casalduch, Borriana y
// Ferrocarril. El pie sale de la sombra de cada una en la ortofoto (PNOA), con
// medio metro de margen, y se arrima a la acera del juego. El modelo es el de las
// demás calles; la altura no está medida. Por lote: la calle a la que miran.
// Ferrocarril entre la Farja y Boniche: losa rojiza con cenefas grises al este y
// arcén de hormigón al oeste, en la foto de noviembre de 2024.
export const losaFerrocarril={color:'#b07c69',ink:'#bcb8ae',step:4.6,tramo:.5,lado:1,izquierda:'#c6c2b7'}
const postes={
 a:[[223025593,[[-804.7,-84.7],[-804.2,-71.5],[-794.1,-52.1],[-791.7,-20.1]]]],
 b4:[
   [223025594,[[-792,8.5],[-789,38.4],[-790.5,70.5],[-793.4,99.2],[-790.1,128],[-787.3,165.8],[-787.5,197.8],[-787.1,227],[-788.4,268.5]]],
   [563917383,[[-771.4,317.7],[-770.1,334.9],[-768.7,353.5]]],
   // Querol, brazo gris junto al paso de Z 292. Sitio estimado a dos metros.
   [24011190,[[-889.2,288.4]]]
 ],
 d3:[[563917383,[[-767.2,374.4],[-768.3,394.3]]]],
 // Mediterrània, al este. Las del sur de Z 188 salen de town.js.
 b1:[[1553629398,[[-1558.6,192.8],[-1559.9,212.7]]]],
 b3:[
   [71810138,[[-814.1,-340.9],[-809.7,-317.1],[-804,-276.4],[-805.4,-258.1],[-803.7,-228.8]]],
   // La de X = −651 se ve peor: puede ser otra pieza.
   // Las tres primeras van pegadas a la valla, a 0,4 m de su sombra: la acera mide 1,05 m y así se pasa por delante.
   [317109207,[[-788.7,-300.2],[-766.2,-299],[-732.7,-297.3],[-651.5,-298.3]]],
   // La de X = −584 la tapa una furgoneta: sigue el intervalo.
   [24003246,[[-627.8,-303.1],[-605.5,-301.7],[-584.5,-300.4],[-563.4,-299.1],[-544.5,-297.9],[-524.9,-296.8]]]
 ],
 c1:[
   // La última va pegada a la valla, 0,36 m más allá de su sombra: así se pasa por delante.
   [71810138,[[-838.9,-531],[-835.6,-488.5],[-834.2,-469.2],[-829.8,-438.5],[-825,-410.6],[-821.4,-389.2],[-817.65,-366.7]]],
   // La primera queda bajo los pinos: sigue el intervalo de las otras.
   [24000816,[[-791.3,-453.6],[-767.9,-452],[-744.6,-450.5],[-720.9,-448.8],[-697.4,-447.3],
     [-670.8,-445.4],[-637,-443.1],[-619.1,-441.9],[-598.1,-440.5],[-573.3,-438.8],[-547.5,-437.1]]]
 ]
}
export function alumbra({add,run},lote){
 for(const [id,puntos] of postes[lote]){
   const r=run(id)
   if(!r)continue
   for(const p of puntos){const {s,offset}=r.project(...p);add('lamp',p,r.angle(s),-Math.sign(offset))}
 }
}
