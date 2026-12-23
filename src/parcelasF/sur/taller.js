// Fachadas de F sur con el lenguaje del casco y el plano medido de la zona.
// Casi todo son bloques y casas repetidas: `bloque` y `villa` reparten los
// volúmenes del Catastro (cuerpo, terrazas, casetón, cocheras y porches) y cada
// finca escribe solo lo que la distingue.
import plano from './plano.js'
import {exentos,vanos,casa} from '../../parcelasD/exentos.js'
import {lienzos} from '../../parcelasC/casco/fachada.js'
export {vanos,casa,tinta} from '../../parcelasD/exentos.js'
const zona=exentos(plano)
export const {lotes,filas,finca,marquesina,casita,pilares}=zona
export const F='Catastro, foto de fachada de mayo de 2017, y ortofoto PNOA'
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
 const vs=lotes.get(cp).filter(v=>!v.hecho),alto=Math.max(...vs.filter(v=>v.area>=100).map(v=>v.levels)),out={},techos=[]
 for(const v of vs){
   if(vol[v.bu]||salta.includes(v.bu))continue
   if(v.levels>alto)out[v.bu]={...LIMPIO,lados:lados(r=>({b:'',a:r.length>3.4?'v.6':''}))}
   else if(v.levels>=4&&v.area<90)out[v.bu]={remate:undefined,bajo:undefined,franja:undefined,...terraza,lados:lados(r=>r.length>1.3?{b:r.length>2.4?'N1.8':'',a:vanos(terraza.letra??'Q',r,terraza.paso??3.2,.1),bw:2.2,extra:{slab:terraza.slab??s.trim}}:{b:'',a:''})}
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

// Lienzos cortos y torres de la playa, comunes a los grupos del mar.
export const corto=r=>r.length>1.8?{b:'',a:'V1x1.1'}:{b:'',a:''}
export const mar=r=>'es'.includes(rumbo(r.mira))
// Cara de torre: terrazas hacia el mar y el sur, ventanas hacia tierra.
export const torre=(terrazas,ventanas='V1.2 V.7x.9',{b='~N2.6',hondo=1.4,extra,desde=6.5}={})=>r=>r.length>desde
 ?mar(r)?{b,a:entre(r,terrazas,ventanas,4.4),hondo,extra}:{b:'~R1.1',a:entre(r,'V1.2',ventanas,4.4),extra}
 :r.length>3.4?{b:'R1.1',a:mar(r)?terrazas:'V1.2 v.6',hondo}:corto(r)
export const por=(cp,f)=>lotes.get(cp).filter(f).map(v=>v.bu)
