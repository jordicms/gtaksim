// El programa, dispuesto para que Safari no dispare la memoria al leerlo. esbuild
// junta todos los módulos en una sola función de 16 MB. Unos cientos de vueltas de
// bucle fuera de cualquier función bastan para que el teléfono decida compilarla
// entera, y eso cuesta más de 300 MB justo al abrir. Aquí cada bucle suelto va
// dentro de su propia función. No cambia lo que hace.
// Lo usa `sinListas` (listas.mjs), así que vale igual para el juego y para las
// herramientas.
const abre=/^(for|while|do)\b/
// Una sentencia acaba donde empieza la siguiente sin sangrar.
export function bucles(texto){
 if(!/^(for|while|do)\b/m.test(texto))return texto
 const l=texto.split('\n'),sale=[];let comillas=0
 // Dentro de un texto entre comillas invertidas (un sombreador) no se toca nada.
 const cuenta=t=>{comillas+=(t.replace(/^\s*\/\/.*$/gm,'').match(/(?<!\\)`/g)||[]).length}
 for(let i=0;i<l.length;i++){
  if(comillas%2||!abre.test(l[i])){cuenta(l[i]);sale.push(l[i]);continue}
  let j=i+1;while(j<l.length&&(l[j]===''||/^[\s})\]]/.test(l[j])))j++
  const trozo=l.slice(i,j).join('\n');cuenta(trozo)
  sale.push(';(()=>{'+trozo+'\n})();');i=j-1
 }
 return sale.join('\n')
}
