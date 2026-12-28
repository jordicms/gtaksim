// En el móvil, las mallas que llevan un rato sin verse salen de la gráfica. La
// página guarda su copia: si vuelven a verse, se suben otra vez.
const DESCANSO=45000,POR_CUADRO=2
// `suelta`: la malla deja su copia y ya no puede salir, porque no tendría con qué volver.
export function desalojo({ahora=()=>performance.now(),descanso=DESCANSO,porCuadro=POR_CUADRO,suelta=null}={}){
 // Lo que se ha visto, y desde cuándo no. `fijas`: comparten algún dato con otra
 // forma, y soltar una dejaría a la otra sin él.
 const dentro=new Map(),fijas=new WeakSet(),mirada=new WeakSet(),dueno=new WeakMap()
 let cola=null,reloj=0
 function apunta(g,a){
   const dato=a.data??a,d=dueno.get(dato)
   if(!d)dueno.set(dato,g)
   else if(d!==g){fijas.add(g);fijas.add(d)}
 }
 function mira(g){
   mirada.add(g)
   for(const k in g.attributes)apunta(g,g.attributes[k])
   if(g.index)apunta(g,g.index)
 }
 const olvida=e=>{e.target.removeEventListener('dispose',olvida);dentro.delete(e.target)}
 return {
   dentro,
   visto(o,g){
     const f=dentro.get(g)
     if(f){f.t=reloj;return}
     if(!mirada.has(g))mira(g)
     if(o.isInstancedMesh||o.isBatchedMesh||o.isSkinnedMesh||g.morphAttributes?.position)return
     dentro.set(g,{t:reloj,o,sola:0});g.addEventListener('dispose',olvida)
   },
   // Unas pocas por cuadro. Devuelve cuántas ha soltado.
   cuadro(){
     reloj=ahora()
     let n=0
     for(let i=0;i<40;i++){
       cola??=dentro.entries()
       const q=cola.next()
       if(q.done){cola=null;break}
       const [g,f]=q.value
       if(f.sola===2||fijas.has(g))continue
       f.sola=Math.max(f.sola,suelta?.(f.o)??0)
       if(f.sola)continue
       if(reloj-f.t<descanso)continue
       g.dispose()
       if(++n>=porCuadro)break
     }
     return n
   }
 }
}
