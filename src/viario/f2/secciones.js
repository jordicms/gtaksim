import {abreBocas} from '../lote.js'
import {medidas} from './medidas.js'

// Heliòpolis centro y El Palmerar, X −1260 a 360 y Z 2700 a 3240. Lecturas
// sobre la ortofoto del PNOA (±0,5 m) y linderos del Catastro. Ver
// docs/fidelidad/viario/f2. Las cotas van en X o en Z según el lado largo de la
// calle dentro del ámbito: Apòstol Santiago, en X.
export const ribaltaSur=23970765,ribalta=24037641,ribaltaViva=378014997,apostol=24037703,fleming=24872963,pobla=24038106,
 xert=24038107,xertMar=586081223,delicias=24038240,benlliure=586081231,morella=24038351,ramon=24038317,ramonSur=24038318,
 forcall=24038350,servet=24884324,ibn=24884328,toll=24748424,mohinoMar=23970962,
 mohinoA=23936283,mohinoB=467797846,mohinoC=467797851,mohinoD=467797841,mohinoE=467797854,
 palmeral=37523637,poblaO=1553629406,benlliureO=1553629405,moro=24748293,nino=24748297,polpis=24038582,xivert=24038631,
 traiguera=24038555,castro=24038632,useres=24884298,andreus=24038526,
 mohinoF=24038765,florida=24038510,alcora=24038554,alcoraSur=340598775,poblaI=24038562,poblaP=55378190,vilanova=24038613,vilanovaP=586081238,
 viver=24038620,benlloch=24038580,xivertN=1231634864,cervol=55378193,palmeralN=511551900,cami=586081115,
 entraMohino=24038766,saleMohino=511552279,saleMar=24038764,entraMar=511552280,saleCami=24746933,entraCami=511552278,
 ferroSur=24037285,ferroNorte=1150499671,salines=24037286,elena=24037337,lledo=626991880,llucia=626991882,
 jaumeA=1017310416,jaumeB=1017310417,jaumeC=1017018944,jaumeD=37524039,jaumeE=1013125636,jaumeF=1013125637,jaumeG=1013125635,jaumeH=545878487,
 azuebar=24038579,vilafames=24884362,uixo=24884364,ports=24037456,portsNorte=55378196,mohinoG=1584703514,mohinoOeste=586081109,
 alOeste=410104632,delOeste=24037515,saleJaume=24844671,entraJaume=410057069,entraMohinoG=441635978,saleMohinoG=24037500,
 entraCastello=24037485,saleCastello=410084057

export const limites=[[-1130,-1104,2850,2950],[-1104,180,2700,2880],[-1104,360,2880,3060],[-720,360,3060,3240]]
export const enteras=new Set()
export const enF2=(x,z)=>limites.some(([a,b,c,d])=>x>=a&&x<b&&z>=c&&z<d)
// Fondo de saco: el eje acaba antes de la cochera.
export const ejes=new Map([[586081238,[[-614.4,2903.4],[-671.8,2885]]]])

const avenida=[10.6,2.05,2.05,'b1-eje',[5.5,5.5]]
const jaume=[9.6,2.6,1.6,'b1-eje',[5.4,5.5]]
export const calles=new Map([
 // Del mar hacia dentro.
 [ribaltaSur,[6.2,.9,1.05,'b1-eje']],[ribalta,[7.2,1.55,.85,'b1']],[ribaltaViva,[3,.4,.6,'b1-ras']],
 [apostol,[3.4,.9,.45,'b1']],[fleming,[6.4,[[-330,.85],[-250,1.1],[-185,1.2],[-150,1.45]],[[-330,1.9],[-280,1.5],[-220,1.05],[-180,.85]],'b1']],
 [pobla,[4,[[-215,.9],[-205,.5],[-194,.5],[-191,1.5],[-107,2.3],[-92,.75]],[[-183,.3],[-176,1.2],[-107,1.6],[-90,.42]],'b1']],
 [xert,[3.4,.32,.9,'b1']],[xertMar,[3.6,.55,.85,'b1']],
 [delicias,[6.6,[[3006,2],[3012,1.65]],.7,'b1']],[benlliure,[3.2,.95,0,'b1']],
 [morella,[3.4,.5,.6,'b1-ras']],[ramon,[3.4,1,.42,'b1']],
 [ramonSur,[3.8,1.5,[[3045,.42],[3048,3.1]],'b1']],[forcall,[3.4,.38,1,'b1']],
 [servet,[3.2,.5,.6,'b1-ras']],[ibn,[3.8,1,.8,'b1-ras']],[toll,[4.4,.15,.75,'b1']],
 [mohinoMar,[7,1.45,1.5,'b1',[3.7,3.9]]],
 [mohinoA,avenida],[mohinoB,avenida],[mohinoC,avenida],[mohinoD,avenida],[mohinoE,[9,[[-345,3.9],[-303,3.9],[-297,2.05]],2.05,'b1-eje',[5.5,5.5]]],
 // El Palmerar.
 [palmeral,[6.2,[[2880,1],[2937,1.2]],[[2770,1.8],[2778,5],[2876,5],[2890,1.9],[2925,1.9],[2937,2.1]],'b1',[3.8,6.1]]],
 [poblaO,[3.6,[[-303,.3],[-297,.6]],[[-350,1.1],[-256,.65]],'b1']],[benlliureO,[3.4,[[-310,1.4],[-235,.9]],.5,'b1']],
 [moro,[6.8,3.2,4.1,'b1']],[nino,[4.8,.95,2.6,'b1']],[polpis,[7.6,1.6,[[-500,1.6],[-420,1.9],[-361,2],[-330,2.4]],'b1',[4.7,4.1]]],
 [xivert,[8,0,3.2,'b1',[7.1,4.2]]],[traiguera,[7.4,[[-455,1.15],[-445,1.9]],[[-640,.9],[-628,2],[-556,2],[-545,1.1],[-455,1.1],[-445,2],[-360,2],[-350,2.6]],'b1',[4.5,4.2]]],[castro,[6.6,3.6,.6,'b1',[4.2,3.7]]],
 [useres,[4.6,.3,.5,'b1-ras']],[andreus,[4.4,.8,.75,'b1']],
 // Florida, l'Alcora, Viver y la Vilanova.
 [mohinoF,[8.8,3.4,1.95,'b1-eje',[3.6,5.5]]],[florida,[7.6,1.35,[[2795,2.4],[2812,1.1]],'b1',[4.1,4.2]]],
 [alcora,[9.2,1.4,1.5,'b1',[4.9,4.7]]],[alcoraSur,[4.4,.4,.5,'b1-ras']],[poblaI,[4.6,.7,.3,'b1',[2.6,2.7]]],
 [poblaP,[4.4,.3,.25,'b1-ras',[2.6,2.1]]],[vilanova,[4.6,.6,.35,'b1',[2.5,2.9]]],[vilanovaP,[4.6,.3,.3,'b1-ras',[2.6,2.4]]],
 [viver,[4.6,.25,.6,'b1',[2.4,3.3]]],[benlloch,[5,.7,.2,'b1',[3.1,2.6]]],[xivertN,[7.6,2.4,2,'b1',[4.5,3.4]]],
 [cervol,[5,.45,.3,'b1',[2.7,3.1]]],[palmeralN,[8,1.7,4,'b1',[4,5.4]]],[cami,[7,3,0,'b1-eje',[3.9,3.4]]],
 // Ramales de la glorieta de Mohíno: la isleta queda a la izquierda.
 [entraMohino,[3.9,0,2.4,'b1']],[saleMohino,[3.9,0,3.6,'b1']],[saleMar,[3.9,0,3.4,'b1']],[entraMar,[3.9,0,2.6,'b1']],
 [saleCami,[3.9,0,2.4,'b1']],[entraCami,[3.9,0,3.2,'b1']],
 // La Gran Avinguda, el Ferrocarril y las calles entre las dos.
 [jaumeA,jaume],[jaumeB,jaume],[jaumeC,jaume],[jaumeD,jaume],[jaumeE,jaume],[jaumeF,jaume],[jaumeG,jaume],[jaumeH,jaume],
 [ferroSur,[6.8,2.9,0,'b1-eje',[3.6,3.4]]],[ferroNorte,[6.8,5.6,0,'b1-eje',[5.4,3.4]]],[salines,[7.7,3,[[-881,3.3],[-870,4.7]],'b1',[4,4.5]]],
 [elena,[4.6,.7,.3,'b1',[2.7,2.8]]],[lledo,[4.6,.6,.3,'b1',[2.4,3.1]]],[llucia,[4.6,.6,.3,'b1',[2.7,2.7]]],
 [azuebar,[4.4,.3,.3,'b1-ras',[2.4,2.2]]],[vilafames,[5,.4,.4,'b1-ras']],[uixo,[4.4,.2,.3,'b1-ras']],
 [ports,[3.4,1,.2,'b1-ras']],[portsNorte,[3.4,1,.2,'b1-ras']],
 [mohinoG,[8.8,3.4,1.95,'b1-eje',[3.6,5.5]]],[mohinoOeste,[7.2,0,3,'b1-eje',[3.6,3.7]]],
 // Ramales de la segunda glorieta de Mohíno.
 [alOeste,[5,0,2.6,'b1',[2.5,2.6]]],[delOeste,[5.2,0,0,'b1',[2.6,2.8]]],[saleJaume,[3.9,0,2.2,'b1']],[entraJaume,[3.9,0,2.4,'b1']],
 [entraMohinoG,[3.9,0,2,'b1']],[saleMohinoG,[3.9,0,2.4,'b1']],[entraCastello,[4,0,0,'b1']],[saleCastello,[4,0,1.8,'b1']]
])
export const ramales=[entraMohino,saleMohino,saleMar,entraMar,saleCami,entraCami,
 alOeste,delOeste,saleJaume,entraJaume,entraMohinoG,saleMohinoG,entraCastello,saleCastello]
export const glorietas=[{c:[-396,3152.3],isla:13,gorjal:13,fuera:19.3,bordillo:'bicolor',orla:1.4,orlaColor:'#b0705c',relleno:'#c2b5a4',loma:.35,
 plantas:[['palmera',-407.5,3151,5.6,0],['palmera',-405,3144.6,4.6,1],['palmera',-406,3158.6,4.8,2],['olivo',-391,3146,3,0],['olivo',-390.4,3151.4,2.8,1]]},
 {c:[-886.3,3007.7],isla:14,gorjal:14,fuera:20.2,bordillo:'bicolor',relleno:'#6f8f4a',loma:.6,
 plantas:[['olivo',-888.4,3007.6,2.6,0],['olivo',-885,3008.6,2.4,1],['mata',-880,3003.5,.9,0],['mata',-892.5,3002.6,.9,1],['mata',-880.5,3012.8,.9,2],['mata',-892,3013,.9,3]]}]
// Isletas de entrada, con hierba artificial y borde blanco.
export const isletas=[[[-414.7,3128.6],[-406.9,3134.1],[-415.3,3143.3]],[[-375.8,3142.6],[-362.2,3145.2],[-374.4,3150]],
 [[-390,3173],[-382,3168.9],[-382,3178.9]]].map(p=>({p,alto:0,relleno:'#7f9d86'})).concat([
 [[-911.4,2983.6],[-900.7,2990.7],[-904.3,2997.1]],[[-877.4,2962],[-879.6,2986.4],[-885.6,2986.6]],[[-863.6,3001.4],[-845,3002.6],[-863.6,3006.7]],
 [[-897.1,3029.3],[-888.6,3029.3],[-903.6,3057.5],[-906.6,3057.5]]].map(p=>({p,alto:0,relleno:'#b48a7c'})))
// Asfalto entre los dos ramales de cada entrada, por debajo de la isleta.
export const cunas=[[[-428,3124.5],[-419.5,3128],[-403,3135],[-413.5,3147],[-420,3133]],[[-359,3145.6],[-381,3142],[-379,3149],[-378.6,3154.5]],
 [[-382.3,3183.5],[-389.5,3176.5],[-397,3170.5],[-388,3168.5],[-382,3165]],
 [[-912,2982.5],[-896.5,2991.5],[-903.5,3001]],[[-874,2953],[-878.3,2989],[-889,2988.5],[-878,2965]],[[-842,3003],[-869,2997.6],[-867.5,3009.5]],
 [[-884,3027],[-899.5,3021.5],[-909.5,3056],[-901.5,3059]]]
const m=medidas(calles),{fila}=m
export const {perfiles,ensanches,aceras,bordillo,paso,fondo}=m
export const guiadas=new Set(perfiles.keys())
export const acceso=new Set([ribaltaViva,servet,ibn,morella,useres,alcoraSur,poblaP,vilanovaP,azuebar,vilafames,uixo,ports,portsNorte])
export const sustituidas=new Set()

export const pasos=[[ribaltaSur,2839],[ribalta,2854.4],[ribalta,3001.5],[ribalta,3209],[fleming,63],[fleming,-81.5],
 [xertMar,236],[delicias,2968.5],[apostol,38.5],[apostol,96.6],[mohinoMar,313.8],
 [palmeral,2765.4],[palmeral,2785],[palmeral,2873.1],[palmeral,2920.4],[palmeral,3023.4],[fleming,-328.5],
 [polpis,-305.4],[xivert,2770.6],[traiguera,-336.8],[castro,-346],[moro,3200.7],[nino,3177.2],
 [mohinoE,-197.4],[mohinoE,-305.8],
 [mohinoF,-634.5],[florida,3058.6],[cervol,-377.7],[cervol,-501.2],[viver,-612.4],[traiguera,-381.6],[traiguera,-437.7],[xivertN,2878.1],
 [alcora,2742.3],[alcora,2828.3],[polpis,-399.7],[polpis,-424.7],[polpis,-509.5],[entraMohino,3132.2],[cami,3189.5],
 [jaumeA,2728.8],[jaumeC,2864.4],[salines,-817.6],[mohinoG,-832],[saleJaume,2954.7,2.8,4.2,entraJaume],[alOeste,-911.3],[delOeste,-914.1],
 [saleCastello,3034.4],[entraCastello,3037.8],[mohinoOeste,-1082],[traiguera,-802.5]]
export const aparcamiento=[
 fila(ribaltaSur,-1,2708,2729),fila(ribaltaSur,-1,2735,2752),fila(ribaltaSur,-1,2757,2769),fila(ribaltaSur,-1,2776,2798),
 fila(ribaltaSur,-1,2803,2810),fila(ribaltaSur,-1,2823.5,2830),
 fila(ribalta,-1,3099,3085),fila(ribalta,-1,3042,3024),fila(ribalta,-1,2993,2983),fila(ribalta,-1,2977,2954),fila(ribalta,-1,2949,2922),
 fila(ribalta,-1,2919,2905),fila(ribalta,-1,2898,2886),fila(ribalta,-1,2873,2867),
 fila(ribalta,1,3194,3176),fila(ribalta,1,3150,3130),fila(ribalta,1,3107,3095),fila(ribalta,1,3079,3066),fila(ribalta,1,3047,3027),
 fila(ribalta,1,2999,2978),fila(ribalta,1,2971,2965),fila(ribalta,1,2953,2934),fila(ribalta,1,2928,2922),fila(ribalta,1,2906,2900),
 fila(ribalta,1,2893,2877),fila(ribalta,1,2867,2861),
 fila(apostol,1,-153.4,-57.6),fila(apostol,1,-32.9,0.6),fila(apostol,1,8.2,22.8),fila(apostol,1,27.7,31.9),fila(apostol,1,49.2,61.7),
 fila(apostol,1,68.2,78.3),fila(apostol,1,84,91.6),fila(apostol,1,108.1,119.4),fila(apostol,1,124.4,143.3),fila(apostol,1,146.4,150.2),
 fila(apostol,1,159,170.3),fila(apostol,1,181,184.8),fila(apostol,1,191.7,212.5),fila(apostol,1,227,234.8),fila(apostol,1,237.2,244),
 fila(fleming,1,160,140),fila(fleming,1,129,108),fila(fleming,1,94,74),fila(fleming,1,26,14),fila(fleming,1,-21,-35),
 fila(fleming,1,-40,-56),fila(fleming,1,-88,-108),fila(fleming,1,-128,-136),fila(fleming,1,-163,-171),
 fila(fleming,-1,150,127),fila(fleming,-1,116,108),fila(fleming,-1,84,72),fila(fleming,-1,48,30),fila(fleming,-1,26,20),
 fila(fleming,-1,12,5),fila(fleming,-1,-3,-11),fila(fleming,-1,-34,-56),fila(fleming,-1,-108,-117),fila(fleming,-1,-150,-157),
 fila(pobla,-1,-153,-136),fila(pobla,-1,-127,-116),fila(pobla,1,-45,-33),fila(pobla,1,-20,-13),fila(pobla,1,-4,19),fila(pobla,1,30,44),
 fila(xert,-1,170,150),fila(xert,-1,136,114),fila(xert,-1,96,83),fila(xert,-1,56,48),
 fila(xertMar,-1,232,217),fila(xertMar,-1,210,178),
 fila(delicias,-1,3083,3068),fila(delicias,-1,3055,3043),fila(delicias,-1,3037,3030),fila(delicias,-1,3022,3016),
 fila(delicias,-1,3004,2997),fila(delicias,-1,2994,2972),
 fila(delicias,1,3097,3076),fila(delicias,1,3064,3058),fila(delicias,1,3051,3040),fila(delicias,1,3028,3021),
 fila(delicias,1,3006,2988),fila(delicias,1,2987,2972),
 fila(benlliure,1,-71,-98.5,{ancho:4.7,tipo:'across',borde:6.5}),fila(benlliure,1,-102.9,-110),fila(benlliure,1,-117,-129,{borde:2.4}),fila(benlliure,1,-157,-163,{borde:2.5}),
 fila(morella,-1,2867,2861,{borde:3.1}),fila(morella,-1,2839,2827,{borde:3.1}),
 fila(ramon,-1,3188,3181),fila(ramon,-1,3160,3148),fila(ramon,-1,3144,3137),fila(ramon,-1,3126,3119),
 fila(ramonSur,1,3082,3068),fila(ramonSur,1,3061,3054),
 fila(ibn,-1,-28,-42,{borde:2.3}),fila(ibn,-1,-51,-65,{borde:2.5}),fila(ibn,-1,-88,-95,{borde:2.9}),
 fila(toll,-1,-125,-138),fila(mohinoMar,-1,299,288,{borde:3.3}),
 fila(mohinoA,-1,-43,-57),fila(mohinoA,1,-60,-81),fila(mohinoE,1,-156,-176),
 fila(mohinoE,1,-230,-245),fila(mohinoE,1,-250,-256),fila(mohinoE,1,-287,-295),fila(mohinoE,1,-318,-336),
 fila(fleming,-1,-182,-188),fila(fleming,-1,-196,-202),fila(fleming,-1,-211,-218),fila(fleming,-1,-236,-246),fila(fleming,-1,-250,-260),
 fila(fleming,-1,-299,-306),fila(fleming,-1,-313,-319),fila(fleming,1,-190,-196),fila(fleming,1,-208,-221),fila(fleming,1,-277,-290),
 fila(palmeral,-1,2703,2723),fila(palmeral,-1,2738,2746),fila(palmeral,-1,2817,2826),fila(palmeral,-1,2847,2853),
 fila(palmeral,1,2706,2720),fila(palmeral,1,2742,2758),fila(palmeral,1,2844,2856),fila(palmeral,1,2954,2982),fila(palmeral,1,2994,3017),
 fila(pobla,1,-248,-236),fila(pobla,1,-218,-207),fila(poblaO,-1,-349,-333),fila(poblaO,-1,-309,-303),fila(poblaO,-1,-294,-284),fila(poblaO,-1,-272,-266),
 fila(benlliureO,-1,-243,-260),fila(benlliureO,-1,-263,-279),fila(benlliureO,-1,-291,-297),fila(benlliureO,-1,-305,-311),
 fila(apostol,1,-242.5,-222.5),
 fila(moro,-1,3207,3239),fila(moro,1,3205,3222),fila(moro,1,3230,3236),fila(nino,1,3186,3204),fila(nino,1,3208,3236),
 fila(polpis,-1,-336,-326),fila(polpis,-1,-323,-310),fila(polpis,1,-321,-311),
 fila(xivert,-1,2774,2797,{ancho:4.7,tipo:'across',borde:7}),fila(xivert,-1,2801,2836,{ancho:4.7,tipo:'across',borde:7}),
 fila(xivert,1,2792,2815),fila(xivert,1,2822,2829),fila(castro,-1,-349,-359),
 fila(useres,1,-323,-329,{borde:3.1}),fila(useres,1,-341,-347,{borde:3.1}),
 fila(mohinoF,1,-430,-441),fila(mohinoF,1,-451,-456),fila(mohinoF,1,-464,-480),fila(mohinoF,1,-486,-491),fila(mohinoF,1,-517,-523),
 fila(mohinoF,1,-528,-546),fila(mohinoF,1,-556,-575),fila(mohinoF,1,-596,-601),fila(mohinoF,1,-641,-647),fila(mohinoF,1,-653,-659),fila(mohinoF,1,-699,-705),
 fila(poblaI,1,-700.4,-695),fila(poblaI,1,-675,-669),fila(poblaI,1,-659,-653),fila(poblaI,1,-643,-638),fila(poblaI,1,-577,-571),
 fila(poblaI,1,-557,-543),fila(poblaI,1,-540,-534),fila(poblaI,1,-506,-490),fila(poblaI,1,-486,-480),fila(poblaI,1,-432,-416),fila(poblaI,1,-412,-406),
 fila(poblaI,1,-398,-388),fila(poblaI,1,-378,-373),
 fila(traiguera,-1,-411,-430),fila(traiguera,-1,-449,-454),fila(traiguera,-1,-459,-465),fila(traiguera,-1,-475,-481),fila(traiguera,-1,-498,-508),
 fila(traiguera,-1,-517,-523),fila(traiguera,-1,-527,-533),fila(traiguera,-1,-555,-560),fila(traiguera,-1,-697,-711),fila(traiguera,1,-403,-409),
 fila(florida,-1,2995,2979),fila(florida,-1,2965,2959),fila(florida,-1,2939,2927),fila(florida,-1,2899,2893),fila(florida,-1,2884,2878),
 fila(florida,-1,2864,2853),fila(florida,-1,2779,2771),fila(florida,1,3017,3006),
 fila(alcora,-1,2797,2791),fila(alcora,1,2824,2811),fila(alcora,1,2797,2790),fila(alcora,1,2786,2780),
 fila(polpis,-1,-499,-492),fila(polpis,-1,-467,-461),fila(polpis,-1,-447,-441),fila(polpis,-1,-433,-427),fila(polpis,-1,-378,-372),
 fila(polpis,1,-487,-481),fila(polpis,1,-468,-462),
 fila(viver,1,-550,-556),fila(viver,1,-580,-600),fila(benlloch,1,2737.5,2724),fila(benlloch,1,2708,2701.5),
 fila(vilanova,1,2872,2878),fila(vilanova,1,2897,2903),fila(cervol,1,-380,-403),fila(cervol,1,-417,-423),fila(cervol,1,-433,-456),fila(cervol,1,-460,-476),
 fila(palmeral,1,3037,3043),fila(palmeral,1,3057,3068),fila(palmeralN,1,3096,3102),
 fila(ferroNorte,-1,2925,2931),fila(ferroNorte,-1,2943,2948),fila(salines,1,-839,-823.5),fila(salines,-1,-846,-839),fila(salines,-1,-829.5,-823.5),
 fila(elena,1,-987,-981),fila(elena,1,-909,-903),
 fila(lledo,1,-980,-988),fila(lledo,1,-997,-1003),fila(lledo,1,-1008,-1019),fila(lledo,1,-1029,-1034.5),fila(lledo,1,-1059,-1072),
 fila(llucia,1,-1029,-1023),fila(llucia,1,-1010,-1004),fila(llucia,1,-1000,-985),fila(llucia,1,-978,-955),fila(llucia,1,-903,-897),
 fila(llucia,1,-883,-877),fila(llucia,1,-864,-858),
 fila(poblaI,1,-829,-797),fila(poblaI,1,-792,-771),fila(poblaI,1,-739,-728),fila(traiguera,1,-757,-769),
 fila(benlloch,1,2867,2861),fila(benlloch,1,2792,2786),fila(jaumeA,-1,2753,2744),fila(jaumeB,-1,2810,2804),fila(jaumeC,1,2859,2852.5),
 fila(mohinoG,1,-770,-776),fila(mohinoG,1,-788,-794)
]
const abre=abreBocas(perfiles,enF2)
// En los cruces oblicuos la acera entra en la otra calzada antes de la boca
// recta. Se abre también cada tramo cuyo fondo pisa la calle vecina.
export function bocas(runs,map,borde,trasdos){
 abre(runs,map,borde,trasdos)
 const vias=[...runs.values()].filter(r=>perfiles.has(r.id)),nuevas=[]
 const caja=r=>[0,1].flatMap(j=>[Math.min(...r.p.map(q=>q[j]))-12,Math.max(...r.p.map(q=>q[j]))+12])
 const cajas=new Map(vias.map(r=>[r,caja(r)]))
 for(const r of vias)for(const q of vias){
   if(q===r)continue
   const [a,b,c,d]=cajas.get(q),[e,f,g,h]=cajas.get(r)
   // Las cajas llevan 12 m de más: si ni así se tocan, no hay nada que mirar.
   if(e>b||f<a||g>d||h<c)continue
   for(const k of [-1,1]){
     let tramo
     for(let s=.25;s<r.length;s+=.5){
       const [x,z]=r.at(s)
       if(x<a||x>b||z<c||z>d)continue
       const lo=borde(r,s,k),hi=calles.get(r.id)[k<0?1:2]===0?0:fondo(r,s,k)
       const pisa=hi>lo&&[0,.25,.5,.75,1].map(t=>lo+(hi-lo)*t).some(e=>{
         const h=q.project(...r.at(s,k*e))
         return h.s>.05&&h.s<q.length-.05&&h.d<borde(q,h.s,h.offset<0?-1:1)+.2
       })
       if(!pisa)continue
       if(tramo&&s-tramo.hi<.8)tramo.hi=s+.5
       else nuevas.push([r,tramo={k,lo:s-.5,hi:s+.5}])
     }
   }
 }
 for(const [r,o]of nuevas)r.openings.push(o)
}
