// Apoya cada volumen en su cota (scripts/parcelas-h/cotas.mjs) y baja sus muros hasta
// el suelo: en la ladera el cimiento normal, de 3 m, se queda corto.
// `cimiento` va en todas las caras: así el zócalo de piedra también llega al suelo.
export const apoya=cotas=>([bu,i,clave,fuente,spec])=>[bu,i,clave,fuente,cotas.has(bu)?{...spec,cimiento:true,...(spec.whole?{align:cotas.get(bu)}:{})}:spec]
