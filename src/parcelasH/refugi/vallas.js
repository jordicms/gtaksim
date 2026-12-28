// Cierres de El Refugi: qué muro, qué reja y qué puertas tiene cada finca y a qué
// calle abre. La línea y el sitio de cada puerta salen de scripts/parcelas-g/lindes.mjs.
// F: visto en la foto del Catastro. E: estimado por la ortofoto y las casas vecinas.
// Mismas piezas que parcelasF/norte/vallas.js y parcelasG/montemolino/vallas.js. Manda
// la piedra de la sierra, que es rojiza, y la malla de alambre entre postes.
import {tipos} from '../../parcelasF/norte/vallas.js'
const cal='#f8f6f0',crema='#ece0c8',negro='#34383a',pardo='#4a3a30',gris='#8d9193',verde='#a9c492',tapa='#e9e6dd',bloque='#b9b8b2',granate='#5c2a2c',miel='#a8703a'
// La lámina de mampostería ya es parda: su tinte va casi blanco.
const careada='#f7f3ea',rojiza='#efd9cb',rosada='#f2d2c6'
export const vallas=new Map()
const pon=(cps,source,calle,st,puertas='p C',extra={})=>{for(const cp of [cps].flat()){if(vallas.has(cp))throw Error('valla repetida '+cp);vallas.set(cp,{source,calle,st,puertas,...extra})}}
const {tapia,celosia,balaustre,barras}=tipos
const con=(t,h=1.813)=>({...t,seto:[h,.613,verde]})
const T='.',V='Camí Vell',R='Roig',X='Xiva',C='Cirerer|Creuetes',D='Desert',K='Creuetes',B='Barranc|Solsida',P='Puro',S='Safanoriero',N='Cantereres',Y='Ferrer'
const pilar=(c,h=1.713,obra='mamposteria',paso=4.8)=>[.413,h,c,tapa,obra,paso]
const piedra=(c=rojiza,h=1.513,hoja=[negro,'barras',1.713])=>({muro:[h,.313,c,'mamposteria'],jamba:[.413,Math.max(h+.2,1.813),c,tapa,'mamposteria'],hoja})
const conReja=(c=rojiza,r=negro,hoja=[r,'barras',1.713],h=.913)=>({muro:[h,.313,c,'mamposteria'],reja:[1.7-h,'barras',r,1.713],pilar:pilar(c,1.813),hoja})
const conCelosia=(c=rojiza,k=cal,hoja=[negro,'barras',1.813],h=.913)=>({muro:[h,.313,c,'mamposteria'],reja:[1.7-h,'celosia',k,1.713],pilar:pilar(c,1.813),hoja})
// Muro de piedra con la malla de alambre encima.
const conMalla=(c=rojiza,h=.913,r='#4f6b57',hoja=[r,'barras',1.713])=>({muro:[h,.313,c,'mamposteria'],reja:[.913,'alambre',r,h+.8],jamba:[.413,1.813,c,tapa,'mamposteria'],hoja})
const conTablas=(c=rojiza,k=pardo,h=.813,hoja=[k,'liston',1.813])=>({muro:[h,.313,c,'mamposteria'],reja:[1.8-h,'liston',k,1.813],pilar:pilar(c,1.913),hoja})
const malla=(c=bloque,h=.387,r='#4f6b57')=>({muro:[h,.213,c],reja:[1.313,'alambre',r,1.713],hoja:[r,'alambre',1.713]})
export const libres=new Set()
const abierta=(cp,source)=>{pon(cp,source,T,malla(),'');libres.add(cp)}

// ── Camí Vell y Mas de Ferrer
pon(1972,'F',V,conMalla(careada,.613),'p C')
pon(1973,'F',V,conReja(rojiza,gris,[gris,'barras',1.813],1.313))
pon(1974,'F',V,conMalla(careada,.713))
pon(1975,'F',V,piedra(rojiza,1.213,['#4f6b57','barras',1.713]))
pon(1976,'F',V,conCelosia(rojiza,cal,[miel,'liston',1.913]))
pon(1977,'F',V,conCelosia(rojiza,pardo))
pon(1978,'F',V,piedra(rojiza,1.513,[gris,'lisa',1.813]))
pon(2055,'E',V,conReja(rojiza,cal))
pon(2057,'F',T,conMalla(rojiza,.913,gris,[cal,'lisa',1.813]))
pon(2058,'F',T,piedra(careada,1.413))
pon(2059,'E',T,{muro:[.813,.213,'#d9b877','ladrillo'],reja:[.787,'barras',negro,1.613],hoja:[negro,'barras',1.613]})
pon(2062,'F',V,tapia('#e8c090',1.413,[negro,'barras',1.813]))
pon(2049,'F',T,malla(bloque,.813,gris))

// ── La entrada: Mas del Roig, Creuetes y Mas de Xiva
pon(56,'E',T,conMalla(careada,.513),'')
pon(1850,'E',C,conMalla(careada,.513))
pon(1833,'F',T,conReja(rojiza,granate,[granate,'barras',1.813]))
pon(1834,'F',T,{muro:[.913,.213,'#cf7f58'],reja:[.787,'barras',negro,1.713],pilar:pilar('#cf7f58',1.813,undefined),hoja:[negro,'barras',1.713]})
pon(1835,'F',T,con(piedra(rojiza,.913)))
pon(1836,'F',T,piedra(rojiza,2.213,[gris,'lisa',2.213]))
pon(1837,'F',T,conReja(rojiza,negro))
pon(1845,'E',X,piedra(rojiza,1.213))
pon(1847,'F',T,{muro:[.513,.313,rojiza,'mamposteria'],reja:[1.313,'liston',miel,1.813],hoja:[miel,'liston',1.813]})
pon(1848,'F',T,tapia(bloque,.913,[gris,'lisa',1.713]))
pon(1849,'F',T,piedra(rojiza,1.313))
pon([1851,1852],'F',T,{...conCelosia(rojiza,cal),pilar:pilar('#b9775f',1.813,'ladrillo')})
pon(1853,'F',T,barras(cal,negro))
pon(1854,'F',T,conTablas(rojiza,pardo,.913,[negro,'lisa',1.913]))
pon(1855,'F',T,conMalla(careada,.813))
pon(1856,'F',T,piedra(rojiza,1.613,[gris,'lisa',1.913]))
pon(1904,'E',R,conReja(rojiza,cal))
pon(1857,'F',T,{muro:[1.213,.313,rosada,'mamposteria'],reja:[.713,'barras','#4f8a68',1.913],jamba:[.413,2.013,rosada,tapa,'mamposteria'],hoja:['#8fc0a0','lisa',1.913]})
pon(1858,'F',T,{muro:[1.213,.313,rosada,'mamposteria'],reja:[.713,'barras','#4f8a68',1.913],jamba:[.413,2.013,rosada,tapa,'mamposteria'],hoja:['#4f8a68','barras',1.913]},'p')
pon(1859,'F',T,piedra(rosada,1.313,[cal,'barras',1.713]))
pon(1860,'E',T,conMalla(rojiza,.513))
pon(1865,'E',K,conTablas(rojiza,gris))
pon(1867,'F',K,{muro:[1.413,.213,'#e0a05c'],jamba:[.387,1.813,'#e0a05c',tapa],hoja:['#4f8a68','lisa',1.813]})
pon(1868,'F',T,con(malla(bloque,.387),2.013))
pon(1861,'F',T,{muro:[.713,.313,rojiza,'mamposteria'],reja:[1.013,'liston',cal,1.713],hoja:[cal,'liston',1.713]})
pon(1982,'F',T,conMalla(rojiza,.913))

// ── Mas del Roig arriba y Cirerer de Pastor
pon(1909,'E',T,conMalla(careada,.613))
pon(1910,'F',T,piedra(careada,1.213))
pon(1911,'F',T,conMalla(rojiza,1.113))
abierta(1912,'F')
pon(1913,'F',T,piedra(careada,1.213,[negro,'barras',1.713]))
pon(1917,'F',T,{muro:[.713,.213,crema],reja:[.913,'barras','#2b3b52',1.613],pilar:pilar(crema,1.713,undefined),hoja:['#2b3b52','barras',1.713]})
pon(1918,'F',T,tapia(bloque,1.413,[pardo,'liston',1.813]))
pon(1919,'F',T,piedra(careada,.813,[pardo,'liston',1.613]))
pon(1830,'F',T,conTablas(careada,pardo))
pon(1905,'F',T,con(malla(cal),1.913))
pon(1906,'F',T,con({muro:[.913,.313,careada,'mamposteria'],hoja:[negro,'barras',1.713]},1.813))
pon(1914,'E',T,conMalla(careada,.613,gris),'')
pon(1916,'F',T,malla(bloque,.613,gris))
pon(1985,'E',T,conMalla(careada,.513),'p')
pon(1989,'F',T,{muro:[1.413,.313,careada,'mamposteria'],jamba:[.413,1.913,bloque,tapa],hoja:[gris,'lisa',1.913]})

// ── Barranc de l'Aigua y Solsida Segarra
pon(196,'E',B,conTablas(rojiza,pardo))
pon(1983,'F',B,piedra(rojiza,1.713))
pon(1984,'F',B,{muro:[1.613,.313,rojiza,'mamposteria'],pilar:pilar(rojiza,1.913),jamba:[.413,1.913,rojiza,tapa,'mamposteria'],hoja:[gris,'lisa',1.913]})
pon(2060,'F',T,{muro:[1.513,.313,rosada,'mamposteria'],jamba:[.613,2.213,'#dfae62','#b9684a'],hoja:[negro,'barras',2.013]})
pon(2061,'F',T,{muro:[.913,.313,rosada,'laja'],reja:[.713,'rejilla',cal,1.613],pilar:pilar(bloque,1.713,undefined),hoja:[cal,'barras',1.713]})
pon(2063,'F',B,conTablas(rojiza,miel,.413))
pon(2064,'E',T,piedra(rojiza,1.413,[negro,'lisa',1.913]))
pon(2065,'F',B,celosia(crema,crema,[miel,'liston',1.713]))
pon([2067,2068],'F',T,{muro:[.613,.213,bloque],reja:[1.113,'liston',miel,1.713],jamba:[.387,1.813,bloque,tapa],hoja:['#4a4d50','lisa',1.913]})
pon(2082,'F',B,celosia(crema,crema,[miel,'liston',1.713]))
pon(2081,'F',T,tapia('#dfa595',1.313,[negro,'barras',1.713]))
pon(2085,'F',T,tapia('#dfa595',1.313,[negro,'barras',1.713]))
pon(2083,'F',B,{...celosia(crema,granate,[granate,'barras',1.713])})
pon(2084,'F',B,{...conReja(rojiza,cal),muro:[.913,.313,rojiza,'mamposteria']})

// ── Mas del Puro, Safanoriero y Cantereres
pon(2076,'E',N+'|'+S,piedra(rojiza,1.213,[granate,'liston',1.813]),'p C',{frentes:Object.fromEntries([13,14,15,16].map(j=>[j,{muro:[.513,.213,'#e0d8c6'],reja:[.813,'brezo','#8a7663',1.413],hoja:[granate,'liston',1.813]}]))})
pon(2077,'E',N+'|'+S,piedra(careada,1.313,[pardo,'liston',1.913]))
pon(2078,'F',N+'|'+S,conReja(rojiza,cal))
pon(2087,'F',N+'|'+S,{muro:[1.413,.213,'#c8694a'],pilar:[.413,1.813,'#c8694a',tapa,undefined,4.8],hoja:[cal,'lisa',1.913]})
pon(2079,'E',T,conMalla(rojiza,.613),'p')
pon(2094,'F',P,tapia(cal,.913,[negro,'barras',1.713]))
pon(2095,'E',T,conMalla(careada,.613),'p')
pon(2096,'F',P,barras(cal,cal))
pon(2097,'F',P,conMalla(rojiza,.713))
pon(2264,'F',P,tapia('#6f6055',1.613,[gris,'barras',1.813]))
pon(2271,'E',T,piedra(rojiza,1.413,[granate,'barras',1.713]))
pon(2272,'F',T,conMalla(rojiza,1.313))
pon(2273,'F',T,piedra(rojiza,1.613))
pon(2274,'F',T,conMalla(rojiza,1.413))
pon(2276,'F',T,piedra(rojiza,1.513,[miel,'liston',1.913]))
pon(2279,'F',P,tapia(bloque,1.613,[gris,'lisa',1.813]))

// ── La carretera del Desert, monte arriba
pon(210,'E',T,conMalla(careada,.513),'')
pon(2089,'F',T,piedra(rojiza,.913))
pon(2092,'F',T,{muro:[.713,.213,bloque],reja:[1.113,'liston',miel,1.813],hoja:[gris,'barras',1.813]})
pon(2265,'F',T,{...malla(bloque,1.213,gris),reja:[.713,'alambre',gris,1.913],hoja:[gris,'barras',1.813]})
abierta(2266,'E')
pon(2275,'F',T,piedra(rojiza,1.413,[miel,'liston',1.913]))
pon(2268,'F',T,piedra(rosada,1.413))
// Esquinas donde el linde del Catastro pisa la calle: [frente, desde, hasta].
const abre=(cp,...l)=>{vallas.get(cp).abierto=l}
abre(1972,[10,0,.05],[11,0,1],[12,0,1],[13,.94,1])
abre(1974,[3,0,1])
abre(2059,[0,0,1])
abre(2062,[8,0,1])
abre(1859,[2,.35,1])
abre(196,[10,.55,.87])
abre(2060,[0,0,1])
abre(2082,[3,0,.52],[4,.95,1])
abre(2097,[7,.95,1],[8,.85,1])
abre(2271,[0,.95,1])
abre(2275,[1,0,1])
abre(1854,[2,0,.1])
export const fincas=[...vallas.keys()]
