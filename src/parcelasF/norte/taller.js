// Fachadas de F norte con el lenguaje del casco y el plano medido de la zona.
// Casi todo son bloques y casas repetidas: `bloque` y `villa` reparten los
// volúmenes del Catastro (cuerpo, terrazas, casetón, cocheras y porches) y cada
// finca escribe solo lo que la distingue.
import plano from './plano.js'
import {exentos,vanos,casa} from '../../parcelasD/exentos.js'
import {lienzos} from '../../parcelasC/casco/fachada.js'
export {vanos,casa,tinta} from '../../parcelasD/exentos.js'
const zona=exentos(plano)
export const {lotes,filas,finca,marquesina,casita,pilares}=zona
// Edificios con modelo propio en ribaltaFinish.js, centreFinish.js, porchRows.js y
// salines.js: Tele y Salva, Azulmar, Lúcuma, Montemar, los campings Florida, Gran
// Avenida y Tauro, La Cabaña, Agemar, Ferrocarril 125 a 135 y las hileras de
// Salines. El plano no los toca.
const aMano=new Set([13513,13514,13516,13708,13709,13964,13965,13966,13967,13968,13969,13970,13971,14290,14291,14292,14297,14298,14299,14300,14301,14302,14303,14304,14305,14306,14307,14308,
 15091,15092,15093,15094,15095,15096,15097,11245,11246,11942,11943,11946,12750,12751,12752,13284,13285,13286,
 12920,12919,12926,12921,12913,12917,12911,12915,12900,12899,12906,12901,12893,12897,12892,12895,12880,12879,12887,12881,12875,12877,12874,12876,
 11502,11501,11515,11499,11514,11498,11513,11496,11512,11494,11493,11511,11289,11285,11286,11283,11405,11400,11397,11393,11422,11392,11390,11419,11359])
for(const l of lotes.values())for(const v of l)if(aMano.has(v.bu))v.hecho=true
export const F='Catastro, foto de fachada, y ortofoto PNOA'
export const E='Ortofoto PNOA y casas iguales de la calle. Fachada estimada'
export const cada=(l,s)=>Object.fromEntries(l.map(b=>[b,s]))
export const lados=s=>({n:s,e:s,s,o:s})
export const ciego=lados({b:'',a:''})
export const rumbo=m=>m<45||m>=315?'n':m<135?'e':m<225?'s':'o'
export const entre=(r,punta,medio,paso)=>[punta,...Array(Math.max(1,Math.round((r.length-6)/paso))).fill(medio),punta].join(' ')
const calle=v=>lienzos(v).filter(r=>r.c==='s'&&r.length>2.5)
const largo=v=>Math.max(...lienzos(v).map(r=>r.length))
const LIMPIO={teja:undefined,franja:undefined,zocalo:undefined,remate:undefined,bajo:undefined,obra:undefined,bandas:undefined}

// Cuerpo bajo con una o varias puertas de cochera hacia un lado.
const cochera=(v,s)=>{
 const l=lienzos(v),cara=(s.gira&&l.find(r=>rumbo(r.mira)===s.gira))??l.filter(r=>'sf'.includes(r.c)).sort((a,b)=>(b.c==='s')-(a.c==='s')||b.length-a.length)[0]
 return lados(r=>({b:cara&&r.edges[0]===cara.edges[0]?r.length>4.6?'~G2.4':r.length>2.7?'G2.4':'P.9':'',a:''}))
}

// Bloque o torre. `cara(r,v)` da los lados del cuerpo. Lo demás se reparte solo:
// terrazas (cuerpos estrechos y altos), casetón (más alto que el cuerpo) y bajos.
// Los bajos alargados son marquesinas de aparcamiento salvo los de `locales`.
export function bloque(cp,fuente,{cara,terraza={},anejo={},locales=[],cocheras=[],losa='#d9dad5',vol={},salta=[],...s}){
 // Cuerpo: de 100 m² o más; si la finca no llega, los mayores que tenga.
 const vs=lotes.get(cp).filter(v=>!v.hecho),cuerpo=Math.min(100,Math.max(...vs.map(v=>v.area))*.55),alto=Math.max(...vs.filter(v=>v.area>=cuerpo).map(v=>v.levels)),out={},techos=[]
 for(const v of vs){
   if(vol[v.bu]||salta.includes(v.bu))continue
   if(v.levels>alto)out[v.bu]={...LIMPIO,lados:lados(r=>({b:'',a:r.length>3.4?'v.6':''}))}
   else if(v.levels>=4&&v.area<cuerpo*.9)out[v.bu]={remate:undefined,bajo:undefined,franja:undefined,...terraza,lados:lados(r=>r.length>1.3?{b:r.length>2.4?'N1.8':'',a:vanos(terraza.letra??'Q',r,terraza.paso??3.2,.1),bw:2.2,extra:{slab:terraza.slab??s.trim}}:{b:'',a:''})}
   else if(v.levels<=2){
     if(v.area<8)out[v.bu]={...LIMPIO,lados:ciego}
     else if(!locales.includes(v.bu)&&!cocheras.includes(v.bu)&&v.levels===1&&v.area>38&&largo(v)**2/v.area>2.1&&lienzos(v).every(r=>r.c!=='S'))techos.push(v)
     else out[v.bu]={...LIMPIO,...anejo,lados:locales.includes(v.bu)?lados(r=>({b:r.length>3?anejo.hueco??'~R1.6':'',a:'V1.2'})):cochera(v,{})}
   }
 }
 finca(cp,fuente,{v:'blanco',hoja:'persiana',baranda:'barras',hierro:'blanco',...s,lados:lados(cara),vol:{...out,...vol},salta:[...salta,...techos.map(v=>v.bu)]})
 for(const v of techos)marquesina(cp,fuente,[v.bu],{losa,poste:'#7d8386',paso:5.2,muro:Object.fromEntries(calle(v).map(r=>[rumbo(r.mira),[1.9,s.tapia??'#efeadf']]))})
}

// Casa con jardín. Tejado en los cuerpos principales; los cuerpos altos y
// estrechos son terrazas cubiertas y los bajos, porches o cocheras.
export function villa(cp,fuente,{w='V1.2',puerta='n',alta,porche,cocheras=[],porches=[],planas=[],vol={},luz,...s}){
 const vs=lotes.get(cp).filter(v=>!v.hecho),alto=Math.max(...vs.filter(v=>v.area>=20).map(v=>v.levels)),out={},tejas=[]
 for(const v of vs){
   if(v.levels>=alto&&v.area>=22&&!planas.includes(v.bu)){tejas.push(v.bu);continue}
   if(vol[v.bu]||planas.includes(v.bu))continue
   if(v.levels>=2)out[v.bu]=v.area<22?{...LIMPIO,lados:lados(r=>r.length>1.5?{b:r.length>2.2?'N1.6':'',a:vanos('Q',r,3,.24)}:{b:'',a:''})}:{}
   else if(v.area<6)out[v.bu]={...LIMPIO,lados:ciego}
   else if(cocheras.includes(v.bu))out[v.bu]={...LIMPIO,lados:cochera(v,{})}
   else out[v.bu]={...LIMPIO,...(luz?{dentro:luz}:{}),lados:lados(r=>r.length>2.4?{b:'~W3'}:{b:''})}
 }
 finca(cp,fuente,{trim:'#efe8d8',v:'blanco',hoja:'persiana',baranda:'barras',hierro:'blanco',alero:.35,caida:.2,azotea:'#cbb09a',...(s.teja?{tejas}:{}),
   lados:casa(w,puerta,{d:'P1',alta:alta??w,porche}),...s,vol:{...out,...vol}})
}
// Hilera: casas iguales de una misma promoción, con un diseño compartido.
export const hilera=(lista,fuente,comun,cambios={})=>{for(const cp of lista)villa(cp,fuente,{...comun,...cambios[cp]})}
