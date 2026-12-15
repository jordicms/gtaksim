import {offset} from './ratlla.js'
import {gardenPlan} from './gardenPlan.js'
import {buildingIndex} from './geo.js'

// Local origin at the centre of each front, x to the right as seen
// from the pavement, z outwards. Keep the same frames in both editions.
export const tomasSites={
 beni:[-919.7,-487.5,0.9600704],
 yoga:[-916.45,-465.65,4.0856461],
 gina:[-937.1,-464.85,0.952152],
 cafe:[-947.9,-449.5,0.9467733],
 natura:[-954.05,-439.05,0.957589],
 pata:[-958.8,-433.6,1.0405806],
 carmona:[-963.4,-425.85,1.0318943],
 oliva:[-969.65,-418.1,0.1607627],
 gestor:[-991,-411.25,2.5431738],
 taller:[-989.25,-407,1.7628443],
 bazar:[-988.4,-402.25,1.7386923],
 sabadell:[-984.35,-380.15,1.7577756],
 bbva:[-986.21,-390.1,1.7545409],
 santander:[-957.4,-355.85,4.7702952],
 tela:[-957.15,-350.3,4.7540316],
 jose:[-976.45,-341.85,1.7321714],
 foto:[-976.05,-335.85,1.7043254],
 crema:[-954.75,-308.6,4.7659092],
 femavi:[-975.15,-306.9,1.3940875],
 sweet:[-976.45,-302.45,1.4691075],
 oro:[-955.05,-299.5,4.7480881],
 orange:[-976.95,-297.45,1.4730694],
 futur:[-954,-295.35,4.7611308],
 joan:[-977.45,-292.35,1.4730694],
 mogano:[-953.8,-291.05,4.7568042],
 caixa:[-979.3,-273.25,1.4787495],
 mamma:[-982.5,-242.3,1.484058],
 sol:[-969.25,-201.25,4.6491821],
 tacasa:[-987.35,-180.5,1.4959365],
 decor:[-970.7,-180.25,4.646909],
 clinica:[-971.05,-174.25,4.6486457],
 reserva:[-971.85,-161.95,4.6420825],
 cajamar:[-988.2,-170.4,1.4845908],
 optica:[-989.95,-138.7,1.4856369],
 mone:[-991.9,-128.05,1.4814823],
 mini:[-974.4,-119.15,4.6309369],
 lagarto:[-992.5,-121.4,1.4876551],
 taj:[-975.7,-99.75,4.6423284],
 pons:[-994.45,-98.2,1.5027199],
 asia:[-994.9,-92.6,1.482789],
 belleza:[-977.25,-74.2,4.6344223],
 chalco:[-996.6,-72.45,1.4925252],
 isabel:[-998.8,-45.65,1.4821404],
 llave:[-979.5,-44.2,4.6458208],
 coral:[-999.3,-27.2,1.4711277],
 tasca:[-1001.85,-8.7,1.4959365],
 amsale:[-981.95,-4.65,4.6393484],
 movil:[-983.5,2.65,4.6341178],
 bar:[-951.55,-444.4,0.9523683],
 marvic:[-955.2,-303.7,4.7789571],
 druni:[-953.45,-284.35,4.7685098],
 carne:[-976.1,-94.05,4.6423284],
 zapata:[-1000.75,-21.75,1.4862526],
 homes:[-893.35,-497.4,4.0823551],
 lucia:[-985.8,-421.95,5.2297822]
}

// Maximum width to assign on shared walls, then the pedestrian's
// position relative to the shopfront. The street guide uses these too.
export const tomasDoors={
 'hostal-beni':['beni',19,0,4.08],
 'yoga-beyond':['yoga',19,0,3.48],
 'gina-peluqueria':['gina',19,0,5.28],
 'madre-superiora':['cafe',19,-0.3,4.75],
 'beninatura':['natura',19,1.44,4.38],
 'pata-de-elefante':['pata',19,0,4.98],
 'carmona':['carmona',19,-0.65,5.64],
 'larbequina-alimentacio':['oliva',19,0.62,4.62],
 'benicassim-consultors':['gestor',19,0,8.58],
 'la-boutique':['taller',19,0,4.08],
 'merca-euro-sant-tomas':['bazar',19,0.05,4.8],
 'banco-sabadell':['sabadell',19,0,4.38],
 'bbva':['bbva',6.5,0,5.88],
 'banco-santander':['santander',19,0,6.18],
 'telamarinera':['tela',19,0,4.38],
 'jose-maria-sant-tomas-103':['jose',19,-0.41,5.64],
 'fotoestudi-marti':['foto',19,0,5.58],
 'los-jijonencos-sant-tomas-88':['crema',19,-0.27,5.88],
 'femavi':['femavi',19,1,3.66],
 'sweet-tasty':['sweet',19,0.3,4.71],
 'oro-benicasim':['oro',19,0,4.38],
 'orange':['orange',19,0,4.98],
 'futur-cas':['futur',19,-0.68,3.8],
 'fundacion-pintor-joan-simo':['joan',19,0,4.98],
 'mogano':['mogano',19,0.08,4.67],
 'caixabank':['caixa',19,0,5.88],
 'mamma-luisa':['mamma',19,0,5.09],
 'el-sol-sant-tomas-60':['sol',19,0.27,3.81],
 'ta-casa':['tacasa',19,-0.61,2.919],
 'decor-y-reformas':['decor',19,0,3.78],
 'clinica-aparici':['clinica',19,0.07,2.9],
 'la-reserva-benicassim':['reserva',19,0.41,4.23],
 'cajamar':['cajamar',19,-1.42,3.019],
 'opticaudio':['optica',19,0,4.68],
 'mone-co':['mone',19,0.64,5.78],
 'minis':['mini',19,-1.54,3.8],
 'lagarto-lagarto':['lagarto',19,0,4.68],
 'taj-mahal':['taj',19,-0.55,4.78],
 'pons':['pons',19,0.21,4.01],
 'restaurante-asiatico':['asia',19,0.48,4.5],
 'isabel':['belleza',19,0,4.98],
 'chalco':['chalco',19,0,4.98],
 'isabel-sant-tomas-19':['isabel',19,0,4.68],
 'ferreteria-isabel':['llave',19,0,4.98],
 'coral':['coral',19,0,4.38],
 'el-charquito':['tasca',19,-0.1,4.51],
 'amsale':['amsale',19,0,4.08],
 'marhhe':['movil',19,0,4.02],
 'guringure':['bar',19,0,4.43],
 'marvic':['marvic',19,0,4.38],
 'druni-sant-tomas':['druni',19,0,7.38],
 'carniceria-26':['carne',19,0.16,4.652],
 'melchor-zapata':['zapata',19,0.45,3.18],
 'aedas-homes':['homes',19,1.58,3.8],
 'santa-lucia':['lucia',19,-0.15,8.19]
}
export function approachTomas(id){
 const line=tomasDoors[id]
 return line&&offset(tomasSites[line[0]],line[2],line[3]).slice(0,2)
}

// The line of posts follows the outer edge of each canvas. The covered
// strip between it and the shop windows remains walkable.
export const tomasRoofs=[
 ['jose',0,.12,3.54,4.35,2.77,'red'],
 ['crema',0,.14,4.33,5.56,2.86,'dark'],
 ['mogano',.25,5.31,9.57,8.52,2.79,'garden'],
 ['reserva',-.62,.15,2.981,5.88,2.78,'beer'],
 ['taj',-.08,.09,3.23,5.53,2.81,'taj'],
 ['carne',.07,.15,2.97,5.47,2.77,'market'],
 ['pons',0,.16,3.06,4.33,2.86,'cafe'],
 ['tasca',.05,.16,3.42,10.76,2.92,'tasca']
]
export function tomasPlan(map,obstacles){
 if(map.buildings[21927]?.p[0][0]!==-919.3)return
 const {focus,meal,props,dining,shades,areas,guests}=gardenPlan(tomasSites,obstacles,'tomas')
 const ivory=['#efe0cb','#f9f3ea','#8ba79e'],metal=['#aea995','#67655f','#e8d5be']
 const toast=['#c89f7a','#614534','#f9e3ce'],ink=['#554445','#2c3134','#bf7161']
 function tables(venue,xs,zs,colors){
   const origin=tomasSites[tomasDoors[venue][0]]
   for(const z of zs)for(const x of xs)meal(venue,offset(origin,x,z),0,0,.088,colors)
 }
 for(const [name,x,start,end,w,h,kind] of tomasRoofs){
   const {area,element}=focus(name)
   area(x,(end+.08)*.5,w+.52,end+.47)
   const spans=kind==='tasca'?3:kind==='garden'?2:1
   for(let i=0;i<=spans;i++){
     const u=x+(i/spans-.5)*(w-.184)
     element('tomasPost',u,end-.098,.109,.109,h)
     if(kind==='garden')element('tomasPost',u,start+.106,.109,.109,h)
   }
 }
 {
   const {area,element}=focus('gina')
   area(-.74,1.26,7.44,2.78)
   for(const x of [-3.04,1.28])element('violet',x,.659,.67,.67,1.75)
 }
 focus('cafe').area(0,1.81,6.45,3.74)
 tables('madre-superiora',[-2.08,1.99],[1.68],metal)
 {
   const {area,palm,element}=focus('oliva')
   area(-4.74,3.94,15.38,8.514)
   palm(-6.62,4.49,7.5);palm(-1.25,4.74,7.2)
   element('bench',-3.948,4.558,1.92,.574,.95,.043)
   for(const [x,z] of [[-9.83,6.54],[-8.948,6.73],[-8.063,6.936],[-7.176,7.14],[-9.83,5.691],[-9.83,4.841]])
     element('yellow',x,z,.181,.181,.812)
 }
 {
   const {area,element}=focus('bazar')
   area(.8,1.27,8.96,2.55)
   for(const x of [-2.27,1.78,4.12])element('merch',x,.678,1.13,.625,1.57)
 }
 tables('jose-maria-sant-tomas-103',[-1.31,1.24],[1.947],ink)
 tables('los-jijonencos-sant-tomas-88',[-1.92,1.74],[2.376],ivory)
 {
   const {area,element,hedge}=focus('mogano')
   area(-1.74,4.76,15.77,10.31)
   tables('mogano',[-2.93,-1.47,1.56,3.09],[7.41],toast)
   tables('mogano',[-7.23,-5.64],[6.68],toast)
   for(const x of [-3.91,4.41])element('screen',x,7.4,.09,3.816,2.41)
   for(const x of [-1.87,2.4])element('screen',x,9.475,3.874,.086,2.41)
   hedge(1.098,9.791,6.879,.353,.906)
   hedge(-6.369,8.799,2.998,.594,.942)
   for(const x of [-3.61,4.089])element('banana',x,4.719,.754,.734,1.779)
 }
 focus('femavi').element('sandals',-.921,.668,.88,.667,1.36)
 focus('sweet').area(0,1.91,5,4.18)
 tables('sweet-tasty',[-1.638,1.583],[2.12],ivory)
 focus('mamma').area(0,1.79,9.27,3.734)
 tables('mamma-luisa',[-3.566,-2.083,2.131,3.526],[1.776],ink)
 {
   const {area,element}=focus('sol')
   area(0,.963,8,2.043)
   for(const x of [-3.21,-.51,2.84])element('hats',x,.839,1.082,.681,1.849)
 }
 focus('tacasa').element('slate',1.491,.712,.674,.54,1.235,-.28)
 {
   const {sun,area}=focus('reserva')
   area(1.98,2.122,9.287,4.308)
   sun(4.892,2.05,1.453,'square')
   tables('la-reserva-benicassim',[-2.566,1.424,4.028,5.763],[1.704],ivory)
 }
 {
   const {element,area}=focus('mini')
   area(.2,1.79,5.97,3.68)
   element('slate',-1.812,.865,.66,.5,1.235,.316)
   tables('minis',[1.659],[1.706],toast)
 }
 tables('taj-mahal',[-1.943,1.638],[1.79],ink)
 for(const x of [-1.813,1.734])focus('carne').element('fruit',x,1.278,1.285,1.17,1.146)
 {
   const {element}=focus('pons')
   element('screen',-2.073,1.582,.068,2.538,2.477)
   for(const x of [2.778,3.59,6.259])element('flowers',x,.73,.789,.761,1.116)
   tables('pons',[-1.212,1.224],[1.717],ivory)
 }
 focus('asia').area(0,1.817,6.883,3.868)
 tables('restaurante-asiatico',[-2.407,2.37],[1.616],toast)
 {
   const {area,element}=focus('zapata')
   area(-.673,3.627,6.44,3.24)
   element('statue',1.88,4.251,1.313,1.24,3.219)
   element('zebra',-1.282,4.352,3.815,.632,.86)
 }
 tables('el-charquito',[-4.31,-2.643],[2.312],ivory)
 tables('el-charquito',[-1.259,1.215,2.854,4.298],[1.894],ivory)
 focus('amsale').element('slate',1.419,.794,.621,.558,1.15,-.194)
 const inCourt=buildingIndex(areas)
 return {props,dining,shades,guests,reserved:(x,z)=>inCourt(x,z,.715)}
}
