// node docs/fidelidad/parcelas/b4/vistas-este/parejas.mjs <antes> <después>
// Comprueba que cada pareja tenga la misma cámara, la pasa a WebP y rehace vistas-este.js.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {isDeepStrictEqual} from 'node:util'
import {fuentes,catastro,calle} from './fuentes.mjs'
import {titulos} from './titulos.mjs'
const [antes,despues]=process.argv.slice(2),aqui=new URL('./',import.meta.url),salida=new URL('../vistas-este.js',import.meta.url)
const camaras=JSON.parse(readFileSync(new URL('camaras.json',aqui)))
const previas=existsSync(salida)?JSON.parse(readFileSync(salida,'utf8').replace(/^[\s\S]*?const paresEste=/,'')):[]
const pares=new Map(previas.map(p=>[p.id,p]))
let hechas=0
for(const {id,sector,arrival}of camaras){
 if(!existsSync(`${despues}/${id}.json`))continue
 const [title,desc,...codigos]=titulos[id],views={}
 for(const [calidad,cola]of [['Alta',''],['Eco','-eco']]){
  const lee=d=>JSON.parse(readFileSync(`${d}/${id}${cola}.json`,'utf8'))
  const {stats:a,...uno}=lee(antes),{stats:b,...dos}=lee(despues)
  if(!isDeepStrictEqual(uno,dos)||a[2]!==b[2])throw Error('Cámara distinta en '+id+cola+' '+a[2]+' '+b[2])
  views[calidad]={...uno,stats:[a,b]}
  for(const [d,n]of [[antes,0],[despues,1]])
   execFileSync('cwebp',['-quiet','-q','78',`${d}/${id}${cola}.jpg`,'-o',new URL(`${id}${cola}-${n}.webp`,aqui).pathname])
 }
 const links=codigos.flatMap(k=>{
  const [,titulo,ref,tomas]=fuentes[k]
  return [...tomas.slice(0,2).map(([lat,lon,h,f])=>[k,titulo+' · '+f,calle(lat,lon,h)]),[k,titulo+' · Catastro',catastro(ref)]]})
 pares.set(id,{id,sector,title,desc,links,kind:'',base:'51494cc',views,arrival:{point:arrival.point,time:arrival.time}})
 hechas++
}
const orden=camaras.map(c=>pares.get(c.id)).filter(Boolean)
writeFileSync(salida,'// XZ en metros, hora en minutos, giro [x,y,z,w] y recuentos [triángulos, llamadas, sectores].\nconst paresEste=[\n'+orden.map(p=>JSON.stringify(p)).join(',\n')+'\n]\n')
console.log(hechas+' parejas nuevas, '+orden.length+' en total')
