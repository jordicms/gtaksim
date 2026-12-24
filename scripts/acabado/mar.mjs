// Caras de Ferrandis Salvador que solo se ven desde el paseo y la playa.
//   node scripts/acabado/mar.mjs ferrandis-124 1600 1822   (antes, fachadas.mjs)
// Escribe caras-mar.js al lado de caras.js. Deja fuera las caras de FUERA.
import {readFileSync,writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
const [,,id,z0,z1]=process.argv,r=process.cwd(),i=f=>import(pathToFileURL(r+'/'+f))
const {survey}=await i('src/survey.js'),{axes}=await i('src/parcelasA/relieve.js'),{localPoint}=await i('src/ratlla.js'),{caras}=await i(`src/acabado/calles/${id}/caras.js`)
const {claveDe}=await i('src/acabado/fachada/tramo.js')
const data=JSON.parse(readFileSync('data/benicassim.json')),st=survey(data),{at}=st.terrers,sitio=(x,z)=>+z1<=1045?[z,x-st.x(z)]:localPoint(at,x,z),B=(st.viario?.d1?.volumes??(l=>l))(data.buildings).filter(b=>b.p.some(([x,z])=>z>+z0-30&&z<+z1+30&&(([t,d])=>d>5&&d<75)(sitio(x,z))))
const cruza=(a,b,c,d)=>{const o=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0}
// Villa de la playa, [x0,x1,z0,z1]: su porche antiguo y la cara nueva se pisan y
// parpadean. Revisado a ojo; se queda con el aspecto de antes.
const FUERA=[[-180,-175,1814,1824.2]],fuera=(x,z)=>FUERA.some(([a,b,c,d])=>x>a&&x<b&&z>c&&z<d)
const lados=B.flatMap(b=>b.p.map((p,i)=>[p,b.p[(i+1)%b.p.length],b]))
const out={}
for(const b of B)b.p.forEach((p,j)=>{
 const k=claveDe(b,j);if(caras[k]!==undefined)return;const a=axes(b,j);if(a.length<.3)return
 const c=a.point(0,0,.12),o=[c[0],c[2]],v=a.point(0,0,1),e=a.point(0,0,0),n=[v[0]-e[0],v[2]-e[2]];const [t,d]=sitio(...o);if(t<+z0-6||t>+z1+6||d<8)return
 let ve=false
 for(let g=-1.35;g<=1.35&&!ve;g+=.15){const u=[n[0]*Math.cos(g)-n[1]*Math.sin(g),n[1]*Math.cos(g)+n[0]*Math.sin(g)];if(u[0]<-.25)continue;const q=[o[0]+u[0]*13,o[1]+u[1]*13];ve=!lados.some(([x,y])=>cruza(o,q,x,y))}
 if(ve&&!fuera(e[0],e[2]))out[k]=0
})
writeFileSync(`src/acabado/calles/${id}/caras-mar.js`,'// Caras que solo se ven desde el paseo y la playa. Mismo formato que caras.js.\nexport const mar={'+Object.entries(out).map(([k,v])=>JSON.stringify(k)+':'+v).join(',\n')+'}\n')
console.log(Object.keys(out).length)
