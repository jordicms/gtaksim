import {marcasLote} from '../marcas.js'
import {trazos,firmeSinAcera,plataforma,amarillo} from '../trazos.js'
import {sendaFerrocarril} from '../ferrocarril.js'
import {joanot,joanotEste,argentina,miravet,alcala,romerets,martos,nou,
 bateria,enlace,ferro,jaume,jaumeNorte,jaumeCruce} from './secciones.js'

export function dibuja(view){
 const {viario:v,asphalt,height}=view
 if(!v.runs.get(joanot))return
 marcasLote(view)
 firmeSinAcera(view)
 const t=trazos(view),{run,linea,marca,barra,rumbo,alto,treinta,aspa,zigzag,cebreado}=t

 // Encuentro de Joanot con Ferrocarril: una explanada con dos isletas pintadas.
 plataforma([[591,-758.9,-750.3],[606,-759.8,-750.4],[612,-759.7,-750.4],[616,-760.4,-742.2],[624.5,-761.3,-742.2],
   [627,-761.6,-746],[630.5,-761.8,-749.6],[636.5,-762,-754.1],[641,-762.2,-756.4],[648,-762.4,-757.2]],asphalt,height)
 const isla=(oeste,este)=>{
   for(const l of [oeste,este])for(let i=1;i<l.length;i++)linea(l[i-1],l[i],.13)
   const x=(l,z)=>{let i=1;while(i<l.length-1&&z>l[i][1])i++;const [a,b]=[l[i-1],l[i]];return a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1])}
   const lo=Math.max(oeste[0][1],este[0][1]),hi=Math.min(oeste.at(-1)[1],este.at(-1)[1])
   for(let z=lo+.6;z<hi-1;z+=1.35){
     const ancho=x(este,z)-x(oeste,z)
     if(ancho>.7)linea([x(oeste,z+.8),z+.8],[x(este,z),z],Math.min(.38,ancho*.16))
   }
 }
 isla([[-759.4,614],[-760,622],[-761.2,631.6]],[[-757.1,614],[-758,622],[-761.1,631.6]])
 isla([[-752.8,622.2],[-755,629.5],[-757,635.4]],[[-747.2,623.9],[-752,630],[-756.7,635.4]])
 for(let i=0;i<5;i++)linea([-750.3+i*1.7,613.8],[-749.4+i*1.7,616.6],.34)
 linea([-752.4,617.3],[-742.4,618],.13)
 rumbo(enlace,632,0)

 // Ferrocarril: senda de dos bandas, 30 en la calzada e islote rayado.
 const f=run(ferro)
 sendaFerrocarril(view,t,f,540,720)
 for(const z of [698.5,658.5])treinta(ferro,z,0)
 cebreado(ferro,702,653,1.6,2.45,{paso:1.75,sesgo:1.2,w:.36})
 // Batería: arcén a poniente, línea de plazas y marcas del cambio de sentido.
 marca(bateria,-2.15,{a:540,b:612,trazo:1.8,paso:4.2})
 marca(bateria,1.12,{a:540,b:592,trazo:1.8,paso:4.2})
 treinta(bateria,592.6,-.5);rumbo(bateria,570,-.5)
 cebreado(bateria,597,592.5,2,5.4,{paso:1.3,sesgo:1.4})

 // Joanot al oeste: fila de coches a la izquierda y raya amarilla al norte.
 marca(joanot,-1.1,{a:-566,b:-631,trazo:1.8,paso:3.6})
 marca(joanot,2.52,{a:-570,b:-738,c:amarillo,corta:1})
 rumbo(joanot,-567.5,.9);rumbo(joanot,-646.5,.9)
 treinta(joanot,-727,-.1)
 rumbo(joanot,-736,.5)
 // Joanot al este: aparca al norte, con el vado de la villa marcado.
 marca(joanotEste,1.86,{a:-440,b:-451,trazo:1.8,paso:3.6})
 marca(joanotEste,1.86,{a:-458,b:-545,trazo:1.8,paso:3.6})
 aspa(joanotEste,-452,-454.8,2,3.55)
 rumbo(joanotEste,-545,0)

 // Argentina: raya de arcén al sur, contenedores y vado amarillo al norte.
 marca(argentina,-2.05,{a:-190,b:-410})
 aspa(argentina,-233,-242,.25,2.3)
 aspa(argentina,-273.5,-279.5,.25,2.3)
 for(const [a,b] of [[-280.3,-280.4],[-284.4,-284.5]])barra(argentina,(a+b)/2,1.55,2.45,.12,amarillo)
 marca(argentina,1.55,{a:-280.3,b:-284.5,c:amarillo})
 rumbo(argentina,-205,-1);rumbo(argentina,-345,-1)
 barra(argentina,-414.5,-2.4,2.4)
 barra(miravet,-412.5,-2.6,0,.36)

 // Romerets y Nou d'Octubre.
 rumbo(romerets,592,0)
 rumbo(nou,560,1.55)
 // Encintado rojo a los dos lados de Martos, como al norte.
 const m=run(martos)
 for(let i=0;i<m.length-3.4;i+=3)for(const k of [-1,1])
   linea(m.at(i,k*2.18),m.at(Math.min(m.length-3.4,i+3),k*2.18),.16,'#9a5f4c',.05)
 rodadas(view,run(alcala))
 // La losa de Riu Anna acaba en el bordillo: Joanot pasa de asfalto por delante.
 const j=run(joanot),en=([x,z])=>[x,height(x,z)+.022,z]
 for(let x=-686;x<-672;x+=2){
   const [a,b]=[j.chain(x),j.chain(x+2)]
   asphalt.quad(en(j.at(a,-2.7)),en(j.at(b,-2.7)),en(j.at(b,2.7)),en(j.at(a,2.7)),'#ffffff')
 }

 // Gran Avinguda: doble raya continua, zigzag de la parada y flechas.
 for(const id of [jaumeNorte,jaumeCruce,jaume])for(const d of [-.13,.13])marca(id,d,{w:.1})
 zigzag(jaumeNorte,583,566,3.4,4.65)
 rumbo(jaumeNorte,547,1.75);rumbo(jaumeNorte,547,-1.6,0,true)
 rumbo(jaume,700,1.6);rumbo(jaume,700,-1.7,0,true)
 cebreado(jaume,625.4,621,3.2,5.3,{paso:1.3,sesgo:1.1})
}

// Dos rodadas claras sobre la tierra de Alcalà del Júcar.
function rodadas({gravel,height},r){
 const en=([x,z])=>[x,height(x,z)+.022,z],n=Math.ceil(r.length/3)
 for(let i=0;i<n;i++)for(const d of [-.75,.95]){
   const p=(j,e)=>en(r.at(r.length*j/n,d+e))
   gravel.quad(p(i,-.24),p(i+1,-.24),p(i+1,.24),p(i,.24),'#cfc9ba')
 }
}
