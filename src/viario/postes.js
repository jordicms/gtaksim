// Farolas de poste de Miquel Peris y del Clot. El pie sale de la sombra de cada
// una en la ortofoto (PNOA), con medio metro de margen. El modelo es el de las
// demás calles; la altura no está medida. Por lote: la calle a la que miran.
const postes={
 a:[223025593,[[-804.7,-84.7],[-804.2,-71.5],[-794.1,-52.1],[-791.7,-20.1]]],
 b4:[223025594,[[-792,8.5],[-789,38.4],[-790.5,70.5],[-793.4,99.2],[-790.1,128],[-787.3,165.8],[-787.5,197.8],[-787.1,227],[-788.4,268.5]]],
 b3:[71810138,[[-814.1,-340.9],[-809.7,-317.1],[-804,-276.4],[-805.4,-258.1],[-803.7,-228.8]]],
 c1:[71810138,[[-838.9,-531],[-835.6,-488.5],[-834.2,-469.2],[-829.8,-438.5],[-825,-410.6],[-821.4,-389.2],[-818,-366.6]]]
}
export function alumbra({add,run},lote){
 const [id,puntos]=postes[lote],r=run(id)
 if(!r)return
 for(const p of puntos){const {s,offset}=r.project(...p);add('lamp',p,r.angle(s),-Math.sign(offset))}
}
