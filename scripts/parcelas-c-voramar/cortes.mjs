// Vuelve a escribir src/parcelasC/voramar/cortes.js: retira las vallas
// deducidas ('b') y cartografiadas ('w') que repiten un cierre medido de esta
// zona, es decir, las que corren a menos de 2,2 m y casi paralelas.
//   node scripts/parcelas-c-voramar/cortes.mjs
import {readFile,writeFile} from 'node:fs/promises'
import {limitesCVoramar} from '../../src/parcelasC/voramar/cierres.js'

const map=JSON.parse(await readFile('data/benicassim.json','utf8'))
const lines=limitesCVoramar.filter(r=>!r.linde)
function near([x,z],[ux,uz]){
 return lines.find(({a,b})=>{
   const l=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l
   const t=(x-a[0])*dx+(z-a[1])*dz,d=Math.abs((x-a[0])*dz-(z-a[1])*dx)
   return t>-.7&&t<l+.7&&d<2.2&&Math.abs(ux*dx+uz*dz)>.94
 })
}
const rows=[]
for(const [kind,list]of [['w',map.walls],['b',map.borders]])list.forEach(([,p],id)=>{
 for(let j=1;j<p.length;j++){
   const a=p[j-1],b=p[j],l=Math.hypot(b[0]-a[0],b[1]-a[1])
   if(l<.05||a[0]< -760||a[0]>220||a[1]>-1200||a[1]< -2020)continue
   const u=[(b[0]-a[0])/l,(b[1]-a[1])/l],hits=[.15,.5,.85].map(t=>near([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],u))
   if(hits.filter(Boolean).length>1)rows.push([kind,id,j-1,a+'/'+b,0,1,hits.find(Boolean).source])
 }
})
await writeFile('src/parcelasC/voramar/cortes.js',`// Archivo generado: node scripts/parcelas-c-voramar/cortes.mjs
export const cortes=[
${rows.map(r=>' '+JSON.stringify(r).replaceAll('"',"'")).join(',\n')}
]
`)
console.log(rows.length,'cortes')
