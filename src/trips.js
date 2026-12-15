import directory from '../data/calles.json' with {type:'json'}
import {commerce,shopGroups} from './shopRoutes.js'
import {dist} from './geo.js'
import {visits} from './visits.js'

import {fold,tripSearch} from './tripSearch.js'
const streets=directory.map(({name,faces,metres,shops,walk,point,look})=>({
 id:'calle-'+fold(name).replaceAll(' ','-'),name,walk,point,look,street:true,time:685,
 detail:faces+' '+(faces===1?'fachada':'fachadas')+' · '+metres+' m'+
   (shops?' · '+shops+(shops===1?' local':' locales'):'')
}))

// Stable URL keys, independent of the order in the menu.
export const trips=[
 {id:'mohino',name:'Cruce de Mohino',detail:'Heliòpolis · Pasos y cerramientos',point:[362.8,3270],time:655},
 {id:'desert',name:'Desert de les Palmes',detail:'Curvas y arcenes de montaña',site:20,time:625},
 {id:'heliopolis',name:'Paseo de Heliòpolis',detail:'Parada, carril bici y palmeras',site:10,time:680},
 {id:'ferrandis',name:'Ferrandis Salvador',detail:'Fachadas y tráfico de playa',site:9,time:7935},
 {id:'torreon',name:'Torre de Sant Vicent',detail:'Plaza y paseo marítimo',visit:0},
 {id:'sant-tomas',name:'Sant Tomàs',detail:'Iglesia desde la calle Bayer',visit:5},
 {id:'villa-elisa',name:'Villa Elisa',detail:'Ruta de las villas',visit:3},
 {id:'bartolo',name:'El Bartolo',detail:'Vistas desde la cima',site:21,time:760},
 {id:'colegio',name:'Santa Àgueda',detail:'Colegio de la Comba en hora punta',site:4,time:515},
 {id:'impactos',name:'Prueba de impactos',detail:'Mohino · Rapier y motor clásico',point:[362.8,3270],time:655},
 {id:'parada',name:'Parada de Heliòpolis',detail:'Marquesina y desvío del carril bici',point:[464.91,3434],time:655},
 {id:'bassot',name:'El Bassot',detail:'Paso rojo y balaustrada',point:[518.63,3517.5],time:655},
 {id:'playa-bassot',name:'Acceso del Bassot',detail:'Pasarela hacia la arena',point:[512.89,3513.43],walk:[516.8,3499.94],time:655},
 {id:'tasio',name:'Pintor Tasio',detail:'Cruce y acera con bolardos',point:[590.13,3631],time:655},
 {id:'centro',name:'Carrer Sant Tomàs',detail:'Tiendas, balcones y faroles',point:[-977.53,-169.89],time:690},
 {id:'plaza',name:'Plaça de la Constitució',detail:'Fuente y fachada de la iglesia',site:3,walk:[-979.36,-258.62],look:1.9,time:1035},
 {id:'bayer',name:'Carrer Bayer',detail:'Adoquines, balcones y pérgola',site:3,walk:[-906.6,-233.5],look:-.067,time:763},
 {id:'santa-agueda',name:'Carrer de Santa Àgueda',detail:'Viviendas y accesos en cuesta',point:[-1040.36,-527.94],time:902},
 {id:'estacion',name:'Estació de Benicàssim',detail:'Arco de ladrillo y vestíbulo',site:6,walk:[-1545.9,-21.5],look:-1.3,time:595},
 {id:'montornes',name:'Montornés',detail:'Carrer Ample entre los pinos',site:16,time:965},
 {id:'parreta',name:'La Parreta',detail:'Carrer del Riu Tajo y los jardines',site:18,time:915},
 {id:'refugi',name:'El Refugi',detail:'Curva y muretes de les Creuetes',site:17,time:935},
 {id:'horquilla',name:'Horquilla del Desert',detail:'Peralte y barrera de la CV-147',point:[-4344.52,-529.36],time:700},
 {id:'cruce-bartolo',name:'Desvío al Bartolo',detail:'Encuentro de la pista y la CV-147',point:[-4702.83,747.94],time:675},
 {id:'pista-bartolo',name:'Pista del Bartolo',detail:'Rampa de hormigón en la subida',point:[-5185.85,955.6],time:934},
 {id:'cima',name:'Ermita de Sant Miquel',detail:'La cima del Bartolo y sus antenas',site:21,walk:[-5331.8,-291.9],look:-1.145,time:645},
 {id:'cruz',name:'Creu del Bartolo',detail:'Explanada junto a la pista',point:[-5456.96,-8.11],walk:[-5462,-2],look:-1.78,time:615},
 {id:'amanecer',name:'Amanecer en el Bassot',detail:'Desde la orilla de Heliòpolis',point:[512.89,3513.43],walk:[618.9,3500],look:.953,time:413},
 {id:'orilla',name:'Orilla de Heliòpolis',detail:'Espuma y arena húmeda',point:[512.89,3513.43],walk:[618.9,3500],look:.728,time:654},
 {id:'atardecer',name:'Atardecer en el Desert',detail:'Curvas y sombras largas',point:[-4344.52,-529.36],time:1235},
 {id:'centro-noche',name:'Sant Tomàs de noche',detail:'Escaparates, faroles y reflejos',point:[-977.53,-169.89],time:1340},
 {id:'teatre',name:'Teatre Municipal',detail:'Fachada y taquilla desde la plaza',site:3,walk:[-914.8,-252.1],look:-.32,time:664},
 {id:'ajuntament',name:'Ajuntament de Benicàssim',detail:'Palmeras del carrer del Metge Segarra',point:[-1042.3,-268.48],walk:[-1031.89,-272.33],look:-.105,time:816},
 {id:'moll',name:'Moll del Raïm',detail:'Antiguo almacén en la plaça de l’Estació',point:[-818.93,-126.44],walk:[-823.7,-110.33],look:1.19,time:987},
 {id:'la-pau',name:'Carrer de la Pau',detail:'De Bayer a Sant Tomàs entre locales y viviendas',point:[-918.42,-129.69],time:690},
 {id:'balaguer',name:'Rafael Balaguer',detail:'Paso rojo y salida a la avenida',point:[705.24,3814],time:699},
 {id:'parada-curva',name:'Parada del 292',detail:'Dársena de la Curva y carril bici',point:[800.1,3968.5],time:690},
 {id:'marquesina',name:'Marquesina de la Curva',detail:'Andén, banco y panel de horarios',point:[812.79,3986],walk:[799.85,3959.34],look:-.25,time:680},
 {id:'curva',name:'Carrer de la Curva',detail:'Bocacalle, vallas y baldosas',point:[844.67,4037],time:721},
 {id:'senillar',name:'Carrer del Senillar',detail:'Terrazas y pasos hacia la playa',point:[878.25,4130],time:740},
 {id:'playa-senillar',name:'Playa del Senillar',detail:'Pasarela, terraza y kayaks',point:[878.25,4130],walk:[887.13,4084.14],look:2.41,time:686},
 {id:'socorrismo',name:'Torre de vigilancia',detail:'Heliòpolis desde la arena',point:[878.25,4130],walk:[888.82,4077.69],look:1.045,time:951},
 {id:'palmeras',name:'Palmeras del 312',detail:'Bancos y cierres de ladrillo',point:[889.54,4230],time:1058},
 {id:'ratlla',name:'Rotonda de la Ratlla',detail:'Isleta y salida hacia Castelló',point:[896.92,4293],walk:[912.2,4300.12],look:-2.14,time:830},
 {id:'piruli',name:'El Pirulí',detail:'Monolito al final del paseo',point:[892.6,4260],walk:[910.94,4295.7],look:2.7,time:687},
 {id:'botavara',name:'Espigón de Els Terrers',detail:'Acceso entre palmeras y faroles',point:[-158.17,1240.32],walk:[-144.5,1219.96],look:1.574,time:708},
 {id:'eivissa',name:'Carrer d’Eivissa',detail:'Villas, carril bici y cierres de lamas',point:[-175.4,1458.15],time:753},
 {id:'mirador',name:'Mirador de Els Terrers',detail:'Pérgola de madera sobre la playa',point:[-190.06,1539.77],walk:[-178.82,1539.39],look:0.998,time:675},
 {id:'bajada',name:'Bajada del mirador',detail:'Pasarela de madera y paseo inferior',point:[-190.06,1539.77],walk:[-165.09,1535.52],look:1.675,time:718},
 {id:'barraques',name:'Les Barraques',detail:'Bandera y acceso al paseo inferior',point:[-198.34,1617.89],walk:[-186.36,1615.77],look:1.72,time:971},
 {id:'eurosol',name:'Eurosol',detail:'Entre Els Terrers y Heliòpolis',point:[-215.39,1918.88],walk:[-210.39,1878.01],look:2.036,time:729},
 {id:'palmeral',name:'El Palmeral',detail:'Cambio de sentido y galería comercial',point:[-165.52,2094],time:828},
 {id:'senia',name:'Sénia Sevilla',detail:'Comercios y barandilla azul',point:[-120.81,2262],time:671},
 {id:'fondo',name:'Parada de Fondo',detail:'Dársena amarilla junto a la playa',point:[-66.09,2471.6],time:744},
 {id:'sigalero',name:'Sigalero',detail:'Cerramientos y acceso al mar',point:[-27.8,2608.1],time:696},
 {id:'ribalta',name:'Ribalta',detail:'Última curva antes de Heliòpolis',point:[16.72,2714.2],time:1010},
 {id:'anden',name:'Andén de Heliòpolis',detail:'Marquesina y carril bici junto al mar',point:[61.31,2797.97],walk:[64.18,2778.51],look:-0.875,time:640},
 {id:'farcha',name:'Puente de Farcha',detail:'Entrada peatonal al Torreón',point:[-73.01,168.76],walk:[-65.14,145.78],look:0.388,time:645},
 {id:'barranc',name:'Barranco de Farcha',detail:'Barandillas y desembocadura',point:[-73.01,168.76],walk:[-58.79,135.03],look:1.415,time:710},
 {id:'parque-torreon',name:'Parque del Torreón',detail:'Sendero entre la plaza y los pinos',point:[-73.01,168.76],walk:[-35.64,91.13],look:0.507,time:585},
 {id:'tarima',name:'Tarima del Torreón',detail:'La torre desde las palmeras',point:[-73.01,168.76],walk:[15.2,21],look:-0.86,time:659},
 {id:'villa-davalos',name:'Villa Dávalos',detail:'Arcos, postigos y mirador de Bernat Artola',visit:6},
 {id:'jardin-torreon',name:'Jardín junto a la torre',detail:'Camino de la playa de la Torre',point:[-73.01,168.76],walk:[-1.42,-35.09],look:3,time:923},
 {id:'pasarela-terrers',name:'Pasarela de Els Terrers',detail:'Curva de madera entre los espigones de la playa',point:[-138.4,850.2],walk:[-83,889.6],look:-.25,time:639},
 {id:'escuela-de-vela',name:'Escuela de Vela',detail:'Catamaranes, arena y bañistas junto a Botavara',point:[-180.48,519.25],walk:[-104.8,557],look:1.817,time:623},
 {id:'la-corte',name:'La Corte',detail:'Bifurcación y carril bici',point:[-198.17,389.97],time:622},
 {id:'entrada-torreon',name:'Hacia el Torreón',detail:'Cruce ciclista y contenedores',point:[-186.34,345],time:736},
 {id:'paso-torreon',name:'Paso del Torreón',detail:'Cebra y plazas en batería',point:[-153.87,293.29],time:680},
 {id:'acceso-torreon',name:'Pasarela de Ferrandis',detail:'Camino del mar desde el paso de cebra',point:[-147.41,271.52],walk:[-137.9,284.3],look:1.702,time:716},
 {id:'fin-avenida',name:'Fin de la avenida',detail:'Último tramo y rotonda de Farcha',point:[-96.02,198.29],time:938},
 {id:'bernat-artola',name:'Bernat Artola',detail:'Del Torreón al quiosco de helados',site:0,walk:[-19.83,-135.2],look:-0.133,time:666},
 {id:'villa-barco',name:'Villa El Barco',detail:'La entrada entre palmeras',visit:1},
 {id:'canyis',name:'Terrazas del paseo',detail:'El pasillo de los toldos de verano',site:1,walk:[-50.7,-510.4],look:-0.026,time:693},
 {id:'villa-ana',name:'Villa Ana',detail:'La Biblioteca de la Mar',visit:2},
 {id:'almadrava',name:'L’Almadrava',detail:'Caseta de rayas en la arena',site:1,walk:[-50.3,-933],look:0.32,time:573},
 {id:'faroles',name:'Plaza de los faroles',detail:'Ensanche del paseo junto al mar',site:1,walk:[-26.1,-1143.6],look:0.174,time:1083},
 {id:'pilar-coloma',name:'Pilar Coloma',detail:'Bancos y jardines frente al mar',site:2,walk:[-37.1,-1307],look:-0.076,time:637},
 {id:'velas',name:'Veleros de Voramar',detail:'Tres catamaranes en la arena',site:2,walk:[-31.71,-1427.5],look:0.45,time:762},
 {id:'playa-voramar',name:'Playa de Voramar',detail:'Última pasarela y bajada a la arena',site:2,walk:[-22.9,-1651.3],look:1.41,time:553},
 {id:'voramar',name:'Hotel Voramar',detail:'Explanada y terraza del hotel',visit:4},
 {id:'aeroclub',name:'Aeroclub del Grau',detail:'Desde la Ratlla · 1,71 km recto hasta la avioneta',airport:true,alias:'aeropuerto aeródromo El Pinar Grao de Castellón avión pilotar volar vuelo helicóptero Gurugú',time:635},
 {id:'corts',name:'Plaça de les Corts Valencianes',detail:'La fuente, el barco y Templat',alias:'Plaza Cortes Valencianas parque infantil',point:[-1017.97,379.43],walk:[-1007.1,380.4],look:1.174,time:708},
 {id:'avenida-castello',name:'Avinguda de Castelló',detail:'De Abella a la esquina de Oii Sushi',alias:'Avenida Castellón 60 62',point:[-1010.82,298.7],walk:[-1006.75,323.33],look:-1.2215,first:true,time:748},
 ...streets,
 {id:'hawai',name:'Apartamentos Hawai',detail:'Torres gemelas, escalinata y terraza del 194',point:[138.6,2913],walk:[156.88,2926.47],look:-2.08978,first:true,time:686},
 {id:'xert',name:'Playa accesible de Xert',detail:'Pasarela ancha junto al palmeral',point:[241.7,3077.5],walk:[248.47,3073.25],look:1.00994,first:true,time:646},
 {id:'biblioteca-porche',name:'Terraza de lectura',detail:'Bajo las palmeras de la Biblioteca del Mar',point:[228.79,3056.9],walk:[251.46,3038.93],look:-1.9116,first:true,time:652},
 {id:'hamacas-hawai',name:'Sombrillas del 202',detail:'Hamacas al norte del espigón de Hawai',point:[221.15,3044.7],walk:[303.34,2993.2],look:1.38382,first:true,time:720},
 {id:'rocas',name:'Las Rocas',detail:'Vóley en la arena y torre de vigilancia',point:[261.97,3113],walk:[281.28,3083.29],look:2.02913,first:true,time:780},
 {id:'vistamar',name:'Vistamar',detail:'Parque acuático de verano frente al 226',point:[402.85,3333.7],walk:[449.65,3304.33],look:1.06949,first:true,time:783},
 {id:'poseidon',name:'Poseidón',detail:'Desde el Bassot a las sombrillas',point:[525.86,3529],walk:[604.58,3479.48],look:1.8494,first:true,time:680},
 {id:'futbol-playa',name:'Fútbol en la playa',detail:'Porterías frente a los apartamentos',point:[545.99,3561],walk:[569.69,3546.09],look:2.31754,first:true,time:710},
 {id:'helio-tarde',name:'Heliòpolis al atardecer',detail:'Palmeral y torre de vigilancia del Bassot',point:[527.12,3531],walk:[555.9,3512.9],look:-1.00617,first:true,time:1212},
 {id:'torres-rocas',name:'Torres de Las Rocas',detail:'Las dos celosías sobre el jardín del 206',point:[251.82,3095.87],walk:[267.67,3104.52],look:-2.01328,first:true,time:669,lift:1.58},
 {id:'torres-vistamar',name:'Vistamar I y II',detail:'Galerías rojas, chaflanes y toldos verdes del 226',point:[392.57,3317.32],walk:[409.17,3325.76],look:-2.30362,first:true,time:670,lift:1.42},
 {id:'miradores-del-250',name:'Miradores del 250',detail:'Cristales ahumados sobre el seto del Bassot',point:[509.55,3503.07],walk:[526.19,3511.49],look:-2.14783,first:true,time:726,lift:1.54},
 {id:'torres-del-258',name:'Torres del 258',detail:'Terrazas de aluminio oscuro sobre pilares claros',point:[544.97,3559.37],walk:[561.48,3567.87],look:-2.05417,first:true,time:697,lift:1.47},
 {id:'estoril',name:'Jardín de Estoril',detail:'Pasarela de acceso a Orange Costa',point:[55.45,2784.27],walk:[69.93,2794.1],look:-2.17543,first:true,time:673,lift:0.5},
 {id:'comer-en-el-220',name:'Terraza del 220',detail:'Tras la verja de Il Tartufo',point:[367.04,3276.7],walk:[371,3293.09],look:-2.10421,first:true,time:744,lift:-0.478},
 {id:'terraza-del-162',name:'Terraza del 162',detail:'Pérgola de la Pizzería 2000 y la tasca',point:[-75.17,2432.64],walk:[-82.56,2448.17],look:-1.92834,first:true,time:703,lift:-0.47},
 {id:'galeria-124',name:'Galería del 124',detail:'La terraza de La Rosa sobre las tiendas',point:[-194.32,1622.13],walk:[-189.8,1636.3],look:-1.48263,first:true,time:679,lift:-0.68},
 {id:'zaguan-124',name:'Escalera de La Rosa',detail:'Desde el paso inferior del 124',point:[-193.83,1617.65],walk:[-208.39,1624.4],look:-2.97528,first:true,time:648,lift:-0.44},
 {id:'la-punta',name:'La Punta',detail:'Esquina de San Luis y el estanco',point:[-209.64,1923.65],walk:[-198.78,1935.34],look:-1.34916,first:true,time:643,lift:-0.43},
 {id:'obras-eurosol',name:'Obras de Eurosol',detail:'Pasarela hacia el mar junto al 135',point:[-218.39,1877.16],walk:[-188.64,1886.67],look:2.35056,first:true,time:1020,lift:-0.18},
 {id:'eurosol-playa',name:'Paseo de Eurosol',detail:'A lo largo del vallado del nuevo complejo',point:[-204.01,1946.78],walk:[-172.3,1952.58],look:-0.22538,first:true,time:985,lift:-0.19},
 {id:'benisol',name:'Galerías Benisol',detail:'Desde la acera de la heladería',point:[-200.42,1960.61],walk:[-191.98,1967.13],look:-2.05542,first:true,time:720,lift:0.26},
 {id:'pasaje-benisol',name:'Pasaje de las heladerías',detail:'Del estanco a Los Jijonencos',point:[-203.96,1946.97],walk:[-214.37,1964.32],look:3.0339,first:true,time:705,lift:-0.71},
 {id:'portal-villalmar',name:'Arco de Villalmar',detail:'El acceso a la terraza del 139',point:[-198.06,1969.24],walk:[-200.8,1984.54],look:1.37183,first:true,time:1015,lift:-0.83},
 {id:'ambassador',name:'Edificio Ambassador',detail:'Del acceso de Stivan al portal del 140',point:[-189.35,2000.98],walk:[-178.54,2012.56],look:-2.00317,first:true,time:823,lift:0.03},
 {id:'terraza-goldonera',name:'Terraza de La Goldonera',detail:'Las dos alas de la galería del 140',point:[-181.63,2029.12],walk:[-189.47,2047.3],look:-1.47195,first:true,time:668,lift:-0.66},
 {id:'palmeral-4',name:'El Palmeral, 4',detail:'Pingüin’s y la vuelta del Ambassador',point:[-173.31,2055.57],walk:[-190.79,2070.74],look:-1.45564,first:true,time:711,lift:-0.81},
 {id:'porches-belumar',name:'Porches de Belumar',detail:'Los toldos blancos frente al 140',point:[-186.76,2010.42],walk:[-188.72,2025.51],look:1.46949,first:true,time:988,lift:-0.71},
 {id:'terraza-villalmar',name:'Terraza de Villalmar',detail:'A la sombra del porche junto a la pasarela',point:[-198.38,1968.07],walk:[-182.8,1978.35],look:-0.24338,first:true,time:881,lift:-0.27},
 {id:'terraza-belumar',name:'Terraza de Belumar',detail:'Entre las mesas de la playa y el Palmeral',point:[-177.05,2042.67],walk:[-162.17,2053.58],look:-0.19962,first:true,time:862,lift:-0.18},
 {id:'jardin-134',name:'Jardín del 134',detail:'Del rótulo de la avenida al escaparate',point:[-218.14,1880.61],walk:[-223.22,1895.35],look:-1.26238,first:true,time:675,lift:-0.33},
 {id:'paso-villalmar',name:'Puerta del 139',detail:'Al mar entre Villalmar y Belumar',point:[-192.56,1989.28],walk:[-182.28,2001.01],look:1.357,first:true,time:643,lift:-0.18},
 {id:'boca-pez',name:'Jardín de Boca Pez',detail:'Desde el otro lado de Ferrandis Salvador',point:[-216.4,1827.8],walk:[-223.94,1841.02],look:1.46347,first:true,time:680,lift:-0.35},
 {id:'san-luis',name:'Los porches del 136',detail:'El triángulo blanco de San Luis',point:[-215.42,1899.79],walk:[-203.43,1916.94],look:-1.76201,first:true,time:643,lift:0.41},
 {id:'entrada-frares',name:'Puerta de Mas dels Frares',detail:'Desde el otro lado de la Carrerassa',point:[-528.4,1000.76],walk:[-539.03,991.83],look:-2.49198,first:true,time:645,lift:0.147},
 {id:'mas-frares',name:'Club de tenis y pádel',detail:'Frontón y acceso a las pistas',point:[-526.25,1001.63],walk:[-535.89,1012.79],look:-1.62142,first:true,time:649,lift:0.334},
 {id:'tenis-frares',name:'Pistas de tenis',detail:'Las pistas azules junto al frontón',point:[-530.55,999.88],walk:[-545.14,1038.3],look:-2.93146,first:true,time:673,lift:-0.737},
 {id:'padel-frares',name:'Pádel en Mas dels Frares',detail:'A pie de pista dentro del cerramiento',point:[-562.64,988.38],walk:[-582.61,1064.77],look:2.65464,first:true,time:683,lift:-0.683},
 {id:'minigolf',name:'Minigolf de Frares',detail:'Las banderillas del jardín de Albacete',point:[-461.03,1095.91],walk:[-494.39,1104.38],look:2.19457,first:true,time:627,lift:-0.85},
 {id:'futbol-frares',name:'Fútbol 5 en Frares',detail:'En la línea de banda de la pista sur',point:[-710.23,1170.09],walk:[-617.88,1169.51],look:1.68496,first:true,time:984,lift:-0.558},
 {id:'carrerassa',name:'Desayuno en Frares',detail:'Entre la terraza del horno y las puertas de listones',point:[-244.33,1031.41],walk:[-229.71,1034.46],look:0.90104,first:true,time:561,lift:-0.289},
 {id:'guimera',name:'La esquina de El Cid',detail:'La cruz de la farmacia y su jardín',point:[-158.93,1289.51],walk:[-154.92,1302.6],look:-1.49489,first:true,time:665,lift:-0.105},
 {id:'sala-opera',name:'Matilde Salvador, 4',detail:'La marquesina ondulada junto a la avenida',point:[-452.36,1326.91],walk:[-466.73,1328.58],look:-0.56718,first:true,time:1049,lift:0.13},
 {id:'gran-avinguda-217',name:'Gran Avinguda, 217',detail:'Los jardines del hotel y las tres cubiertas de cañizo',point:[-429,1590.3],walk:[-432.87,1576.78],look:1.52429,first:true,time:640,lift:0.273},
 {id:'terraza-barraques',name:'La terraza de Les Barraques',detail:'Al mediodía bajo la pérgola',point:[-425.33,1564.6],walk:[-414.62,1572.81],look:2.14747,first:true,time:807,lift:-0.263},
 {id:'jardin-bersoca',name:'Entrada del Bersoca',detail:'La palmera inclinada y el cartel naranja',point:[-438.09,1620.15],walk:[-428.13,1611.18],look:1.13167,first:true,time:659,lift:0.533},
 {id:'balcones-bersoca',name:'Los balcones del 217',detail:'Cuatro pisos blancos con cristal naranja',point:[-426.93,1578.8],walk:[-434.65,1590.9],look:2.18484,first:true,time:646,lift:0.694},
 {id:'gran-avinguda-258',name:'Gran Avinguda, 258',detail:'Los olivos del jardín de Serviverd',point:[-435.52,1613.1],walk:[-435.68,1600],look:-0.63663,first:true,time:676,lift:0.138},
 {id:'fuente-montreal',name:'La fuente del Montreal',detail:'Dos platos de piedra junto al vestíbulo',point:[-310.9,1565.2],walk:[-299.85,1574.22],look:2.29357,first:true,time:674,lift:-0.877},
 {id:'balcones-montreal',name:'Les Barraques, 5',detail:'Del enrejado de adelfas a las terrazas del hotel',point:[-330.7,1560.1],walk:[-315.9,1558.72],look:3.02345,first:true,time:648,lift:0.796},
 {id:'parking-consum',name:'Marquesinas de Consum',detail:'El aparcamiento desde Gimeno Tomás',point:[-446.95,1704.65],walk:[-441,1717.29],look:2.96669,first:true,time:653,lift:-0.117},
 {id:'hotel-orange',name:'Gimeno Tomás, 9',detail:'El comedor y el ángulo de los dos edificios',point:[-566.7,1665.7],walk:[-556.96,1676.8],look:3.13726,first:true,time:704,lift:0.682},
 {id:'jardin-bonaire',name:'El paseo del Bonaire',detail:'Entre macetas y pinos hasta la recepción',point:[-356.03,1748.98],walk:[-363.01,1760.02],look:-2.87515,first:true,time:673,lift:-0.146},
 {id:'hotel-bonaire',name:'Gimeno Tomás, 3',detail:'El letrero del hotel junto al jardín',point:[-345.02,1751.68],walk:[-358.65,1746.65],look:-2.36082,first:true,time:679,lift:0.005},
 {id:'palmeral-montemar',name:'El jardín de Montemar',detail:'Palmeras y faroles del supermercado',point:[-198.9,2135.1],walk:[-204.25,2123.56],look:-1.46784,first:true,time:617,lift:1.52},
 {id:'portal-montemar',name:'Los miradores del 8',detail:'Dos galerías de cristal sobre la rampa de Coaliment',point:[-198.79,2130.14],walk:[-212.16,2127.14],look:-1.21394,first:true,time:694,lift:1.936},
 {id:'senia-sevilla',name:'La esquina de Hula Hula',detail:'Carpas azules y la entrada desde Sénia Sevilla',point:[-128.6,2233],walk:[-138.25,2241.2],look:-3.04363,first:true,time:749,lift:0.397},
 {id:'galeria-152',name:'Galería del 152',detail:'Sénia Sevilla desde el paseo de la playa',point:[-119.25,2267.86],walk:[-114.93,2253.43],look:-1.8688,first:true,time:703,lift:-0.34},
 {id:'terrazas-152',name:'Dos terrazas sobre la galería',detail:'Desde la barandilla hacia Casa Sergio',point:[-115.54,2281.71],walk:[-123.72,2270.49],look:-0.95417,first:true,time:779,lift:0.117},
 {id:'bajada-paradis',name:'La escalera de Paradís',detail:'Baranda azul y pastelería rosa',point:[-127.33,2237.87],walk:[-129.66,2252.51],look:-1.94857,first:true,time:622,lift:-1.242},
 {id:'pasaje-152',name:'Los bajos del 152',detail:'Entre la pastelería y el quiosco',point:[-144.75,2235.68],walk:[-139.77,2247.34],look:3.03676,first:true,time:716,lift:-0.412},
 {id:'balcon-sergio',name:'Bajo el cañizo',detail:'La terraza de Casa Sergio por la tarde',point:[-117.39,2274.79],walk:[-130.61,2270.87],look:-0.63197,first:true,time:950,lift:-0.592},
 {id:'palapas-158',name:'Las sombrillas de Lúcuma',detail:'El jardín del 158, junto a Thelma',point:[-97.03,2350.92],walk:[-113.73,2356.77],look:-1.89055,first:true,time:815,lift:0.123},
 {id:'paso-thelma',name:'Pasillo de Thelma',detail:'La entrada entre los muretes de piedra',point:[-95.18,2357.84],walk:[-107.27,2351.12],look:-1.50575,first:true,time:687,lift:1.011},
 {id:'frente-158',name:'Los bajos del 158',detail:'Ventanas de Thelma y toldos sobre Lúcuma',point:[-96.41,2353.23],walk:[-113.75,2354.42],look:-1.38729,first:true,time:713,lift:1.473},
 {id:'teja-verde',name:'La teja verde del 170',detail:'Escalera de Pata Negra desde la acera',point:[-63.55,2479.55],walk:[-65.1,2492.19],look:-2.19687,first:true,time:795,lift:-0.688},
 {id:'azulmar',name:'Apartamentos Azulmar',detail:'El patio de la farmacia del 174',point:[-48.35,2532.35],walk:[-49.39,2545.56],look:-2.03785,first:true,time:790,lift:0.948},
 {id:'cruz-azulmar',name:'La cruz verde',detail:'Los arcos del bajo de Azulmar',point:[-46.4,2539.64],walk:[-47.13,2553.39],look:-2.43849,first:true,time:1102,lift:1.396},
 {id:'porton-florida',name:'El portón del Florida',detail:'Sigalero, 34 desde los tres mástiles',point:[-425.57,2506.11],walk:[-413.21,2514.03],look:1.14718,first:true,time:772,lift:0.218},
 {id:'entrada-florida',name:'Camping Florida',detail:'Palmeras y barrera de recepción',point:[-377.78,2518.15],walk:[-391.13,2520.19],look:0.09439,first:true,time:827,lift:0.492},
 {id:'arcos-ribalta',name:'El jardín de Tele y Salva',detail:'Pérgola de Ribalta, 2',point:[-2.95,2685.53],walk:[-16.1,2688.58],look:-1.32941,first:true,time:794,lift:0.316},
 {id:'entrada-ribalta',name:'Ribalta, 4',detail:'Tras la valla de las adelfas',point:[-14.17,2697.95],walk:[-7.93,2711.95],look:2.5264,first:true,time:581,lift:0.184},
 {id:'piscina-trinimar',name:'Terraza del Trinimar',detail:'Tumbonas y comedor sobre la piscina',point:[38.2,2753.65],walk:[24.5,2761.15],look:-2.32311,first:true,time:806,lift:0.385},
 {id:'trinimar',name:'Hotel Servigroup Trinimar',detail:'Cinco plantas de balcones al mar',point:[31.77,2741.81],walk:[19.47,2751.6],look:-2.74909,first:true,time:615,lift:1.286},
 {id:'jardin-trinimar',name:'Del paseo al Trinimar',detail:'Entre las dos piscinas hacia el comedor',point:[31.77,2741.81],walk:[14.88,2754.72],look:-2.65629,first:true,time:744,lift:0.412},
 {id:'tarde-trinimar',name:'Atardecer en el Trinimar',detail:'Los balcones, la pérgola y los faroles',point:[30.69,2739.86],walk:[17.68,2751.2],look:-2.86032,first:true,time:1206,lift:1.074},
 {id:'piscina-florida',name:'La piscina del Florida',detail:'Sombrillas y tumbonas al lado de recepción',point:[-416.47,2508.4],walk:[-418.57,2488.68],look:-1.9591,first:true,time:705,lift:-0.55},
 {id:'parcelas-florida',name:'Parcelas del Florida',detail:'Un paseo a la sombra entre caravanas y alojamientos',point:[-425.57,2506.11],walk:[-421.94,2480.81],look:0.41737,first:true,time:834,lift:-0.25},
 {id:'acampada-florida',name:'Acampada al atardecer',detail:'Desde los pinos del fondo hacia la costa',point:[-339.3,2388.7],walk:[-365.92,2411.37],look:-3.12428,first:true,time:1185,lift:-0.295},
 {id:'porches-del-paseo',name:'Los porches de Bernat Artola',detail:'Los balcones entre palmeras y el seto del 36',point:[-176.06,-85.57],walk:[-28.47,-77.94],look:-1.25117,first:true,time:633,lift:0.764},
 {id:'calle-torre-sant-vicent',name:'Calle Torre Sant Vicent',detail:'De la heladería a la calle del paseo',point:[-179.3,-61],walk:[-101.29,-55.59],look:1.25893,first:true,time:682,lift:0.417},
 {id:'helados-al-sol',name:'Helados al sol',detail:'Los dos lados de la calle al regresar de la playa',point:[-179.5,-59.2],walk:[-64.57,-45.45],look:1.83578,first:true,time:1187,lift:0.312},
 {id:'noche-garnatxa',name:'La cena en el 4',detail:'Bajo los balcones de La Garnatxa del Mar',point:[-179.5,-59.2],walk:[-74.78,-53.14],look:-0.82426,first:true,time:1257,lift:0.129},
 {id:'jardin-farmacia',name:'El jardín de la farmacia',detail:'Los toldos de rayas y la cruz verde del 8',point:[-181.78,-61.13],walk:[-196.25,-64.72],look:-0.19882,first:true,time:582,lift:1.203},
 {id:'entrada-pardo',name:'El patio de la clínica',detail:'Rampa y marquesina junto al portal',point:[-406.48,-73.11],walk:[-392.23,-74.94],look:0.64035,first:true,time:672,lift:0.26},
 {id:'entrada-consum',name:'La puerta de Torre Sant Vicent',detail:'Acceso lateral de Consum y zona de carros',point:[-446.7,-75.37],walk:[-436.01,-67.43],look:2.33705,first:true,time:548,lift:0.547},
 {id:'paseo-del-torreon',name:'Comer junto a la torre',detail:'La terraza del Torreón frente al jardín',point:[-181.65,-41.77],walk:[-19.5,-25.42],look:-0.95807,first:true,time:817,lift:0.337},
 {id:'cena-del-torreon',name:'Cena junto al mar',detail:'El porche del Torreón al encenderse las lámparas',point:[-179.6,-58.35],walk:[-22.23,-33.73],look:-2.15828,first:true,time:1272,lift:0.274},
 {id:'sombrillas-torreon',name:'Sombrillas del Torreón',detail:'Al fondo de la terraza, el paseo de las villas',point:[-182.28,-36.76],walk:[-23.31,-25.78],look:0.17296,first:true,time:783,lift:0.25},
 {id:'tramontana-paseo',name:'El Tramontana desde el paseo',detail:'Banderas y toldos rojos sobre la celosía',point:[-67.6,148],walk:[-18.31,11.9],look:-1.11574,first:true,time:589,lift:1.219},
 {id:'pasaje-india',name:'Pasaje de las boutiques',detail:'Las columnas de la galería del paseo',point:[-67.6,148],walk:[-32.82,36.08],look:-0.94313,first:true,time:699,lift:0.691},
 {id:'terraza-saona',name:'Los parasoles de Saona',detail:'Mesas entre el pinar y las jardineras de gramíneas',point:[-67.6,148],walk:[-28.06,43.71],look:-2.42227,first:true,time:872,lift:0.156},
 {id:'noche-saona',name:'Último turno en Saona',detail:'Faroles, sillas de mimbre y el rótulo al anochecer',point:[-67.6,148],walk:[-30.38,61.18],look:-0.38215,first:true,time:1206,lift:0.37},
 {id:'habanero-playa',name:'Habanero y la playa',detail:'La puerta de madera oscura junto a la avenida',point:[-84.9,177.2],walk:[-72.63,170.1],look:1.69914,first:true,time:749,lift:0.721},
 {id:'balcones-geminis',name:'Los bloques de Géminis',detail:'Dos torres de viviendas junto al jardín de Jaume I',point:[-436.79,412.8],walk:[-428.65,402.56],look:1.08408,first:true,time:639,lift:1.672},
 {id:'jaume-i-175',name:'Oficina junto al pinar',detail:'El patio de Rogesmar de la Gran Avenida',point:[-415,902.9],walk:[-421.67,890.3],look:1.44136,first:true,time:627,lift:0.546},
 {id:'bajos-268',name:'Escalinata del 268',detail:'La oficina y el portal de teja frente al carril bici',point:[677.5,3769.8],walk:[674.58,3755.55],look:-1.84216,first:true,time:985,lift:0.595},
 {id:'patio-etrusquino',name:'El patio de L’Etrusquino',detail:'Pérgola de lona, cerámica y palmitos en el 308',point:[875.47,4117.7],walk:[863.1,4112.8],look:-1.77197,first:true,time:794,lift:-0.38},
 {id:'jardines-308',name:'Jardines del 308',detail:'Doble escalinata y galerías en la primera línea de playa',point:[876.05,4119.9],walk:[873.26,4132.64],look:-1.90407,first:true,time:1049,lift:0.47},
 {id:'bajada-maui',name:'La bajada de Maui',detail:'Tablas y césped bajo la avenida de Ferrandis Salvador',point:[878.77,4134.02],walk:[871.43,4122.5],look:-1.665,first:true,time:667,lift:-0.926},
 {id:'mirador-senillar',name:'La terraza del 308',detail:'Los dos brazos de la escalera y la salida a la playa',point:[879.41,4139.03],walk:[862.47,4135.86],look:1.1739,first:true,time:1083,lift:-1.167},
 {id:'marquesina-308',name:'El toldo de la pizzería',detail:'La esquina del restaurante junto al paso de cebra',point:[878.12,4129.01],walk:[868.52,4117.94],look:-1.29746,first:true,time:964,lift:-0.457},
 {id:'terraza-mares',name:'La terraza de Mares',detail:'La esquina del Grau junto a la Ratlla',point:[902.3,4318.1],walk:[889.96,4325.38],look:-2.60765,first:true,time:830,lift:0.397},
 {id:'atardecer-mares',name:'Última luz en la Ratlla',detail:'La pérgola de Mares desde el paseo',point:[904.17,4346.86],walk:[893.88,4336.57],look:-1.3292,first:true,time:1235,lift:0.318},
 {id:'villa-sofia-paseo',name:'Toldos de Villa Sofía',detail:'De Bernat Artola hacia Villa Dávalos',point:[-123.6,-515.05],walk:[-51.27,-516.59],look:-0.00591,first:true,time:783,lift:0.024},
 {id:'puerta-villa-sofia',name:'Acceso a Villa Sofía',detail:'Entre el salón y el paseo, bajo las palmeras',point:[-120.6,-540.01],walk:[-51.43,-529.65],look:-1.65881,first:true,time:791,lift:0.344},
 {id:'jardin-davalos',name:'Jardín de Villa Dávalos',detail:'Los postigos granates y los arcos de piedra',point:[-57.3,-708.6],walk:[-62.11,-660.44],look:-1.65732,first:true,time:630,lift:0.32},
 {id:'veladores-jimena',name:'Bajo las lonas de Jimena',detail:'Desde la terraza hacia la casa de verano',point:[-57.3,-708.6],walk:[-61.97,-672.4],look:-2.60721,first:true,time:806,lift:0.265},
 {id:'puerta-davalos',name:'La terraza de Jimena',detail:'El lado de Bernat Artola',point:[-57.3,-708.6],walk:[-57.11,-675.29],look:-2.42368,first:true,time:791,lift:0.352},
 {id:'caseta-almadrava',name:'Terraza de l’Almadrava',detail:'Pasarela y mesas junto al agua',point:[-57.3,-708.6],walk:[-55.54,-671.98],look:2.22253,first:true,time:818,lift:0.441},
 {id:'biblioteca-mar',name:'Biblioteca de la Mar',detail:'Libros junto a las columnas de Villa Ana',point:[-63.3,-816.3],walk:[-76.44,-825.51],look:-1.4886,first:true,time:663,lift:0.251},
 {id:'prensa-playa',name:'Prensa y helados',detail:'Frente a Villa María, al cruzar el paseo',point:[-63.3,-816.3],walk:[-57.05,-873.59],look:1.19262,first:true,time:937,lift:0.443},
 {id:'casetas-coloma',name:'De la arena al paseo',detail:'Vuelta a Pilar Coloma desde los dos puestos',point:[-63.3,-816.3],walk:[-34.24,-880.4],look:-1.90582,first:true,time:670,lift:0.298},
 {id:'escalinata-voramar',name:'El porche del Voramar',detail:'Los balaustres rodean la palmera',point:[-22.2,-1681],walk:[-15.56,-1694.39],look:0.48319,first:true,time:632,lift:0.271},
 {id:'acceso-voramar',name:'Acceso al Voramar',detail:'La entrada junto al cruce de la explanada',point:[-23.22,-1673.56],walk:[-16.99,-1685.68],look:0.61494,first:true,time:663,lift:0.195},
 {id:'porche-voramar',name:'Desde el porche del Voramar',detail:'Vista hacia la playa desde el rellano de la escalera',point:[-17.08,-1712.85],walk:[-9.62,-1701.17],look:-3.05624,first:true,time:722,lift:-1.301},
 {id:'levante-voramar',name:'Galerías al mar',detail:'Terraza y habitaciones sobre la orilla',point:[-20.84,-1690.92],walk:[23.38,-1692.13],look:-0.72586,first:true,time:813,lift:0.326},
 {id:'via-verde',name:'El puente de la Vía Verde',detail:'El antiguo trazado ferroviario en la salida de Benicàssim',point:[33.29,-1770.33],walk:[19.62,-1769.89],look:-0.58193,first:true,time:587,lift:0.364},
 {id:'bajo-el-puente',name:'Camino de la Pedrera',detail:'El cruce junto a la Vía Verde',point:[0.32,-1802.72],walk:[-1.33,-1787.53],look:1.80113,first:true,time:598,lift:0.328},
 {id:'arco-azahar',name:'El arco del Azahar',detail:'El acceso a las parcelas tras el desvío de la Pedrera',point:[-77.03,-1840.33],walk:[-91.04,-1843.29],look:-1.36822,first:true,time:642,lift:0.428},
 {id:'azahar-terraza',name:'Terraza en el Azahar',detail:'El arco y la balaustrada del bar',point:[-134.47,-1846.57],walk:[-147.88,-1843.86],look:-0.54871,first:true,time:797,lift:0.298},
 {id:'piscina-azahar',name:'La piscina del Azahar',detail:'Bajo los pinos del camino interior',point:[-214.2,-1863.66],walk:[-199.41,-1862.69],look:0.48416,first:true,time:678,lift:0.081},
 {id:'parcelas-azahar',name:'Las parcelas de la Pedrera',detail:'Caravanas y tiendas entre pinos',point:[-211.99,-1862.81],walk:[-224.5,-1856.28],look:-2.63675,first:true,time:665,lift:0.251},
 {id:'pedrera-al-mar',name:'La Pedrera hacia la playa',detail:'Las banderas y la salida a Voramar',point:[-136.94,-1846.64],walk:[-122.65,-1849.34],look:1.75854,first:true,time:1145,lift:0.185},
 {id:'termalisme',name:'Carrer del Termalisme',detail:'Ventanas del Club y muro del jardín del hotel',point:[143.79,-1870.36],walk:[157,-1877.22],look:1.60038,first:true,time:650,lift:0.339},
 {id:'puertas-palasiet',name:'Puertas de Palasiet',detail:'La verja abierta y la piedra bajo las buganvillas',point:[194.98,-1880.46],walk:[181.03,-1875.02],look:-0.60145,first:true,time:679,lift:0.173},
 {id:'club-patio',name:'Patio del Club Palasiet',detail:'La entrada de color barro frente al hotel',point:[194.53,-1882.3],walk:[179.64,-1882.56],look:-3.07544,first:true,time:755,lift:0.132},
 {id:'jardin-palasiet',name:'Jardín del hotel',detail:'El pórtico bajo los balcones',point:[148.2,-1871.37],walk:[132.74,-1919.44],look:-0.81458,first:true,time:708,lift:0.391},
 {id:'terraza-natural',name:'Terraza de Natural',detail:'La mesa bajo el arbolado de Palasiet',point:[192,-1938.8],walk:[162.89,-1921.06],look:-2.7749,first:true,time:791,lift:0.248},
 {id:'paso-bisbe-serra',name:'Paso de Bisbe Serra',detail:'De las barandillas rojas a la rampa de teja',point:[-287.66,-1091.15],walk:[-274.99,-1082.72],look:0.74522,first:true,time:739,lift:0.127},
 {id:'heladeria-paso',name:'La heladería del paso',detail:'La bandera de Ángelo y las bicicletas junto al cruce',point:[-290.02,-1091.6],walk:[-276.53,-1086.18],look:2.11364,first:true,time:712,lift:0.124},
 {id:'bicis-serra',name:'Las bicis de Bisbe Serra',detail:'Las persianas de Kassimrent y la tienda contigua',point:[-276.33,-1089.13],walk:[-262.83,-1083.76],look:2.23621,first:true,time:672,lift:0.115},
 {id:'fruta-princi',name:'La fruta del súper',detail:'Los toldos y los puestos de Princicasim',point:[-194.84,-1075.34],walk:[-208.44,-1074.43],look:-1.82324,first:true,time:632,lift:0.136},
 {id:'casa-arroz',name:'Paellas para llevar',detail:'Los azulejos y la ventanilla junto al supermercado',point:[-213.13,-1078.43],walk:[-227.8,-1077.93],look:-2.44049,first:true,time:795,lift:0.115},
 {id:'toldo-meson',name:'La lona del Mesón',detail:'Comedor de madera al extremo del paseo',point:[-206.27,-1077.27],walk:[-192.35,-1071.7],look:2.79372,first:true,time:828,lift:0.119},
 {id:'altas-bierzo',name:'Mesas altas del Bierzo',detail:'La terraza detrás de las plazas en batería',point:[-271.95,-1088.42],walk:[-285.33,-1082.38],look:-2.11721,first:true,time:827,lift:0.176},
 {id:'portillo-pinarlandia',name:'El portillo de Pinarlandia',detail:'De la acera al toldo entre las jardineras',point:[-311.2,-1095.65],walk:[-297.94,-1095.87],look:1.13172,first:true,time:792,lift:0.216},
 {id:'trattoria-serra',name:'Las luces de la trattoria',detail:'Entre guirnaldas y barandillas al anochecer',point:[-294.73,-1092.5],walk:[-280.28,-1094.24],look:1.28889,first:true,time:1215,lift:0.089},
 {id:'rampa-pinarlandia',name:'La rampa de Pinarlandia',detail:'El porche y el azulejo entre las dos terrazas',point:[-251.7,-1084.97],walk:[-264.34,-1090.17],look:0.15059,first:true,time:709,lift:0.105},
 {id:'churros-pinarlandia',name:'Churros junto a la galería',detail:'Desayuno en el patio de la pizzería',point:[-265.2,-1087.27],walk:[-252.86,-1093.66],look:0.90552,first:true,time:641,lift:-0.355},
 {id:'balaustres-pinos',name:'El jardín de Los Pinos',detail:'Entre las palmeras hasta el mirador de la villa',point:[-345.23,-1064.44],walk:[-361.44,-1068.41],look:-1.13958,first:true,time:656,lift:0.276},
 {id:'escalones-vista',name:'Escalones del Vista Alegre',detail:'La entrada entre las dos líneas de balcones',point:[-366.43,-1242.03],walk:[-380.41,-1239.96],look:-1.21485,first:true,time:692,lift:0.255},
 {id:'verja-selma',name:'La verja de Selma',detail:'El comedor desde el extremo del jardín',point:[-359.7,-1251.19],walk:[-363.04,-1238.52],look:3.00205,first:true,time:819,lift:0.193},
 {id:'parque-vilamar',name:'Pinos de Vilamar',detail:'El bar frente a los bancos del parque',point:[-304.47,-1355.39],walk:[-303.65,-1383.44],look:-0.1412,first:true,time:810,lift:0.184},
 {id:'porche-paellas',name:'El porche de las paellas',detail:'Mesas al abrigo del toldo ocre',point:[-271.1,-1373.17],walk:[-295.69,-1390.44],look:-1.12028,first:true,time:833,lift:0.155},
 {id:'parada-vilamar',name:'Parada de Vilamar',detail:'El parque de pinos detrás de la marquesina',point:[-268.35,-1376.95],walk:[-279.75,-1370.02],look:-1.24021,first:true,time:677,lift:0.063},
 {id:'farmacia-parque',name:'La esquina de la farmacia',detail:'Del parque a la puerta de la avenida',point:[-271.1,-1373.17],walk:[-271.34,-1387.62],look:-0.63413,first:true,time:728,lift:0.229},
 {id:'bonterra-rotonda',name:'La entrada de Bonterra',detail:'Las banderas y el seto al lado de la rotonda',point:[-535,-1009.36],walk:[-532.52,-1022.87],look:-0.40076,first:true,time:774,lift:0.137},
 {id:'bonterra-verano',name:'Las mesas junto al agua',detail:'Café y sombrillas junto a la piscina de Bonterra',point:[-540.39,-1001.87],walk:[-553.83,-1017.5],look:-0.30175,first:true,time:809,lift:0.124},
 {id:'celosia-bonterra',name:'La celosía del camping',detail:'Entre Colòmbia y los bungalós de la avenida',point:[-587.44,-936.66],walk:[-582.69,-950.55],look:0.49089,first:true,time:682,lift:0.218},
 {id:'mercadona-barcelona',name:'Mercadona por Barcelona',detail:'La segunda puerta frente al camping',point:[-560.6,-973.8],walk:[-549.95,-981.71],look:2.14974,first:true,time:661,lift:0.238},
 {id:'porticos-lidl',name:'Los pórticos de Lidl',detail:'Plazas cubiertas entre el restaurante y la tienda',point:[-803.44,-717.59],walk:[-816.04,-722.29],look:-0.8209,first:true,time:735,lift:0.17},
 {id:'terraza-burger',name:'Terraza del aparcamiento',detail:'Mesas de madera entre las dos filas de plazas',point:[-839.55,-667.55],walk:[-825.81,-672.09],look:1.31551,first:true,time:844,lift:0.198},
 {id:'pergola-euro',name:'Pérgola de Merca Euro',detail:'El rótulo y la rampa del Pont de Ferro',point:[-853.4,-564.87],walk:[-841.41,-558.2],look:2.02037,first:true,time:701,lift:0.306},
 {id:'juegos-vilamar',name:'Columpios de Vilamar',detail:'La zona de juegos entre los pinos y las casas',point:[-299.42,-1354.93],walk:[-300.38,-1370.36],look:-0.19807,first:true,time:1018,lift:0.012},
 {id:'agua-bonterra',name:'La piscina de Bonterra',detail:'Desde las tumbonas hasta el restaurante',point:[-544.43,-996.26],walk:[-553.34,-1007.17],look:-0.70229,first:true,time:787,lift:-0.537},
 {id:'pasaje-bisbe',name:'El pasaje de los bajos',detail:'Salida a la galería desde las barandillas rojas',point:[-274.2,-1088.8],walk:[-276.9,-1068.75],look:0.17687,first:true,time:805,lift:0.069},
 ...commerce
]
const indexes=new Map(trips.map((t,i)=>[t.id,i]))
export const matchingTrips=tripSearch(trips)
// The first ten indices are keyboard shortcuts. A view can belong to two tours.
export const tripGroups={
 Todos:trips.map(t=>t.id),
 Centro:['centro','plaza','sant-tomas','avenida-castello','corts','teatre','bayer','la-pau','moll','ajuntament','santa-agueda','colegio','estacion','centro-noche'],
 Calles:streets.map(t=>t.id),
 ...Object.fromEntries(shopGroups.map(g=>[g,commerce.filter(t=>t.group===g).map(t=>t.id)])),
 Montaña:['montornes','parreta','refugi','desert','horquilla','cruce-bartolo','pista-bartolo','cruz','cima','bartolo','atardecer'],
 Costa:['mohino','heliopolis','aeroclub',
   'botavara','eivissa','mirador','bajada','barraques',
   'entrada-frares','mas-frares','tenis-frares','padel-frares','minigolf','futbol-frares',
   'carrerassa','guimera','sala-opera','gran-avinguda-217','terraza-barraques','jardin-bersoca',
   'balcones-bersoca','gran-avinguda-258','fuente-montreal','balcones-montreal','parking-consum','hotel-orange',
   'jardin-bonaire','hotel-bonaire',
   'galeria-124','zaguan-124','boca-pez','jardin-134','san-luis','eurosol','obras-eurosol',
   'eurosol-playa','la-punta','benisol','pasaje-benisol','portal-villalmar','terraza-villalmar','paso-villalmar',
   'ambassador','terraza-goldonera','palmeral','palmeral-4','porches-belumar','terraza-belumar','senia',
   'palmeral-montemar','portal-montemar','senia-sevilla','galeria-152','terrazas-152','bajada-paradis',
   'pasaje-152','balcon-sergio','palapas-158','paso-thelma','frente-158','teja-verde',
   'azulmar','cruz-azulmar','porton-florida','entrada-florida','arcos-ribalta','entrada-ribalta',
   'piscina-trinimar','trinimar','jardin-trinimar','tarde-trinimar','piscina-florida','parcelas-florida',
   'acampada-florida',
   'fondo','sigalero','ribalta','anden',
   'hawai','xert','biblioteca-porche','hamacas-hawai','rocas','vistamar',
   'poseidon','futbol-playa','helio-tarde',
   'torres-rocas','torres-vistamar','miradores-del-250','torres-del-258','estoril','comer-en-el-220','terraza-del-162',
   'parada','bassot','playa-bassot','tasio',
   'balaguer','parada-curva','marquesina','curva','senillar','playa-senillar','socorrismo','palmeras','ratlla','piruli','ferrandis',
   'pasarela-terrers','escuela-de-vela','la-corte','entrada-torreon','paso-torreon','acceso-torreon','fin-avenida',
   'farcha','barranc','parque-torreon','tarima','torreon','jardin-torreon',
   'villa-sofia-paseo','puerta-villa-sofia','villa-davalos','jardin-davalos','veladores-jimena','puerta-davalos','caseta-almadrava','biblioteca-mar','prensa-playa',
   'casetas-coloma','escalinata-voramar','acceso-voramar','porche-voramar','levante-voramar','via-verde','bajo-el-puente',
   'arco-azahar','azahar-terraza','piscina-azahar','parcelas-azahar','pedrera-al-mar','termalisme',
   'puertas-palasiet','club-patio','jardin-palasiet','terraza-natural',
   'paso-bisbe-serra','heladeria-paso','bicis-serra','fruta-princi','casa-arroz','toldo-meson',
   'altas-bierzo','portillo-pinarlandia','trattoria-serra','rampa-pinarlandia','churros-pinarlandia','balaustres-pinos',
   'escalones-vista','verja-selma','parque-vilamar','porche-paellas','parada-vilamar','farmacia-parque',
   'bonterra-rotonda','bonterra-verano','celosia-bonterra','mercadona-barcelona','porticos-lidl','terraza-burger',
   'pergola-euro','juegos-vilamar','agua-bonterra','pasaje-bisbe',

   'porches-del-paseo','calle-torre-sant-vicent','helados-al-sol','noche-garnatxa','jardin-farmacia','entrada-pardo',
   'entrada-consum','paseo-del-torreon','cena-del-torreon','sombrillas-torreon','tramontana-paseo','pasaje-india',
   'terraza-saona','noche-saona','habanero-playa','balcones-geminis','jaume-i-175','bajos-268',
   'patio-etrusquino','jardines-308','bajada-maui','mirador-senillar','marquesina-308','terraza-mares','atardecer-mares',
   'bernat-artola','villa-barco','canyis','villa-ana','almadrava','faroles','pilar-coloma','velas','villa-elisa','playa-voramar','voramar','amanecer','orilla'],
 Luz:['amanecer','orilla','atardecer','centro-noche'],
 Impactos:['impactos']
}
export function nextTripIndex(current,dir,group='Todos'){
 const ids=tripGroups[group],i=ids.indexOf(trips[current]?.id)
 const id=ids[i<0?(dir<0?ids.length-1:0):(i+dir+ids.length)%ids.length]
 return indexes.get(id)
}
const landmarks=trips.filter(t=>t.walk&&!t.street&&!t.shop&&t.id!=='playa-bassot')
const highViews=[visits[5][3],...['plaza','teatre','ajuntament','piruli','tarima'].map(id=>trips[indexes.get(id)].walk)]
export function walkingAim(p){
 let distance=9
 for(const [x,z] of highViews)distance=Math.min(distance,Math.hypot(x-p[0],z-p[1]))
 const t=Math.min(1,(9-distance)/5)
 return 2.53+1.39*t*t*(3-2*t)
}
export function walkingPlace(p,current){
 if(current?.visit!=null&&dist(p,visits[current.visit][3])<5.5)return current.name
 if(current?.shop&&Math.hypot(p[0]-current.walk[0],p[1]-current.walk[1])<7)return current.name
 if(current?.street&&Math.hypot(p[0]-current.walk[0],p[1]-current.walk[1])<8)return current.name
 let t,best=12
 for(const place of landmarks){
   const d=Math.hypot(p[0]-place.walk[0],p[1]-place.walk[1])
   if(d<best){best=d;t=place}
 }
 return t?.id==='amanecer'||t?.id==='orilla'?'Platja d’Heliòpolis':t?.name
}
export function jump(s,t){
 if(t.airport){
   s.free();s.time=t.time
   s.travel(s.airIndex??s.net.snap([909.1,4393.4],true,true))
   if(s.hasAirport)s.free(s.airIndex)
   return
 }
 if(t.visit!=null){s.visit(t.visit);return}
 const pt=t.point?s.net.snap(t.point,true,true):t.site
 s.free();s.time=t.time;s.travel(pt)
 if(t.walk){
   if(t.point&&s.safe(t.point,1.35))s.car=t.point.slice()
   s.foot=t.walk.slice();s.parkAngle=s.angle;s.angle=t.look??s.angle+Math.PI/2
   // The inland parking bays on a two-way road face the other direction.
   if(t.point&&!pt.e.r.one&&pt.d>3&&(t.point[0]-pt.p[0])*Math.cos(pt.yaw)+(t.point[1]-pt.p[1])*Math.sin(pt.yaw)<-3&&
     pt.e.r.name.includes('Ferrandis'))s.parkAngle+=Math.PI
   s.near=s.net.snap(s.foot)
 }
 if(t.id==='impactos')s.impactTrial()
}
// Aliases preserve bookmarks after merging duplicate directory listings.
const renamed=new Map([
 ['local-sara','local-portal-castello-62'],
 ['local-sedano','local-portal-castello-62'],
 ['local-bufambo','local-ay-carino'],
 ['local-fuit','local-fuit-lounge'],
 ['local-acapulpo','local-acapulco'],
 ['local-cafeteria-churreria','local-pizzeria-pinarlandia'],
 ['local-tasca-instinto','local-tobiko'],
 ['local-benicassim-home','local-portal-castello-62'],
 ['local-natural-petshop','local-flora-i-fauna'],
 ['local-la-dolcoreta','local-amori-e-sapori'],
 ['local-la-montgarri','local-la-piccolina']
])
export function tripIndex(search){
 const key=new URLSearchParams(search).get('vista')
 return indexes.get(renamed.get(key)||key)??-1
}
export function mapLink(params,s){
 const value=params.get('punto')||''
 if(/^-?\d{1,4}(?:\.\d{1,3})?,-?\d{1,4}(?:\.\d{1,3})?$/.test(value)){
   const goal=s.net.snap(value.split(',').map(Number),true,true)
   if(goal.d<=5)return {...goal,label:goal.e.r.name||'Punto del mapa'}
 }
 const id=params.get('destino')
 if(/^\d{1,2}$/.test(id)&&s.stops[id-1])return Number(id)-1
}
