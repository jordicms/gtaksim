import {abreBocas} from '../lote.js'
import {medidas,salientes,fijos} from './medidas.js'

// Heliòpolis norte, X −1196 a 60 y Z 1980 a 2700. Lecturas sobre la ortofoto del
// PNOA (±0,5 m) y linderos del Catastro. Ver docs/fidelidad/viario/f1. Las cotas
// van en X o en Z según el lado largo de la calle dentro del ámbito: Sigalero, en X.
export const ribaltaSur=23970765,palmeral=37523637,ferrandisFondo=24884301,
 sigaleroMar=586081247,sigalero=24036841,sigaleroAlto=586081248,sigaleroCarriles=498388557,sigaleroOeste=24036842,sigaleroCigaler=224867484,
 fondo=24037580,senia=24036777,seniaOeste=24036778,columbretes=24036630,
 florida=24038510,floridaNorte=1510730112,andreus=24038526,enric=24038581,viver=24038620,vilanova=24038613,benlloch=24038580,
 alcora=250576288,alcoraSur=340598775,useres=24884298,polpis=24038582,
 culla=24038552,cabanes=24038525,borriol=24038512,vinaros=24038553,vinarosMar=61677085,
 agustina=24037215,bailen=24037214,xivert=24037059,vicent=24037083,vicentSur=250576291,pou=24037015,quevedo=24037136,espada=24037137,
 mechain=24037284,salines=24037286,elena=24037337,albors=24038393,alborsNorte=586081252,almenara=24038482,ain=24884269,serveiJaume=24037148,
 torreblanca=24884255,moncofa=24038457,cigaler=24057759,
 artana=24038511,argelita=24038649,almedijar=24038673,llosa=24038438,moncofaFondo=24884266,xilxes=24884267,almassora=24038464,almassoraFondo=24038465,
 sequiol=24038458,sequiolFondo=24038459,andreusFondo=24884287,palleter=24037180,cameta=586081302,cametaB=586081303,cametaC=586081305,
 fondoA=24884280,fondoB=24884279,fondoC=378019001,sigaleroA=24884284,sigaleroB=24884289,serveiSigalero=586081249,serveiSenia=586081250,serveiPalleter=1017310419,
 ferro=24036748,ferroAncho=143912759,ferroMedio=1150499668,ferroGlorieta=1102516741,ferroSale=1150499670,ferroSur=24037285,
 jaumeA=467797009,jaumeB=467797005,jaumeC=467797006,jaumeD=1017310418,jaumeE=1584703516,jaumeF=467797004,jaumeG=467797003,jaumeH=1584703515,
 jaumeI=467797002,jaumeJ=467797000,jaumeK=1017310416,
 entraSur=1147380526,saleSur=1147380524,cunaSur=1147380525,saleSurB=1147380527,entraNorte=1147380528,saleNorte=1147380529

export const limites=[[-1196,60,1980,2700]]
export const enteras=new Set()
export const enF1=(x,z)=>limites.some(([a,b,c,d])=>x>=a&&x<b&&z>=c&&z<d)
// Sequiol se aparta un metro de la casa que asoma en la esquina.
export const ejes=new Map([[sequiol,[[-393.8,2091.8],[-371.5,2098],[-357.4,2102.4],[-350.2,2106.1],[-359.4,2139.8],[-370.1,2175.2]]]])

const jaume=w=>[w,2.4,1.7,'b1-eje',[5.5,5.6]]
export const calles=new Map([
 // Del paseo hacia dentro.
 [ribaltaSur,[6.2,.9,1.05,'b1-eje']],[ferrandisFondo,[2.8,0,0,'b1-ras']],
 [palmeral,[6.2,[[2090,1.6],[2140,.7],[2690,.9]],[[2140,1.5],[2690,1.7]],'b1',[4.2,4.2]]],
 [sigaleroMar,[7.4,1.2,1.2,'b1',[4.1,4.1]]],[sigalero,[7.8,1.05,1,'b1',[4,4.7]]],[sigaleroAlto,[6.2,.9,1.9,'b1',[4,3.2]]],
 [sigaleroCarriles,[6.2,2,2,'b1',[3.7,3]]],[sigaleroOeste,[8.2,[[-880,2],[-740,1.75]],1.1,'b1',[4.7,4.9]]],[sigaleroCigaler,[5,0,1.6,'b1',[2.5,3.6]]],
 [fondo,[4.6,[[-200,.55],[-190,1],[-150,1.3],[-130,1.7],[-95,1.8]],[[-200,.45],[-190,.6]],'b1',[3.4,3]]],
 [senia,[7.4,1,1.1,'b1',[4.2,4.1]]],[seniaOeste,[7,[[-860,2.5],[-700,2.2],[-640,1.9]],[[-860,1.2],[-740,1.4],[-690,2.1]],'b1',[3.2,4.7]]],
 [columbretes,[3.6,.4,[[-445,.4],[-443,0],[-412,0],[-410,.4]],'b1',[2.2,4.7]]],
 [florida,[7.6,1,[[2628,.6],[2632,2.4]],'b1',[3.8,4]]],[floridaNorte,[6,1.45,.6,'b1',[4.1,4]]],
 [andreus,[4.4,.75,.4,'b1',[2.6,2.4]]],[enric,[7.8,1.05,2.2,'b1',[4.5,3.8]]],
 [viver,[4.6,[[-778,2.4],[-742,2.4],[-732,.6]],.75,'b1',[2.6,3.1]]],[vilanova,[4.6,.6,.35,'b1',[2.5,2.9]]],[benlloch,[5,.8,.3,'b1',[2.7,2.4]]],
 [alcora,[4.4,.65,.45,'b1',[2.6,2.5]]],[alcoraSur,[4.4,.4,.5,'b1-ras']],[useres,[4.6,.3,.5,'b1-ras']],[polpis,[7.6,1.6,1.8,'b1',[4.7,4.1]]],
 [culla,[4.6,.6,.45,'b1',[2.7,2.6]]],[cabanes,[4.8,.45,.5,'b1',[3,2.7]]],[borriol,[4.6,.5,.5,'b1',[2.8,2.6]]],
 [vinaros,[4.6,.5,.6,'b1',[2.6,2.8]]],[vinarosMar,[4.8,.55,.4,'b1',[3,2.6]]],
 [agustina,[6,.85,.45,'b1',[3.6,3.1]]],[bailen,[6,.85,.8,'b1',[3.6,3.6]]],
 [xivert,[4.8,1.3,.75,'b1',[2.6,3.1]]],[vicent,[4.8,1.2,.8,'b1',[2.8,3.3]]],
 [vicentSur,[5,.85,[[2350,1.6],[2380,1]],'b1',[3.3,2.6]]],[pou,[5,.8,[[2184,.95],[2190,1.6]],'b1',[3.4,3]]],
 [quevedo,[5.4,.65,1.3,'b1',[3,3.1]]],[espada,[5.8,1.15,.7,'b1',[3.2,3.1]]],
 [mechain,[4.6,.95,.6,'b1',[3.4,2.5]]],[salines,[7.7,2.9,2.8,'b1',[4,4]]],[elena,[4.6,.7,.3,'b1',[2.7,2.8]]],
 [albors,[4.4,.45,.55,'b1',[2.3,2.8]]],[alborsNorte,[8,2.4,1,'b1',[4.8,4.1]]],[almenara,[4.6,.8,.15,'b1',[2.5,3.1]]],
 [ain,[4,.3,.3,'b1-ras',[2.6,2.4]]],[serveiJaume,[6,.6,.5,'b1',[3.7,3.1]]],[torreblanca,[3.4,1.7,.3,'b1',[2.9,1.8]]],
 [cigaler,[5.4,0,0,'b1',[2.7,3.1]]],
 // Fondos de saco y calles compartidas, sin bordillo.
 ...[artana,argelita,almedijar,serveiSigalero,serveiSenia,cameta,cametaB,cametaC,fondoA,fondoB,almassora,andreusFondo].map(id=>[id,[3.6,.4,.4,'b1-ras']]),
 ...[llosa,moncofaFondo,xilxes,almassoraFondo,sequiol,sequiolFondo,palleter,fondoC,sigaleroA,sigaleroB,moncofa,serveiPalleter].map(id=>[id,[2.8,.3,.3,'b1-ras']]),
 // El Ferrocarril: al oeste solo hay carril bici y tierra.
 [ferro,[5.4,0,1,'b1',[2.7,2.7]]],[ferroAncho,[10.6,1.9,0,'b1-eje',[5.4,5.3]]],[ferroMedio,[7.2,2.2,0,'b1-eje',[3.7,3.6]]],[ferroGlorieta,[7,2.4,0,'b1-eje',[3.7,3.5]]],
 [ferroSale,[6.8,2.9,0,'b1-eje',[3.6,3.4]]],[ferroSur,[6.8,2.9,0,'b1-eje',[3.6,3.4]]],
 // Ramales de la glorieta pequeña. La isleta queda a la izquierda.
 [entraSur,[3.9,0,1.8,'b1']],[saleSurB,[3.9,0,1.8,'b1']],[saleSur,[4,0,2.2,'b1']],[cunaSur,[6.8,1.6,1.6,'b1']],[entraNorte,[3.9,0,1.8,'b1']],[saleNorte,[3.9,0,2,'b1']],
 // La Gran Avinguda.
 [jaumeA,jaume(10.8)],...[jaumeD,jaumeF,jaumeG].map(id=>[id,jaume(9)]),...[jaumeB,jaumeC,jaumeE,jaumeH,jaumeI,jaumeJ].map(id=>[id,jaume(9.6)]),[jaumeK,[9.6,2.6,1.7,'b1-eje',[5.5,5.6]]]
])
export const ramales=[entraSur,saleSurB,saleSur,cunaSur,entraNorte,saleNorte]
export const jaumes=[jaumeA,jaumeB,jaumeC,jaumeD,jaumeE,jaumeF,jaumeG,jaumeH,jaumeI,jaumeJ,jaumeK]
export const glorietas=[{c:[-1038.6,2657.2],isla:6.8,gorjal:6.8,fuera:12.2,bordillo:'bicolor',orla:1.4,orlaColor:'#d9d8d0',relleno:'#5f8a4c',loma:.3,
 plantas:[['mata',-1040.6,2658.6,.8,0],['mata',-1037.8,2658.2,.8,1],['mata',-1039.4,2655.4,.8,2]]}]
// Isletas pintadas de verde con el borde blanco a trazos.
export const isletas=[[[-1036.3,2669.6],[-1036.6,2672.5],[-1040.2,2677.6],[-1045.5,2680.8],[-1044.6,2676.8],[-1040.6,2671.9]]].map(p=>({p,alto:0,relleno:'#8fae97'}))
// Asfalto entre los dos ramales de la entrada sur, por debajo de la isleta.
export const cunas=[[[-1034.5,2667],[-1035.5,2674],[-1041,2681],[-1050,2684],[-1047.5,2674],[-1045,2667]]]
salientes.push([moncofa,1,1999,2050,1.5],[jaumeD,1,2286,2306,5.7],[jaumeD,1,2309,2316,5.4],[jaumeF,1,2508,2541,5.6],[jaumeG,1,2561,2593,6.15],[salines,-1,-917,-847,6.1],
 [andreus,-1,-749,-744,2.65],[senia,1,-534,-514,4.72],[bailen,-1,-827,-817,3.32],[palmeral,1,2076,2081,4.05],[palmeral,-1,2366,2375,3.88],[palmeral,-1,2436,2443,4.08],[palmeral,-1,2688,2697,4.02],[bailen,-1,-838,-830,3.7],[sigaleroMar,-1,-104,-99,4.2],[floridaNorte,1,2382,2386,3.05],[columbretes,-1,-262,-256,1.4],[sigaleroCigaler,1,-937,-932,4.42])
// En el límite, la misma sección que los lotes vecinos, E4 y F2: Z, X, bordillo y
// trasdós de la izquierda y de la derecha.
fijos.push([alcoraSur,2700,-402,2.2,3.152,2.2,2.651],[columbretes,1980,-452.4,1.8,2.8,4.7,5.4],[ferro,1980,-864.5,3.6,0,2.7,0],[xivert,1980,-698.4,2.4,3.5,3,3.8],[vicent,1980,-787.6,2.4,3.3,3.1,4.2],
 [almenara,1980,-487.8,2.3,3,2.3,3.1],[torreblanca,1980,-267.3,2.8,4.5,1.7,2],[jaumeA,1980,-567.8,5.4,7,5.4,7],[jaumeK,2700,-800.9,4.8,7.4,5.5,7.09],
 [ribaltaSur,2700,-14.6,5.23,6.115,3.1,3.65],[ferroSur,2700,-1058.5,3.5,6.4,3.4,0],[salines,2700,-847.4,3.89,6.89,3.85,8.55],[elena,2700,-1053.7,2.3,2.75,2.8,3.1],
 [florida,2700,-516.8,3.85,5.2,4.2,6.6],[andreus,2700,-282.0,2.2,3.176,2.59,3.026],[benlloch,2700,-700.1,2.64,3.34,2.5,2.692],[polpis,2700,-495.0,4.7,6.3,3.8,5.419],
 [vilanova,2700,-610.8,2.3,2.659,2.9,3.25],[viver,2700,-641.7,2.4,2.65,3.15,3.75],[palmeral,2700,-271.4,3.1,4.05,4.67,6.47])
const m=medidas(calles),{fila}=m
export const {perfiles,aceras,bordillo,paso,fondo:trasdos}=m
export const ensanches=[...m.ensanches,[ferro,-1,1970,2385,.9]]
export const guiadas=new Set(perfiles.keys())
export const estrechas=[moncofa,artana,argelita,almedijar,serveiSigalero,serveiSenia,cameta,cametaB,cametaC,fondoA,fondoB,fondoC,almassora,almassoraFondo,serveiPalleter,
 andreusFondo,llosa,moncofaFondo,xilxes,sequiol,sequiolFondo,palleter,sigaleroA,sigaleroB,ferrandisFondo,ain,useres,alcoraSur]
export const acceso=new Set(estrechas)
export const sustituidas=new Set()

export const pasos=[
 [palmeral,2081.5],[palmeral,2208],[palmeral,2230],[palmeral,2371],[palmeral,2388],[palmeral,2543],[palmeral,2566.5],
 [sigaleroMar,-35.4],[sigaleroMar,-222.7],[sigalero,-237.6],[senia,-210],[senia,-192.3],
 [jaumeB,2101.5],[jaumeC,2116.6],[jaumeD,2298.6],[jaumeF,2442],[jaumeG,2586.8],
 [enric,-760],[enric,-522.5],[polpis,-508.6],[vilanova,2671],[mechain,-794.4],[mechain,-1013.4],[salines,-910],[ferroAncho,2553],[cigaler,-991.5]]
const filas=(id,k,tramos,o)=>tramos.map(([a,b])=>fila(id,k,a,b,o))
export const aparcamiento=[
 ...filas(palmeral,-1,[[2139,2145],[2151,2165],[2190,2204.5],[2235,2253],[2263,2284],[2316,2320],[2328,2333],[2346,2354],[2398,2402],[2453,2476],[2489,2502],[2507,2523],
  [2575,2580],[2587,2597],[2602,2606],[2620,2636],[2640,2645],[2656,2662],[2669,2673],[2684,2697]]),
 ...filas(palmeral,1,[[2134,2151],[2159,2167],[2182,2186],[2195,2204],[2237,2254],[2267,2271],[2286,2301],[2311,2339],[2403,2408],[2414,2418],[2422,2427],[2437,2442],
  [2484,2489],[2497,2507],[2528,2533],[2577,2581],[2593,2598],[2612,2622],[2630,2654],[2669,2677],[2683,2687],[2692,2697]]),
 ...filas(sigaleroMar,-1,[[-41,-64],[-67.5,-87],[-95,-110],[-115,-134],[-143,-147],[-157,-166],[-173.5,-177.5],[-195,-208]]),
 ...filas(sigaleroMar,1,[[-41,-54],[-64,-90],[-112,-118],[-121,-130],[-165,-180],[-196,-200],[-213,-217.5]]),
 ...filas(sigalero,1,[[-243.5,-249],[-259,-263],[-295,-299],[-320,-324.5],[-336,-346],[-353,-371],[-375.5,-386],[-398,-430]]),
 ...filas(sigaleroAlto,-1,[[-462.5,-473],[-532.5,-537.5],[-566,-570.5],[-627,-631],[-640,-649],[-660,-670],[-688,-702]]),
 fila(sigaleroOeste,-1,-851,-855.5),
 ...filas(fondo,1,[[-534,-538],[-458,-469],[-418,-422],[-376,-380],[-355,-359.5],[-340,-344],[-315.5,-319.5],[-297,-301.5],[-261,-271],[-229,-236],[-211,-215]]),
 ...filas(fondo,-1,[[-187,-191.5],[-154.5,-158.5],[-134,-142.5],[-127,-131],[-113,-117],[-100,-110]]),
 ...filas(senia,-1,[[-503.5,-508],[-478,-482],[-467.5,-471.5],[-417,-422],[-360,-364],[-297.5,-309],[-277,-293],[-256.5,-270],[-237,-241],[-169.5,-187],[-161,-167],[-146,-158]]),
 ...filas(senia,1,[[-487.5,-491.5],[-472.5,-477],[-434.5,-439],[-413,-417],[-367.5,-375],[-307.5,-311.5],[-273,-291.5],[-242.5,-251],[-229,-239],[-215.5,-219],[-168,-182.5],[-143,-160]]),
 ...filas(seniaOeste,1,[[-683,-687.5],[-742,-753.5],[-760.5,-764.5],[-793,-804.5],[-823,-828.5],[-837.5,-854.5],[-866,-869.5]]),
 fila(columbretes,1,-412.5,-435,{borde:4.6}),
 ...filas(florida,-1,[[2681.5,2667.5],[2659.5,2655.5],[2647,2642],[2622,2618],[2608,2599.5]]),...filas(florida,1,[[2674,2666],[2655,2651]]),
 ...filas(floridaNorte,-1,[[2405.5,2401.5],[2382.5,2376],[2365.5,2351.5],[2299.5,2295.5],[2283,2279],[2270.5,2266.5],[2213.5,2209.5],[2200,2195.5]]),fila(floridaNorte,1,2477.5,2469),
 ...filas(andreus,1,[[-735,-739],[-698,-707.5],[-546,-560],[-530,-534],[-517.5,-521.5],[-460,-464],[-447.5,-452],[-350,-366],[-326,-339],[-301,-307]]),
 ...filas(enric,-1,[[-752,-756],[-739.5,-750],[-729.5,-734],[-718,-722.5],[-694.5,-711],[-646.5,-650.5],[-588,-592],[-542,-564]]),
 ...filas(enric,1,[[-718,-747.5],[-703.5,-708],[-664.5,-668.5],[-609,-613],[-561,-565],[-540,-550]]),
 ...filas(viver,1,[[-651,-655],[-670,-674],[-705,-709],[-743,-747],[-752,-761.5]]),
 ...filas(alcora,1,[[2610.5,2606.5],[2588.5,2584.5],[2567,2563],[2547,2543]]),
 fila(culla,-1,2524,2529),...filas(cabanes,-1,[[2476,2480],[2503,2513],[2517.5,2522],[2532.5,2538],[2546.5,2550.5]]),
 ...filas(borriol,-1,[[2458,2441],[2429,2425],[2409.5,2405.5],[2396,2392],[2385.5,2381.5],[2370,2355.5]]),
 fila(vinaros,-1,-551.5,-555.5),...filas(vinarosMar,-1,[[-451,-461.5],[-438,-443.5],[-429,-433.5],[-421,-425],[-403,-407],[-371,-375]]),
 ...filas(agustina,-1,[[2488.5,2497.5],[2480,2484],[2460.5,2464.5],[2446,2450]]),
 ...filas(bailen,-1,[[-857,-861]]),fila(bailen,1,-915.5,-919.5),
 ...filas(xivert,1,[[2058.5,2054.5],[2047.5,2043.5],[2015,2011]]),
 ...filas(vicent,1,[[2035.5,2027],[2007,1998.5],[1992.5,1983.5]]),
 ...filas(vicentSur,1,[[2063,2069],[2073.5,2083],[2095,2104],[2111,2120],[2137,2141],[2155,2159],[2194.5,2198.5],[2246,2250],[2268,2272],[2287,2297.5],[2349,2359]]),
 ...filas(pou,-1,[[2106,2119],[2146,2150],[2153,2157]]),
 ...filas(pou,1,[[2191.5,2199.5],[2224.5,2231.5],[2242.5,2246.5],[2265,2273.5],[2286,2290],[2299,2313],[2339,2343],[2350,2354]]),
 ...filas(quevedo,1,[[-802,-812],[-789.5,-793.5],[-745,-749.5],[-723.5,-727.5],[-701,-712],[-683,-692],[-666.5,-676]]),
 ...filas(espada,-1,[[2164,2155],[2123.5,2115]]),
 ...filas(mechain,-1,[[-836,-855.5],[-861,-891.5],[-902,-912],[-917.5,-922],[-927.5,-937],[-963,-968],[-981.5,-991]]),
 ...filas(salines,-1,[[-1009.5,-1013.5],[-993.5,-997.5],[-972,-982.5],[-963,-967],[-955,-959],[-931,-937],[-922,-930],[-914.5,-918.5],[-898,-902],[-888,-892],[-874,-881.5],[-865,-870],[-853.5,-857.5]]),
 ...filas(salines,1,[[-995.5,-1000],[-977,-981],[-953.5,-957.5],[-930.5,-934.5],[-902,-906],[-890,-894],[-876,-880],[-858,-867],[-850,-854]]),
 fila(albors,-1,2213,2209),fila(albors,1,2184,2176),...filas(alborsNorte,-1,[[2167.5,2171.5],[2179,2183],[2197,2208.5],[2213,2219]]),...filas(alborsNorte,1,[[2164,2169.5],[2198,2209]]),
 ...filas(almenara,1,[[2109.5,2105.5],[2075,2071],[2050.5,2041.5],[2032,2028],[2016,2006.5],[2002.5,1998.5],[1993,1989]]),
 ...filas(serveiJaume,-1,[[1986,1990],[1996.5,2000.5],[2009,2013],[2029,2033]]),
 ...filas(ferro,1,[[2354,2350],[2253,2244.5],[2240.5,2236.5],[2202,2198],[2184,2180],[2153,2148.5],[2121.5,2117],[2046.5,2042.5],[2020,2016],[1999.5,1990]],{ancho:1.75}),
 ...filas(ferroAncho,-1,[[2519,2523],[2528,2537],[2541,2546],[2557,2561],[2570.5,2577.5]]),...filas(ferroAncho,1,[[2532,2536.5],[2545,2549]]),
 fila(jaumeA,-1,1986,1982),...filas(jaumeA,1,[[2003.5,1999.5],[1996,1992]]),
 ...filas(jaumeD,-1,[[2312.5,2308.5],[2277,2272.5],[2252.5,2248.5]]),...filas(jaumeD,1,[[2285,2275],[2232,2228]]),
 ...filas(jaumeE,-1,[[2385,2381],[2374.5,2370.5],[2365.5,2355.5]]),...filas(jaumeE,1,[[2387.5,2379.5],[2373.5,2369.5],[2359,2342.5]]),
 ...filas(jaumeF,-1,[[2547,2543],[2539,2534.5],[2522,2512.5],[2495.5,2491],[2485,2481],[2468.5,2464.5],[2457.5,2453.5]]),...filas(jaumeF,1,[[2484,2480],[2475,2470.5]]),
 fila(jaumeH,-1,2618.5,2600.5),fila(jaumeH,1,2617.5,2609)
]
const abre=abreBocas(perfiles,enF1)
// La avenida de Ferrandis lleva su propia acera, que pinta terrersRoad.js.
const avenida=[[senia,-134],[fondo,-86],[sigaleroMar,-36],[ferrandisFondo,-72]]
export function bocas(runs,map,borde,fuera){
 abre(runs,map,borde,fuera)
 for(const [id,x]of avenida){
   const r=runs.get(id),s=r.chain(x)
   r.openings.push(s<r.length/2?{k:0,lo:0,hi:s}:{k:0,lo:s,hi:r.length})
 }
 // Los ramales entran en el anillo sin bordillo ni acera por medio.
 const [cx,cz]=glorietas[0].c
 for(const id of [...ramales,salines]){
   const r=runs.get(id)
   for(const s0 of [0,r.length]){
     if(Math.hypot(r.at(s0)[0]-cx,r.at(s0)[1]-cz)>12)continue
     let s=s0
     while(s>=0&&s<=r.length&&Math.hypot(r.at(s)[0]-cx,r.at(s)[1]-cz)<13.4)s+=s0?-.25:.25
     r.openings.push(s0?{k:0,lo:Math.max(0,s),hi:r.length}:{k:0,lo:0,hi:Math.min(s,r.length)})
   }
 }
 // En los cruces oblicuos la acera entra en la otra calzada antes de la boca
 // recta. Se abre también cada tramo cuyo fondo pisa la calle vecina.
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
       const lo=borde(r,s,k),hi=calles.get(r.id)[k<0?1:2]===0?0:trasdos(r,s,k)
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
