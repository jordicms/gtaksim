import {tieredDoors as arcadeDoors} from './arcades.js'
import {dist,segment} from './geo.js'
import catalog from '../data/locales.json' with {type:'json'}

export const trades={
 pub:'Pub y música',portal:'Portal compartido',
 juguetes:'Juguetería',merceria:'Mercería',foto:'Estudio de fotografía',veterinaria:'Clínica veterinaria',arte:'Taller de arte',
 restaurante:'Restaurante',bar:'Bar y tapas',helados:'Heladería',cafe:'Cafetería',panaderia:'Panadería',pizza:'Pizzería',vino:'Vinos',
 drogueria:'Droguería y perfumería',optica:'Óptica',farmacia:'Farmacia y parafarmacia',clinica:'Salud',tienda:'Alimentación',mercado:'Supermercado',fruta:'Frutería',moda:'Moda y calzado',belleza:'Estética',peluqueria:'Peluquería',joyeria:'Joyería',
 plantas:'Flores y jardín',libreria:'Librería y papelería',hogar:'Hogar',mascotas:'Mascotas',estudio:'Estudio',oficina:'Oficina',tecnologia:'Tecnología',deporte:'Deporte y ocio',motor:'Motor',ferreteria:'Ferretería y reformas',
 servicio:'Servicios',prensa:'Prensa y estanco',souvenir:'Regalos y bazar',hotel:'Hotel y hostal',banco:'Banco',camping:'Camping',ocio:'Ocio',academia:'Formación',lavanderia:'Lavandería'
}
const dine=new Set(['restaurante','bar','helados','cafe','panaderia','pizza','vino'])
const services=new Set(['portal','foto','veterinaria','arte','academia','lavanderia','estudio','oficina','servicio','peluqueria','clinica','banco','belleza','motor','hotel','camping','ocio'])
export const shopGroups=['Comer','Tiendas','Servicios','Pubs']
export const shopGroup=trade=>trade==='pub'?'Pubs':dine.has(trade)?'Comer':services.has(trade)?'Servicios':'Tiendas'
const elevation={
 'club-montornes':.17,'masia-rodriguez':.15,
 'desierto-de-las-palmas':-.056,'el-refugio':.157,bruno:.29,
 aquarama:.095,
 'automecanica-jj':.437,'els-llauradors':.171,'barbacoa-cafe':.24,'piscinas-interlagos':.19,
 'hotel-bulevard':.934,
 'petinats-piluka':.212,nieves:.222,'autoescola-el-desert':.17,'san-miguel-e-hijos':.205,
 'oficina-de-correos':.276,'farmacia-manuel-marti':.47,fisiomats:.25,'papeleria-aida':.241,
 'kilkenny-centro-de-ingles':.273,'pescalamarsala':.088,'aula-reggia':.115,'farmacia-estatut':.31,
 'el-gauchito':.31,'hotel-la-torre':.11,'villa-angelita':.094,
 'hotel-avenida':.441,'mapfre':.18,'nibu':.148,'kids-us':.184,'dormoa':.256,
 'dinamic':.207,'nou-cafe':.236,'clinica-miriam-arbas':.129,'casa-moldova':.102,
 'also-restaurant':.417,'velvet-coffee':.319,'alameda-55':.36,'la-pimienta-rosa':.454,
 'meson-estafeta':.562,'rebost-dels-roures':.531,'el-patio-de-la-masia':.114,
 'taberna-la-nina':.28,'la-dispensa':.236,'la-guindilla':.078,'el-mejillon':.119,
 'la-reserva-benicassim':.496,'jose-maria-sant-tomas-103':.264,'los-jijonencos-sant-tomas-88':.216,
 'el-sol-sant-tomas-60':.064,'el-charquito':.559,'mogano':.495,'taj-mahal':.286,'pons':.548,'carniceria-26':.363,
 'ta-casa':.187,'cajamar':.131,'aedas-homes':.138,'santa-lucia':.398,
 'hotel-vista-alegre':.697,'selma-junior':.411,'finca-los-pinos':.089,'mercadona-av-de-barcelona':.077,'azalea':.138,
 'consultorio-vilamar':.18,'farmacia-irene-edo':.107,'burger-king':.19,'super-princi':.042,
 'servigroup-trinimar':.895,'farmacia-azulmar':.51,'coaliment':.31,'camping-florida':.333,'tele-y-salva':.264,
 'hotel-montreal':.896,'hotel-bersoca':.958,'intelier-bonaire':.524,'intelier-orange':.912,
 'consum-gimeno-tomas':.28,'mas-dels-frares':.273,'lopera':.32,'serviverd':.518
}
const additionalNames={'b-i-ptanegra':'BI Ptanegra',serviverd:'Plantas y jardinería'}
const visitingHour={
 'club-montornes':835,'masia-rodriguez':709,
 'desierto-de-las-palmas':834,'el-refugio':815,bruno:772,
 aquarama:868,
 'automecanica-jj':772,'acm-nails':803,'fruteria-tarrega':765,'barbacoa-cafe':845,
 'els-llauradors':754,'inter-disseny':966,'cristaleria-benicasim':764,kinesis:742,'inmuebles-benicasim':833,
 'autoescola-el-desert':836,'san-miguel-e-hijos':884,nieves:841,'petinats-piluka':868,blazquez:753,
 'farmacia-manuel-marti':804,celia:805,'tu-osteopata':921,'clinica-torre-san-vicente':934,
 'centro-educativo-benicassim':909,'papeleria-aida':886,'britannia-centro-de-idiomas':872,
 visioelectric:952,'montse-vilar-abate':876,fisiomats:839,'gloria-leon':801,narsan:802,
 acoserbe:915,'metro-y-nivel':875,'oficina-de-correos':788,
 'kilkenny-centro-de-ingles':921,'el-gauchito':854,akrasia:783,'farmacia-estatut':893,'dizmotors':884,
 'aula-reggia':878,framiser:881,'la-carta-daurada':952,'itinerantur-estatut':846,'pescalamarsala':862,
 'villa-angelita':795,apouquet:823,'pizza-da-mirko':801,'hotel-la-torre':727,
 'also-restaurant':802,'alameda-55':816,'la-pimienta-rosa':786,'meson-estafeta':795,'rebost-dels-roures':800,
 'taberna-la-nina':843,'la-dispensa':864,'la-guindilla':826,'el-mejillon':809,'denny-s-bar':819,
 'el-campanar':772,'la-pescaderia':824,'lola':835,'ernesto':811,'la-favorita':805,'monxo-s-burger':786,
 'madre-superiora':628,'jose-maria-sant-tomas-103':633,'los-jijonencos-sant-tomas-88':809,'sweet-tasty':664,
 'mogano':784,'el-charquito':799,'mamma-luisa':858,'minis':684,'la-reserva-benicassim':802,'taj-mahal':841,'pons':783,'restaurante-asiatico':789,
 'ricas-paellas':813,'selma-junior':804,pinarlandia:803,'pizzeria-pinarlandia':645,'la-clandestina':1215,'meson-del-pollo':788,'bierzo-galicia':843,'restaurante-bonterra':797,jimena:809,'jota-s':815,'gelats-villa-maria':939,'terraza-voramar':798,'club-palasiet':800,'villa-sofia':777,'restaurante-azahar':796,'pizzeria-l-etrusquino':814,'maui-sup-surf':672,'lucuma-beach':792,'casa-sergio':818,'hula-hula-bar':1190,'tele-y-salva':811,'servigroup-trinimar':760,'les-barraques':804,'forn-garcia':593,'lopera':1036}
export const commerce=catalog.map(row=>{
 const {id,name,sign,walk,point,look,address,trade}=row
 return {id:'local-'+id,name,walk,point,look,lift:arcadeDoors.has(id)?-.51:elevation[id],time:trade==='pub'?1255:visitingHour[id]??672,shop:row,group:shopGroup(trade),
    detail:trade==='portal'?row.alias:(row.memory?'Recuerdo · ':row.note?row.note+' · ':'')+trades[trade]+' · '+address,alias:[sign,row.alias,additionalNames[id]].filter(Boolean).join(' ')}
}).sort((a,b)=>a.name.localeCompare(b.name,'es')||a.id.localeCompare(b.id,'es'))

// The last section is stored separately so cars stop at the public road.
export function shopPin(s,t){
 const point=s.net.snap(t.shop.entry||t.walk,true,true)
 const trail=[point.p,...(t.shop.bends||[]),t.walk]
 const metres=trail.slice(1).reduce((n,p,i)=>n+dist(trail[i],p),0)
 return {...point,label:t.shop.sign||t.name,walk:t.walk,trail,metres}
}

// Match a walker to the closest part of the foot approach, including a
// player who parked beyond the entrance or set the pin on the promenade.
export function walkToShop(s,goal,roads){
 const {trail}=goal
 return p=>{
   if(!s.foot)return roads(p)
   let pick,nearest=10
   for(let i=1;i<trail.length;i++){
     const {d,x,z}=segment(...p,trail[i-1],trail[i])
     if(d<nearest){
       pick={i,d,x,z};nearest=d
     }
   }
   if(!pick)return [...roads(p),...trail.slice(1)]
   s.diversions.detour=null
   return [p,...(pick.d>.68?[[pick.x,pick.z]]:[]),...trail.slice(pick.i)]
 }
}
