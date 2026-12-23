// Three tira cada sombreador al soltar su último material y lo prepara otra vez
// al volver, con un tirón. Son pocos y se repiten: se guardan ya preparados.
export function keepPrograms(renderer,most=400){
 const kept=new WeakSet()
 let list,seen=0,total=0
 return ()=>{
   const programs=renderer.info.programs
   // Al recuperar el contexto gráfico la lista es otra.
   if(programs!==list){list=programs;seen=total=0}
   if(!programs||programs.length===seen)return
   for(const p of programs)if(total<most&&!kept.has(p)){kept.add(p);p.usedTimes++;total++}
   seen=programs.length
 }
}
