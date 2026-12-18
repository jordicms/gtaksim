// Compila en web/index.html una copia temporal del juego con una sonda de
// captura para las comparativas de B1. No modifica src/main.js. Ejecuta
// npm run build al terminar para recuperar la compilación habitual.
import {readFile,writeFile,rm} from 'node:fs/promises'
import {execFileSync} from 'node:child_process'
const swap=(text,from,to)=>{
 if(text.split(from).length!==2)throw Error('Punto de sonda no encontrado: '+from)
 return text.replace(from,()=>to)
}
let main=await readFile('src/main.js','utf8')
main=swap(main,"for(let left=dt;left>0;left-=1/60)s.tick(Math.min(left,1/60),input)",
 "if(!window.brisaSonda?.quieta)for(let left=dt;left>0;left-=1/60)s.tick(Math.min(left,1/60),input)")
main=swap(main,"$('view').toBlob(savePhoto)","window.brisaSonda?.foto?$('view').toBlob(window.brisaSonda.foto,'image/webp',.9):$('view').toBlob(savePhoto)")
main=swap(main," s.tick(.01);hud()\n",` s.tick(.01);hud()
 window.brisaSonda={quieta:false,foto:null,
  // Jugador a pie en x,z. El coche queda aparcado lejos, como en el lote A.
  pose({x,z,rumbo,vista=1,giro=0,altura=0,hora=943,alta=true}){
    this.quieta=false
    s.free();s.time=hora;s.travel(s.net.snap([-990,0],true,true));s.resetTrafficClock()
    s.foot=[x,z];s.angle=rumbo;s.speed=0
    for(let i=0;i<40;i++)s.tick(1/60)
    s.foot=[x,z];s.angle=rumbo;s.speed=0
    high=alta;resize();cam=vista;orbit=giro;lift=altura;frameTime=0
    this.quieta=true
    return {p:s.player(),hora:s.time,alta:high}
  },
  estado(){
    const q=view.stream?.stats?.()
    return {cola:q?q.pending+q.queued+q.waiting:0,materiales:$('view').dataset.materials,
      ancho:$('view').width,alto:$('view').height,p:s.player(),calle:$('street').textContent}
  },
  dispara(){photoPending=true}}
`)
await writeFile('src/main.sonda.js',main)
try{
 const build=swap(await readFile('scripts/build.mjs','utf8'),"entryPoints:['src/main.js']","entryPoints:['src/main.sonda.js']")
 await writeFile('scripts/build.sonda.mjs',build)
 execFileSync('node',['scripts/build.sonda.mjs'],{stdio:'inherit'})
}finally{
 await rm('src/main.sonda.js',{force:true});await rm('scripts/build.sonda.mjs',{force:true})
}
console.log('web/index.html incluye la sonda de captura. Brisa.html también: recompila antes de entregar.')
