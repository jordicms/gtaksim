// All lettering is set in type on an original canvas. RGB is reflected
// colour, the alpha channel distinguishes glass from masonry and lettering.
export const panels=['entrada','persiana','restaurante','bar','vino','cafe','panaderia','helados','pizza','fruta',
 'tienda','mercado','moda','belleza','peluqueria','joyeria','optica','farmacia','clinica','plantas',
 'libreria','hogar','mascotas','estudio','oficina','tecnologia','deporte','motor','ferreteria','servicio',
 'prensa','souvenir','hotel','banco','camping','ocio','academia','lavanderia','cortina','bodega',
 'terraza','francesa','celosia','madera','arcada','piedra','persiana-alta','luneta',
 'mesa','cajero','pizarra','taller','barista','gimnasio','bicis','ceramica','dulces','zapatos','prensa-local','arroz','juguetes','merceria','foto','arte']
export const tile=256,signHeight=48,columns=16,rows=Math.ceil(panels.length/columns)
export const width=tile*columns
const signsAcross=18,signWidth=226
// The name is already part of a painted elevation. Only the remaining
// addresses need separate lettering. Both renderer and worker use this
// same layout so adding an elevation cannot move a sign to another shop.
export const atlasSize=count=>[width,signStart+Math.ceil(Math.max(0,count-elevations.length)/signsAcross)*signHeight]
export function catalogueStyles(rows){
 let slot=0
 return rows.map((row,i)=>{
   const style=design(row,i,rows.length)
   return {...style,slot:style.elevation<0?slot++:-1}
 })
}
export const paneTile=n=>[n%columns*tile,Math.floor(n/columns)*tile,tile,tile]
export const signTile=n=>[n%signsAcross*signWidth,signStart+Math.floor(n/signsAcross)*signHeight,signWidth,signHeight]
export const shoreShops=['el-rincon-de-paco','rogesmar-av-ferrandis-salva','itinerantur',
  'albergue-argentina','belgica','botavara']
export const townShops=['red-burger','casal-jove','hotel-canada','la-manduca','amori-e-sapori',
 'montesol','farmacia-alfredo-garcia','estanco-2','flora-i-fauna','coinbe',
 'estanco-1','la-cullereta','asoko','floristeria-isabel','el-lipizano',
 'taste-of-india','mena','vin-up','symple','avi',
 'nacher','villa-juana','benitravel','la-piccolina','tecno-shop',
 'coloma','monasteri-de-aleix','florencia','vacachopo','asmcasas']
export const crossingShops=['mapfre','hotel-avenida','da-capo','nibu','beni-blanc','soul-feet',
 'coaliment-av-castello-3','kailani','silvia-guirado','joyeria-alvaro','el-xiquet',
 'the-phone-shop','multiopticas','mi-rinconcito','a-mitges','bazar-nuevo-siglo',
 'fruteria-carmen','degusto','atmosfera-sport','amore','roots',
 'royalty','kids-us','cristobal-floro','spezia','claudio','inter-shopping-benicassim','dormoa',
 'ujibike','kushala','beep-benicasim','chino-hung','auto-reparaciones-morales-sl']
const illustracioStyles={
 'blazquez':['naranja','none','caps','stone'],
 'farmacia-manuel-marti':['verde','none','caps','stone'],
 'celia':['blanco','none','serif','stone'],
 'metro-y-nivel':['negro','none','serif','brick'],
 'tu-osteopata':['blanco','none','sans','brick'],
 'clinica-torre-san-vicente':['pizarra','none','sans','brick'],
 'centro-educativo-benicassim':['petroleo','none','sans','brick'],
 'papeleria-aida':['granate','none','serif','brick'],
 'britannia-centro-de-idiomas':['cafe','none','caps','brick'],
 'visioelectric':['aceituna','none','sans','brick'],
 'montse-vilar-abate':['negro','none','serif','brick'],
 'san-miguel-e-hijos':['cielo','none','serif','brick'],
 'petinats-piluka':['tinto','none','serif','sand'],
 'nieves':['azul','none','sans','white'],
 'fisiomats':['pizarra','none','caps','brick'],
 'autoescola-el-desert':['aceituna','none','caps','brick'],
 'gloria-leon':['negro','none','serif','brick'],
 'oficina-de-correos':['amarillo','none','caps','brick'],
 'narsan':['granate','none','serif','brick'],
 'acoserbe':['azul','none','sans','stone'],
}
const sequiotaStyles={
 'paquita-secretari-chornet':['marfil','none','caps','brick'],
 'cristaleria-museros':['azul','none','sans','sand'],
 'carioca':['azulejo','none','serif','white'],
 'koppo':['arena','none','script','classic'],
 'ariber':['tinto','none','caps','stone'],
 'comercial-rebecca':['azul','none','caps','rose'],
 'hostal-garamar':['azulejo','none','sans','terra'],
 'el-mercado':['botella','none','serif','white'],
 'benilex':['cafe','none','caps','white'],
 'oxyform':['negro','none','sans','white'],
 'seguros-ocaso':['azul','none','serif','terra'],
 'valero':['azul','none','caps','terra'],
 'etre-jolie':['marfil','none','serif','white'],
 'limpiezas-benicasim':['pizarra','none','sans','stone'],
 'as-alba-soler':['blanco','none','serif','brick'],
 'fils-i-llanes':['arena','none','serif','brick'],
 'la-suculenta':['carmin','none','caps','brick'],
 'kofu':['negro','none','sans','sand'],
 'pizarro':['carmin','none','sans','sand'],
 'como-en-casa':['marfil','none','serif','white'],
 'el-raconet':['cafe','none','serif','stone'],
 'el-lavadero':['mar','none','sans','brick'],
 'lumon-castellon':['azul','none','caps','sand'],
 'la-barberia-de-benicassim':['negro','none','serif','white'],
}
const mestresStyles={
 'noviembre':['arena','none','serif','terra'],
 'meson-doma':['negro','none','caps','sand'],
 'adam':['negro','none','serif','brick'],
 'roger':['pizarra','none','serif','brick'],
 'clam-zapateros':['blanco','none','caps','brick'],
 'emily-boutique':['marfil','none','script','terra'],
 'hello-nails':['marfil','none','serif','terra'],
 'clinica-del-pie':['blanco','none','sans','terra'],
 'peluqueria-oclock':['blanco','none','sans','brick'],
 'hotel-bulevard':['arena','none','sans','white'],
 'peluqueria-issa':['marfil','none','script','brick'],
 'benivet':['azul','none','sans','brick'],
 'motorcasim-albeniz':['blanco','none','caps','brick'],
 'cafe-rebeca':['cafe','none','sans','brick'],
 'aqua':['azul','none','caps','brick'],
 'grupo-benicassim':['azul','none','sans','brick'],
 'energy-bike':['negro','none','caps','brick'],
 'la-corretgera':['arena','none','sans','brick'],
}
export const centreShops=[...Object.keys(mestresStyles),...Object.keys(sequiotaStyles),...Object.keys(illustracioStyles),'asesoria-garcia-julve','dizmotors','pescalamarsala','kilkenny-centro-de-ingles',
 'la-carta-daurada','el-gauchito','hotel-la-torre','pura-vida','akrasia','framiser','aula-reggia',
 'farmacia-estatut','itinerantur-estatut','casa-del-gallo','apouquet','pizza-da-mirko','villa-angelita']
export const centreSides={
 'segarra-six':'adam',
 'segarra-gates':'adam',
 'segarra-eight':'roger',
 'segarra-corner':'clam-zapateros',
 'colon-portal':'emily-boutique',
 'colon-doors':'emily-boutique',
 'colon-three':'casa-juan',
 'colon-blinds':'peluqueria-oclock',
 'colon-olas':'peluqueria-oclock',
 'colon-blocks':'peluqueria-oclock',
 'bulevard-wing':'hotel-bulevard',
 'bulevard-tower':'hotel-bulevard',
 'albeniz-three':'benivet',
 'albeniz-grilles':'benivet',
 'albeniz-five':'peluqueria-issa',
 'albeniz-angle':'peluqueria-issa',
 'rebeca-side':'cafe-rebeca',
 'albeniz-fourteen':'aqua',
 'albeniz-sixteen':'aqua',
 'grupo-side':'grupo-benicassim',
 'corretgera-side':'la-corretgera',

 'marhhe-return':'marhhe',
 'marhhe-side':'marhhe',
 'chornet-tobacco':'estanco-2',
 'benilex-porch':'benilex',
 'benilex-blind':'benilex',
 'oxyform-wall':'oxyform',
 'sequiota11-grille':'limpiezas-benicasim',
 'sequiota11-garage':'limpiezas-benicasim',
 'sequiota4-garage':'as-alba-soler',
 'sequiota4-pier':'as-alba-soler',
 'portal15':'kofu',
 'sequiota-iron':'como-en-casa',
 'illustracio-gate':'blazquez',
 'illustracio-drive':'celia',
 'magic-side':'san-miguel-e-hijos',
 'bodolz-door':'petinats-piluka',
 'bodolz-window':'petinats-piluka',
 'nieves-window':'nieves',
 'nieves-blind':'nieves',
 'sport-garage':'fisiomats',
 'desert-door':'autoescola-el-desert',
 'postal-garage':'oficina-de-correos',
 'postal-door':'oficina-de-correos',
 'pere-wall':'gloria-leon',
 'narsan-door':'narsan',
 'pere-one':'acoserbe',
 'cebo-side':'pescalamarsala','querol-blind':'kilkenny-centro-de-ingles',
 'querol-garage':'kilkenny-centro-de-ingles','framiser-side':'framiser','aula-side':'aula-reggia',
 'estatut-wall':'itinerantur-estatut','estatut-garage':'itinerantur-estatut'}
export const avenueShops=[...crossingShops,'bessones-patch','clinica-dental','casagencia-inmobiliaria','mama-bio-av-castello-56','abella',
 'portal-castello-62','telepizza','oii-sushi','mercadona-av-de-castello','centeco-coop-v',
 'reber','alimentacion-siomara','b-travel','casa-juan','nanos',
 'orbe','casa-celia','nomadas-kids','la-gaira','de-luxe-estilistas',
 'tic-toc','el-corralet','lucio','elvetia','bar-malaje',
 'electricidad-fuentes','muebles-bellido','caravanas-tauro','sport-salut','carpinteria-lopez',
 'heliodoro','cooperativa-san-antonio','minim','optica-ana-marti','hotel-bosquemar',
 'templat','centre-de-salut']
export const musicShops=['la-lluna','piropo','la-maranya','jinete-palido','select',
 'el-tinglao','el-tinglao-pub','st-pauli','acapulco','kaotico',
 'benicas-asesores','ay-carino','la-llar','tropical-surf','farmacia-ana-amoros',
 'fruteria-isabel','pasticcio','blau','neutral','el-corb',
 'l-anden','casa-vicente','fuit-lounge','casablanca','tobiko',
 'naturaldea']
export const summerShops=['bora-bora','supermercado-kon-tiki','biblioteca-del-mar-heliopolis',
 '2000','alemi','tasca-el-pollo-186','orange-costa-sl','peluqueria-estetica-unisex',
 'cesar-ruiz','columbretes','acta2','il-tartufo','sara-tiendas']
export const eurosolShops=['el-punto','local-souvenirs','tacos-3-mexicanos','orca-services','la-rosa-de-los-vientos',
 '360-on-air','merca-benisol','pizzeria-san-luis','cabanero','estanco-benisol',
 'bazar-pinilla','el-sol-ferrandis-salvador','angelo-eurosol','marydor','los-jijonencos-ferrandis-salvador',
 'villalmar','stivan','dolores-cortes-playa','regalos-eva','souvenirs',
 'isa','frutas-verduras','la-costa-souvenirs','la-goldonera','iberian-kebab',
 'belumar','pinguin-s','boca-pez']
export const hotelShops=['forn-garcia','farmacia-m-luz-guimera','lopera','art-on-you',
 'hotel-montreal','les-barraques','hotel-bersoca','consum-gimeno-tomas','intelier-orange',
 'dinamedia','serviverd','mas-dels-frares','gorilla-box-benicassim']
export const bayerShops=[
 'also-restaurant','ciento-2','velvet-coffee','ruben-abargues',
 'alameda-55','pepe-vallejo','la-pimienta-rosa','el-patio-de-la-masia',
 'juanjo-bellido','meson-estafeta','dulcemelo','rebost-dels-roures',
 'prensa-adela','llanos','jose-maria','mare-nostrum',
 'privato','adrian-fernandez','bonita-mia','denny-s-bar',
 'chandra','el-campanar','pinturas-benicassim','calzados-herjovi',
 'solea-house','dos-puertas','dual-estilistas','taberna-la-nina',
 'la-dispensa','el-mejillon','clementina','la-guindilla',
 'che-fame-da-lupi','lola','la-pescaderia','ernesto',
 'la-favorita','mala-pecora','susana','homo-panis',
 'lerele-tasca','monxo-s-burger','beni-sport','pipes-i-carasses',
 'adara','natura','viatges-taina',
 'dinamic','nou-cafe','clinica-miriam-arbas','casa-moldova'
]
export const tomasShops=[
 'hostal-beni','yoga-beyond','gina-peluqueria','madre-superiora',
 'beninatura','pata-de-elefante','carmona','larbequina-alimentacio',
 'benicassim-consultors','la-boutique','merca-euro-sant-tomas','banco-sabadell',
 'bbva','banco-santander','telamarinera','jose-maria-sant-tomas-103',
 'fotoestudi-marti','los-jijonencos-sant-tomas-88','femavi','sweet-tasty',
 'oro-benicasim','orange','futur-cas','fundacion-pintor-joan-simo',
 'mogano','caixabank','mamma-luisa','el-sol-sant-tomas-60',
 'ta-casa','decor-y-reformas','clinica-aparici','la-reserva-benicassim',
 'cajamar','opticaudio','mone-co','minis',
 'lagarto-lagarto','taj-mahal','pons','restaurante-asiatico',
 'isabel','chalco','isabel-sant-tomas-19','ferreteria-isabel',
 'coral','el-charquito','amsale','marhhe',
 'guringure','marvic','druni-sant-tomas','carniceria-26',
 'melchor-zapata','aedas-homes','santa-lucia'
]
export const pinarShops=[
 'ricas-paellas','farmacia-irene-edo','iplg','hotel-vista-alegre',
 'selma-junior','lavalu','angelo-bisbe-serra','entre-sol-y-luna',
 'la-casa-del-arroz','finca-los-pinos','super-princi','pizzeria-pinarlandia',
 'pinarlandia','meson-del-pollo','mercadona-av-de-barcelona','bonterra-resort',
 'azalea','burger-king','merca-euro-av-de-barcelona','lidl',
 'consultorio-vilamar','kassimrent','india-bisbe','vive-saludable',
 'bierzo-galicia','la-clandestina','restaurante-bonterra'
]
export const nordShops=[
 'jimena','jota-s','kiosco-pizarro-playa','gelats-villa-maria',
 'camping-azahar','club-palasiet','el-palasiet','natural',
 'clinica-estetica'
]
export const plazaShops=[
 'audire','farmacia-saura','centro-veterinario-maria-pardo','b-v',
 'giulianis-beach','heladeria-lolin','la-garnatxa-del-mar','el-sol-torre-sant-vicent',
 'consum-torre-sant-vicent','angelo-torre-sant-vicent','torreon','hotel-tramontana',
 'secretos-de-india','saona','habanero','hanei-kibin',
 'viceversa','rogesmar-gran-av-jaume-i-17','vicente-bayo','pizzeria-l-etrusquino',
 'mares-benicassim','maui-sup-surf'
]
export const ribaltaShops=['coaliment','hula-hula-bar','thelma','b-i-ptanegra','farmacia-azulmar',
 'tele-y-salva','autoservicio-heliopolis','casa-sergio','estetica-152','prensa-152',
 'pasteleria-152','frutas-paradis','lucuma-beach']
export const upperShops=['la-lluna','piropo','la-maranya','el-tinglao-pub','ay-carino',
 'l-anden','st-pauli','acapulco','kaotico','la-llar',
 'el-corb','benicas-asesores']
export const elevations=['veintiseis','la-taverna','4-bis-bistro','carmelitano','la-vina','antonio-mata',
 'restaurante-azahar','intelier-bonaire','hotel-albades','camping-florida','servigroup-trinimar','hotel-sunna',...shoreShops,...townShops,...avenueShops,...centreShops,...musicShops,...summerShops,...eurosolShops,...hotelShops,...ribaltaShops,...plazaShops,...nordShops,...pinarShops,...tomasShops,...bayerShops]
// Tile slots are independent of the text-only fasciae. The extra panels
// cover a second storey, plus two corners seen from the adjoining street.
export const tomasSides={'mamma-side':'mamma-luisa','bazar-side':'merca-euro-sant-tomas',
 'sabadell-side':'banco-sabadell','seguros-side':'santa-lucia','charquito-side':'el-charquito'}
export const bayerSides={'dinamic-side':'dinamic','nou-side':'nou-cafe','arbas-side':'clinica-miriam-arbas','pimienta-side':'la-pimienta-rosa','mejillon-side':'el-mejillon'}
export const avenueSides={'kailani-side':'kailani','phone-side':'the-phone-shop','roots-side':'roots',
 'shopping-side':'inter-shopping-benicassim','colchon-side':'dormoa','hung-side':'chino-hung',
 'morales-side':'auto-reparaciones-morales-sl','morales-office':'auto-reparaciones-morales-sl',
 'castello-fruit':'kushala','castello-porch':'ujibike'}
export const artwork=[...elevations,...Object.keys(centreSides),...Object.keys(avenueSides),...Object.keys(bayerSides),...Object.keys(tomasSides),'dental-side','neutral-side','vicente-side',...upperShops.map(id=>id+'-upper')]
// The first atlas keeps generic panels and names. The second holds a
// lightweight version of every painted front. A moving set of up to
// twelve larger originals is maintained by shopFocus near the player.
export const signStart=rows*tile
const compact=112
export const thumbnailColumns=18,thumbnailRows=Math.ceil(artwork.length/thumbnailColumns)
export const gallerySize=[compact*2*thumbnailColumns,compact*thumbnailRows]
export function elevationTile(i){
 return [i%thumbnailColumns*compact*2,Math.floor(i/thumbnailColumns)*compact,compact*2,compact,1]
}
const ivory='#fff3d4',white='#fffcf4',ink='#252b30'
const colors={
 azulejo:['#204764',ivory,'#a2ced0','#e8e1cb'],botella:['#173c36',ivory,'#b49763','#e8dcc5'],
 carmin:['#882d30',white,'#c6493b','#f2e6d9'],cafe:['#50372f',ivory,'#be8854','#eadabb'],
 marfil:['#eee2cb','#322c2a','#896243','#393331'],aceituna:['#506144',ivory,'#d7c6a7','#b8ba94'],
 albero:['#dca251',ink,'#85452e','#f2d6a8'],arena:['#ead7ad','#173b3d','#287c79','#f2ecd9'],
 petroleo:['#186365',white,'#caab68','#d0d5c6'],azul:['#154884',white,'#257daf','#d6e0e5'],
 tinto:['#602335',ivory,'#98525b','#eedcca'],pizarra:['#293138','#fff5dc','#8d9496','#ad9c84'],
 negro:['#222023',white,'#bc9558','#262626'],blanco:['#f6f3eb','#37373b','#636a69','#e2dfd8'],
 rosa:['#e8c1ad','#4a3339','#a86e70','#f6e8df'],cobre:['#a24e31',white,'#deb575','#edd7bb'],
 hierro:['#3a4242',white,'#ab8651','#9d988a'],verde:['#f3fcf4','#007451','#169966','#d4e4dc'],
 mar:['#13768b',white,'#1ba7ad','#eff5ef'],lila:['#625273',white,'#caabc9','#e1d8de'],
 amarillo:['#efc346','#25352e','#a07f3c','#eee7cc'],coral:['#bb5554',white,'#edc0aa','#fbf3dc'],
 manduca:['#663e30',white,'#985338','#574337'],mamma:['#231f23',white,'#e7547a','#211f23'],
 piscina:['#0d839c',white,'#20a8c0','#f4f3eb'],naranja:['#e65b1c',white,'#ff9126','#464143'],
 cielo:['#f4f2e7','#176491','#4386a8','#d0ded6'],mercado:['#087345',white,'#e39421','#b4c2b9'],
 granate:['#7a2524','#ffe1b3','#e5b762','#6b342f'],beige:['#d5bb94','#372623','#746248','#ddd3c1']
}
const bands={
 juguetes:['azul','coral','marfil'],merceria:['beige','rosa'],arte:['blanco','cafe'],foto:['pizarra','hierro'],veterinaria:['verde','blanco'],
 pub:['negro','cafe','granate'],bar:['negro','tinto','azulejo','botella','carmin','marfil'],restaurante:['marfil','pizarra','botella','cobre','negro','cafe','aceituna'],
 moda:['blanco','rosa','negro','hierro','beige'],mercado:['mercado','azul','carmin','amarillo'],
 cafe:['cafe','marfil','tinto','botella','coral'],helados:['coral','mar','rosa','arena'],vino:['granate','tinto','botella'],
 panaderia:['cafe','marfil','cobre','albero'],pizza:['carmin','botella','granate'],oficina:['azul','blanco','hierro','mar','cielo'],
 farmacia:['verde'],clinica:['cielo','blanco','mar','lila'],optica:['azul','mar','pizarra'],drogueria:['granate','blanco'],belleza:['rosa','blanco','lila'],
 plantas:['botella','aceituna','verde'],fruta:['aceituna','mercado','albero'],hotel:['azulejo','cobre','cielo','marfil','blanco'],
 ferreteria:['amarillo','azul','hierro','naranja'],deporte:['azul','pizarra','mar','carmin'],motor:['hierro','azul','pizarra']
}
const neutral=['azulejo','cafe','marfil','petroleo','aceituna','pizarra','azul','cobre','blanco','tinto']
// Each row chooses a palette, shade, lettering, and optional upper floor.
// A distinct scheme is an artistic choice. The surveyed views are listed
// individually in COMERCIOS.md, including the dates of the street scenes.
const tailored={
 ...mestresStyles,
 ...sequiotaStyles,
 ...illustracioStyles,
 'asesoria-garcia-julve':['azul','none','sans','white'],
 'dizmotors':['negro','none','caps','sand'],
 'pescalamarsala':['carmin','none','caps','white'],
 'kilkenny-centro-de-ingles':['verde','none','caps','classic'],
 'la-carta-daurada':['albero','none','serif','brick'],
 'el-gauchito':['marfil','none','serif','white'],
 'pura-vida':['tinto','none','serif','white'],
 'akrasia':['marfil','none','serif','stone'],
 'framiser':['azul','none','caps','brick'],
 'aula-reggia':['azul','none','serif','brick'],
 'farmacia-estatut':['verde','none','caps','brick'],
 'itinerantur-estatut':['cafe','none','caps','stone'],
 'casa-del-gallo':['granate','none','serif','brick'],
 'apouquet':['cobre','none','serif','sand'],
 'pizza-da-mirko':['verde','none','serif','classic'],
 'villa-angelita':['blanco','none','serif','white'],
 'coaliment':['naranja','none','sans','white'],
 'hula-hula-bar':['negro','none','caps','white'],
 'thelma':['hierro','none','thin','white'],
 'b-i-ptanegra':['negro','none','caps','white'],
 'farmacia-azulmar':['verde','none','caps','white'],
 'tele-y-salva':['azul','none','serif','white'],
 'autoservicio-heliopolis':['carmin','none','sans','white'],
 'casa-sergio':['blanco','none','serif','white'],
 'estetica-152':['arena','none','thin','white'],
 'prensa-152':['petroleo','none','sans','white'],
 'pasteleria-152':['rosa','none','serif','white'],
 'frutas-paradis':['aceituna','none','caps','white'],
 'lucuma-beach':['cafe','none','caps','white'],
 'forn-garcia':['cobre','none','sans','terra'],
 'farmacia-m-luz-guimera':['lila','none','sans','brick'],
 'lopera':['hierro','none','sans','slate'],
 'art-on-you':['blanco','none','sans','white'],
 'les-barraques':['marfil','none','sans','white'],
 'dinamedia':['blanco','none','sans','white'],
 'serviverd':['verde','none','sans','balear'],
 'mas-dels-frares':['azul','none','sans','white'],
 'gorilla-box-benicassim':['negro','none','sans','slate'],
 'la-lluna':['pizarra','none','sans','white'],
 'piropo':['cafe','none','sans','stone'],
 'la-maranya':['blanco','none','sans','white'],
 'jinete-palido':['cafe','none','sans','stone'],
 'select':['negro','none','sans','brick'],
 'el-tinglao':['pizarra','none','sans','classic'],
 'el-tinglao-pub':['aceituna','none','sans','slate'],
 'st-pauli':['azulejo','none','sans','white'],
 'acapulco':['beige','none','sans','classic'],
 'kaotico':['negro','none','sans','white'],
 'benicas-asesores':['azul','none','sans','sand'],
 'ay-carino':['botella','none','sans','white'],
 'la-llar':['botella','none','sans','white'],
 'tropical-surf':['cafe','none','sans','classic'],
 'farmacia-ana-amoros':['negro','none','sans','brick'],
 'fruteria-isabel':['botella','none','sans','classic'],
 'pasticcio':['cafe','none','sans','brick'],
 'blau':['azul','none','sans','classic'],
 'neutral':['marfil','none','sans','classic'],
 'el-corb':['negro','none','sans','slate'],
 'l-anden':['cielo','none','sans','brick'],
 'casa-vicente':['arena','none','sans','sand'],
 'fuit-lounge':['negro','none','sans','terra'],
 'casablanca':['marfil','none','sans','white'],
 'tobiko':['negro','none','sans','white'],
 'naturaldea':['botella','none','sans','slate'],
 'bessones-patch':['blanco','none','sans','white'],
 'clinica-dental':['lila','none','sans','balear'],
 'casagencia-inmobiliaria':['negro','none','sans','brick'],
 'mama-bio-av-castello-56':['aceituna','none','sans','brick'],
 'abella':['marfil','none','sans','slate'],
 'portal-castello-62':['beige','none','sans','brick'],
 'telepizza':['carmin','none','sans','brick'],
 'oii-sushi':['negro','none','sans','brick'],
 'mercadona-av-de-castello':['mercado','none','sans','sand'],
 'centeco-coop-v':['hierro','none','sans','balear'],
 'reber':['negro','none','sans','balear'],
 'alimentacion-siomara':['carmin','none','sans','balear'],
 'b-travel':['azul','none','sans','brick'],
 'casa-juan':['arena','none','sans','terra'],
 'nanos':['amarillo','none','sans','brick'],
 'orbe':['blanco','none','sans','ruby'],
 'casa-celia':['hierro','none','sans','white'],
 'nomadas-kids':['blanco','none','sans','brick'],
 'la-gaira':['pizarra','none','sans','terra'],
 'de-luxe-estilistas':['blanco','none','sans','brick'],
 'tic-toc':['negro','none','sans','terra'],
 'el-corralet':['arena','none','sans','stone'],
 'lucio':['blanco','none','sans','white'],
 'elvetia':['hierro','none','sans','classic'],
 'bar-malaje':['tinto','none','sans','classic'],
 'electricidad-fuentes':['coral','none','sans','rose'],
 'muebles-bellido':['arena','none','sans','white'],
 'caravanas-tauro':['cobre','none','sans','sand'],
 'sport-salut':['pizarra','none','sans','slate'],
 'carpinteria-lopez':['cielo','none','sans','white'],
 'heliodoro':['hierro','none','sans','sand'],
 'cooperativa-san-antonio':['aceituna','none','sans','white'],
 'minim':['carmin','none','sans','dune'],
 'optica-ana-marti':['blanco','none','sans','brick'],
 'hotel-bosquemar':['blanco','none','sans','slate'],
 'templat':['cielo','none','sans','white'],
 'centre-de-salut':['blanco','none','sans','white'],
 'red-burger':['blanco','none','caps','mint'],
 'casal-jove':['azul','none','sans','brick'],
 'amori-e-sapori':['cafe','none','script','brick'],
 'montesol':['negro','linen','serif','balear'],
 'coinbe':['pizarra','none','sans','ruby'],
 'farmacia-alfredo-garcia':['verde','none','sans','ruby'],
 'estanco-1':['granate','none','caps','classic'],
 'estanco-2':['granate','none','caps','sand'],
 'taste-of-india':['cafe','none','serif','brick'],
 'flora-i-fauna':['verde','none','sans','brick'],
 'benitravel':['azulejo','none','lower','stone'],
 'nacher':['granate','none','serif','classic'],
 'el-lipizano':['granate','linen','serif','terra'],
 'asmcasas':['carmin','none','sans','clay'],
 'mena':['blanco','linen','serif','brick'],
 'villa-juana':['blanco','none','serif','white'],
 'la-piccolina':['beige','linen','script','brick'],
 'floristeria-isabel':['botella','none','serif','terra'],
 'el-rincon-de-paco':['carmin','none','sans','white'],
 'rogesmar-av-ferrandis-salva':['cielo','none','caps','white'],
 'itinerantur':['verde','none','sans','white'],
 'belgica':['carmin','none','serif','sand'],
 'mamma-luisa':['mamma','none','duo','brick'],
 'la-manduca':['manduca','linen','serif','rose'],
 'ta-casa':['hierro','none','thin','classic'],
 'cajamar':['piscina','none','lower','stone'],
 'el-sol-sant-tomas-60':['cafe','none','serif','brick'],
 'tecno-shop':['azulejo','none','caps','stone'],
 'florencia':['coral','stripe','thin','white'],
 'coloma':['carmin','linen','serif','classic'],
 'monasteri-de-aleix':['negro','linen','script','rose'],
 'vacachopo':['carmin','solid','caps','sand'],
 'pinarlandia':['cafe','solid','serif','sand'],
 'pizzeria-pinarlandia':['cafe','linen','serif','rose'],
 'villalmar':['cielo','none','serif','white'],
 'los-jijonencos-ferrandis-salvador':['marfil','linen','serif','white'],
 'vin-up':['negro','teal','serif','brick'],
 'beni-blanc':['negro','linen','script','brick'],
 'hotel-albades':['beige','none','thin','brise'],
 'hotel-sunna':['hierro','none','lower','white'],
 'hotel-montreal':['arena','none','caps','dune'],
 'hotel-vista-alegre':['cielo','solid','caps','dune'],
 'servigroup-trinimar':['rosa','none','caps','balear'],
 'intelier-bonaire':['cobre','none','serif','clay'],
 'intelier-orange':['naranja','none','thin','balear'],
 'el-palasiet':['azulejo','none','caps','dune'],
 'hotel-avenida':['azulejo','solid','serif','white'],
 'hotel-eco-avenida':['verde','none','thin','classic'],
 'hotel-tramontana':['cielo','linen','serif','balear'],
 'finca-los-pinos':['aceituna','none','caps','classic'],
 'hotel-la-torre':['marfil','none','caps','white'],
 'hotel-bersoca':['cielo','none','serif','white'],
 'albergue-argentina':['cielo','none','caps','balear'],
 'camping-florida':['botella','none','serif','white'],
 'bonterra-resort':['petroleo','linen','caps','classic'],
 'camping-gran-avenida':['verde','solid','caps','white'],
 'camping-tauro':['granate','none','serif'],
 'solea-house':['marfil','none','thin','classic'],
 'puente-de-hierro':['hierro','none','thin','classic'],
 'dos-puertas':['azulejo','none','serif','classic'],
 'dulcemelo':['coral','linen','script','classic'],
 'restaurante-azahar':['blanco','none','serif','white'],
 'camping-azahar':['botella','none','caps'],
 'burger-king':['carmin','none','caps','sand'],
 'repsol':['naranja','none','caps'],
 'symple':['beige','linen','lower','terra'],
 'asoko':['negro','none','thin','terra'],
 'lagarto-lagarto':['blanco','none','serif','classic'],
 'mone-co':['marfil','linen','serif','classic'],
 'avi':['hierro','none','caps','brick'],
 'opticaudio':['azul','none','lower','brick'],
 'azahar-1991':['negro','none','serif'],
 'orange':['naranja','none','lower'],
 'caixabank':['blanco','none','serif'],
 'bbva':['azul','none','caps'],
 'banco-santander':['carmin','none','serif'],
 'banco-sabadell':['azul','none','lower'],
 'la-vina':['carmin','none','script','stone'],
 'hotel-canada':['negro','none','serif','brick'],
 'la-cullereta':['marfil','linen','script','slate'],
 'madre-superiora':['marfil','none','thin'],
 '4-bis-bistro':['negro','none','serif','brick'],
 'veintiseis':['rosa','none','script','classic'],
 'la-taverna':['aceituna','none','serif','white'],
 'antonio-mata':['pizarra','none','script','stone'],
 'degusto':['cafe','stripe','thin','stone'],
 'fruteria-carmen':['arena','linen','caps','stone'],
 'carmelitano':['granate','none','serif','convent'],
 'el-campanar':['pizarra','linen','caps'],
 'mercadona-av-de-barcelona':['mercado','none','caps'],
 'consum-torre-sant-vicent':['naranja','none','lower'],
 'consum-gimeno-tomas':['naranja','none','lower'],
 'lidl':['azul','none','caps'],
 'aquarama':['piscina','none','caps'],
 'benikarts':['carmin','none','caps'],
 'la-terraza':['botella','linen','script'],
 'torreon':['marfil','linen','serif'],
 'saona':['marfil','linen','thin'],
 'habanero':['botella','stripe','serif'],
 'botavara':['azulejo','linen','serif','white'],
 'bruno':['marfil','none','serif','white'],
 'desierto-de-las-palmas':['marfil','none','serif'],
 'el-refugio':['cafe','none','serif'],
 'pizzeria-san-luis':['negro','none','caps','white'],
 'bora-bora':['arena','none','script','white'],
 '2000':['arena','none','serif','white'], 'alemi':['arena','none','script','white'],
 'tasca-el-pollo-186':['carmin','none','serif','white'], 'orange-costa-sl':['azul','none','sans','white'],
 'cesar-ruiz':['azul','none','caps','white'], 'peluqueria-estetica-unisex':['arena','none','sans','white'],
 'columbretes':['mar','none','script','white'], 'il-tartufo':['cafe','none','serif','white'],
 'acta2':['azul','none','sans','white'], 'sara-tiendas':['carmin','none','script','white'],
 'supermercado-kon-tiki':['carmin','none','caps','white'],
 'biblioteca-del-mar-heliopolis':['azul','none','caps','white'],
 'jimena':['arena','linen','serif'],
 'kiosco-pizarro-playa':['mar','stripe','caps'],
 'mares-benicassim':['cielo','stripe','serif']
}
// The first pane on either side of the door shows the business activity.
// Adjacent panes can show seating, a service counter or its reception.
const displays={
 portal:['piedra','entrada'],
 juguetes:['juguetes','libreria'],merceria:['merceria','cortina'],foto:['foto','estudio'],arte:['arte','ceramica'],veterinaria:['mascotas','clinica'],
 drogueria:['belleza','tienda'],
 pub:['bar','pizarra','vino'],restaurante:['mesa','terraza','arcada','restaurante'],bar:['pizarra','bar','terraza'],pizza:['pizza','mesa','arcada'],
 cafe:['cafe','barista','terraza'],helados:['helados','barista','terraza'],panaderia:['panaderia','cafe','panaderia'],
 vino:['vino','bodega','mesa'],moda:['moda','zapatos','cortina'],oficina:['oficina','estudio'],clinica:['clinica','cortina'],
 motor:['motor','persiana','taller'],camping:['camping','hotel'],banco:['banco','cajero','cortina'],
 tienda:['tienda','mercado','fruta'],mercado:['mercado','fruta','tienda'],hogar:['hogar','madera','plantas'],
 hotel:['hotel','terraza','estudio'],peluqueria:['peluqueria','belleza'],academia:['academia','cortina'],
 ferreteria:['ferreteria','taller','persiana'],servicio:['servicio','persiana-alta'],estudio:['estudio','cortina'],
 libreria:['libreria','prensa'],souvenir:['souvenir','tienda','ceramica'],plantas:['plantas','ceramica'],
 belleza:['belleza','cortina'],deporte:['deporte','gimnasio'],tecnologia:['tecnologia','estudio'],
 ocio:['ocio','terraza'],joyeria:['joyeria','cortina']
}
const windows={
 'la-casa-del-arroz':['arroz','arcada'],'kiosco-pizarro-playa':['prensa-local','libreria'],
 'mamma-luisa':['helados','barista','luneta'],'monasteri-de-aleix':['cafe','terraza'],'florencia':['helados','luneta'],
 'la-manduca':['arcada','mesa','pizarra'],'vin-up':['bodega','mesa'],'asoko':['mesa','madera'],
 'botavara':['terraza','pizarra','cafe'],'carmelitano':['bodega','vino','bodega'],
 'ujibike':['bicis','taller'],'energy-bike':['bicis','bicis'],'kristal-bolera':['ocio'],
 'art-on-you':['gimnasio'],'yoga-beyond':['gimnasio'],'gorilla-box-benicassim':['gimnasio','taller','gimnasio'],
 'piscina-municipal':['gimnasio'],'mas-dels-frares':['gimnasio'],'dulcemelo':['dulces','tienda'],
 'pata-de-elefante':['joyeria'],'calzados-herjovi':['zapatos','moda'],
 'benikarts':['taller','ocio'],'el-lavadero':['persiana','taller'],'aqua':['ferreteria'],
 'pinturas-benicassim':['ferreteria'],'cooperativa-san-antonio':['mercado','plantas'],
 'taberna-la-nina':['pizarra'],'torreon':['arcada','mesa','terraza'],'jimena':['terraza','pizarra','mesa']
}
export function display(store,j,door){
 const {id,trade,seed}=store
 const dining=['restaurante','vino','pizza','cafe','bar'].includes(trade)
 if(j===door)return panels.indexOf(dining?'francesa':['banco','academia','clinica','servicio','hotel'].includes(trade)?'piedra':'entrada')
 const choices=windows[id]||displays[trade]||[trade]
 const idx=j-(door>=0&&j>door?1:0)
 const shift=dining&&!windows[id]&&trade!=='cafe'&&trade!=='pizza'?seed%choices.length:0
 return panels.indexOf(choices[(idx+shift)%choices.length])
}
export function design(item,number,count){
 const {id,trade}=item
 let seed=5
 for(const c of id)seed=(Math.imul(seed,31)+c.codePointAt(0))>>>0
 const list=bands[trade]||neutral
 const service=['oficina','estudio','foto','veterinaria','servicio','clinica','academia','tecnologia','motor','banco','farmacia'].includes(trade)
 const [scheme,shade,type,house]=tailored[id]||[]
 const palette=colors[scheme||list[seed%list.length]]
 const awning=crossingShops.includes(id)||bayerShops.includes(id)||tomasShops.includes(id)||pinarShops.includes(id)?'none':shade||(service||seed%5===1?'none':['solid','stripe','linen'][seed%3])
 const font=type||(service?'sans':['caps','serif','thin','sans','lower'][Math.floor(seed/4)%5])
 return {id,number,count,seed,trade,palette,awning,font,house,elevation:elevations.indexOf(id)}
}
