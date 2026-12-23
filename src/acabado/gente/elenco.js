import {esqueleto,complexion} from './figura.js'
import {juntas,hayPieza} from './lote.js'

// Vecinos inventados. La misma semilla da siempre la misma persona.
const esq={h:esqueleto(juntas.h),m:esqueleto(juntas.m)}
const lineal=c=>{const n=parseInt(c.slice(1),16);return [n>>16,n>>8&255,n&255].map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4})}
export const dado=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}
const PIEL=['#d3ad99','#c9a18b','#c0957e','#dbb8a6','#b58972','#a4765f','#c79c87','#84594a','#dfc0b0','#5a3e35']
const PELO=['#1d1512','#2a1c15','#3b271a','#4a3120','#5d4028','#7a5a38','#23191a'],CANAS=['#a7a39c','#8b8782','#c3bfb7','#6f6a64']
// Colores apagados de verano; de día la luz ya los aviva.
const CLARO=['#d8d4c8','#c9c4b4','#b9c3c6','#d3c3ae','#cdd0ce'],TONO=['#4c5d6b','#6b7a5e','#8a4b42','#30394a','#7d6a55','#5e7f86','#95705a','#3a3d40','#7a7f86','#a3875c','#5a4a5e','#93a3a0','#a4685c','#6a8399']
const VAQUERO=['#2c3d55','#38495f','#1f2938','#50647a','#23262c'],LONA=['#8c7d63','#6b6a5b','#3a4150','#a39880','#54483b','#2d3136'],FALDA=['#6c5a4c','#33404d','#7f4a40','#b7ab95','#586350','#27292e']
const ZAPATILLA=['#c9c6bf','#33363a','#7d8387','#a9a497','#4b5a68'],ZAPATO=['#3a251a','#221a17','#5a3b26'],SANDALIA=['#6f4a30','#2a211d','#a58a68'],BOLSO=['#5b3b28','#2b2a2b','#8f7a5c','#6d3b34','#3f4a45']
export function persona(semilla,o={}){
 const r=dado(Math.floor(semilla*1e6)+91),de=a=>a[Math.floor(r()*a.length)],si=p=>r()<p
 const mujer=o.mujer??si(.52),edad=o.edad??(()=>{const q=r();return q<.1?'nino':q<.36?'joven':q<.74?'adulto':'mayor'})()
 const mayor=edad==='mayor',nino=edad==='nino',s=mujer?'m':'h',e=esq[s]
 const alto=nino?.70+.14*r():mujer?.955+.095*r()-(mayor?.03:0):.95+.09*r()-(mayor?.02:0)
 const kilos=nino?-.1:(r()-.35)*(mayor?.9:edad==='joven'?.45:.8)
 const S=complexion(e,{tronco:1+.09*kilos-(nino?.04:0),barriga:1+(mayor?.22:.17)*Math.max(-.3,kilos),miembros:1+.10*kilos-(nino?.06:0),caderas:1+.11*kilos,cabeza:nino?1.24:.985+.05*r()})
 const piel=lineal(de(PIEL)),pelo=lineal(mayor?(si(.8)?de(CANAS):de(PELO)):edad==='adulto'&&si(.12)?CANAS[3]:de(PELO))
 const labio=mujer&&!nino?lineal(de(['#9c4a44','#a85f55','#8f3d3f','#a86a5c'])):piel.map((v,i)=>v*[.8,.55,.52][i])
 const k=mujer?.94:1,barba=mujer||nino?0:si(.34)?.75+.5*r():.12+.25*r(),lista=[],resto=[...piel,k]
 const pon=(nombre,tipo,dibujo,c1,a1,c2,a2)=>{if(hayPieza(nombre))lista.push([nombre,[0,semilla,tipo,dibujo,...c1,a1,...c2,a2,...resto]])}
 const peina=o.pelo??(mujer?(nino?de(['m_coleta','m_melena']):mayor?de(['m_senora','m_senora','m_media','m_mono']):de(['m_melena','m_melena','m_coleta','m_media','m_mono','m_sombrero']))
   :mayor?de(['h_entradas','h_entradas','h_corto','h_gorra']):de(['h_corto','h_corto','h_peinado','h_peinado','h_rizado','h_gorra']))
 pon(s+(mayor?'_cabeza2':'_cabeza'),1,peina==='h_entradas'?1:0,pelo,barba,labio,mayor?1:0)
 pon(peina,0,0,pelo,0,lineal(peina==='m_sombrero'?de(['#b79c6c','#c3ad82']):de(['#2e3a4a','#8c8576','#7a2f2c','#c4bfb2'])),0)
 const claro=si(.42),base=lineal(claro?de(CLARO):de(TONO)),otro=lineal(claro?de(TONO):de(CLARO))
 const alta=o.arriba??(mujer?(nino?'m_camiseta':mayor?de(['m_blusa','m_blusa','m_vestido','m_camiseta']):de(['m_camiseta','m_tirantes','m_blusa','m_vestido','m_camiseta','m_tirantes']))
   :nino?'h_camiseta':mayor?de(['h_polo','h_camisa','h_polo']):de(['h_camiseta','h_camiseta','h_polo','h_camisa','h_camiseta','h_sudadera']))
 const dibujo=/camisa/.test(alta)?de([0,2,3,0]):/polo/.test(alta)?de([0,0,1]):/sudadera/.test(alta)?de([5,0]):/vestido|blusa/.test(alta)?de([4,0,4,0]):/tirantes/.test(alta)?de([0,1]):de([0,0,1,5,6,0])
 pon(alta,0,o.dibujo??dibujo,o.color?lineal(o.color):base,0,/polo|camisa/.test(alta)&&!dibujo?base:otro,0)
 const baja=o.abajo??(alta==='m_vestido'?'m_piernas':mujer?(mayor?de(['m_falda','m_vaquero']):de(['m_vaquero','m_falda',alta==='m_blusa'?'m_vaquero':'m_short','m_vaquero',alta==='m_blusa'?'m_falda':'m_short'])):nino?'h_bermuda':mayor?de(['h_chino','h_chino','h_vaquero']):de(['h_vaquero','h_bermuda','h_bermuda','h_chino','h_vaquero']))
 const vaq=/vaquero/.test(baja)||/short/.test(baja)&&si(.6),pie=/chino/.test(baja)?3:/falda|piernas/.test(baja)?4:2
 pon(baja,pie,vaq?1:0,lineal(o.colorBajo??(vaq?de(VAQUERO):/falda/.test(baja)?de(FALDA):de(LONA))),0,lineal(o.zapato??de(pie===3?ZAPATO:pie===4?SANDALIA:ZAPATILLA)),1)
 const hace=o.hace??null,bolsa=o.sin?null:nino?null:mujer?(si(.45)?'x_bandolera':si(.22)?'x_tote':null):si(.16)&&!/sudadera/.test(alta)?'x_mochila':null
 if(bolsa&&!(hace==='movil'&&bolsa==='x_tote'))pon(bolsa,bolsa==='x_mochila'?6:5,0,lineal(de(BOLSO)),0,lineal('#b9b2a2'),0)
 if(hace==='movil')pon(s+'_movil',0,0,[.012,.013,.016],0,[0,0,0],0)
 if(!nino&&peina!=='h_gorra'&&si(.2))pon(s+'_gafas',0,0,[.01,.01,.012],0,[0,0,0],0)
 return {semilla,mujer,edad,e,S,alto,piezas:lista.map(([n,f])=>[n,new Float32Array(f)]),bolsa,hace,
   modo:{peso:0,giro:0,mira:[0,0,0],encorva:mayor?.16+.12*r():.02+.05*r(),brio:(mayor?.6:nino?1.15:.8+.35*r())*(bolsa==='x_tote'?.75:1),abre:.10+.10*r(),abreBrazo:.03+.05*Math.max(0,kilos)+(mujer?0:.025),pieZ:[.02-.05*r(),.03*r()]}}
}
export {esq,lineal}
