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

// ── Les Palmes y la Pobla (grupo 2). 263 y 269 son campo con un camino: sin cierre.
const barrio=(source,filas)=>{for(const [cp,st,puertas,extra] of filas)pon(cp,source,T,st,puertas,extra)}
const muroSeto=(c=cal,h=.913,hoja=[negro,'barras',1.713])=>con(tapia(c,h,hoja))
const opaca=(c=cal,h=1.713,hoja=[cal,'lisa',1.813])=>tapia(c,h,hoja)
barrio('F',[
 [2466,barras('#e6dcc6',negro),'p C'],
 [2467,opaca('#d3c6ae',1.813),'C p'],
 [2470,muroSeto('#efe4d0'),'p C'],
 [2471,con(tapia(cal,1.013,[cal,'barras',1.713])),'C'],
 [2472,opaca(cal,1.313,[gris,'lamas',1.813]),'C'],
 [2478,malla(bloque,.387,gris),'C'],
 [2486,con(malla(cal,.713)),'C'],
 [2654,muroSeto('#6f8a72',1.013),'p C'],
 [2655,opaca(cal,1.213,[cal,'barras',1.613]),'p C'],
 [2714,{muro:[.913,.313,rojiza,'mamposteria'],reja:[.913,'lamas',negro,1.813],pilar:[.513,2.013,ladrillo,tapa,'ladrillo',4.8],hoja:[negro,'lisa',1.813]},'C p'],
 [2615,barras(cal,negro),'C'],
 [2616,tapia(cal,1.513,[negro,'barras',1.813]),'C p'],
 [2623,con(tapia('#e9d99c',.913,[negro,'barras',1.713])),'C'],
 [2622,{...malla('#c79482',.913,negro),pilar:pilar('#a5675a')},'C'],
 [2656,{muro:[.613,.313,careada,'mamposteria'],seto:[1.913,.613,verde],jamba:[.513,1.913,careada,tapa,'mamposteria'],hoja:[negro,'lamas',1.713]},'p C'],
 [2661,piedra(rojiza,1.913,[negro,'lisa',2.013]),'p C'],
 [2662,{...piedra(rojiza,1.513,[negro,'barras',1.713]),seto:[2.013,.613,verde]},'C'],
 [2663,{muro:[.913,.313,dorada,'mamposteria'],reja:[.887,'lamas',negro,1.813],pilar:pilar(dorada,1.913),hoja:[negro,'lamas',1.813]},'C p C p C'],
 [2664,piedra(careada,1.713,[negro,'barras',1.813]),'p'],
 [2697,opaca('#e6dcc0',1.413,[negro,'barras',1.713]),'C p'],
 [2698,malla(bloque,.387,gris),'C'],
 [2627,{muro:[1.213,.213,'#c9c8c4'],reja:[.887,'barras',negro,2.013],hoja:[negro,'lamas',1.813]},'p C'],
 [2628,conCelosia(dorada,cal,[cal,'lisa',1.913]),'p C'],
 [2629,con(tapia(cal,1.213,[negro,'barras',1.713])),'p C'],
 [2630,barras('#e2cfae',negro),'C'],
 [2665,{muro:[1.313,.213,cal],reja:[.787,'barras',negro,1.913],hoja:[negro,'lisa',1.913]},'C p'],
 [2619,tapia(cal,1.113,[negro,'barras',1.713]),'p C'],
 [2620,opaca(cal,1.313,[cal,'barras',1.713]),'C'],
 [2618,opaca(cal,1.413,[cal,'barras',1.713]),'C p'],
 [2642,{...muroSeto(cal,1.013,[pardo,'barras',1.413]),jamba:[.513,1.513,careada,tapa,'mamposteria']},'p C'],
 [2651,malla(cal,.613),'C'],
 [2652,{muro:[1.013,.213,cal],reja:[.787,'lamasBlancas',cal,1.813],jamba:[.387,1.813,cal,tapa],hoja:[cal,'lamasBlancas',1.813]},'p C'],
 [2690,opaca('#ddd0b4',1.413,[negro,'barras',1.713]),'p'],
 [2691,barras(cal,negro),'C'],
 [2693,{...celosia('#8d5a55',cal,[negro,'lisa',1.813]),muro:[1.313,.213,'#8d5a55'],reja:[.487,'celosia',cal,1.813],pilar:pilar('#8d5a55',1.913)},'C p'],
 [2694,barras(cal,negro),'p C'],
 [2695,{muro:[1.113,.313,'#cbc6ba'],seto:[1.813,.613,verde],jamba:[.513,1.713,'#cbc6ba',tapa],hoja:['#4f6b57','barras',1.713]},'p C'],
 [2545,malla('#d8b18a',.713,gris),'C'],
 [2546,con(tapia('#e6dab6',.913,[negro,'barras',1.713])),'C'],
 [2547,opaca('#e2c986',1.013,[negro,'barras',1.713]),'C'],
 [2548,opaca(cal,1.413,[cal,'barras',1.713]),'p C'],
 [2549,opaca(cal,1.513,[negro,'lamas',1.813]),'C'],
 [2633,con(malla(cal,.613)),'p C'],
 [2634,muroSeto(cal,1.013,[gris,'lamas',1.713]),'C'],
 [2637,opaca('#d9bc98',1.213,[pardo,'barras',1.713]),'C'],
 [2640,barras('#e8d7a8',negro),'p C'],
 [2641,opaca(cal,1.213,[negro,'lamas',1.813]),'C p'],
 [2683,barras('#d9b870',negro),'p C'],
 [2688,barras(careada,negro),'C']
])
barrio('E',[
 [2468,muroSeto(cal,.813),'p C'],[2469,muroSeto(cal,.813),'p C'],[2474,opaca('#dcb89c',1.313,[pardo,'barras',1.713]),'p C'],
 [2658,opaca(cal,1.113,[negro,'barras',1.713]),'C'],[2715,muroSeto('#e0cda2',.913,[gris,'barras',1.713]),'C p'],
 [2613,muroSeto(cal,.713),'p'],[2624,muroSeto(cal,.713),'p C'],[2617,muroSeto(cal,1.013),'p C'],[2625,muroSeto(cal,1.013),'C'],
 [2657,con(malla(careada,.613)),'p C'],[2659,muroSeto(cal,.913),'p C'],[2699,muroSeto('#e6dab6',.913),'p C'],[2700,muroSeto('#e2c986',1.013),'C'],
 [2712,muroSeto(cal,.813),'C'],[2713,muroSeto('#d8c2a4',.813),'C p'],[266,con(malla()),'C'],[2626,{...piedra(careada,1.013),seto:[1.813,.613,verde]},'C'],
 [2638,muroSeto(cal,1.013),'C'],[2639,muroSeto('#dcc6b4',.913),'C'],[2643,muroSeto(cal,.913),'p C'],[2689,malla(bloque,.513),'C'],
 [2692,muroSeto('#efe4c8',.913),'p C'],[2632,opaca(cal,1.213,[negro,'barras',1.713]),'C'],[2635,opaca(cal,1.213,[negro,'barras',1.713]),'p C'],
 [2636,muroSeto('#d6c7aa',.913),'p C'],[2684,opaca('#e6cdb0',1.213,[gris,'barras',1.713]),'C'],[2685,opaca('#e8dcba',1.213,[negro,'barras',1.713]),'C p'],
 [2686,opaca(cal,1.113,[negro,'barras',1.713]),'p C'],[2687,opaca(cal,1.113,[negro,'barras',1.713]),'C']
])
export const fincas=[...vallas.keys()]
