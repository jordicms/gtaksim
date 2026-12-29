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
  // Guitarrista Tárrega, en la fila de los pares: el iglú del vidrio, el del papel y
  // el de envases, seguidos, en la foto de noviembre de 2024.
  ['recycle',-972.7,213.75,-1.571],
  ['container',-974.45,213.75,-1.571,'blue'],
  ['container',-976.1,213.75,-1.571,'yellow'],
  // Músic Albéniz, antes del paso de peatones.
  ['container',-901.41,281.41,-1.504,'blue'],
  ['litter',-1095.96,85.66,.178],
  // Ausiàs March, en dos plazas de la batería de poniente.
  ['container',-1183.62,-188.9,.226,'yellow'],
  ['container',-1183.24,-190.54,.226,'green'],
  ['container',-1182.86,-192.18,.226,'blue'],
 ],
 b4:[
  // Leopoldo Querol, en la fila este: el iglú del vidrio y un contenedor gris,
  // que va unos metros antes que en la foto para no tapar la puerta del 18.
  ['recycle',-858.03,27,-.1],
  ['container',-858.33,30,-.1,'gray'],
 ],
 c1:[
  // Passeig de Pérez Bayer: el iglú del vidrio y la papelera de una farola.
  ['recycle',-868.08,-488.59,-.094],
  ['litter',-867.09,-394.3,-.096],
 ],
 c3:[
  // Sant Tomàs, al pie de un árbol.
  ['litter',-947.85,-426.89,-2.527],
 ],
 n340:[
  // Senda del Retor, al otro lado del cruce, en la foto del camino.
  ['container',-937.72,-1890.31,-.547,'gray']
 ]
}
export function reparteBasuras(add,lote){
 for(const [pieza,x,z,giro,color] of basuras[lote]??[])add(pieza,[x,z],giro,color)
}
