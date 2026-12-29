import * as castello from '../calles/castello-nord/locales.js'
import * as terra from '../calles/terra/locales.js'
import * as casco from '../calles/casco/locales.js'

// Retoques a mano donde el dibujo por sí solo no basta. `modelo` corrige lo
// deducido antes de levantarlo y `kits` cambia el interior del oficio.
export const propias={
 modelo:{
   // Dos hojas de madera con sus cuarterones: la de la derecha es la entrada.
   'el-tinglao-pub'(m){const q=m.planos.find(q=>q.x===279&&q.h>150);if(q)q.entrada=true},
   // Letras corridas y a su tamaño: separadas a mano se quedaban en hormigas.
   'angelo-eurosol'(m){for(const t of m.textos)if(t.z>20){t.s=t.s.replaceAll(' ','');t.z=46;t.max=205;t.fuente='900 46px Arial'}},
   'casa-sergio'(m){for(const t of m.textos){t.z=56;t.max=330;t.fuente='italic bold 56px Georgia'}},
   'frutas-paradis'(m){const t=m.textos.find(t=>t.s==='PARADÍS');if(t){t.z=52;t.max=230;t.fuente='bold 52px Arial'}},
   'los-jijonencos-ferrandis-salvador'(m){const t=m.textos.find(t=>t.s==='JIJONENCOS');if(t){t.z=42;t.max=262;t.fuente='bold 42px Georgia'}},
   // Cornisas rectas que se leían como toldos de lona; en cuatro tapaban el nombre.
   ...Object.fromEntries(['bierzo-galicia','pizzeria-pinarlandia','bonterra-resort','hotel-vista-alegre','selma-junior','burger-king'].map(id=>[id,m=>{m.toldos=false}])),
   // El costado a Santa Rita es ocre, como el resto del bajo de la finca (6292).
   'puente-rejas'(m){for(const q of m.muro)q.c='#dcc38c'},
   ...castello.modelo,
   ...terra.modelo,
   ...casco.modelo
 },
 acento:{caixabank:'#1d7fb8','banco-santander':'#c4242b',cajamar:'#1f7f8c','banco-sabadell':'#2277b0',bbva:'#1b3f77'},
 kits:{'el-sol-sant-tomas-60':'sombreros','carniceria-26':'carne','mone-co':'horno',
   // Bayer y Els Dolors.
   llanos:'carne','calzados-herjovi':'zapatos',susana:'costura','mare-nostrum':'tatuaje',dulcemelo:'dulces','la-dispensa':'bar','la-maranya':'arte',
   // Bocacalles de Castelló: un taller, con herramienta y recambio.
   'motorcasim-albeniz':'ferreteria',...castello.kits,...terra.kits},
 // Géneros nuevos: reciben las herramientas de interior.js y devuelven más `kits`.
 generos:[castello.generos,terra.generos]
}
