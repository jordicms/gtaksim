// Cierres de la Parreta este: qué muro, qué reja y qué puertas tiene cada finca y a qué
// calle abre. La línea y el sitio de cada puerta salen de scripts/parcelas-h-este/lindes.mjs.
// F: visto en la foto del Catastro. E: estimado por la ortofoto y las casas vecinas.
// V: visto desde la calle; está en ../vistaCalle.js y manda sobre lo de aquí.
// Mismas piezas que parcelasF/norte/vallas.js y parcelasG/montemolino/vallas.js. Los
// campos de cultivo, sin muro en la ortofoto, no están en la lista.
import {tipos} from '../../parcelasF/norte/vallas.js'
import {vistaCalle} from '../vistaCalle.js'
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
pon(2170,'F',R,con(tapia('#77797c',.813,[negro,'lamas',1.713])),'C p')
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
 [2478,{muro:[.387,.213,bloque],reja:[1.413,'brezo','#9a8468',1.813],hoja:[gris,'alambre',1.713]},'C'],
 [2486,con(malla(cal,.713)),'C'],
 [2654,muroSeto('#6f8a72',1.013),'p C'],
 [2655,opaca(cal,1.213,[cal,'barras',1.613]),'p C'],
 [2714,{muro:[.913,.313,rojiza,'mamposteria'],reja:[.913,'lamas',negro,1.813],pilar:[.513,2.013,ladrillo,tapa,'ladrillo',4.8],hoja:[negro,'lisa',1.813]},'C p'],
 [2615,barras(cal,negro),'C'],
 [2616,tapia(cal,1.513,[negro,'barras',1.813]),'C p'],
 [2623,con(tapia('#e9d99c',.913,[negro,'barras',1.713])),'C'],
 [2622,{muro:[.913,.213,'#c79482'],reja:[.913,'barras',negro,1.913],pilar:pilar('#a5675a',2.013),hoja:[negro,'barras',1.913]},'C'],
 [2656,{muro:[.613,.313,careada,'mamposteria'],seto:[1.913,.613,verde],jamba:[.513,1.913,careada,tapa,'mamposteria'],hoja:[negro,'lamas',1.713]},'p C'],
 [2661,piedra(rojiza,1.913,[negro,'lisa',2.013]),'p C'],
 [2662,{...piedra(rojiza,1.513,[negro,'barras',1.713]),seto:[2.013,.613,verde]},'C'],
 [2663,{muro:[.913,.313,dorada,'mamposteria'],reja:[.887,'barras',negro,1.813],pilar:pilar(dorada,1.913),hoja:[negro,'lamas',1.813]},'C p C p C'],
 [2664,piedra(careada,1.713,[negro,'barras',1.813]),'p'],
 [2697,{muro:[.813,.213,cal],reja:[.513,'lamasBlancas',cal,1.413],hoja:[negro,'barras',1.713]},'C p'],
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
 // La esquina del Catastro asoma 20 cm sobre la acera.
 [2547,opaca('#e2c986',1.013,[negro,'barras',1.713]),'C',{mete:{'':.45}}],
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
 [2638,muroSeto(cal,1.013),'C'],[2639,opaca(cal,1.413,[cal,'lisa',1.713]),'C'],[2643,muroSeto(cal,.913),'p C'],[2689,malla(bloque,.513),'C'],
 [2692,muroSeto('#efe4c8',.913),'p C'],[2632,opaca(cal,1.213,[negro,'barras',1.713]),'C'],[2635,opaca(cal,1.213,[negro,'barras',1.713]),'p C'],
 [2636,muroSeto('#d6c7aa',.913),'p C'],[2684,opaca('#e6cdb0',1.213,[gris,'barras',1.713]),'C'],[2685,opaca('#e8dcba',1.213,[negro,'barras',1.713]),'C p'],
 [2686,opaca(cal,1.113,[negro,'barras',1.713]),'p C'],[2687,opaca(cal,1.113,[negro,'barras',1.713]),'C']
])

// ── El Barranquet, el Romeral y les Cerves (grupo 3). Los bloques de la plaza (2717,
// 2718, 2744, 2748, 2749 y 2750) y la finca del monte (254) son abiertos.
const mureta=(c=careada,h=1.413,r=negro)=>({muro:[h,.313,c,'mamposteria'],reja:[.713,'barras',r,h+.713],hoja:[r,'barras',1.713]})
barrio('F',[
 [2722,barras(careada,negro),'C'],
 [2723,{...piedra(careada,1.713,[cal,'barras',1.713])},'C'],
 [2724,{muro:[1.613,.313,dorada,'mamposteria'],reja:[.613,'lamas',negro,2.213],hoja:[pardo,'lisa',1.913]},'p'],
 [2726,{muro:[.913,.213,cal],reja:[.813,'lamas','#5b3a34',1.713],hoja:['#5b3a34','lamas',1.713]},'p C'],
 [2727,tapia('#d6b89e',.913,[negro,'barras',1.413]),'C'],
 [2734,{muro:[1.613,.213,cal],reja:[.613,'barras',cal,2.213],hoja:[gris,'lisa',1.813]},'p'],
 [2746,opaca('#dab45e',1.613,[cal,'lisa',1.813]),'p'],
 [2745,piedra(rojiza,1.813,[gris,'lisa',1.813]),'p'],
 [2892,{...mureta(careada,1.413,gris),reja:[.713,'alambre',gris,2.113]},'p'],
 [2903,{...malla(careada,.813,gris),muro:[.813,.313,careada,'mamposteria']},'C'],
 [2904,piedra(careada,1.813,[gris,'lisa',1.913]),'C p'],
 [2905,opaca(cal,1.313,[cal,'lamasBlancas',1.813]),'C'],
 [2906,{muro:[1.213,.213,'#c98a68'],reja:[.713,'lamasBlancas',cal,1.913],pilar:pilar('#c98a68',2.013),hoja:[cal,'lamasBlancas',1.813]},'p C'],
 [2907,opaca('#e5cf9a',1.813,['#eeece4','lisa',1.913]),'C'],
 [2909,piedra(rojiza,1.413,[gris,'lamas',1.813]),'C'],
 [2911,tapia(cal,1.213,[negro,'barras',1.713]),'C'],
 [2913,opaca('#e6d3bb',1.113,[cal,'barras',1.713]),'C'],
 [2914,piedra(careada,1.413,[cal,'lamasBlancas',1.813]),'p C'],
 [2915,piedra(careada,1.613,[cal,'lisa',1.813]),'C p'],
 [2483,{muro:[1.013,.313,dorada,'mamposteria'],reja:[.887,'lamasBlancas',cal,1.913],jamba:[.387,1.913,cal,tapa],hoja:[cal,'lamasBlancas',1.813]},'C p'],
 [2484,{muro:[.913,.313,dorada,'mamposteria'],reja:[.887,'alambre','#3f4a44',1.813],hoja:[cal,'barras',1.713]},'C p'],
 [2673,{muro:[1.113,.213,'#98625e'],reja:[.713,'lamasBlancas',cal,1.813],pilar:pilar('#98625e',1.913),hoja:[cal,'lamasBlancas',1.813]},'p C'],
 [2705,opaca('#e2ddd2',1.513,['#9aa4a8','lisa',1.813]),'C p'],
 [2707,muroSeto(cal,.813),'C'],
 [2716,con(tapia('#e4ded0',1.013,[negro,'lamas',1.813])),'p C'],
 [2719,mureta(careada,1.113),'C'],
 [2720,{...piedra(dorada,1.813,[cal,'lisa',1.813]),seto:[2.213,.613,verde]},'p C'],
 [2696,opaca(cal,1.713,['#6b4a3a','lamas',1.813]),'C p'],
 [2701,{muro:[.713,.213,'#d3a47c'],seto:[1.813,.613,verde],jamba:[.413,1.313,'#d3a47c',tapa],hoja:[negro,'barras',1.713]},'C'],
 [2702,{muro:[.513,.213,cal],reja:[1.187,'lamasBlancas',cal,1.713],hoja:[cal,'lamasBlancas',1.813]},'p C'],
 [2708,opaca(cal,1.213,[cal,'barras',1.713]),'C'],
 [2893,tapia(cal,1.113,[negro,'barras',1.713]),'p C'],
 [2894,piedra(dorada,1.713,[negro,'barras',1.813]),'C p'],
 [2895,{...piedra(careada,1.213,[negro,'lamas',1.813])},'C'],
 [2896,muroSeto('#efe2c4',1.413,[negro,'barras',1.613]),'C'],
 [2897,barras(cal,negro,[gris,'lisa',1.713]),'C p'],
 [2898,{muro:[1.213,.313,dorada,'mamposteria'],reja:[.687,'balaustre',cal,1.913],pilar:pilar(dorada,1.913),hoja:[negro,'barras',1.713]},'C'],
 [2889,opaca('#e6dbb8',.913,[cal,'barras',1.613]),'C'],
 [2890,opaca(cal,1.113,[cal,'barras',1.713]),'p C'],
 [2891,opaca('#e2c9a4',1.013,[cal,'barras',1.713]),'C'],
 [2901,opaca(cal,1.413,[negro,'barras',1.713]),'p C'],
 [2645,opaca('#5a5d62',1.213,[gris,'lamas',1.713]),'C'],
 [2646,{muro:[.713,.313,dorada,'mamposteria'],reja:[.913,'lamasBlancas',cal,1.713],pilar:pilar(dorada,1.813),hoja:[cal,'lamasBlancas',1.713]},'C'],
 [2648,{...balaustre('#efe6d2'),muro:[.913,.213,'#efe6d2']},'C'],
 [2649,opaca('#dfa88c',1.613,[negro,'barras',1.713]),'C'],
 [2650,opaca(cal,1.113,[cal,'barras',1.713]),'C'],
 [2653,{muro:[1.113,.213,'#d3ac7c'],reja:[.713,'barras',cal,1.813],pilar:pilar('#d3ac7c',1.913),hoja:[cal,'barras',1.813]},'C p'],
 [2710,con(malla(careada,.613)),'C']
])
barrio('E',[
 [2704,con(malla(careada,.713)),'C'],[2706,con(malla(careada,.713)),'C'],[2709,con(malla(cal,.713,cal)),'C'],[2885,opaca('#e2cc92',1.213,[negro,'barras',1.713]),'C p'],
 [2886,muroSeto(cal,.913),'p C'],[2887,muroSeto(cal,.813),'C'],[2888,muroSeto(cal,.813),'C'],[2899,opaca(careada,1.213,[negro,'barras',1.713]),'C'],
[2910,muroSeto(cal,.813),'C'],[2644,muroSeto(cal,1.013),'p C'],[2647,opaca('#dccdae',1.213,[gris,'lamas',1.713]),'C']
])
// Zona deportiva: malla alta con seto.
pon(2666,'E',T,con(malla(bloque,.513),1.613),'G p')

// ── Casas del campo (grupo 4). Solo las que dan a un camino del mapa: a las demás
// (860, 861, 862, 31, 32, 33, 34, 1034 y 1035) se entra por pistas que no están en él.
barrio('F',[
 [948,opaca(cal,1.313,[cal,'barras',1.713]),'C'],
 [950,{muro:[1.413,.313,careada,'mamposteria'],pilar:pilar(careada,1.913),hoja:[negro,'lisa',1.913]},'C'],
 [695,{...malla(bloque,.387,gris),jamba:[.513,2.013,'#d9cdb8',tapa],hoja:[negro,'barras',1.913]},'G'],
 [702,opaca(cal,1.413,[negro,'barras',1.713]),'C']
])
barrio('E',[[949,opaca(cal,1.213,[cal,'barras',1.713]),'C'],[35,opaca(cal,1.213,[negro,'barras',1.713]),'C']])
export const fincas=[...vallas.keys()]
// Les Piteres: murete crema al pinar. La Matissa: solo el seto recortado, y enfrente la piedra
// con remate y brezo oscuro encima. El resto de cada finca sigue como estaba.
const murete={muro:[.913,.213,'#e6dcc0'],hoja:[cal,'lisa',1.813]},recorte={muro:[.213,.213,bloque],seto:[1.213,.813,verde],hoja:[cal,'lisa',1.813]}
vallas.get(2720).frentes={1:murete,2:murete,3:murete,4:murete,5:murete,6:murete,7:recorte,8:recorte,9:recorte}
const conBrezo={muro:[1.313,.313,careada,'mamposteria'],reja:[1.213,'brezo','#3b3e3c',2.613]}
vallas.get(2723).frentes={3:conBrezo,4:conBrezo,5:conBrezo,6:conBrezo,7:conBrezo}
// Lo que se ha visto desde la calle, sobre lo estimado.
vistaCalle(vallas,'este')
