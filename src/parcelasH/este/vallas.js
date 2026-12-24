// Cierres de la Parreta este: qué muro, qué reja y qué puertas tiene cada finca y a qué
// calle abre. La línea y el sitio de cada puerta salen de scripts/parcelas-h-este/lindes.mjs.
// F: visto en la foto del Catastro. E: estimado por la ortofoto y las casas vecinas.
// Mismas piezas que parcelasF/norte/vallas.js y parcelasG/montemolino/vallas.js. Los
// campos de cultivo, sin muro en la ortofoto, no están en la lista.
import {tipos} from '../../parcelasF/norte/vallas.js'
const cal='#f8f6f0',crema='#ece0c8',negro='#34383a',pardo='#4a3a30',gris='#8d9193',verde='#a9c492',tapa='#e9e6dd',bloque='#b9b8b2',ladrillo='#b9775f'
// La lámina de mampostería ya es parda: su tinte va casi blanco.
const careada='#f7f3ea',rojiza='#efd9cb',dorada='#f7ecd0'
export const vallas=new Map()
const pon=(cps,source,calle,st,puertas='p C',extra={})=>{for(const cp of [cps].flat()){if(vallas.has(cp))throw Error('valla repetida '+cp);vallas.set(cp,{source,calle,st,puertas,...extra})}}
const {tapia,celosia,balaustre,barras,lamas}=tipos,seta=tipos.verde
const con=(t,h=1.813)=>({...t,seto:[h,.613,verde]})
const T='.',R='Parreta',L='Palmes'
const pilar=(c,h=1.713)=>[.413,h,c,tapa,'mamposteria',4.8]
const piedra=(c=careada,h=1.713,hoja=[negro,'barras',1.713])=>({muro:[h,.313,c,'mamposteria'],jamba:[.413,h+.2,c,tapa,'mamposteria'],hoja})
const conReja=(c=careada,r=negro,hoja=[r,'barras',1.713])=>({muro:[.913,.313,c,'mamposteria'],reja:[.787,'barras',r,1.713],pilar:pilar(c,1.813),hoja})
const conCelosia=(c=careada,r=cal,hoja=[cal,'lamasBlancas',1.813])=>({muro:[.913,.313,c,'mamposteria'],reja:[.787,'celosia',r,1.713],pilar:pilar(c,1.813),hoja})
const malla=(c=bloque,h=.387,r='#4f6b57')=>({muro:[h,.213,c],reja:[1.313,'alambre',r,1.713],hoja:[r,'alambre',1.713]})

// ── Avinguda de la Parreta
pon(261,'F',R,{...celosia('#8d625c',cal,[cal,'barras',1.813]),muro:[1.113,.213,'#8d625c']},'G p')
pon(262,'F',R,con(malla(bloque,.387,gris)),'G')
pon(2382,'F',R,{...con(celosia('#9b6a5e',cal,[cal,'lisa',1.913]),1.913),muro:[1.213,.213,'#9b6a5e']},'C p')
pon(2384,'E',T,con(tapia(cal,1.413,[gris,'lamas',1.813])),'C p')
pon(2385,'E',R,con(tapia(cal,.913,[pardo,'liston',1.613])))
pon(2386,'F',R,con(malla(cal,.613)),'C p')
pon(2169,'F',R,malla(bloque,.387),'C')
pon(2170,'F',R,con(tapia('#4d4f52',.813,[negro,'lamas',1.713])),'C p')
pon(2406,'F',T,con(barras(crema,negro)))

// ── Calle de les Finques
pon(2152,'F',T,{...barras('#e6dbc6',negro)},'C p')
pon(2153,'F',T,barras(cal,'#4a3a30'),'C p')
pon(2165,'F',T,{...lamas('#cbb4ab',cal),muro:[.913,.213,'#cbb4ab']},'C p')
pon(2167,'F',T,{...lamas('#c08d68',cal,[negro,'lamas',1.813]),muro:[.913,.213,'#c08d68','ladrillo'],jamba:[.387,1.813,'#dfb566',tapa]},'C p')

// ── Avinguda de les Palmes. El muro de El Refugi (83) ya está hecho a mano con el local.
pon(270,'F',L,con(malla()),'C')
pon(271,'F',L,malla(careada,.513),'C')
pon(2357,'F',L,tapia(cal,1.113,[cal,'barras',1.613]))
pon(2465,'E',T,con(tapia('#e8d6ac',1.013)))

pon(2476,'E',L,con(tapia(cal,1.013,[negro,'barras',1.713])))

// ── Caminos
pon(259,'F',T,con(malla(bloque,.387),1.813),'C')

pon(101,'F',T,con(malla()),'C')
pon(102,'F',T,{...malla(careada,.713,gris)},'C')
export const fincas=[...vallas.keys()]
