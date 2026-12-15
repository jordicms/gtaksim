import views from '../data/vistas-comercio.json' with {type:'json'}
import {shopGroup,shopGroups,trades} from '../src/shopRoutes.js'

const notes={
 pollo:["Todo Benicàssim, abril de 2023","https://todobenicassim.com/los-entresijos-de-la-nueva-apertura-de-la-tasca-el-pollo/"],
 pizzeria2000:["Pizzería 2000","https://www.pizzeria2000.es/"],
 italiano220:["Turismo, guía de 2024","https://turismo.benicassim.es/wp-content/uploads/2024/10/GUIA-MIC-2024_06.pdf#page=58"],
 tartufo:["Il Tartufo","https://www.cylex.es/benicassim/il-tartufo-14568765.html"],
 qh194:["Ayuntamiento, 2025","https://ayto.benicassim.es/wp-content/uploads/2025/03/BASES-QUISCO-BAR-.pdf#page=6"],
 "mapa-pollo-162":["Ubicación","https://www.google.com/maps/search/?api=1&query=Restaurante%20Tasca%20El%20Pollo%20162%20Benic%C3%A0ssim"],
 "mapa-orange":["Ubicación","https://www.google.com/maps/search/?api=1&query=Oficinas%20Orange%20Costa%20Estoril%20188%20Benic%C3%A0ssim"],
 "mapa-il-tartufo":["Ubicación","https://www.google.com/maps/search/?api=1&query=Il%20Tartufo%20Ferrandis%20Salvador%20220%20Benic%C3%A0ssim"],
 "mapa-raffaele":["Ubicación","https://www.google.com/maps/search/?api=1&query=Restaurante%20Raffaele%20D.R.%20220%20Benic%C3%A0ssim"],
 "mapa-columbretes":["Ubicación","https://www.google.com/maps/search/?api=1&query=Columbretes%20playa%20194%20Benic%C3%A0ssim"],
 bibliohelio:["Cultura","https://cultura.benicassim.es/espacio/heliopolis/"],
 helio:["Turismo","https://turismo.benicassim.es/playas/playa-heliopolis/"],
 "mapa-bora-bora":["Ubicación","https://www.google.com/maps/search/?api=1&query=Bora%20Bora%20Ferrandis%20Salvador%20194%20Benic%C3%A0ssim"],
 pubs:["Pubs de Benicàssim","https://turismo.benicassim.es/servicios/servicios-esenciales/pubs/"],
 blues:["Festival de blues 2026","https://benicassimparaiso.es/wp-content/uploads/2026/05/Programa-Benicassim-Blues-Festival-2026.pdf#page=1"],
 doble:["Los dos accesos","https://eltinglaobenicasim.com/cenar-y-copas-benicassim/"],
 fuit:["Páginas Amarillas","https://www.paginasamarillas.es/f/benicassim-benicasim/pub-fuit-fuio_236324307_000000001.html"],
 acapulco:["Barberà, 7","https://es.restaurantguru.com/Acapulco-Benicassim"],
 bufambo:["Bufambo","https://bufambo.wordpress.com/"],
 carino:["Cambio de nombre","https://es.restaurantguru.com/BUFAMBO-Dance-Club-Benicassim-Benicassim"],
 piace:["Pasticcio","https://pasticcio-benicassim.com/"],
 cincuatro:["Neutral","https://www.neutralshowroom.com/contact"],
 maranya:["Xarxa Jove","https://xarxajove.info/mapa-de-recursos/espais/la-maranya-centre-civic/"],
 javorem:["Javorem","https://www.javorem.org/about-us"],
 antigua:["Guía turística de 2020","https://turismo.benicassim.es/wp-content/uploads/2024/04/guia_servicios_beni_2020.pdf#page=24"],
 domicilio:["Sedano Interiorismo","https://www.es.muebles.one/castellon/benicassim-benicasim/sedano-interiorismo"],
 "mapa-piropo":["Ubicación","https://www.google.com/maps/search/?api=1&query=Piropo%20pub%20Benic%C3%A0ssim"],
 "mapa-la-lluna":["Ubicación","https://www.google.com/maps/search/?api=1&query=La%20Lluna%20Lounge%20Benic%C3%A0ssim"],
 "mapa-jinete-palido":["Ubicación","https://www.google.com/maps/search/?api=1&query=Pub%20Jinete%20P%C3%A1lido%20Benic%C3%A0ssim"],
 "mapa-pipes-i-carasses":["Ubicación","https://www.google.com/maps/search/?api=1&query=Pipes%20i%20Carasses%20Benic%C3%A0ssim"],
 "mapa-casablanca":["Ubicación","https://www.google.com/maps/search/?api=1&query=Casablanca%20mil%20y%20una%20noches%20Benic%C3%A0ssim"],
 "mapa-kaotico":["Ubicación","https://www.google.com/maps/search/?api=1&query=Ka%C3%B3tico%20night%20club%20Benic%C3%A0ssim"],
 "mapa-ay-carino":["Ubicación","https://www.google.com/maps/search/?api=1&query=Ay%20Cari%C3%B1o%20BNKSIM%20Benic%C3%A0ssim"],
 "mapa-select":["Ubicación","https://www.google.com/maps/search/?api=1&query=Restaurante%20Select%20Benic%C3%A0ssim"],
 "mapa-tobiko":["Ubicación","https://www.google.com/maps/search/?api=1&query=Tobiko%20restaurante%20Benic%C3%A0ssim"],
 "mapa-pasticcio":["Ubicación","https://www.google.com/maps/search/?api=1&query=Pasticcio%20Benic%C3%A0ssim"],
 "mapa-sedano":["Ubicación","https://www.google.com/maps/search/?api=1&query=Sedano%20Interiorismo%20Benic%C3%A0ssim"],
 "mapa-benicas-asesores":["Ubicación","https://www.google.com/maps/search/?api=1&query=Benicas%20Asesores%20Benic%C3%A0ssim"],
 "mapa-acapulco":["Ubicación","https://www.google.com/maps/search/?api=1&query=Acapulco%20Benic%C3%A0ssim"],
 "mapa-el-corb":["Ubicación","https://www.google.com/maps/search/?api=1&query=El%20Corb%20Benic%C3%A0ssim"],
 "mapa-l-anden":["Ubicación","https://www.google.com/maps/search/?api=1&query=L'And%C3%A9n%20Bar%20Benic%C3%A0ssim"],
 salut:["Ayuntamiento · Centro de salud","https://ayto.benicassim.es/salud-publica/"],
 jardines:["Jardines de Benicàssim, pág. 14","https://ayto.benicassim.es/wp-content/uploads/2021/12/catalogo_jardines_de_benicassim.pdf#page=14"],
 oii:["Turismo, pág. 53","https://turismo.benicassim.es/wp-content/uploads/2024/05/SERVICIOS.pdf#page=53"],
 oii2:["Restaurante","https://es.restaurantguru.com/oii-sushi-bar-Benicassim"],
 telepizza:["Telepizza","https://ayto.benicassim.es/wp-content/uploads/2026/01/programa-enero26_web.pdf#page=41"],
 "mapa-oii-sushi":["Ubicación","https://www.google.com/maps/search/?api=1&query=Oii%20sushi%20bar%20Benic%C3%A0ssim"],
 tauroWeb:["Caravanas Tauro","https://caravanastauro.com/"],
 gaira:["La Gaira","https://www.todobares.com/bar/la-gaira-pub-benicssim-benicasimbenicassim/"],
 heliodoro:["Cerrajería","https://www.cylex.es/benicassim/cerrajer%C3%ADa-met%C3%A1lica-y-art%C3%ADstica-heliodoro-ballesteros-12518838.html"],
 lucio:["Ficha de Tasca Lucio","https://www.google.com/maps/search/?api=1&query=Tasca%20Lucio%20Estatut%2011%20Benic%C3%A0ssim"],
 tascaNova:["Turismo de Castellón","https://www.turismodecastellon.com/es/informacion-practica/restaurantes"],
 "mapa-muebles-bellido":["Ubicación","https://www.google.com/maps/search/?api=1&query=Muebles%20Bellido%20Guimer%C3%A0%20Benic%C3%A0ssim"],
 "mapa-electricidad-fuentes":["Ubicación","https://www.google.com/maps/search/?api=1&query=Electricidad%20Fuentes%20Benic%C3%A0ssim"],
 "mapa-elvetia":["Ubicación","https://www.google.com/maps/search/?api=1&query=Centro%20de%20Est%C3%A9tica%20Elvetia%20Benic%C3%A0ssim"],
 "mapa-bar-malaje":["Ubicación","https://www.google.com/maps/search/?api=1&query=Bar%20Malaje%20Benic%C3%A0ssim"],
 "mapa-tic-toc":["Ubicación","https://www.google.com/maps/search/?api=1&query=Tic%20Toc%20Bar%20Restaurante%20Benic%C3%A0ssim"],
 "mapa-sport-salut":["Ubicación","https://www.google.com/maps/search/?api=1&query=Gimnasio%20Esport%20Salut%20Benic%C3%A0ssim"],
 "mapa-carpinteria-lopez":["Ubicación","https://www.google.com/maps/search/?api=1&query=Carpinter%C3%ADa%20L%C3%B3pez%20Isaac%20Peral%20Benic%C3%A0ssim"],
 "mapa-caravanas-tauro":["Ubicación","https://www.google.com/maps/search/?api=1&query=Caravanas%20Tauro%20Benic%C3%A0ssim"],
 "mapa-minim":["Ubicación","https://www.google.com/maps/search/?api=1&query=Minim%20Ferrandis%20Salvador%20238%20Benic%C3%A0ssim"],
 "mapa-antonio-mata":["Ubicación","https://www.google.com/maps/search/?api=1&query=Antonio%20Mata%20Avenida%20Castell%C3%B3%20Benic%C3%A0ssim"],
 "mapa-nanos":["Ubicación","https://www.google.com/maps/search/?api=1&query=Nanos%20Crist%C3%B3bal%20Col%C3%B3n%20Benic%C3%A0ssim"],
 "mapa-nomadas-kids":["Ubicación","https://www.google.com/maps/search/?api=1&query=N%C3%B3madas%20Kids%20Benic%C3%A0ssim"],
 nomadas:["Nómadas Kids","https://nomadaskids.com/legal"],
 maria:["María Pardo","https://www.mariapardoveterinarios.com/"],
 degusto:["DeGusto","https://degustobenicassim.com/"],
 salud:["Turismo y salud","https://turismo.benicassim.es/servicios/servicios-esenciales/clinicas-salud/"],
 viajes:["Turismo y viajes","https://turismo.benicassim.es/lugar/b-the-travel-brand/"],
 bono:["Bonos de Benicàssim","https://bonosbenicassim.es/establecimientos-adheridos-al-programa"],
 bono2:["Bonos de Benicàssim","https://bonosbenicassim.es/establecimientos-adheridos-al-programa/pagina2"],
 centeco:["Centeco","https://www.centeco.es/contacto/"],
 reber:["Anuncio municipal","https://ayto.benicassim.es/wp-content/uploads/2026/01/programa-enero26_web.pdf#page=40"],
 casagencia:["Casagencia","https://www.casagencia.com/"],
 dental:["Clínica Dental","https://clinicadentalbenicasim.com/"],
 casaJuan:["Guía municipal","https://turismo.benicassim.es/wp-content/uploads/2024/10/GUIA-MIC-2024_06.pdf#page=54"],
 celia:["Casa Celia","https://es.restaurantguru.com/Braseria-Casa-Celia-Benicassim"],
 antonio:["Tienda de Antonio Mata","https://www.antoniomata.com/es/"],
 "mapa-centeco-coop-v":["Ubicación","https://www.google.com/maps/search/?api=1&query=CENTECO%20CV%20Benic%C3%A0ssim"],
 "mapa-reber":["Ubicación","https://www.google.com/maps/search/?api=1&query=Reber%20climatizaci%C3%B3n%20Benic%C3%A0ssim"],
 "mapa-bessones-patch":["Ubicación","https://www.google.com/maps/search/?api=1&query=Bessones%20Patch%20Benic%C3%A0ssim"],
 "mapa-clinica-dental":["Ubicación","https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica%20Dental%20Benic%C3%A0ssim%2056%20Benic%C3%A0ssim"],
 "mapa-casagencia-inmobiliaria":["Ubicación","https://www.google.com/maps/search/?api=1&query=Casagencia%20inmobiliaria%20Benic%C3%A0ssim"],
 "mapa-casa-juan":["Ubicación","https://www.google.com/maps/search/?api=1&query=Casa%20Juan%20restaurante%20Benic%C3%A0ssim"],
 "mapa-casa-celia":["Ubicación","https://www.google.com/maps/search/?api=1&query=Braser%C3%ADa%20Casa%20Celia%20Benic%C3%A0ssim"],
 "mapa-orbe":["Ubicación","https://www.google.com/maps/search/?api=1&query=Orbe%20Podolog%C3%ADa%20Benic%C3%A0ssim"],
 casal:['Ayuntamiento','https://ayto.benicassim.es/casal-jove/'],
 also:['Also','https://www.alsorestaurant.com/'],
 alsoMapa:['Ubicación','https://www.google.com/maps/search/?api=1&query=ALSO+Restaurant+Benic%C3%A0ssim'],
 tecno:['Maxitiendas','https://maxitiendas.es/tienda/tecno-shop-benicasim'],
 drogueria:['Páginas Amarillas','https://www.paginasamarillas.es/f/benicasim-benicassim/coloner_017782921_000000001.html'],
 montgarri:['La Montgarri','https://es.restaurantguru.com/La-Piccolina-Benicasim-Benicassim'],
 fiestas26:['Sant Antoni 2026','https://turismo.benicassim.es/wp-content/uploads/2026/01/Programa-de-Festes-Sant-Antoni-%C2%B426_web.pdf#page=40'],
 petshop:['Natural Petshop','https://naturalpetshop.es/sobre-nosotros'],
 india:['Guía municipal','https://turismo.benicassim.es/wp-content/uploads/2024/10/GUIA-MIC-2024_06.pdf#page=53'],
 benitravel:['Benitravel','https://www.busqueda-local.es/benicassim/viajes-benitravel-aXX5gd.html'],
 villaJuana:['Villa Juana','https://villa-juana.com/contacto/'],
 villaJuanaMapa:['Ubicación','https://www.google.com/maps/search/?api=1&query=Villa+Juana+Benic%C3%A0ssim'],
 fuentes:['Electricidad Fuentes','https://electricidadfuentes.es/contacto/'],
 argentina:['Xarxa Jove','https://xarxajove.info/es/mapa-de-recursos/espacios/albergue-juvenil-argentina-benicassim/'],
 paco:['El Rincón de Paco','https://www.cylex.es/benicassim/el-rinc%C3%B3n-de-paco-14341754.html'],
 botavara:['Ubicación en la playa','https://www.google.com/maps/search/?api=1&query=Botavara+Escuela+de+Vela+Benic%C3%A0ssim'],
 guia:['Guía municipal','https://turismo.benicassim.es/wp-content/uploads/2026/04/GUIA_Benicassim_2025_ES_web.pdf#page=18'],
 bancos:['Turismo','https://turismo.benicassim.es/servicios/servicios-esenciales/bancos/'],
 servicios:['Servicios','https://turismo.benicassim.es/wp-content/uploads/2024/05/SERVICIOS.pdf#page=52'],
 azahar:['Azahar','https://www.azaharcamping.com/restaurante-y-eventos'],
 rogesmar:['Rogesmar','https://rogesmar.com/donde-estamos/'],
 fiestas:['Ayuntamiento','https://ayto.benicassim.es/wp-content/uploads/2024/09/programa-septiembre24_FINAL-web.pdf#page=20'],
 mamma:['Mamma Luisa','https://www.mammaluisa.es/'],
 albades:['Albades','https://www.hotelalbades.com/contacto/'],
 tramontana:['Tramontana','https://hoteltramontana.com/contacto/'],
 eco:['Avenida','https://www.hotelecoavenida.com/'],
 vista:['Vista Alegre','https://www.hotelvistalegre.com/'],
 iberflat:['Iberflat','https://iberflat.es/benicassim/']
}
const page='https://jordicms.github.io/gtaksim/index.html?vista=local-'
const link=(text,url)=>'['+text+']('+url+')'
const pano=([lat,lon,angle,lens])=>'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+lat+','+lon+'&heading='+angle+'&fov='+lens
const method={portal:'Portal',osm:'OSM',ficha:'Ficha',tramo:'Tramo',revision:'Revisada'}
export function source(ref){
 const [group,code]=ref.split('/')
 if(group==='c')return link('Comercio','https://comercio.benicassim.es/item/'+code+'/')
 if(group==='r'||group==='h')return link(group==='r'?'Restauración':'Alojamiento','https://turismo.benicassim.es/lugar/'+code+'/')
 if(group==='o'&&/^[nw]\d+$/.test(code))return link('OSM','https://www.openstreetmap.org/'+(code[0]==='n'?'node/':'way/')+code.slice(1))
 if(/^sv\d+$/.test(ref))return link('Vista '+ref.slice(2),pano(views[Number(ref.slice(2))-1]))
 if(!notes[ref])throw Error('Falta la fuente de '+ref)
 return link(...notes[ref])
}
const sortKey=row=>row.name.normalize('NFD').toLowerCase().replace(/[^a-z0-9 ]/g,'')+' '+row.id
export function guide(items,rows){
 const directory=new Map(rows.map(r=>[r.id,r]))
 const groups=shopGroups
 const counts=groups.map(name=>items.filter(t=>shopGroup(t.trade)===name).length)
 const uris=[...new Set(items.flatMap(t=>t.sources))]
 const count=group=>uris.filter(v=>v.startsWith(group+'/')).length
 const entries=[
  '# Brisa · Comercios de Benicàssim',
  '',
  groups.map((name,i)=>link(name+' · '+counts[i],'#'+name.toLowerCase())).join(' · ')+' · [Vistas de calle](#vistas-de-calle) · [Callejero](CALLEJERO.md)',
  '',
  '**'+rows.length+' destinos en el juego.** Abre un nombre para ver la fachada a pie. En **J → Viajes** elige el grupo o busca en **Todos**. El botón **GPS** marca la ruta desde tu posición. Al aparcar, baja con **E** para seguir a pie. **V** alterna la primera persona y **B** y **N** recorren la lista.',
  '',
  'La selección del 15 de diciembre de 2026 cruza '+count('c')+' fichas de [Comercio](https://comercio.benicassim.es/item/), '+count('r')+' de [Restauración](https://turismo.benicassim.es/restaurantes/), '+count('h')+' de [Alojamientos](https://turismo.benicassim.es/alojamientos/) y '+count('o')+' referencias de [OpenStreetMap](https://www.openstreetmap.org/copyright) con otras publicaciones. Un local puede tener varias fuentes y una marca puede tener varias sucursales. Se han agrupado las fichas duplicadas de una misma dirección y se han omitido actividades sin un frente identificable.',
  '',
  'Las imágenes son recreaciones dibujadas para Brisa. Los directorios y las vistas de calle pueden corresponder a años distintos. Las denominaciones, las fachadas y los negocios abiertos pueden haber cambiado. Los escaparates, toldos, mesas y rótulos son interpretaciones artísticas. No se incluyen fotos, panoramas ni texturas de terceros.',
  '',
  'Los destinos marcados como **Recuerdo** corresponden a negocios que figuran como cerrados de forma permanente en alguna de las fuentes. Se conserva el exterior como parte de la memoria de la calle.',
  '',
  'La guía municipal sitúa **Benicàssim Home** y **Zapatería Sara** en Castelló, 62. Las vistas de calle muestran otros negocios en el bajo. El marcador de **Sedano Interiorismo** también apunta al 62, aunque la guía de comercio indica el 52, ocupado por **Pasticcio**. Puedes buscar los tres nombres y llegar al [portal](https://jordicms.github.io/gtaksim/index.html?vista=local-portal-castello-62) sin asignar a esas fichas un escaparate sin confirmar.',
  '',
  '### Locales de la playa de Heliòpolis',
  '',
  '- El 162 reúne la terraza compartida de '+source('pizzeria2000')+' y **Tasca El Pollo**. El nombre lleva también al antiguo local del 186, identificado como recuerdo. La cronología se basa en '+source('pollo')+' y las vistas 123 a 125. **Alemi** figura bajo la antigua tasca en '+source('c/alemi')+'.',
  '- En el 188 se ve el azul de Orange Costa y el cartel de Estoril I y II. Las dos fichas contiguas de inmobiliaria y peluquería tienen ese número, pero su reparto entre los paños y sus escaparates son interpretaciones.',
  '- Se ha situado **Columbretes** frente al 194 según '+source('qh194')+' y la '+source('mapa-columbretes')+' con fotos de la cubierta. El punto de OpenStreetMap está unos 78 m más al norte. Los quioscos y terrazas de temporada se representan en verano.',
  '- La placa azul de **Acta2** queda al norte de la puerta blanca del 220. Al sur se ve **Raffaele** en noviembre de 2024. Su ficha aparece cerrada. La '+source('mapa-il-tartufo')+' y '+source('tartufo')+' confirman **Il Tartufo** en el mismo número. Se ha interpretado el local actual sobre la antigua terraza sin confirmar la distribución interior de la finca.',
  '- **Sara Tiendas** se identifica por el letrero rojo y la carta de paellas a la izquierda de la persiana del 240 B. **Minim** ocupa el frente de la finca en el número 238.',
  '',
  '### Los pubs y las terrazas',
  '',
  'La sección **Pubs** reúne los doce locales de '+source('pubs')+', '+source('gaira')+' y la discoteca junto a Aquarama. Los destinos se abren al anochecer. Los rótulos recrean momentos distintos de la vida del barrio. La presencia de un local en Brisa no indica su actividad actual.',
  '',
  '- **El Tinglao** tiene '+source('doble')+'. El pub da a Sant Tomàs, 16 y el restaurante con jardín a Josep Barberà i Ceprià, 4. Se cuentan dos llegadas al mismo negocio.',
  '- **Piropo** figura en Els Dolors, 46 en Turismo y en el '+source('blues')+'. La ficha con fotos indica el 48. La fachada se coloca junto a La Maranya y el buscador acepta los dos números.',
  '- **La Lluna** conserva las letras altas junto al balcón y **Select** el bajo gris visible en la foto de 2023. La vista antigua todavía muestra el bajo rojo. **Jinete Pálido** y **Kaótico** aparecían como cerrados temporalmente en las fichas del mapa consultadas.',
  '- **Fuit Lounge** figura en el número 2 en Turismo. El rótulo y '+source('fuit')+' confirman la zona del 28. En Barberà, 7, se conserva la entrada de madera de **Acapulco** y se admite la grafía municipal Acapulpo.',
  '- En Santa Àgueda, 8, la imagen de 2017 conserva **El Niu**. Turismo recoge **Bufambo** y la ficha con fotos se llama ahora **Ay Cariño**. Los tres nombres llevan al mismo sitio.',
  '- En la esquina de Barcelona, 4, el rótulo visible en 2024 es el de **Tobiko**. El punto cercano de Tasca Instinto se conserva como búsqueda de esa esquina. El acceso a **Casablanca** queda al otro lado del jardín.',
  '',
  '## Cómo leer las ubicaciones',
  '',
  'La columna de referencia identifica el punto de partida para buscar la fachada. El enlace abre el lugar en el juego. Para las direcciones sin número se muestra la vía o la zona más próxima cuando se conoce.',
  '',
  '| Referencia | Criterio | Locales |',
  '|---|---|---:|',
  ...Object.entries({
    portal:'Número de la calle en [Direcciones del Catastro](https://www.catastro.hacienda.gob.es/INSPIRE/Addresses/12/12028-BENICASIM%20BENICASSIM/A.ES.SDGC.AD.12028.zip).',
    osm:'Punto o contorno de OpenStreetMap.',
    ficha:'Marcador del directorio municipal.',
    revision:'Ubicación ajustada a mano al comparar las fuentes.',
    tramo:'Posición aproximada en la calle o el complejo.'
  }).map(([id,note])=>'| '+method[id]+' | '+note+' | '+items.filter(r=>r.via===id).length+' |'),
  '',
  'La referencia y el punto dibujado pueden diferir. El generador busca la pared visible más próxima compatible con la vía, los demás locales y el paso libre. Un portal puede dar a un patio, compartir número con un edificio o quedar en otro lateral de la finca. Consulta [las referencias originales](data/comercio.json), [las posiciones del juego](data/locales.json) y [el generador](scripts/comercios.mjs).',
  '',
  'En Sant Tomàs, 110, **Natural Petshop** es la tienda en línea de [Flora i Fauna](https://naturalpetshop.es/sobre-nosotros). En el 124, dos fichas sitúan una panadería en la misma dirección. Se dibuja un único bajo con el nombre de **Amori e Sapori** y se conserva la búsqueda de La Dolçoreta. En la plaça de l’Estació se puede buscar tanto **La Montgarri** como La Piccolina. Los enlaces anteriores siguen funcionando.',
  '',
  '## Vistas de calle',
  '',
  'Estos puntos de Google Street View sirvieron para estudiar los materiales y las proporciones. La fecha es la observada durante la revisión. El visor puede abrir una captura más reciente o una posición cercana.',
  '',
  '| Vista | Captura | Detalles observados |','|---|---|---|'
 ]
 views.forEach((v,i)=>entries.push('| '+link(i+1+' · '+v[4],pano(v))+' | '+(v[6]||'noviembre de 2024')+' | '+v[5]+' |'))
 for(const name of groups){
   entries.push('','## '+name,'','| Local en Brisa | Actividad | Dirección o zona | Referencia | Fuentes |','|---|---|---|---|---|')
   const section=items.filter(t=>shopGroup(t.trade)===name).sort((a,b)=>sortKey(a)<sortKey(b)?-1:1)
   for(const t of section){
     const row=directory.get(t.id)
     if(!row||!trades[t.trade]||!method[t.via])throw Error('Ficha incompleta de '+t.id)
     entries.push('| '+[link(t.name,page+t.id)+(t.memory?' · **Recuerdo**':''),trades[t.trade],row.address,method[t.via],t.sources.map(source).join(' · ')].join(' | ')+' |')
   }
 }
 entries.push('','© Colaboradores de OpenStreetMap, [ODbL](https://opendatacommons.org/licenses/odbl/1-0/). Cartografía y direcciones de la Dirección General del Catastro. [Procedencia de la base cartográfica](README.md).')
 return entries.join('\n')+'\n'
}
