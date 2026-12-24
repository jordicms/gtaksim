// Punto del terreno donde se apoya cada cuerpo de las casas de Montornés.
// En una ladera un solo punto por finca deja unos cuerpos al aire y entierra otros:
// el mayor busca su cota y los que lo tocan la comparten mientras quepan en ella.
// Repetir si cambia el terreno: node scripts/parcelas-h-montornes/apoyos.mjs [montornes|centro]
import {writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {elevation,segment} from '../../src/geo.js'
import map from '../../data/benicassim.json' with {type:'json'}

// El muro baja tres metros desde el apoyo. Se deja medio metro de margen.
const BAJA=2.5,SUBE=1.4
const carpeta=process.argv[2]??'montornes'
export function apoyos(lotes){
 const cota=elevation(map),salida=new Map()
 for(const vs of lotes.values()){
   const hechos=[]
   for(const v of vs.filter(v=>!v.hecho).sort((a,b)=>b.area-a.area)){
     const {ring}=v,puntos=ring.flatMap((a,i)=>{
       const b=ring[(i+1)%ring.length],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.5))
       return Array.from({length:n},(_,k)=>[+(a[0]+(b[0]-a[0])*k/n).toFixed(2),+(a[1]+(b[1]-a[1])*k/n).toFixed(2)])
     }).map(p=>[p,cota(...p)])
     const min=Math.min(...puntos.map(p=>p[1])),max=Math.max(...puntos.map(p=>p[1]))
     const toca=o=>o.ring.some(p=>ring.some((a,i)=>segment(...p,a,ring[(i+1)%ring.length]).d<.3))||ring.some(p=>o.ring.some((a,i)=>segment(...p,a,o.ring[(i+1)%o.ring.length]).d<.3))
     let apoyo=hechos.find(o=>o.y-min<=BAJA&&max-o.y<=SUBE&&toca(o))
     if(!apoyo){
       // En las cuestas de más de cinco metros se reparte entre lo que baja y lo que se entierra.
       const y=Math.max(min+Math.min((max-min)*.55,BAJA-.2),Math.min(max-2.55,min+2.85)),[p,h]=puntos.reduce((a,b)=>Math.abs(b[1]-y)<Math.abs(a[1]-y)?b:a)
       apoyo={p,y:h}
     }
     hechos.push({ring,p:apoyo.p,y:apoyo.y})
     salida.set(v.bu,apoyo.p)
   }
 }
 return salida
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const filas=[...apoyos((await import(`../../src/parcelasH/${carpeta}/taller.js`)).lotes)].sort((a,b)=>a[0]-b[0])
 writeFileSync(new URL(`../../src/parcelasH/${carpeta}/apoyos.js`,import.meta.url),`// Generado por scripts/parcelas-h-montornes/apoyos.mjs${carpeta==='montornes'?'':' '+carpeta}. No editar.
// BU → punto del terreno que da la cota de ese cuerpo.
export const apoyos=new Map(${JSON.stringify(filas).replaceAll('],[[','],\n[[').replace(/\]\],\[/g,']],\n[')})
`)
 console.log(filas.length,'cuerpos')
}
