// Ámbito de El Refugi (X −27 a −24, Z 9 a 14) para scripts/parcelas-c/plano.mjs y
// scripts/parcelas-g/lindes.mjs. Fincas del Catastro por casilla (data/plots.json).
//   node scripts/parcelas-c/plano.mjs scripts/parcelas-h/refugi.mjs
//   node scripts/parcelas-g/lindes.mjs refugi:H
export const reparto={
 '-25,9':[210],
 '-25,10':[2089,2092,2265,2266,2275],
 '-24,10':[2268],
 '-26,11':[2095],
 '-25,11':[2076,2077,2078,2087,2094,2096,2097,2264,2271,2272,2273,2274,2276,2279],
 '-24,11':[2079],
 '-26,12':[1909,1910,1911,1912,1913,1917,1918,1919],
 '-25,12':[1830,1905,1906,1914,1916,1985,1989,2081,2083,2084,2085],
 '-24,12':[196,1983,1984,2060,2061,2063,2064,2065,2067,2068,2082],
 '-26,13':[56,1850],
 '-25,13':[1833,1834,1835,1836,1837,1845,1847,1848,1849,1851,1852,1853,1854,1855,1856,1904,1974,1975],
 '-24,13':[1972,1973,1976,1977,1978,2055,2057,2058,2059,2062],
 '-25,14':[1857,1858,1859,1860,1865,1867,1868],
 '-24,14':[1861,1982,2049]
}
export const celdas=new Map(Object.entries(reparto).flatMap(([c,l])=>l.map(cp=>[cp,c])))
const fincas=[...celdas.keys()]
export default {nombre:'El Refugi',carpeta:'parcelasH/refugi',sufijo:'HRefugi',caja:[-4960,-4040,1540,2800],vistas:fincas,fincas,vacios:[]}
