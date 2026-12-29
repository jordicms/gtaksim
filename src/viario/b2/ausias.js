// Ausiàs March: tres hileras de palmeras entre las filas de aparcamiento, leídas copa
// a copa en la ortofoto (PNOA). [Z]. En el juego los pasillos van algo más juntos que
// en la calle, así que cada hilera se arrima al centro de su isleta.
const sur=25924251,norte=455253325,calzada=455253324
const palmeras=[
 [sur,-8.9,[-116.4,-125.9,-135.8,-144.9,-155.1,-165.1,-174.5,-185,-193.9,-203.3]],[norte,-8.9,[-68.6,-58.3,-48.5,-38.2]],
 [sur,8.9,[-116,-126,-135.9,-145.6,-155,-165.1,-175,-184.3,-194,-203.7]],[norte,8.9,[-68.5,-58.5,-48.7,-38.8]],
 [calzada,7.4,[-214.2,-198.2,-188.5,-179.4,-169.9,-159.7,-149.7,-140,-130.7,-121.1,-110.4,-100.7,-63.5,-53.6,-43.3,-33.8,-24.5]]
]
// Las farolas no se distinguen en la ortofoto: su sitio, entre palmera y palmera, es estimado.
const farolas=[-193.3,-154.7,-115.7,-58.5,-29.1]
export function hilerasAusias({run,place}){
 for(const [id,d,z] of palmeras)for(const [i,n] of z.entries())place(run(id),n,d,'palm',6.2+.5*((i*7+Math.abs(Math.round(d)))%4))
 for(const z of farolas)place(run(calzada),z,7.4,'lamp')
}
// Sin las farolas ni los olivos que el juego reparte por regla en las calles anchas.
export const sinRegla=({runs})=>{for(const id of [sur,norte,calzada])if(runs.has(id))runs.get(id).lit=true}
