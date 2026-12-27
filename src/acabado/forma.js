// La forma con la que se hizo un lote. En cuanto se dibuja, `llamadas.js` puede
// darle una ficha propia que comparte los datos, pero ni es la misma geometría ni
// conserva el tipo. Quien reconozca piezas por su forma tiene que preguntar aquí.
export const formaDe=o=>o.geometry.madre??o.geometry
