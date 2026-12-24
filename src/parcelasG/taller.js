// Recetas de las casas de G: Montemolino y Termalisme. Son villas sueltas en
// ladera; `villa` reparte los volúmenes del Catastro y cada finca escribe solo lo
// que la distingue. Mismo lenguaje que F norte (parcelasF/norte/taller.js).
import {exentos,vanos,casa} from '../parcelasD/exentos.js'
import {lienzos} from '../parcelasC/casco/fachada.js'
export {vanos,casa,tinta} from '../parcelasD/exentos.js'
export const F='Catastro, foto de fachada, y ortofoto PNOA'
export const E='Ortofoto PNOA y casas vecinas. Fachada estimada'
export const lados=s=>({n:s,e:s,s,o:s})
export const ciego=lados({b:'',a:''})
const rumbo=m=>m<45||m>=315?'n':m<135?'e':m<225?'s':'o'
const LIMPIO={teja:undefined,franja:undefined,zocalo:undefined,remate:undefined,bajo:undefined,obra:undefined,bandas:undefined}
// Suelos, terrazas y piscinas que el Catastro da como volumen de una planta.
const suelo={...LIMPIO,lados:ciego}

export function barrio(plano,aMano=[]){
 const zona=exentos(plano),{lotes,finca}=zona,hechos=new Set(aMano)
 for(const l of lotes.values())for(const v of l)if(hechos.has(v.bu))v.hecho=true
 const cochera=(v,gira)=>{
   const l=lienzos(v).filter(r=>r.c!=='m').sort((a,b)=>b.length-a.length),cara=l.find(r=>rumbo(r.mira)===gira&&r.length>2.7)??l.find(r=>r.c==='s')??l[0]
   return lados(r=>({b:cara&&r.edges[0]===cara.edges[0]?r.length>5.2?'~G2.4':r.length>2.7?'G2.4':'P.9':'',a:''}))
 }
 // Lado de la casa que mira a la calle: el paño más largo de los que dan a ella.
 const frente=cp=>{
   const l=lotes.get(cp).filter(v=>!v.hecho&&v.area>=20).flatMap(lienzos),de=c=>l.filter(r=>c.includes(r.c)).sort((a,b)=>b.length-a.length)[0]
   return rumbo((de('sS')??de('f')??de('tp')??l[0]).mira)
 }
 // Casa con jardín. Tejado en los cuerpos principales; los cuerpos altos y
 // estrechos son terrazas cubiertas y los bajos, porches (`~W3`), cocheras o
 // cuerpos lisos (`ciegos`).
 function villa(cp,fuente,{w='V1.2',puerta=frente(cp),alta,porche,cocheras=[],planas=[],ciegos=[],vol={},luz,...s}){
   const vs=lotes.get(cp).filter(v=>!v.hecho),alto=Math.max(...vs.filter(v=>v.area>=20).map(v=>v.levels),1),out={},tejas=[]
   for(const v of vs){
     if(ciegos.includes(v.bu)){out[v.bu]=suelo;continue}
     if(cocheras.includes(v.bu)){out[v.bu]={...LIMPIO,lados:cochera(v,s.gira??puerta[0])};if(s.tejas?.includes(v.bu))delete out[v.bu].teja;continue}
     if((v.levels>=alto&&v.area>=22||v.levels>1&&v.area>=40)&&!planas.includes(v.bu)){tejas.push(v.bu);continue}
     if(vol[v.bu]||planas.includes(v.bu))continue
     if(v.levels>=2)out[v.bu]=v.area<22?{...LIMPIO,lados:lados(r=>r.length>1.5?{b:r.length>2.2?'N1.6':'',a:vanos('Q',r,3,.24)}:{b:'',a:''})}:{}
     else if(v.area<6)out[v.bu]=suelo
     // Un bajo grande es el semisótano o una terraza sobre él, no un porche.
     else if(v.area>=45)out[v.bu]={...LIMPIO,lados:casa(w,'')}
     else out[v.bu]={...LIMPIO,...(luz?{dentro:luz}:{}),lados:lados(r=>r.length>2.4?{b:'~W3'}:{b:''})}
   }
   for(const b of s.tejas??[])if(out[b])delete out[b].teja
   finca(cp,fuente,{trim:'#efe8d8',v:'blanco',hoja:'persiana',baranda:'barras',hierro:'blanco',alero:.35,caida:.2,azotea:'#cbb09a',...(s.teja?{tejas}:{}),
     lados:casa(w,puerta,{d:'P1',alta:alta??w,porche}),...s,vol:{...out,...vol}})
 }
 return {...zona,villa}
}
// La lámina de teja ya es anaranjada: el tono visto en la ortofoto se mezcla con gris
// claro para que la cubierta no salga más viva ni más oscura que la real.
const SITIO={ridge:4,hip:7,lean:3}
const apaga=c=>'#'+[1,3,5].map((k,i)=>Math.round(parseInt(c.slice(k,k+2),16)*.45+[206,214,220][i]*.55).toString(16).padStart(2,'0')).join('')
export function teja(row){
 const spec={...row[4]}
 for(const [k,i]of Object.entries(SITIO))if(spec[k]?.[i]?.startsWith?.('#'))spec[k]=spec[k].map((c,j)=>j===i?apaga(c):c)
 return [...row.slice(0,4),spec]
}
