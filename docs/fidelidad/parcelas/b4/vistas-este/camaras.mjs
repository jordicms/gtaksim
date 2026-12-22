// Cámaras de B4.3 y B4.4 · genera camaras.json para scripts/parcelas-b4/camaras.mjs.
// node docs/fidelidad/parcelas/b4/vistas-este/camaras.mjs > docs/fidelidad/parcelas/b4/vistas-este/camaras.json
// [id, x, z, rumbo en grados del juego (0 = -Z, 90 = +X), inclinación]. A pie, a la altura de los ojos.
const vistas=[
 // B4.3 · Tramuntana, acera de los impares
 ['43-tram-norte',-542.6,-6,150,.07],['43-tram-5',-542.6,7,90,.05],['43-tram-7',-542.6,19,90,.05],
 ['43-tram-9',-542.6,36,90,.05],['43-tram-15',-542.6,46,90,.05],['43-tram-19',-542.6,60,90,.05],
 ['43-tram-pasaje',-542.6,71.5,90,.05],['43-tram-25',-542.6,84,90,.05],['43-tram-27',-542.6,96,90,.05],
 ['43-tram-29',-542.6,109,95,.05],['43-tram-fondo',-541.5,20,176,.05],['43-tram-vuelta',-541.5,100,4,.05],
 // B4.3 · ramales interiores
 ['43-ramal-norte',-530,1.6,95,.05],['43-ramal-sur',-510.6,57,180,.05],['43-paso-33',-520,34.4,92,.05],['43-paso-69',-490,69.6,270,.05],
 // B4.3 · Jaume I, lado de Tramuntana
 ['43-jaume-104',-451.2,2,270,.05],['43-jaume-106',-451,18,270,.05],['43-jaume-108',-451,38,270,.05],
 ['43-jaume-110',-450.4,57,270,.05],['43-jaume-112',-450.2,75,270,.05],['43-jaume-114',-449.8,92,270,.05],
 ['43-jaume-116',-449.4,113,270,.05],['43-jaume-norte',-452.5,24,345,.05],['43-jaume-sur',-450,60,190,.05],
 // B4.3 · Jaume I, lado de Remolins y Gregal
 ['43-esquina-remolins',-452,34,110,.05],['43-villa-amarilla',-451,68,90,.06],['43-esquina-gregal',-450.4,88,110,.05],
 ['43-jaume-23',-449.6,104.5,90,.05],['43-pista-torre',-448.6,167,90,.12],
 // B4.3 · Remolins, Gregal y paseo
 ['43-remolins-hilera',-425,28.4,140,.05],['43-remolins-hilera-2',-380,31,200,.05],['43-hilera-interior',-440,53.4,95,.05],
 ['43-gregal-24',-430,84.6,180,.05],['43-gregal-26',-404,86.2,180,.05],['43-gregal-28',-377,88,180,.05],
 ['43-gregal-hilera',-377,87.8,20,.05],['43-pasaje-gregal',-391.6,90,180,.05],
 ['43-paseo-5706',-523,152.6,180,.05],['43-paseo-5707',-507,151.8,180,.05],['43-paseo-5708',-491,151,180,.05],
 ['43-paseo-solar',-472,150.6,185,.05],['43-paseo-oeste',-462,150.4,265,.05],['43-paseo-norte',-505,150,0,.05],
 ['43-pablo-norte',-369.9,138,345,.05],
 // B4.4 · Remolins y Gregal
 ['44-remolins-hilera',-345,33.4,200,.05],['44-remolins-pareja',-303,36,180,.05],['44-remolins-fila',-268,38,180,.05],
 ['44-remolins-fila-2',-244,39.4,190,.05],['44-remolins-norte',-300,36,75,.05],['44-remolins-corte',-212,41.4,150,.05],
 ['44-gregal-hilera',-345,90.4,15,.05],['44-gregal-pareja',-300,93.6,0,.05],['44-gregal-fila',-268,96,0,.05],
 ['44-gregal-fila-2',-245,97.6,350,.05],['44-gregal-torres',-222,99.2,20,.08],['44-gregal-corte',-203,101,300,.05],
 ['44-interior-hilera',-368,59,95,.05],
 // B4.4 · la Corte y la plaza
 ['44-corte-norte',-190,38,215,.08],['44-corte-torres',-191.6,62,270,.1],['44-corte-caseta',-196,92,300,.05],
 ['44-plaza-corte',-201,114,265,.05],['44-plaza-norte',-229,104,180,.05],['44-plaza-oeste',-262,99,220,.05],
 ['44-plaza-obra',-340,146,20,.05],['44-plaza-sur',-255,170,340,.05],['44-corte-sur',-214,168,350,.05]
]
const time=615,rad=Math.PI/180
// El coche queda a 26 m por la misma calle, siempre a la espalda o al costado de la cámara.
const enZ=/tram|pablo|jaume|corte|esquina|villa|pista|ramal-sur|plaza-oeste|pasaje-gregal/
const coche=(id,x,z,rumbo)=>enZ.test(id)?[x,z+(Math.cos(rumbo*rad)>.02?26:-26)]:[x+(Math.sin(rumbo*rad)>.02?-26:26),z]
console.log('['+vistas.map(([id,x,z,rumbo,lift])=>JSON.stringify({id,sector:id.startsWith('43')?'B4.3':'B4.4',
 arrival:{point:coche(id,x,z,rumbo),walk:[x,z],look:+((((rumbo+180)%360)-180)*rad).toFixed(6),lift,mode:3,time}})).join(',\n')+']')
