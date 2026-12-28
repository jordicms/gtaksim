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

// Safari se equivoca con `for(const [a,b=1,c] of lista)`: cuando ya ha compilado la
// función, a veces dice que una lista correcta no se puede recorrer, y desde ahí falla
// siempre. Leer cada sitio por su número da lo mismo sin pasar por ahí. Solo se tocan
// los bucles con algún valor por defecto, que son los que fallan.
const RECORRE=/\bfor ?\(const \[/g
export function posiciones(texto){
 let sale='',fin=0
 for(const m of texto.matchAll(RECORRE)){
  if(m.index<fin)continue
  const abre=m.index+m[0].length-1,partes=[''];let hondo=0,i=abre+1,comilla=''
  for(;i<texto.length;i++){
   const c=texto[i]
   if(comilla){if(c==='\\'){partes[partes.length-1]+=c+texto[++i];continue}if(c===comilla)comilla=''}
   else if(c==="'"||c==='"'||c==='`')comilla=c
   else if('([{'.includes(c))hondo++
   else if(')]}'.includes(c)){if(!hondo)break;hondo--}
   else if(c===','&&!hondo){partes.push('');continue}
   partes[partes.length-1]+=c
  }
  const l=partes.map(p=>p.trim())
  if(!/^\s*of\b/.test(texto.slice(i+1))||l.some(p=>p.startsWith('...'))||!l.some(p=>/^[\w$]+\s*=/.test(p)))continue
  sale+=texto.slice(fin,abre)+'{'+l.flatMap((p,n)=>p?[n+':'+p]:[]).join(',')+'}';fin=i+1
 }
 return sale+texto.slice(fin)
}
