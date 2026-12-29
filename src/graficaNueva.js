// Cuando el teléfono quita la gráfica y la devuelve, Three sube otra vez lo que tiene sus
// números en la página. Lo que se pintó en la propia gráfica (un reflejo, un mapa de
// sombra) vuelve vacío, y quien lo pintó una sola vez tiene que repetirlo.
// Dice que sí una vez por cada gráfica nueva: Three estrena entonces sus tablas.
export function graficaNueva(renderer){
 let suya=renderer?.properties
 return ()=>suya!==renderer?.properties&&(suya=renderer.properties,true)
}

// Perderla una vez no dice nada del teléfono, y se vuelve con la calidad que había. Si se
// pierde dos veces en diez minutos jugando, es que no da para tanto. Las que pasan con el
// juego en segundo plano no cuentan: ahí el teléfono se la quita a cualquiera.
const SEGUIDAS=600000
export function perdidas(){
 let ultima=-Infinity
 return (ahora,oculto=false)=>{
   if(oculto)return false
   const otra=ahora-ultima<SEGUIDAS
   ultima=ahora
   return otra
 }
}
