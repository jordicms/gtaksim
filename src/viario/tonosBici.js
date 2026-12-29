// Color de los carriles bici del mapa que no son rojizos, leído en la ortofoto.
const tonos=new Map([
 [67497960,'#8fae8c'],
 // Entre las filas de Ausiàs March: verde, como el de Muntaner.
 [215621412,'#7d9a7a'],
 // Mohíno, a ras de la calzada por el lado del campo.
 [95948736,'#8ba383'],
 // Ferrocarril, de la Senia a Ribalta: asfalto gris tras la franja plantada.
 [1150499673,'#8d9092']
])
export const tonoBici=id=>tonos.get(id)??'#b46c56'
