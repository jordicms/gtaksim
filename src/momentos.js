// La luz del día, en unos pocos momentos fijos. La ciudad no hace correr el
// reloj: el sol y las sombras se quedan quietos y solo cambian al elegir otro
// momento. Un juego que quiera horas de verdad pone `s.reloj` a true.
export const momentos=[
 // Desde qué hora vale, nombre y la hora a la que se pone el sol.
 [6.25,'Amanecer',7.1],[8.25,'Mañana',9.25],[10.25,'Media mañana',11.25],[12.25,'Mediodía',13.5],[14.75,'Tarde',16],
 [17.25,'Media tarde',18.25],[19.5,'Atardecer',20.25],[20.9,'Anochecer',21.1],[21.5,'Noche',23.5]
].map(([desde,nombre,h])=>({desde,nombre,h}))
export const momentoDe=h=>momentos.findLast(m=>h>=m.desde)??momentos.at(-1)
