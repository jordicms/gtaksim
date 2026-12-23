// Tramo de prueba del acabado: la salida en bici y Carrer Sant Tomàs, por
// delante. Son las casillas -6,-1 y -6,-2, con un margen para entrar poco a poco.
export const zona={x0:-1085,x1:-895,z0:-375,z1:5,margen:24}
export function peso(x,z,{x0,x1,z0,z1,margen}=zona){
 const d=Math.max(x0-x,x-x1,z0-z,z-z1)
 const t=Math.min(1,Math.max(0,1-d/margen))
 return t*t*(3-2*t)
}
// Árboles de calle del tramo. centre.js los aparta aquí para poder alternarlos;
// sin la prueba, `huerto` vale null y se montan con el resto como siempre.
// `levantar` recibe los edificios de cada sector con sus medidas ya resueltas.
export const vivero={huerto:null,levantar:null}
export const zonaGLSL=`
 uniform float acabado;
 uniform vec4 acabadoZona;
 float pesoAcabado(vec2 p){
   vec2 q=max(acabadoZona.xy-p,p-acabadoZona.zw);
   return acabado*(1.-smoothstep(0.,${zona.margen.toFixed(1)},max(q.x,q.y)));
 }
`
