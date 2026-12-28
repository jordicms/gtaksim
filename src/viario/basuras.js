// Contenedores y papeleras del casco. Se ven en las vistas públicas de la calle; en
// la ortofoto no se distinguen. El sitio sale de medir la vista, con unos tres
// metros de margen a lo largo de la calle, y se arrima al bordillo.
// Por lote: [pieza, X, Z, giro, color].
export const basuras={
 base:[
  // Rotonda de la estación, en la isleta del paso de peatones.
  ['container',-827.96,-162.32,-.383,'green'],
 ],
 b2:[
  // Desert, antes del semáforo de l'avinguda de Castelló.
  ['container',-1032.5,212.59,-1.579,'gray'],
  ['container',-1030.8,212.58,-1.579,'gray'],
  // Mestre Cubells, entre dos coches aparcados.
  ['container',-1022.26,153.87,-1.515,'gray'],
  // Les Oliveres, junto al parque.
  ['container',-1111.26,-195.08,.226,'gray'],
  ['container',-1111.63,-193.47,.226,'gray'],
  ['container',-1112,-191.85,.226,'gray'],
  // Les Oliveres, en la batería del olivar.
  ['container',-1166.1,17.75,.238,'gray'],
  ['container',-1166.6,19.6,.238,'gray'],
  // Guitarrista Tárrega, en la fila de los pares. En la foto hay cuatro: los dos
  // grises quedarían delante de las entradas de la frutería y del local vecino.
  ['container',-976.4,213.75,-1.571,'yellow'],
  ['container',-974.6,213.75,-1.571,'green'],
  // Músic Albéniz, antes del paso de peatones.
  ['container',-901.41,281.41,-1.504,'blue'],
  ['litter',-1095.96,85.66,.178],
 ],
 c1:[
  // Passeig de Pérez Bayer: el iglú del vidrio y la papelera de una farola.
  ['recycle',-868.08,-488.59,-.094],
  ['litter',-867.09,-394.3,-.096],
 ],
 c3:[
  // Sant Tomàs, al pie de un árbol.
  ['litter',-947.85,-426.89,-2.527],
 ]
}
export function reparteBasuras(add,lote){
 for(const [pieza,x,z,giro,color] of basuras[lote]??[])add(pieza,[x,z],giro,color)
}
