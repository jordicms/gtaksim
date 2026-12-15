// Nombre, implantación, giro de la fachada, punto de observación y aparcamiento.
export const visits=[
 ['Torre de Sant Vicent',[.2,9.1],.115,[-19,27],0],
 ['Villa El Barco',[-77,-364],1.61,[-45.7,-364],1],
 ['Villa Ana',[-95.1,-827.9],1.46,[-62.6,-827.9],1],
 ['Villa Elisa',[-64.5,-1601.3],1.385,[-31.4,-1601.3],2],
 ['Hotel Voramar',[4,-1713],-.294,[-13,-1671],2],
 ['Sant Tomàs de Villanueva',[-941,-247],-Math.PI/2-.25,[-915.9,-264.5],3],
 ['Villa Dávalos',[-71.6,-659.55],1.6120101,[-56.25,-659.55],1]
]
const replaced=new Set(['-87.2,-371.4','-88.8,-833.5','-98.1,-830.3','-90.2,-821.4','-74.1,-1608.5','-51.3,-1613','-60.4,-1588.5','-55.4,-1587.8','-52.6,-1606.5','9.7,-1709.8','-1,-1704.9','1.1,-1711.9','-4.8,-1716.3','-4.6,-1717','-1.7,-1726.4','12.4,-1719','-947.4,-257.6',
 '-77.6,-664.1','-75.9,-659.3','-74.2,-664.3','-79.7,-654.3','-82.7,-654.2','-86.8,-656.3'])
export const special=b=>replaced.has(b.p[0].join(','))

// The chapel, service buildings and base by the cross on the Bartolo.
const facilities=new Set(['-5355.2,-296.4','-5350.3,-308.1','-5331.2,-331.5','-5308.9,-336.8','-5492.9,-1.5'])
export const summitBlock=b=>facilities.has(b.p[0].join(','))
export const towers=[[-5354,-287,13,3.8],[-5363,-303,10,2.4],[-5328,-336,9,2.3]]
export const cross=[-5491,4]
export const onSummit=(x,z)=>Math.hypot(x+5349,z+310)<43||Math.hypot(x+5488,z+4)<21
// Leave sight lines to both signposts clear, including the uphill approach.
export const desertSigns=(x,z)=>x< -4640&&x> -4744&&(
 Math.hypot(x+4725,z-743)<8||Math.hypot(x+4666,z-778)<7)
