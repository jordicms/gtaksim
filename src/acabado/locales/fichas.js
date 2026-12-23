import * as castello from '../calles/castello-nord/locales.js'

// Retoques a mano donde el dibujo por sí solo no basta. `modelo` corrige lo
// deducido antes de levantarlo y `kits` cambia el interior del oficio.
export const propias={
 modelo:{
   // Dos hojas de madera con sus cuarterones: la de la derecha es la entrada.
   'el-tinglao-pub'(m){const q=m.planos.find(q=>q.x===279&&q.h>150);if(q)q.entrada=true},
   ...castello.modelo
 },
 acento:{caixabank:'#1d7fb8','banco-santander':'#c4242b',cajamar:'#1f7f8c','banco-sabadell':'#2277b0',bbva:'#1b3f77'},
 kits:{'el-sol-sant-tomas-60':'sombreros','carniceria-26':'carne','mone-co':'horno',
   // Bayer y Els Dolors.
   llanos:'carne','calzados-herjovi':'zapatos',susana:'costura','mare-nostrum':'tatuaje',dulcemelo:'dulces','la-dispensa':'bar','la-maranya':'arte',...castello.kits},
 // Géneros nuevos: reciben las herramientas de interior.js y devuelven más `kits`.
 generos:[castello.generos]
}
