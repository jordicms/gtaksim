// Ámbito del centro de Montornés (X −16, Z 13…19, y X −20…−17, Z 13…15).
//   node scripts/parcelas-c/plano.mjs scripts/parcelas-h-centro/zona.mjs
//   node scripts/parcelas-h-montornes/lindes.mjs centro
//   node scripts/parcelas-h-montornes/apoyos.mjs centro
// Fincas del Catastro por casilla (índices de data/plots.json).
export const reparto={
 '-16,13':[248,2559,2569,2570,2573,2668,2669,2677,2678,2679,2725,2728,2729,2730,2731,2732,2733,2735],
 '-16,14':[2551,2552,2553,2554,2555,2556,2557,2558,2560,2561,2562,2565,2566,2670,2671,2672,2674,2675,2676,2680],
 '-16,15':[2479,2480,2481,2482,2487,2489,2491,2492,2496,2499,2500,2501,2502,2503,2506,2507,2508,2509,2511,2512,2513],
 '-16,16':[2359,2360,2361,2362,2397,2411,2477,2493,2494],
 '-16,17':[2130,2131,2133,2134,2135,2136,2138,2139,2147,2148,2149,2150,2151,2154,2155,2207,2208,2209,2210,2389,2390,2391,2392,2395],
 '-16,18':[2021,2022,2141,2142,2146,2156,2157,2159,2160,2161,2163,2188,2189,2191,2193],
 '-16,19':[1767,1768,1769,1770,1773,1815,1816,1817,1818,1819,1820,2018,2019,2027,2028,2029,2035],
 '-17,14':[2434,2435,2436,2449,2514,2515,2516,2517,2518,2521,2522,2523,2525,2529,2530,2563,2564,2571,2572],
 '-17,15':[2365,2366,2367,2368,2378,2379,2380,2423,2424,2425,2426,2427,2428,2430,2527,2528],
 '-18,13':[2450],
 '-18,14':[2375,2376,2377,2431,2432,2439,2440,2442,2443,2444,2445,2446,2447,2448,2451,2452,2453,2454],
 '-18,15':[2258,2260,2262,2311,2314,2316,2369,2370,2371,2372,2373,2401,2402,2404,2437],
 '-19,14':[70,2455],
 '-19,15':[2252,2253,2254,2256,2259]
}
export const celdas=new Map(Object.entries(reparto).flatMap(([c,l])=>l.map(cp=>[cp,c])))
const fincas=[...celdas.keys()]
// Hechas ya por las zonas de al lado: Montornés este y oeste.
export const vecinas=[2727,2734,2483,2357,2465,2476,2310,2363,2129]
// La caseta de la calle de 2733 es de Montornés este: aquí va solo la casa.
export const caseta=7052
// Piscinas que el Catastro da como volumen.
export const vacios=[]
export default {nombre:'Montornés centro',carpeta:'parcelasH/centro',sufijo:'HCentro',caja:[-3700,-2600,2240,3700],vistas:fincas,fincas,vacios}
