// All lettering is set in type on an original canvas. RGB is reflected
// colour, the alpha channel distinguishes glass from masonry and lettering.
export const panels=['entrada','persiana','restaurante','bar','vino','cafe','panaderia','helados','pizza','fruta',
 'tienda','mercado','moda','belleza','peluqueria','joyeria','optica','farmacia','clinica','plantas',
 'libreria','hogar','mascotas','estudio','oficina','tecnologia','deporte','motor','ferreteria','servicio',
 'prensa','souvenir','hotel','banco','camping','ocio','academia','lavanderia','cortina','bodega',
 'terraza','francesa','celosia','madera','arcada','piedra','persiana-alta','luneta',
 'mesa','cajero','pizarra','taller','barista','gimnasio','bicis','ceramica','dulces','zapatos','prensa-local','arroz']
export const tile=256,signHeight=48,columns=16,rows=Math.ceil(panels.length/columns)
export const width=tile*columns
export const atlasSize=count=>[width,signStart+Math.ceil(count/columns)*signHeight]
export const paneTile=n=>[n%columns*tile,Math.floor(n/columns)*tile,tile,tile]
export const signTile=n=>[n%columns*tile,signStart+Math.floor(n/columns)*signHeight,tile,signHeight]
export const shoreShops=['el-rincon-de-paco','rogesmar-av-ferrandis-salva','itinerantur',
  'albergue-argentina','belgica','botavara']
export const townShops=['red-burger','casal-jove','hotel-canada','la-manduca','amori-e-sapori',
 'montesol','farmacia-alfredo-garcia','estanco-2','flora-i-fauna','coinbe',
 'estanco-1','la-cullereta','asoko','floristeria-isabel','el-lipizano',
 'taste-of-india','mena','vin-up','symple','avi',
 'nacher','villa-juana','benitravel','la-piccolina','tecno-shop',
 'coloma','monasteri-de-aleix','florencia','vacachopo','asmcasas']
export const elevations=['veintiseis','la-taverna','4-bis-bistro','carmelitano','la-vina','antonio-mata',
 'restaurante-azahar','intelier-bonaire','hotel-albades','camping-florida','servigroup-trinimar','hotel-sunna',...shoreShops,...townShops]
// Preserve the wide elevations at full resolution, then pack the smaller
// town premises more closely. One material covers all three kinds of tile.
const large=24,perRow=columns/2,compact=192
const smallStart=(rows+large/perRow)*tile,across=Math.floor(width/(compact*2))
export const signStart=smallStart+Math.ceil((elevations.length-large)/across)*compact
export function elevationTile(i){
 if(i<large)return [i%perRow*tile*2,(rows+Math.floor(i/perRow))*tile,tile*2,tile]
 const j=i-large
 return [j%across*compact*2,smallStart+Math.floor(j/across)*compact,compact*2,compact]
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
 bar:['negro','tinto','azulejo','botella','carmin','marfil'],restaurante:['marfil','pizarra','botella','cobre','negro','cafe','aceituna'],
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
 'hotel-bosquemar':['blanco','none','thin','slate'],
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
 'servigroup-trinimar':['cielo','none','caps','balear'],
 'intelier-bonaire':['cobre','none','serif','clay'],
 'intelier-orange':['naranja','none','thin','balear'],
 'el-palasiet':['azulejo','none','caps','dune'],
 'hotel-avenida':['azulejo','solid','serif','white'],
 'hotel-eco-avenida':['verde','none','thin','classic'],
 'hotel-tramontana':['cielo','linen','serif','balear'],
 'finca-los-pinos':['aceituna','none','caps','classic'],
 'hotel-la-torre':['marfil','none','caps','white'],
 'hotel-bersoca':['cielo','solid','serif','white'],
 'albergue-argentina':['cielo','none','caps','balear'],
 'hostal-garamar':['azulejo','none','sans','white'],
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
 'telepizza':['carmin','none','lower'],
 'repsol':['naranja','none','caps'],
 'symple':['beige','linen','lower','terra'],
 'asoko':['negro','none','thin','terra'],
 'lagarto-lagarto':['blanco','none','serif','classic'],
 'mone-co':['marfil','linen','serif','classic'],
 'avi':['hierro','none','caps','brick'],
 'optica-ana-marti':['blanco','none','thin','brick'],
 'opticaudio':['azul','none','lower','brick'],
 'azahar-1991':['negro','none','serif'],
 'orange':['naranja','none','lower'],
 'druni':['negro','none','caps'],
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
 'mama-bio-av-castello-56':['aceituna','none','lower'],
 'la-llar':['cobre','linen','serif'],
 'el-campanar':['pizarra','linen','caps'],
 'mercadona-av-de-castello':['mercado','none','caps'],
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
 'jimena':['arena','linen','serif'],
 'kiosco-pizarro-playa':['mar','stripe','caps'],
 'mares-benicassim':['cielo','stripe','serif']
}
// The first pane on either side of the door shows the business activity.
// Adjacent panes can show seating, a service counter or its reception.
const displays={
 drogueria:['belleza','tienda'],
 restaurante:['mesa','terraza','arcada','restaurante'],bar:['pizarra','bar','terraza'],pizza:['pizza','mesa','arcada'],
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
 'pata-de-elefante':['joyeria'],'druni':['belleza','belleza'],'calzados-herjovi':['zapatos','moda'],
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
 const service=['oficina','estudio','servicio','clinica','academia','tecnologia','motor','banco','farmacia'].includes(trade)
 const [scheme,shade,type,house]=tailored[id]||[]
 const palette=colors[scheme||list[seed%list.length]]
 const awning=shade||(service||seed%5===1?'none':['solid','stripe','linen'][seed%3])
 const font=type||(service?'sans':['caps','serif','thin','sans','lower'][Math.floor(seed/4)%5])
 return {id,number,count,seed,trade,palette,awning,font,house,elevation:elevations.indexOf(id)}
}
