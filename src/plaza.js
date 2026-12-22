import {offset,footprint,maresFront} from './ratlla.js'
import {senillarCourt,senillarStalls} from './arcades.js'
import {buildingIndex} from './geo.js'
import {pharmacyGarden,pharmacySite} from './parcelasA/farmacia.js'
import {clinicSite} from './parcelasA/clinica.js'
import {gardenPlan} from './gardenPlan.js'

const lowerFront=id=>{
 const [a,b]=senillarStalls.find(t=>t.id===id).p
 return [(a[0]+b[0])/2,(a[1]+b[1])/2,senillarCourt.origin[2]+Math.PI/2]
}

// The first two coordinates locate each frontage. The angle points towards
// the pavement. Door records store width and the pedestrian approach.
export const plazaSites={
 audire:[-42.4,-89.25,1.4893443],
 farmacia:pharmacySite,
 veterinario:clinicSite,
 inmobiliaria:[-42.95,-81.65,1.507053],
 playa:[-39.9,-61.3,6.2261045],
 lolin:[-92.4,-60.35,6.2083255],
 garnatxa:[-81.28,-59.65,6.2201112],
 sol:[-86.03,-59.95,6.2201112],
 consum:[-420.4,-61,4.6624306],
 angelo:[-60.95,-39.1,3.0781857],
 torreon:[-32.9,-32.05,1.5031033],
 pouet:[-35.2,3.9,1.5978168],
 tramontana:[-147.8,28.05,-.08800737],
 india:[-40.4,26.7,1.6142472],
 saona:[-38.25,49.3,1.3258177],
 habanero:[-64.35,172.7,4.2095458],
 mas:[-339.2,279.35,0.0428309],
 geminis:[-409.48,389.71,4.7748078],
 rogesmar:[-408.45,887.6,4.7607384],
 bayo:[664.3,3764.96,2.1420165],
 etrusquino:lowerFront('pizzeria-l-etrusquino'),
 mares:maresFront.slice(0,3),
 torreSur:[854.17,4149.14,1.6342033],
 torreNorte:[849.15,4121.95,1.6667966],
 maui:lowerFront('maui-sup-surf'),
 patio:senillarCourt.origin
}
export const plazaDoors={
 'audire':['audire',4.94,0.61,4.817],
 'farmacia-saura':['farmacia',5.1,2.107,5.326],
 'centro-veterinario-maria-pardo':['veterinario',8.91,-0.44,11.86],
 'b-v':['inmobiliaria',4.71,-0.729,5.984],
 'giulianis-beach':['playa',7.01,1.31,7.782],
 'heladeria-lolin':['lolin',4.01,1.164,5.745],
 'la-garnatxa-del-mar':['garnatxa',4.76,-0.774,6.024],
 'el-sol-torre-sant-vicent':['sol',4.76,0.456,5.557],
 'consum-torre-sant-vicent':['consum',8.01,-1.928,7.781],
 'angelo-torre-sant-vicent':['angelo',6.31,1.008,7.279],
 'torreon':['torreon',5.91,-0.79,12.557],
 'hotel-tramontana':['tramontana',3.41,1.229,5.244],
 'secretos-de-india':['india',9.21,1.041,6.61],
 'saona':['saona',14.43,2.218,6.178],
 'habanero':['habanero',6.85,-0.269,6.994],
 'hanei-kibin':['mas',7.01,-3.629,7.282],
 'viceversa':['geminis',5.8,1.392,7.667],
 'rogesmar-gran-av-jaume-i-17':['rogesmar',6.21,-0.552,1.15],
 'vicente-bayo':['bayo',5.8,-1.155,3.535],
 'pizzeria-l-etrusquino':['etrusquino',12.404,0.17,7.19],
 'mares-benicassim':['mares',8,0.815,11.9],
 'maui-sup-surf':['maui',11.206,-0.36,6.14]
}
export function approachPlaza(id){
 const row=plazaDoors[id]
 return row&&offset(plazaSites[row[0]],row[2],row[3]).slice(0,2)
}

export function plazaPlan(map,obstacles,surf,height){
 if(map.buildings[920]?.p[0][0]!==-95.1)return
 const {focus,meal,props,dining,shades,areas,guests}=gardenPlan(plazaSites,obstacles,'plaza')
 const oak='#98633d',brown='#665041',ivory='#fff9e6',iron='#615e59'
 const straw=[oak,brown,ivory],summer=[ivory,iron,ivory],dark=[brown,iron,oak]
 function serve(venue,site,xs,zs,colors=straw){
   for(const z of zs)for(const x of xs)meal(venue,plazaSites[site],x,z,.087,colors)
 }
 {
   const {area,palm,element,hedge}=focus('inmobiliaria')
   area(1.6,9,21,21)
   for(const [x,w] of [[-5.528,5.1],[3.78,4.876],[9.177,3.853]]){
     element('cream',x,6.618,w,.32,.475)
     hedge(x,6.335,w-.135,.51,1.407)
   }
   for(const x of [-2.856,1.114,6.453])element('pier',x,6.6,.32,.32,1.362)
   for(const x of [-4.864,4.321])palm(x,5.141,9.298)
   element('pine',-5.339,11.71,.576,.576,10.25)
   for(const x of [-5.071,-1.812,1.413,4.692])element('oleander',x,8.2,1.423,.902,1.057)
 }
 {
   const {area,element}=focus('playa')
   area(-1.3,1.117,17.1,10.8)
   for(const x of [-7.3,4.95])element('gate',x,.34,.12,7.6,1.23)
   element('gate',-4.278,4.083,5.978,.147,1.061)
   element('gate',3.261,4.083,3.443,.147,1.061)
   for(const x of [-6.746,-3.578,3.53])element('pier',x,3.53,.168,.168,2.762)
 }
 pharmacyGarden(focus('farmacia'))
 {
   const {area,element}=focus('veterinario')
   area(1.52,6,14,13.4)
   element('stone',-3.54,6.844,.302,8.29,.936)
   element('rail',-1.955,6.614,.067,7.162,.934)
   element('rail',.809,6.614,.067,7.162,.934)
   element('gate',4.585,10.94,6.584,.13,1.384)
   for(const x of [1.357,7.712])element('pier',x,10.96,.204,.204,3.231)
   for(const x of [1.685,4.868,7.056])element('box',x,2.818,1.028,.544,.53)
 }
 {
   const {area,element,hedge}=focus('consum')
   area(-1.838,6.484,20,19)
   for(const z of [3.916,16.303])hedge(1.656,z,2.916,.533,.487)
   for(const z of [7.017,13.203])for(const x of [.371,2.925])hedge(x,z,.519,6.176,.497)
   element('box',-1.446,16.812,1.385,.811,.873)
 }
 {
   const {area,element}=focus('sol')
   area(.05,3,24.681,6.9)
   for(const [x,w] of [[-9.13,3.58],[.056,1.072],[9.02,3.968]]){
     element('rail',x,4.412,w,.113,.871)
     for(const k of [-1,1])element('pier',x+k*w*.5,4.423,.355,.355,1.147)
   }
   serve('heladeria-lolin','lolin',[-2.2,-.552],[2.215],summer)
   serve('la-garnatxa-del-mar','garnatxa',[-2.171,1.942,3.637],[2.289])
   element('globe',-3.431,4.816,.138,.138,3.529)
   element('box',5.316,4.545,2.145,.576,.52)
 }
 {
   const {area,element}=focus('angelo')
   area(0,3,14,7)
   serve('angelo-torre-sant-vicent','angelo',[-3.158,-1.409,2.533,4.13],[2.573],summer)
   for(const x of [-4.123,4.863])element('pier',x,4.148,.13,.13,2.715)
 }
 {
   const {area,element,sun}=focus('torreon')
   area(-.77,6.434,20,14.55)
   serve('torreon','torreon',[-5.003,-3.302,-1.773,1.624,3.106],[2.861,6.209])
   for(const x of [-5.888,3.71])element('pier',x,7.421,.24,.24,2.982)
   element('box',-4.096,8.014,3.36,.652,.541)
   element('box',2.581,8.014,2.495,.652,.541)
   for(const x of [5.36,8.745])sun(x,9.637,1.658,'pale')
   serve('torreon','torreon',[4.541,6.094,7.931,9.539],[9.658],summer)
   for(const x of [-6.404,11.812])element('oleander',x,8.155,1.618,.794,1.706)
 }
 {
   const {area,element,hedge}=focus('pouet')
   area(.566,5.242,24.676,12.381)
   // Posts below the seaward loggia and the planted strips inside
   // the actual CP line. The tree shades the boutique, further south.
   for(const x of [-7.203,-4.98,5.015,7.208])element('pier',x,3.18,.213,.213,3.061)
   element('pine',-17.496,1.269,.69,.69,9.542)
   hedge(-5.641,3.833,2.574,.464,.716)
   hedge(8.191,5.67,4.52,.779,.985)
   for(const [x,z]of [[-5.844,1.682],[-7.481,3.772],[7.356,6.79],[10.824,5.111]])
     element('oleander',x,z,1.171,.642,1.291)
   for(const x of [3.243,5.174])element('box',x,4.113,1.588,.756,.397)
 }
 {
   const {area,element}=focus('india')
   area(-2.528,1.838,15.882,10.084)
   for(const x of [-4.386,4.386])element('pier',x,2.615,.196,.196,2.867)
   for(const x of [-5.143,5.021])element('box',x,3.347,1.359,.644,.604)
 }
 {
   const {area,element,sun}=focus('saona')
   area(-.245,4.096,20,10.43)
   serve('saona','saona',[-6.093,-4.462,-2.578,-.852,3.378,5.278],[2.183])
   serve('saona','saona',[-5.621,-3.897,-1.633,.107,3.67,5.589],[7.521])
   for(const x of [-4.796,-.728,4.571])sun(x,7.451,1.863,'square')
   for(const x of [-5.542,-2.427,.58,4.625])element('plume',x,3.785,2.601,.665,.471)
 }
 {
   const {area,element}=focus('habanero')
   area(0,3.17,21.786,9.355)
   for(const x of [-4.602,4.395]){
     element('timber',x,4.518,5.494,.136,1.982)
     element('oleander',x,3.612,1.691,.754,1.456)
   }
   element('box',-3.482,1.471,1.985,.611,.534)
 }
 {
   const {area,element,hedge}=focus('mas')
   area(-.77,4.691,17,13.2)
   for(const x of [-6.668,.761,2.307,4.262]){
     hedge(x,8.543,1.82,.782,1.415)
     element('oleander',x,8.118,1.246,.899,1.72)
   }
   element('gate',-3.452,8.648,3.789,.13,1.217)
 }
 {
   const {area,element,hedge}=focus('geminis')
   area(.32,8.866,15.117,21.4)
   for(const x of [-5.717,4.183]){
     element('globe',x,6.467,.154,.154,2.908)
     hedge(x,8.211,.765,11.684,.716)
   }
 }
 {
   // La valla y el seto van a los lados del local, en la línea de fachada.
   // La acera y la avenida las dibuja el viario.
   const {area,element,hedge}=focus('rogesmar')
   area(-1.67,-.05,23.5,.9)
   for(const [x,w] of [[-6.45,5.9],[6.2,5.6]]){
     element('latticeWall',x,.2,w,.253,.853)
     hedge(x,-.3,w-.432,.639,.847)
   }
   element('gate',10.75,.2,2.9,.147,1.529)
   for(const x of [-3.62,3.54])element('pier',x,.2,.317,.312,1.254)
   element('pine',-5.198,-2.7,.55,.55,8.733)
 }
 {
   const {area,element}=focus('bayo')
   area(1,1.687,22,6)
   element('rail',-3.415,1.122,.093,1.849,1.011)
 }
 {
   const {area}=focus('patio')
   area(-7.12,12.86,23.784,55.782)
   const fixed=(kind,x,z,w,d)=>obstacles.push({p:footprint(offset(surf.origin,x,z),w,d),plaza:kind})
   for(const z of [-.039,1.863])fixed('flowerbed',-1.339,z,1.765,.799)
   for(const z of [-12.024,-8.92,-3.242,-.594])fixed('post',-.618,z,.13,.123)
   fixed('boards',-9.16,9.818,.34,2.016)
   const site=plazaSites.etrusquino
   const y=surf.land-height(site[0],site[1])+.015
   for(const z of [3.179,6.524])for(const x of [-4.308,-2.083,2.273,4.608])
     meal('pizzeria-l-etrusquino',site,x,z,y,dark)
 }
 {
   const {area,element,sun}=focus('mares')
   area(.854,4.67,23.752,12.744)
   serve('mares-benicassim','mares',[-4.189,-2.408,1.83,3.73],[2.375,5.312],summer)
   for(const x of [-5.157,4.723]){
     element('pier',x,6.988,.114,.114,2.806)
     element('rail',x,3.137,.101,7.634,.992)
   }
   for(const x of [-3.451,2.933]){
     element('cream',x,7.081,3.119,.262,.44)
     element('rail',x,7.081,3.119,.069,1.038)
   }
   for(const x of [-7.761,7.326])sun(x,3.583,1.83,'reed')
 }
 const inCourt=buildingIndex(areas)
 const reserved=(x,z)=>inCourt(x,z,.715)
 return {props,dining,shades,guests,reserved,surf}
}
