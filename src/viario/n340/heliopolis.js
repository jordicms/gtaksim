import {vista,cierraObra,cortes} from '../carretera/vista.js'
import {franja,calzada,cuna} from '../carretera/calzada.js'
import {linea,paralela,cebreado,flecha,ceda} from '../carretera/marcas.js'
import {bionda,barandilla,solidoLineal} from '../carretera/barreras.js'
import {muro} from '../carretera/muros.js'
import {tablero} from '../carretera/tablero.js'
import {baliza} from '../carretera/senales.js'
import {farola,pieFarola} from '../carretera/farola.js'
import {trazado} from '../carretera/trazado.js'
import {dibujaIsletas,cuerpos} from '../glorieta.js'
import {ejeTronco,ejeParreta,cotaTronco,ramales,camino,boca} from './trazas.js'
import {paso,cotaPuente,portal,semi,vano,obra,mar,monte,muretes} from './nivel.js'

const PI=Math.PI,z=(e,s)=>e.at(s)[1]
// Estación de un eje para una Z dada. La nacional crece con Z.
const enZ=n=>{let a=0,b=ejeTronco.length;for(let i=0;i<30;i++){const m=(a+b)/2;z(ejeTronco,m)<n?a=m:b=m}return a}
const ramal=n=>ramales.find(r=>r.nombre===n).eje
const salidaO=ramal('salida oeste'),aHeliopolis=ramal('salida oeste, a Heliòpolis'),aParreta=ramal('salida oeste, a la Parreta'),
 desdeHeliopolis=ramal('entrada oeste, desde Heliòpolis'),entraO=ramal('entrada oeste'),salidaE=ramal('salida este'),entraE=ramal('entrada este')

export const isletas=[
 // Césped entre los dos brazos de cada bifurcación de poniente.
 {p:[[-1387.4,3101.2],[-1380.9,3108],[-1390.4,3112.8],[-1391.9,3111]],relleno:'#7f9a56',capa:'gravel',loma:.12},
 {p:[[-1387.2,3124.2],[-1388.4,3133],[-1395.2,3130.2],[-1398,3128.8],[-1395.3,3127.6]],relleno:'#7f9a56',capa:'gravel',loma:.1},
 // Pavimento verde en la boca de la entrada este.
 {p:[[-1318.2,3067.9],[-1310.4,3071.1],[-1320,3076.2]],relleno:'#5f9484',bordillo:'#eceae0'}
]
// Césped de la isleta triangular de la salida este, con su sendero curvo.
export const isletaEste=[[-1301.9,3077.2],[-1301.1,3078.8],[-1304.1,3092],[-1306.4,3101.6],[-1309.2,3098.2],[-1312.6,3094.4],[-1317,3091],[-1321.6,3088.8]]
const todas=[...isletas,{p:isletaEste,relleno:'#8d8b60',capa:'gravel',bordillo:'#d8d2c0',alto:.1}]

export const farolas=[
 [[-1326,2905],0,[-1]],[[-1343.8,2925],PI,[-1]],[[-1328.2,2950],0,[-1]],[[-1348.2,2972],PI,[-1]],
 [[-1356.9,3024],PI-.35,[-1]],[[-1374.6,3062],PI-.45,[-1]],[[-1322.8,3028],0,[-1]],[[-1314.6,3057.6],-.2,[-1]],
 [[-1389,3108.6],-1.1,[1]],[[-1379,3121.4],.2,[-1]],[[-1313.6,3083],2.05,[1]],[[-1291.6,3062],-1.1,[1]],
 [[-1309.6,3114],.7,[-1]],[[-1334.6,3155.8],.6,[1]],[[-1372.6,3171.6],PI+.4,[-1]],[[-1371,3205],PI,[-1]],[[-1352.6,3222],0,[1]],[[-1374,3246],PI,[-1]],[[-1356,3264],0,[1]]
]
const plantas=[
 ['pino',-1333.4,3055,9.5],['adelfa',-1336,3036,2.6],['adelfa',-1332.6,3030.6,2.2],['adelfa',-1325.4,3067,2.6],['adelfa',-1326.4,3074.4,2.6],['adelfa',-1339.2,3082,2.6],
 ['cipres',-1331,3066.6,3],['cipres',-1329.4,3069,2.6],['cipres',-1332.2,3069.6,2.8],['cipres',-1331.4,3072.4,2.7],['cipres',-1328.6,3071.6,2.5],
 ['olivo',-1366.6,3053.4,4],['olivo',-1363,3066,6.6],['olivo',-1373.4,3073.6,4],['adelfa',-1361.8,3092.6,2.8],['adelfa',-1378.6,3097.2,2.6],['adelfa',-1365.4,3095.4,2.2],
 ['adelfa',-1360.6,3109.8,2.8],['adelfa',-1363.8,3111.8,2.8],['adelfa',-1367,3113.8,2.7],['adelfa',-1370.4,3116.4,2.5],['adelfa',-1377.8,3125.4,2.2],
 ['cipres',-1374,3134.4,5.4],['cipres',-1375.6,3139.2,5],['cipres',-1372.4,3144.2,5.8],['olivo',-1364.6,3130,3.4],['mata',-1370.4,3124.6,1.4],
 ['adelfa',-1341.8,3102.6,2.9],['adelfa',-1341.4,3107.4,2.8],['adelfa',-1336.6,3099,2.4],['adelfa',-1323.8,3098,2.7],['adelfa',-1318,3095.8,2],['adelfa',-1313.6,3102.8,2.8],
 ['cipres',-1332,3111,3.6],['olivo',-1334.6,3125,3.4],['adelfa',-1319.8,3120.6,2.9],['adelfa',-1343.4,3128,2.7],['adelfa',-1344.4,3133,2.6],['olivo',-1349.6,3158,3]
]

// Defensas. En el vano las sustituye el pretil de `d1/niveles.js`.
const O=.42
const defensas=[
 [ejeTronco,enZ(2890),enZ(2996),s=>monte(z(ejeTronco,s))-O,-1],[ejeTronco,enZ(3044),enZ(3152),semi-O,-1],
 [ejeTronco,enZ(2890),enZ(2984),s=>-mar(z(ejeTronco,s))+O,1],[ejeTronco,enZ(3024),enZ(3150),-semi+O,1],
 [ejeTronco,enZ(3192),enZ(3224),s=>monte(z(ejeTronco,s))-O,-1],[ejeTronco,enZ(3300),enZ(3385),s=>monte(z(ejeTronco,s))-O,-1],[ejeTronco,enZ(3196),enZ(3232),s=>-mar(z(ejeTronco,s))+O,1],
 [salidaO,34,112,2.85,-1],[entraO,42,70,-2.85,1]
]
const junto=(x,z)=>Math.abs(paso.s(x,z))<paso.l/2-.2&&Math.abs(paso.d(x,z))<semi+1
export const solidos=()=>[
 ...cuerpos(todas),...defensas.flatMap(([e,desde,hasta,d])=>solidoLineal(e,{desde,hasta,d,ancho:.26,falta:junto})),
 ...farolas.map(([p])=>pieFarola(p)),[[-1346.5,2940.7],[-1346.1,2940.7],[-1346.1,2941.1],[-1346.5,2941.1]],
 // Muros al pie de los taludes y por fuera de la salida este.
 ...muros.flatMap(([e,desde,hasta,d])=>solidoLineal(e,{desde,hasta,d:d+Math.sign(d)*.2,ancho:.3}))
]
const enX=n=>{let a=0,b=ejeParreta.length;for(let i=0;i<30;i++){const m=(a+b)/2;ejeParreta.at(m)[0]>n?a=m:b=m}return a}
// [eje, desde, hasta, distancia]. Se interrumpen en las bocas de los ramales.
const muros=[
 ...muretes.map(([k,a,b])=>[ejeParreta,enX(a),enX(b),k*4.92,a< -1400]),
 [salidaE,salidaE.project(-1313,3126).s,salidaE.length-3.5,3.12]
]

export function dibujaEnlace(base){
 // Sobre el vano se pinta a la cota del tablero.
 const alto=(x,z)=>Math.abs(portal(x,z))<vano+.6&&Math.abs(paso.d(x,z))<semi+.7?cotaPuente(paso.s(x,z)):base.height(x,z)
 const v=vista(base),n=vista(base,alto,v.obra),{batch}=v
 // Firme: nacional con sus carriles de cambio de velocidad, ramales y Parreta.
 calzada(n,ejeTronco,{desde:0,hasta:ejeTronco.length,izq:s=>mar(z(ejeTronco,s))-.55,der:s=>monte(z(ejeTronco,s))-.55,berma:.58})
 for(const r of ramales)calzada(v,r.eje,{desde:0,hasta:r.eje.length,izq:2.7,der:2.7,berma:.5,y:.004})
 calzada(v,ejeParreta,{desde:0,hasta:ejeParreta.length,izq:4.1,der:4.1,berma:.82,tierra:'#c9bfa9',y:.005})
 franja(v,v.gravel,camino,{de:-2.9,a:2.9,y:.002,color:'#b3aca0'})
 cuna(v,v.asphalt,[[-1383,3096],[-1376,3103],[-1374,3108],[-1381,3104.6],[-1386.6,3099.6]])
 cuna(v,v.asphalt,[[-1384,3118],[-1376.6,3113.6],[-1372,3112],[-1381.6,3123],[-1386,3124]])
 cuna(v,v.asphalt,[[-1409,3130.4],[-1399.4,3130],[-1390,3134.6],[-1384,3141],[-1392,3137.6]])
 cuna(v,v.asphalt,[[-1308.6,3066.4],[-1300,3066.6],[-1297,3069],[-1303,3072.4],[-1310.6,3072.2]])
 calzada(v,boca,{desde:0,hasta:boca.length,izq:1.7,der:1.7,berma:.3,y:.003})
 // Suelo al pie de los muros y bajo el puente, donde no llega la malla del terreno.
 for(const k of [-1,1])franja(v,v.gravel,ejeParreta,{desde:enX(-1318),hasta:enX(-1374),de:k*4,a:k*10,y:-.09,color:'#c9bfa9',tope:4.7})
 // Acera corrida junto a la Parreta, del puente a la rotonda.
 franja(v,v.paving,ejeParreta,{desde:enX(-1199),hasta:enX(-1290),de:4.12,a:4.85,y:.12,color:'#d3cbb9'})
 franja(v,v.paving,ejeParreta,{desde:enX(-1199),hasta:enX(-1290),de:4.1,a:4.24,y:.125,color:'#efe9d6'})

 // Puente, pretiles y aletas.
 tablero(v,{paso,cota:cotaPuente,canto:.95,vuelo:.14,suelo:v.height})
 const eje=trazado([paso.at(-paso.l/2,0),paso.at(paso.l/2,0)])
 for(const k of [-1,1]){
   barandilla(n,eje,{desde:4,hasta:paso.l-4,d:k*(semi-.12),color:'#2c66a8',tubos:[.4,.75,1.1],balaustres:.22,base:.1})
   // Una aleta a cada lado del vano: retiene la plataforma hasta que el talud la alcanza.
   const boca=h=>{const e=(portal(...paso.at(1,0))-portal(...paso.at(0,0)));return (h-portal(...paso.at(0,k*semi)))/e}
   for(const [a,b] of [[boca(-vano)-15,boca(-vano)],[boca(vano),boca(vano)+15]])
     muro(v,{...eje,at:(s,d)=>paso.at(s,d)},{desde:a,hasta:b,d:k*(semi+.12),mira:k,obra:'hormigon',alto:(x,z)=>cotaTronco(z)+.1,
       pie:(x,z)=>{const [u,w]=paso.at(paso.s(x,z),k*(semi+.35));return base.height(u,w)}})
 }
 // Muros de piedra al pie de los taludes: suben hasta la tierra que sujetan.
 // Al oeste del enlace no hay muro: el talud, de tierra rojiza, baja hasta la bionda.
 for(const [e,desde,hasta,d,talud] of muros){
   const k=Math.sign(d),tras=(x,z)=>{const h=e.project(x,z);return e.at(h.s,d+k*.35)}
   if(talud){
     const n=Math.max(1,Math.round(Math.abs(hasta-desde)/2.5)),punto=(i,j)=>{
       const s=desde+(hasta-desde)*i/n,onda=.09*Math.sin(s*1.7)+.06*Math.sin(s*3.1),[x,z]=e.at(s,d+k*[-.3,.1+onda,.75][j])
       const bajo=base.height(...e.at(s,d-k*.4)),alto=base.height(...e.at(s,d+k*.8))
       return [x,[bajo-.03,bajo+(alto-bajo)*.55,alto+.02][j],z]
     }
     for(let i=1;i<=n;i++)for(const j of [1,2])v.gravel.quad(punto(i-1,j-1),punto(i,j-1),punto(i,j),punto(i-1,j),['#a58f7c','#ab9684','#9e8875'][(i+j)%3])
     bionda(v,e,{desde:Math.min(desde,hasta)+1,hasta:Math.max(desde,hasta)-1,d:d-k*.42,mira:-k});continue
   }
   muro(v,e,{desde,hasta,d,mira:-k,alto:(x,z)=>base.height(...tras(x,z)),pie:(x,z)=>base.height(...e.at(e.project(x,z).s,d-k*.4))})
 }
 // Barandilla metálica sobre el muro de la Parreta, junto a la rotonda.
 {
   const y=v.height,sobre=vista(base,(x,z)=>{const h=ejeParreta.project(x,z);return y(...ejeParreta.at(h.s,5.4))},v.obra)
   barandilla(sobre,ejeParreta,{desde:enX(-1202),hasta:enX(-1246),d:5.1,color:'#8d9698',tubos:[.5,.98],alto:.98,base:.05})
 }
 for(const [e,desde,hasta,d,mira] of defensas)bionda(n,e,{desde,hasta,d,mira})

 marcas(v,n)
 dibujaIsletas(todas,v)
 // Sendero que cruza la isleta de la salida este.
 const sendero=[[-1322.4,3088.5],[-1317,3090.4],[-1312.3,3093.8],[-1308.6,3098],[-1306.9,3102.4]]
 for(let i=1;i<sendero.length;i++)v.strip(v.gravel,sendero[i-1],sendero[i],1.1,0,.03,'#cfc3a6',.2)
 for(const p of plantas)v.planta(...p)
 for(const [p,a,lados] of farolas)farola(v,{p,a,lados,alto:10,brazo:1.9})
 for(const p of [[-1335.6,2982],[-1335.4,2988],[-1335.3,2994],[-1335.2,3000],[-1348.2,3017],[-1348.9,3023],[-1349.6,3029],[-1387.3,3099.9],[-1379.8,3108.4],[-1399.6,3129],[-1387.2,3122.9],
   [-1361.9,3180],[-1362.4,3174],[-1361.4,3166],[-1352.4,3176],[-1350.7,3169],[-1350.3,3162],[-1318.6,3066.6],[-1309,3071.4],[-1301.4,3076.4]])baliza(n,p)

 cierraObra(base,v.obra)
}

function marcas(v,n){
 const en=(d,a,b,o)=>linea(n,paralela(ejeTronco,d,enZ(a),enZ(b),4),o)
 const largo=ejeTronco.length,ultimo=3398
 en(0,2888,ultimo,{ancho:.15})
 // Sentido Castelló: línea interior del carril de cambio de velocidad.
 const cambio={ancho:.22,trazo:1.2,hueco:1.6}
 en(3.6,2888,2934,{ancho:.15});en(3.6,2934,2995,cambio);en(3.6,2995,3214,{ancho:.15});en(3.6,3214,3312,cambio);en(3.6,3312,ultimo,{ancho:.15})
 en(-3.6,2905,2951,cambio);en(-3.6,2951,3200,{ancho:.15});en(-3.6,3200,3262,cambio);en(-3.6,3262,ultimo,{ancho:.15});en(-3.6,2888,2905,{ancho:.15})
 // Bordes exteriores, leídos en la ortofoto.
 linea(n,[[-1337.2,2917],[-1338.6,2924],[-1342.5,2940],[-1344.5,2960],[-1346,2980],[-1348.4,3000],[-1349.9,3010]],{ancho:.15})
 linea(n,[[-1328.6,2903],[-1327.2,2920],[-1327.7,2940],[-1329.4,2960],[-1330.4,2980],[-1330.3,2996]],{ancho:.15})
 linea(n,[[-1365.8,3190],[-1366.6,3200],[-1368.1,3220],[-1369.6,3240],[-1371.8,3260],[-1373.2,3280],[-1373.6,3300],[-1373.1,3318]],{ancho:.15})
 linea(n,[[-1350.4,3190],[-1351.4,3200],[-1353.3,3220],[-1354.7,3240],[-1357.1,3260],[-1359.2,3271]],{ancho:.15})
 // Narices de las cuatro divergencias.
 const borde=(d,a,b)=>paralela(ejeTronco,d,enZ(a),enZ(b),4)
 cebreado(n,borde(-3.6,2978,3018),[[-1334.9,2978],[-1333.8,2990],[-1333,3000],[-1332.2,3009],[-1331.2,3018]],{paso:4.2,avance:2})
 cebreado(n,borde(3.6,3011,3040),[[-1345.8,3011],[-1348.7,3020],[-1350.2,3030],[-1350.8,3040]],{paso:4.2,avance:2})
 cebreado(n,borde(3.6,3184,3156),[[-1362,3184],[-1363.8,3177.4],[-1362.8,3170],[-1362.1,3156]],{paso:4.6,avance:-2})
 cebreado(n,borde(-3.6,3180,3153),[[-1353.7,3180],[-1350.6,3171],[-1348.8,3165],[-1349.6,3153]],{paso:4.6,avance:2})
 // Bordes de los ramales y de la Parreta, abiertos en las bocas.
 const r=(e,d,a,b)=>linea(v,paralela(e,d,a,b,2.5),{ancho:.13})
 const l=e=>e.length
 r(salidaO,2.3,32,l(salidaO));r(salidaO,-2.3,64,l(salidaO)-6)
 r(aHeliopolis,-2.2,3,l(aHeliopolis)-6);r(aParreta,2.2,2,l(aParreta)-7);r(aParreta,-2.2,8,l(aParreta)-8)
 r(desdeHeliopolis,-2.2,8,l(desdeHeliopolis)-4);r(entraO,-2.2,9,28);r(entraO,2.3,44,l(entraO)-26);r(entraO,-2.3,40,l(entraO)-38)
 r(salidaE,2.3,18,l(salidaE)-8);r(salidaE,-2.3,40,l(salidaE)-12)
 r(entraE,2.2,10,60);r(entraE,-2.2,26,l(entraE)-52)
 const p=(d,a,b,o={ancho:.13})=>linea(v,paralela(ejeParreta,d,enX(a),enX(b),3),o)
 p(0,-1190,-1286,{ancho:.12,trazo:2,hueco:3.4});p(0,-1286,-1420);p(0,-1420,-1672,{ancho:.12,trazo:2,hueco:3.4})
 p(3.7,-1190,-1296);p(3.7,-1320,-1370);p(3.7,-1382,-1396);p(3.7,-1405,-1672)
 p(-3.7,-1192,-1291);p(-3.7,-1300,-1374);p(-3.7,-1386,-1400);p(-3.7,-1414,-1672)
 ceda(v,[-1377.6,3106.2],[-1374.6,3108.4]);ceda(v,[-1401.8,3118.6],[-1397.4,3117]);ceda(v,[-1300.2,3076.4],[-1296.4,3075])
 const f=(z0,d,sube,giro=0)=>{const s=enZ(z0);flecha(n,ejeTronco.at(s,d),ejeTronco.angle(s)+(sube?PI:0),giro)}
 f(2962,5.3,false);f(2962,1.8,false);f(2962,-1.8,true);f(2964,-5.2,true);f(2940,-5.4,true,-1);f(2998,5.4,false);f(2999,1.8,false);f(2999,-1.8,true)
 f(3191,5.4,false);f(3191,1.8,false);f(3191,-1.8,true);f(3191,-5.2,true,1);f(3216,5.6,false,-1);f(3244,5.6,false,-1);f(3268,1.8,false);f(3268,-1.8,true);f(3270,5.4,false,-1)
}
