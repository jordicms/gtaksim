import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {trips} from '../src/trips.js'
const [folder,out='Brisa-Comparativa.html',route='desert']=process.argv.slice(2)
const streets={
 cenas:{title:"Miradores",views:[
  ["la-cancela-del-desert","En la bifurcación, la cancela verde se recoge junto al muro de piedra."],
  ["entre-pinos-y-bancales","Dos caminos entre los pinos llevan a las plazas junto al comedor."],
  ["local-desierto-de-las-palmas","Desde la explanada se distinguen los dos cuerpos de la izquierda y la galería de la derecha."],
  ["los-cubiertos-del-desierto","La teja cubre el toldo de los dos cubiertos y los maceteros flanquean la entrada."],
  ["el-comedor-de-cristal","La cristalera queda a ras de las losas de piedra."],
  ["a-la-sombra-de-las-lonas","Los paños de lona se recogen por separado entre los travesaños."],
  ["tras-el-comedor","Al salir del pasillo aparecen las sombrillas de la terraza trasera."],
  ["la-terraza-del-mirador","Desde la primera mesa del mirador se ven los comensales junto al pretil."],
  ["el-ultimo-pino","La barandilla se interrumpe en un pilar de la esquina que mira al mar."],
  ["la-curva-de-bruno","El farol blanco y el zócalo de tres colores señalan el acceso desde la curva."],
  ["bajo-el-canizo","El cañizo sigue la pendiente y el comedor se apoya en una terraza horizontal."],
  ["desde-la-carretera-del-desert","La puerta estrecha del pinar da al porche de Bruno."],
  ["local-bruno","La galería baja de ladrillo deja ver la planta superior del restaurante."],
  ["las-letras-de-bruno","La palabra RESTAURANT ocupa la parte alta del paño entre los dos faldones."],
  ["el-suelo-de-barro","Las sombrillas están recogidas junto a las mesas redondas del lado izquierdo."],
  ["un-cafe-en-bruno","Un café en la zona de sillones bajos, junto al cactus del porche."],
  ["a-dos-lados-del-comedor","Los huecos altos se repiten en el lateral que da a la ladera."],
  ["hacia-la-plana","La barandilla sigue el borde de la terraza trasera."],
  ["local-el-refugio","La cancela está enfrente del paso de peatones. La escalera lleva hasta la puerta del restaurante."],
  ["los-jarrones-del-refugio","Las hojas de hierro se abren entre los jarrones, al pie de los seis escalones."],
  ["el-faldon-ondulado","Se ve el perfil curvo de la lona desde el otro lado de la avenida."],
  ["bajo-los-arboles-del-refugio","Dos copas dan sombra a las mesas de la izquierda."],
  ["refugio-parrilla","Tras la cancela, la carta se lee junto al frontón de letras azules."],
  ["las-sillas-del-refugio","Las sillas claras, la barra y el faldón ondulado bajo la cubierta."],
  ["las-adelfas-del-cruce","Los dos huecos entre las adelfas separan el paso a pie de la entrada de coches."],
  ["el-refugio-desde-el-aparcamiento","El aparcamiento queda al otro lado de la carretera."],
  ["los-cubiertos-del-desierto","La puerta del Desierto con la calidad Eco.",true],
  ["a-la-sombra-de-las-lonas","Los travesaños y la sombra de las lonas en Eco.",true],
  ["desde-la-carretera-del-desert","El desnivel entre la carretera y el restaurante Bruno en Eco.",true],
  ["local-bruno","Las dos alturas del porche en Eco.",true],
  ["local-el-refugio","Las dos terrazas de El Refugio en Eco.",true],
  ["los-jarrones-del-refugio","La celosía, la forja y los peldaños a pie de calle en Eco.",true]
 ]},
 agua:{title:"Aquarama",views:[
  ["desde-el-aparcamiento-sur","La aguja de la lanzadera y los tejados de los vestuarios se ven desde las plazas del sur."],
  ["local-aquarama","El paso de peatones guía al visitante entre las taquillas y el puesto de atención al cliente."],
  ["el-sol-de-aquarama","La galería blanca y los dos mostradores comparten la cubierta verde."],
  ["los-tornos-del-parque","Las barandillas de los seis pasos dejan sitio para entrar y salir a pie."],
  ["el-plano-del-parque","El plano bajo el alero se dibuja a partir de las piscinas y los caminos del juego."],
  ["la-burguesa","Los tres mostradores de La Burguesa siguen el giro de la galería."],
  ["cubos-locos","El cubo rojo vierte agua entre los soportes del canal de entrada."],
  ["entre-las-sombrillas","Las dos hileras de tumbonas miran hacia la piscina de olas."],
  ["piscina-de-olas","La cresta de la ola empuja a los bañistas y se desvanece junto al borde."],
  ["cala-pirata","La vela de rayas, la bandera y el tobogán de popa de Cala Pirata."],
  ["el-kraken","Los ocho tentáculos del pulpo asoman por debajo de las pistas."],
  ["la-boa","La serpiente verde y amarilla está en el mismo vaso que el pulpo."],
  ["dunas-surf","Los seis carriles azules desembocan junto a los dos tubos del lado de la valla."],
  ["rio-aventura","La curva del río vuelve sobre sí misma junto a Black Hole."],
  ["los-enrollados","Bucle y Tornado desembocan en el mismo vaso."],
  ["la-espiral-de-wow","Los tramos blancos y verdes de WOW se cruzan a distintas alturas."],
  ["el-salto-del-diablo","La caída de la pista roja arranca a treinta metros de la piscina."],
  ["las-minidunas","Cuatro canales cortos al lado de los kamikazes."],
  ["twin-twister","El color de cada tubo acompaña la bajada desde la plataforma hasta la piscina."],
  ["el-remolino","El embudo de ocho sectores vierte en el canal de frenado."],
  ["los-lagos","La lanzadera y el merendero se ven al otro lado de Los Lagos."],
  ["chiquilandia","Tres paraguas de agua rodean las dos rampas pequeñas."],
  ["la-pergola-del-parque","Las mesas bajo los tejadillos verdes quedan junto a los árboles y el quiosco."],
  ["space-shot","Los tres pilares de la torre y las crucetas se distinguen sobre el cielo."],
  ["la-plataforma-azul","La plataforma azul tiene tres filas de asientos rojos."],
  ["local-aquarama","El sol, las letras y las ventanas de las taquillas en Eco.",true],
  ["piscina-de-olas","La piscina y el perfil de las bajadas en Eco.",true],
  ["dunas-surf","Los seis carriles de Dunas Surf en Eco.",true],
  ["la-espiral-de-wow","WOW y los dos canales blancos con detalle reducido.",true],
  ["el-remolino","El embudo y la última bajada en Eco.",true]
 ]},
 sala:{title:"Buddha",views:[
  ["tras-la-tapia-gris","Los pilares de piedra y la sombra de la cubierta marcan el acceso por el aparcamiento."],
  ["la-taquilla-del-patio","Las dos jardineras de la taquilla dejan paso entre el mostrador y el pilar suelto."],
  ["la-figura-de-perfil","La figura asoma sobre el cañizo detrás de la valla de la vía de servicio."],
  ["local-buddha-benicassim","El punto de llegada queda entre la zona de baile y el Buda."],
  ["el-mural-de-buddha","Las letras claras y el dibujo de la figura van sobre el bar, en la planta superior."],
  ["el-buda-dorado","La mano alzada, la túnica y las piernas cruzadas se recortan entre palmeras."],
  ["la-escalera-roja","Veinte escalones de terracota comunican el patio con la terraza."],
  ["entre-dos-pisos","Las tres mesas bajo la pérgola dejan un pasillo al lado de la barandilla."],
  ["la-barra-de-madera","Las guirnaldas cuelgan de los travesaños del pórtico."],
  ["los-platos-de-la-sala","Una mirada a los dos platos y a la pista desde la cabina del DJ."],
  ["la-pista-encendida","Las luces de la cabina bañan las mesas a ambos lados de la pista."],
  ["la-noche-en-la-pergola","Desde el piso superior se ve el patio al completo."],
  ["las-luces-del-buda","La luz de la pista se refleja en los pliegues de la túnica."],
  ["el-ultimo-disco","El mostrador del fondo y las botellas, pasada la medianoche."],
  ["la-taquilla-del-patio","La taquilla desde las plazas de aparcamiento en Eco.",true],
  ["el-buda-dorado","El perfil y la mano siguen siendo visibles con menor resolución.",true],
  ["la-escalera-roja","Peldaños y pasamanos de la escalera exterior en Eco.",true],
  ["la-noche-en-la-pergola","Una vista de la pista desde el piso superior en Eco.",true]
 ]},
 kart:{title:"Benikarts",views:[
  ["hacia-el-karting","A la izquierda, la linde de piedra y los olivos. A la derecha, el arranque de las plazas en espiga."],
  ["el-rotulo-de-go-karts","Las letras caladas sobre cinco montantes se leen desde el lado de la carretera."],
  ["la-caseta-de-listones","Los dos portones enrejados se abren a la terraza baja y al puesto de madera."],
  ["el-cafe-entre-palmeras","La caseta con su zócalo oscuro adelanta la línea del edificio del bar."],
  ["local-benikarts","La llegada a pie queda frente a la escalera entre las dos palmeras."],
  ["la-escalera-del-karting","Los peldaños de terracota giran a la derecha tras la puerta de barrotes."],
  ["bajo-las-letras","El solado a cuadros y las letras vistas por detrás desde la azotea."],
  ["el-tren-del-mirador","El tren y las primeras mesas de la terraza, a la altura de las ventanas."],
  ["la-grada-azul","Las dos sillas de cada mesa dejan un pasillo frente al mostrador."],
  ["tras-la-barandilla","Los huecos en la barandilla dejan ver la recta y las banderas."],
  ["los-karts-en-boxes","Dos filas de karts bajo la cubierta amarilla."],
  ["la-banda-roja","La franja roja dobla la esquina entre los vestuarios y el circuito."],
  ["el-casco-del-taller","Dos viseras azules, una bandera de cuadros y un casco pintado sobre las persianas."],
  ["el-poste-de-tiempos","El panel de tiempos junto a la curva al final de boxes."],
  ["la-parrilla-de-salida","Las marcas de salida se alternan hasta la línea a cuadros."],
  ["los-pianos-del-norte","Pianos blancos y rojos en la curva cerrada del extremo norte."],
  ["banderas-de-benikarts","Las banderas y la silueta de las torres de luz al fondo."],
  ["la-curva-de-frares","Las torres de celosía y los neumáticos siguen la curva exterior frente al café."],
  ["las-ruedas-junto-al-camino","Las ruedas quedan medio enterradas junto a la malla, al lado de las plazas."],
  ["los-focos-del-karting","Los proyectores se encienden sobre la recta cuando cae el sol."],
  ["local-benikarts","La planta del café conserva en Eco el color de las letras y las rejas de las ventanas.",true],
  ["tras-la-barandilla","El toldo de la terraza y las sillas vistas desde el extremo de la barandilla en Eco.",true],
  ["los-karts-en-boxes","Los asientos, las ruedas y los volantes de los karts en Eco.",true],
  ["la-curva-de-frares","Los pianos, las pilas de neumáticos y el letrero del circuito en Eco.",true]
 ]},
 ocio:{title:"Frares, Kristal y El Barko",views:[
  ["el-bolo-y-la-bola","El bolo amarillo y la bola roja señalan la entrada de servicio."],
  ["kristal-desde-frares","La calzada y las plazas dejan libre el acceso entre los dos setos."],
  ["los-tres-alcorques","Las tres palmeras siguen una diagonal hasta el cristal de la bolera."],
  ["entre-setos-y-columnas","La entrada vista desde la altura de los setos recortados."],
  ["el-fronton-de-kristal","Los nombres siguen las dos pendientes del frontón."],
  ["bolos-tras-el-cristal","Dos columnas con enredaderas dan paso al vestíbulo."],
  ["local-kristal-bolera","El piso de vidrio continúa a ambos lados del frontón."],
  ["por-el-porche","Un banco bajo la galería. El mural se ve al lado del puesto de bebidas."],
  ["local-el-barko","El nombre del local y el mostrador de bebidas comparten una pared clara."],
  ["patio-del-barko","Entre el porche y el césped quedan las primeras mesas."],
  ["sombrillas-de-frares","Los comensales ocupan la terraza según cae el sol."],
  ["desde-la-cabina","La terraza y la bolera vistas desde la mesa de mezclas."],
  ["cuando-abre-la-terraza","Las bombillas suspendidas sobre la terraza y las mesas de noche."],
  ["la-piscina-de-kristal","El extremo curvo de la piscina llega casi hasta el bar."],
  ["las-camas-del-fondo","Tres toldos detrás de las tumbonas y las escaleras del agua."],
  ["los-cuatro-chales","Se repiten los aleros y las contraventanas a lo largo de cuatro casas."],
  ["los-cuatro-faroles","Los faroles blancos sobre los pilares de las puertas del jardín."],
  ["el-tejado-del-porche","Los pilares de ladrillo sostienen el tejado sobre la cochera."],
  ["los-huecos-del-seto","Cinco recortes redondeados dejan ver el seto al final de la hilera."],
  ["la-esquina-de-los-chales","Una copa redonda, una pérgola de madera y un portón blanco."],
  ["la-verja-blanca","Dos hojas blancas se pliegan hacia dentro al pie del camino en Eco.",true],
  ["la-barra-redonda","Un borde de madera recorre la barra circular bajo la sombrilla en Eco.",true],
  ["el-agua-y-la-bolera","La nave de las pistas vista desde la piscina en Eco.",true],
  ["las-casas-del-nueve","Las ventanas sencillas cambian de lado en las dos casas vecinas en Eco.",true]
 ]},
 naves:{title:"El polígono del Desert",views:[
  ["las-naves-del-desert","Al pasar por el muro aparecen las tres primeras entradas del polígono."],
  ["la-verja-de-morales","Los pilares a rayas enmarcan el hueco del taller de clásicos."],
  ["local-morales-air-cooled","Dos siluetas de coches pintadas en el muro junto al portón."],
  ["el-patio-del-nueve","La entrada de la brigada lleva al otro lado de la verja roja."],
  ["la-caja-naranja","El camión espera bajo la cubierta abierta por los cuatro lados."],
  ["local-almacen-municipal","El letrero del almacén se lee desde el patio de obra."],
  ["los-cristales-del-siete","El garaje de servicio continúa la línea de las lunas."],
  ["los-cobertizos-del-cinco","Se ve la nave entre las puertas de madera abiertas."],
  ["local-reformamos","Los dos acopios de material dejan paso al centro del taller."],
  ["de-la-verja-al-vestibulo","La entrada de cristal enlaza las dos bandas de ventanas de Fobesa."],
  ["local-aluminios-soliva","Los portones grises se alternan con pilares de hormigón en el 1."],
  ["el-taller-de-fobesa","El rótulo sobre las ventanas altas identifica el taller de servicio."],
  ["la-calle-de-galileo","Galileo separa los dos almacenes junto al cruce."],
  ["local-benimat-gamma","Las muestras de baldosa y los estantes de pintura junto al portón."],
  ["el-hielo-y-el-molino","Los dos cubitos y el molino anuncian dos negocios distintos en Isaac Peral."],
  ["local-eventos-molimar","El portón azul y las cuatro rejas quedan bajo el cartel de catering."],
  ["las-furgonetas-del-molino","Los chopos y las plazas se alinean a lo largo del pretil."],
  ["el-rotulo-de-motorcasim","La chapa y la pintura continúan hasta la puerta azul del taller."],
  ["de-motorcasim-a-lopez","El vecino del taller mantiene la carpintería al pie de las ventanas."],
  ["ultima-luz-en-las-naves","La luz de la tarde sobre las vallas y las entradas del polígono."],
  ["local-fobesa","El vestíbulo de Fobesa desde las palmeras, en Eco.",true],
  ["azulejos-y-banos","Las letras claras sobre el fondo rojo de Benimat en Eco.",true],
  ["local-hielos-la-polar","La persiana y el rótulo azul de La Polar en Eco.",true],
  ["en-bateria-junto-al-cauce","La fila de vehículos vista desde el taller de chapa en Eco.",true]
 ]},
 torres:{title:"Évian y Les Torres",views:[
  ["las-dos-caras-de-evian","Al salir de Querol se ven a la vez la terraza de ladrillo y los miradores de color verde."],
  ["el-zocalo-de-ladrillo","El zócalo de ventanas enrejadas se adapta a tres tramos del mismo bloque."],
  ["en-el-chaflan-de-enredados","La doble puerta de Enredados ocupa el chaflán pequeño bajo el mirador."],
  ["los-miradores-verdes","Los cristales, las persianas y los paños curvos de La Masia."],
  ["el-taller-de-mitacci","El hueco de Mitacci entre la persiana cerrada y el vado."],
  ["la-vuelta-de-las-burbujas","Los tres anuncios del escaparate de la tintorería al volver la esquina."],
  ["el-banco-de-les-torres","Los árboles y el banco de Les Torres junto al paso de cebra."],
  ["la-puerta-roja-de-evian","La franja negra y el muro rojo recorren el número 19 hasta la esquina."],
  ["las-bicis-del-19","Bicicletas con cestas y sillitas frente a la zona de alquiler."],
  ["la-balaustrada-del-paseo","La barandilla y las luces de globo siguen la curva del paseo."],
  ["el-cauce-del-farcha","El cauce seco con grava y vegetación en la otra orilla."],
  ["el-balcon-del-spa","La placa de la calle a la izquierda del chaflán de Aigua Sens."],
  ["la-curva-de-carles-salvador","La hilera de coches se interrumpe antes del paso peatonal."],
  ["el-siete-de-la-masia","El balcón abierto y el peto sobre el 7 junto al garaje verde."],
  ["los-tres-relieves","Las tres molduras continúan a lo largo del mismo edificio."],
  ["del-istanbul-a-aura","El rótulo y los platos de Istanbul junto a las flores de Aura."],
  ["las-flores-del-58","La secuencia de comercios y el portal del 58 de Castelló."],
  ["los-toldos-de-sedano","La puerta de color teja enlaza los dos escaparates bajo los toldos de rayas."],
  ["ilustracio-a-rayas","Las lámparas y los muebles vistos desde la calle de Il·lustració."],
  ["luces-en-el-58","La esquina iluminada después del cierre."],
  ["local-33studio","La inscripción sobre el portal de La Masia en Eco.",true],
  ["local-aigua-sens","La placa junto al cristal opaco del spa en Eco.",true],
  ["la-ultima-bici","La última bici a la luz de las farolas en Eco.",true],
  ["las-farolas-de-carles","El paseo del Farcha después de anochecer en Eco.",true]
 ]},
 gual:{title:"Jutge Manuel Gual y Marabrasa",views:[
  ["el-paseo-del-jutge","Dos hileras de palmeras siguen la pendiente hasta la avenida de Castelló."],
  ["las-dos-calzadas","Las dos señales en la desembocadura de las calzadas."],
  ["los-balcones-de-gual","Ladrillo marfil, miradores en gris y barandillas de vidrio delante de los pisos."],
  ["local-snap","Cuatro figuras en los estores de Snap con la puerta en el centro."],
  ["local-clinica-urko-tarrega","La entrada de la clínica a la izquierda de la luna impresa."],
  ["las-emes-azules","Tres ventanas con la misma eme entre dos naranjos."],
  ["la-curva-de-la-academia","La puerta de la academia gira hacia Bodolz."],
  ["las-persianas-de-colores","La misma guía de persianas alterna paneles rojos y amarillos."],
  ["frente-al-carmelitano","Los dos árboles, la verja y el cuerpo central de la bodega."],
  ["la-verja-de-bodolz","El paso ciclista y el aparcabicis junto a la tapia."],
  ["los-tres-balcones","Tres balcones sobre la puerta de madera del 12 de Bodolz."],
  ["los-olivos-del-45","Olivos y banco en el paseo de la avenida."],
  ["la-cancela-de-esparto","Dos pasos abiertos flanquean los discos de la cancela."],
  ["la-tapia-de-estadi","Los postes de ladrillo bajo la cubierta de teja."],
  ["el-patio-de-marabrasa","La terraza deja el acceso a la casa libre entre las mesas."],
  ["local-mara-brasa","Puerta y enrejado de Marabrasa en la pared que da al patio."],
  ["entre-las-mesas-del-45","Detalle de los faroles de mimbre y las mesas bajo el toldo."],
  ["una-cena-en-el-patio","Luz sobre las celosías en el segundo turno de cenas."],
  ["urko-y-la-escuela","Los dos escaparates vecinos y el portal del 4 en Eco.",true],
  ["local-centro-educativo-mediterraneo","Las letras se leen en la curva de la academia en Eco.",true],
  ["local-carmelitano","El eje de la puerta, el arco y las dos alas del patio en Eco.",true],
  ["noche-entre-palmeras","El paseo de noche en Eco.",true]
 ]},
 piscina:{title:"La piscina y el pabellón",views:[
  ["las-palmeras-del-41","Desde el carril bici, la entrada lateral del 41 y las palmeras."],
  ["los-tres-vinilos","Vinilos del vidrio, cada uno en su propio paño."],
  ["la-ola-de-la-piscina","Visera, nombre del centro y figura con las ondas."],
  ["el-ladrillo-del-41","Letras sobre las hiladas de ladrillo claro."],
  ["local-cafeteria-piscina","Puerta de la cafetería bajo el alero de madera."],
  ["el-porche-del-43","Marquesina y huecos azules del pabellón desde la calle."],
  ["las-puertas-azules","El antiguo volumen cerrado da paso al porche."],
  ["entre-dos-cubiertas","Pasillo entre las dos instalaciones y ventanales altos."],
  ["el-bar-de-las-pistas","Las mesas de la cafetería y el mostrador detrás del cristal."],
  ["desde-el-padel","La terraza a la sombra junto a las pistas."],
  ["las-pistas-de-cristal","Pista individual y dobles, con pasos entre los cristales."],
  ["los-columpios-del-41","Valla de colores y tobogán a la altura de los columpios."],
  ["la-tapia-de-elies","Muro de Mossén Elíes, plazas en batería y paso de peatones."],
  ["los-balcones-de-mossen-elies","Miradores y terraza corrida sobre la lavandería."],
  ["local-lavamac-benicassim","Rótulo granate y puertas de las máquinas en el número 6."],
  ["al-cerrar-el-pabellon","El porche del polideportivo iluminado por la noche."],
  ["las-palmeras-del-41","El patio desde la acera en Eco.",true],
  ["las-puertas-azules","La entrada del pabellón bajo la cubierta en Eco.",true],
  ["desde-el-padel","La terraza entre las dos pistas y el parque en Eco.",true],
  ["los-balcones-de-mossen-elies","Balcón, miradores y hueco de la tienda en Eco.",true]
 ]},
 clot:{title:"El Clot y las estaciones de la N-340",views:[
  ["la-higuera-del-clot","El letrero de madera queda entre la cancela blanca y la higuera. La entrada a pie está abierta."],
  ["la-tapia-de-travesura","La pantalla verde sigue la tapia hasta el jardín de la torre."],
  ["el-patio-de-la-ermita","El camino de la cancela a la ermita pasa por el brocal y las macetas."],
  ["pozo-y-contraventanas","Las tres parejas de contraventanas dan al patio de grava."],
  ["la-espadana","Las dovelas suben desde la puerta de madera. Encima asoman el óculo enrejado y la espadaña."],
  ["entre-las-vigas-del-clot","La luz de la cena bajo las vigas. El espacio entre filas de mesas queda libre."],
  ["la-torre-del-clot","El torreón sobresale entre el seto, los pilares y la casa de teja."],
  ["la-marquesina-del-pueblo","Los tramos abiertos de la estación grande y los postes de entrada a ambos lados de la nacional."],
  ["bajo-montecasim","El paso interior de Montecasim I comparte la cubierta con los dos grupos de surtidores."],
  ["local-montecasim-i","El escaparate tiene la persiana del taller a un lado y las puertas de servicio al otro."],
  ["junto-a-la-ladera","La estación pequeña tiene su propia cubierta, con una zona de paso a cada lado."],
  ["local-montecasim-ii","El quiosco delante del corte de roca y el arbolado de la ladera."],
  ["dos-montecasim","Desde el lado del monte se ven la carretera y los dos accesos de la estación de enfrente."],
  ["repsol-desde-la-tienda","Las dos isletas quedan al sur de la tienda de Repsol."],
  ["el-monolito-de-la-nacional","La fachada en chaflán queda detrás del monolito azul al entrar desde la N-340."],
  ["la-ultima-isleta","Los puntos de luz se reparten por debajo de la cubierta al ponerse el sol."],
  ["el-patio-de-la-ermita","La fachada y el pozo a la misma hora con el perfil de móvil.",true],
  ["la-marquesina-del-pueblo","Escala de los dos aleros desde la entrada en Eco.",true],
  ["la-ultima-isleta","Las bombas y las franjas de luz al anochecer en Eco.",true]
 ]},
 albereda:{title:"Sant Antoni y l’Alameda",views:[
  ["el-tres-de-sant-antoni","El asador ocupa el tres. Los azulejos oscuros y la banda de fotografías continúan hasta la segunda persiana."],
  ["local-siomara","El rótulo de comida casera mira de frente a Sant Antoni. La placa de pollos se lee también por el canto."],
  ["el-chaflan-de-siomara","El dos conserva la esquina amarilla, las rejas bajo las ventanas y la vidriera que anuncia pollo y conejo."],
  ["local-siomara-carrer-de-sant-a","Toldo plegado sobre el chaflán. A ambos lados de la entrada se distinguen los dos expositores."],
  ["el-trece-y-el-once","La puerta del alojamiento pasa del once al trece. El paño de pavés separa el garaje de la caja negra con el nombre."],
  ["la-vuelta-por-santa-rita","La misma forja gira hacia Santa Rita por encima de los ventanucos blancos."],
  ["el-taller-de-moscatell","Un solo taller y dos tramos de rotulación con portón metálico y zócalo de rombos."],
  ["del-cinco-a-la-imprenta","El cristal mate del bajo, el buzón y el portal del cinco dan paso a la imprenta. Se recupera el arbolado de la acera."],
  ["local-alumibe","Los perfiles blancos y la verja recogida quedan a la izquierda de las dos hojas de madera."],
  ["local-benigraphic","El ojo y los planetas ocupan la mitad izquierda. Al lado de las dos hojas aparecen los servicios de la imprenta."],
  ["el-ojo-de-benigraphic","El paño gris desde la acera, con el portal y el retorno de la pared clara."],
  ["el-balcon-de-1901","La bicicleta, la inscripción de 1901 y los nombres en azulejo se reúnen en el chaflán de Santa Àgueda."],
  ["local-salvador-anticuarios","Las puertas de madera enmarcan las piezas del anticuario. El cesto y la banqueta quedan junto al umbral."],
  ["las-rayas-del-solet","Las rayas azules giran hacia el paseo. Hay sitio para pasar junto a los taburetes de Correus."],
  ["el-cafe-de-correus","El sol del cristal da al grupo de mesas blancas. Los clientes cambian con la hora."],
  ["local-ochentaynueve","El frente del número 31 combina el cierre de cañizo de 2024 y la paleta de la sala de 2026. Se estima la posición actual del nombre."],
  ["el-canizo-del-31","Los huecos de la cortina y la verja se ven desde la calle al anochecer."],
  ["el-trece-y-el-once","En Eco se conservan el rótulo en relieve del trece, el pavés y el cambio de pared en la esquina.",true],
  ["las-rayas-del-solet","Las rayas y los taburetes de ambas aceras se mantienen en Eco.",true],
  ["el-balcon-de-1901","El balcón del anticuario conserva su dibujo en la textura de bajo detalle.",true]
 ]},
 salines:{title:"Salines de Santa Pola",views:[
  ["el-portillo-y-la-buganvilla","Los portillos impares, cada uno a su distancia del siguiente."],
  ["los-toldos-de-salines","Balcones y chimeneas de los números pares, con las persianas a distintas alturas."],
  ["entre-dos-hileras","El mismo módulo de vivienda a ambos lados de la calzada.",true],
  ["el-final-de-la-galeria","La galería desde la peluquería y el espejo."],
  ["local-vivis","El letrero bicolor de Vivi’s y el acceso de madera del final."],
  ["local-maros-estilistas","El salón y la entrada de Maros en el retranqueo."],
  ["dos-persianas","El bajo de Miguel Gimeno entre la peluquería y el bar."],
  ["la-lona-de-santa-pola","La terraza cerrada del Santa Pola y sus cuatro paños."],
  ["local-mundo-mascota","Pet Center en el local dos, todavía localizable por Mundo Mascota."],
  ["la-esquina-turquesa","La Tendeta desde la esquina de la Gran Avinguda.",true],
  ["el-tobogan-azul","Caminos, tobogán y bancos en el parque frente a la galería."],
  ["tres-banderas","El paso pintado y la caseta amarilla del Camping Gran Avenida."],
  ["el-bar-del-camping","El porche del bar con los pilares verdes y el toldo rayado."],
  ["el-siete-de-bailen","La tapia de hiedra y la puerta del siete de Bailén."],
  ["dos-hastiales-de-madera","Las dos alturas de madera desde la acera opuesta."],
  ["local-la-cabana","La entrada entre las hojas del cancel de La Cabaña."],
  ["el-paso-a-la-barra","El acceso peatonal por el seto hasta La Terracita."],
  ["las-verjas-del-tauro","La entrada del Tauro y los dos carteles junto al seto."],
  ["local-camping-tauro","La oficina bajo el emparrado, con las caravanas al fondo."]
 ]},
 creus:{title:"Les Creus, Mossèn Oliver y Trinquet",views:[
  ["el-mirador-del-trece","La caja de madera vuela sobre la puerta de la cristalería. El pasamanos de la casa amarilla continúa en el balcón de al lado."],
  ["local-cristaleria-el-canario","Dos paños de ventanas y cuarterones distinguen el número trece incluso con el detalle en Eco.",true],
  ["cuatro-y-seis","El garaje del seis y el taller de pintura del cuatro comparten la fachada salmón. Un tramo de celosía remata la esquina."],
  ["local-latelier-de-clara","Los caballetes y los cuadros ocupan el mismo bajo que en 2024 tenía el letrero de Ctrl Innova."],
  ["la-oficina-del-catorce","El retranqueo de la oficina, el azulejo con el número y la galería del portal contiguo."],
  ["las-dos-vitrinas","Las dos vitrinas de Vallejo separan los cuadernos por colores. La banderola se lee en las dos direcciones."],
  ["el-tres-del-trinquet","El zaguán del tres queda entre la papelería y la vuelta de la agencia de viajes."],
  ["las-capotas-de-caliu","El olivo y los dos toldos blancos se distinguen al entrar en Les Creus."],
  ["local-caliu","Las capotas de Caliu proyectan sombra sobre la entrada. El zócalo de listones acaba en la persiana."],
  ["azahar-en-les-creus","Azahar combina el porche de las flores con los dos expositores de vestidos y el portal de las viviendas."],
  ["del-cinco-al-nueve","En el cinco y el siete se repite la casa de rejas verdes y zócalo rojo. El siete añade un balcón blanco."],
  ["local-cristaleria-paolo-paterno","La cristalería de Paolo Paternò conserva el toldo azul, la malla, los tiestos de la ventana y la celosía de la esquina."],
  ["las-ventanas-del-casino","Al girar desde Les Creus pasan primero las ventanas de cortinas blancas y después el portal."],
  ["la-terraza-del-nou-casino","La cafetería abre hacia los juegos infantiles. Las cuatro sombrillas dejan leer el rótulo de la terraza."],
  ["local-nou-casino","Sillas azules, pizarra de menú, barril y máquinas junto a las puertas acristaladas."],
  ["la-fuente-de-la-guitarra","El surtidor sale de la guitarra y cae en un vaso con macetas en las esquinas. Detrás se ve la cafetería."],
  ["los-juegos-de-la-plaza","Vista desde el banco, con el tobogán morado y el panel amarillo a un lado de la fuente.",true],
  ["el-ajedrezado","Al otro lado quedan las figuras de muelle, la sombra de los plátanos, los bancos y la baranda junto a Pérez Bayer."]
 ]},
 paso:{title:"El paso de Les Oliveres",views:[
  ["el-arco-de-les-oliveres","El paseo continúa bajo la carretera. Las dos jambas dejan libre el acceso desde Les Oliveres."],
  ["los-cuadros-amarillos","Los bolardos y los trazos amarillos de la zona despejada ante el paso."],
  ["los-pinos-del-paso","El muro de piedra acompaña la pendiente. Los pinos comparten modelo con los del resto del pueblo."],
  ["sobre-el-passeig","La carretera sube hacia el paso y deja la calle a la izquierda, a una cota más baja."],
  ["la-carretera-al-atardecer","Desde la cabina se ve el cambio de rasante, el arcén y la barrera."],
  ["la-boca-de-march","Un paso de cebra lleva a la boca de poniente. Las dos aletas de piedra se abren hacia la calle."],
  ["puente-de-la-comba","El Carrer de la Comba continúa bajo la carretera. Desde el volante se ven las dos aceras y las flechas."],
  ["las-dos-aceras","Al otro lado del puente, el terraplén termina en las aletas blancas y el pretil lleva una barandilla tubular azul."],
  ["bajo-las-vigas","El ritmo de las vigas se aprecia desde la acera. La luz de la plaza enmarca la salida."],
  ["el-arco-de-les-oliveres","La entrada vista a resolución de móvil. La bóveda mantiene el hueco practicable y el relieve.",true],
  ["sobre-el-passeig","La rampa conserva la pendiente y el borde de la calzada en Eco.",true],
  ["la-boca-de-march","Al anochecer las luces de la bóveda también se ven en Eco.",true],
  ["las-dos-aceras","En Eco se conserva la silueta de la barandilla y de los árboles de la ladera.",true],
  ["bajo-las-vigas","El interior mantiene la sombra, las juntas y el bordillo a resolución móvil.",true]
 ]},
 oliveres:{title:"Les Oliveres, Quatre Camins y García Sangüesa",views:[
  ["el-chaflan-azul","La esquina ahora une la puerta de la lavandería y las dos cristaleras de Quatre Camins."],
  ["local-lacolada","Por el chaflán se entra a TuColada. El paño azul continúa hacia el zaguán de Les Oliveres."],
  ["el-toldo-de-cristina","El toldo de capota de la peluquería y el toldo recto del taller comparten dintel."],
  ["local-cris-ela","A la altura de la puerta se lee Cristina. El directorio conserva Cris-Ela."],
  ["los-portales-impares","Los números 15, 17 y 19 repiten el mármol y los balaustres de la finca."],
  ["la-reja-del-23","El 23 queda al otro lado de Quatre Camins. La productora no tiene letrero visible."],
  ["el-banco-de-ofelia","Las cestas de flores y el banco de madera flanquean el portón de OFELIA."],
  ["local-ofelia","Se ven los dos ventanales de rejilla y la placa del número 20."],
  ["la-mariposa-azul","La mariposa azul está sobre el cristal de la tienda, al lado del portal."],
  ["tras-la-valla-blanca","Desde la entrada se distinguen la palmera, el cartel azul y la baranda sobre el porche."],
  ["cuatro-balcones","Las habitaciones comparten las mismas ventanas y barandillas. Cada balcón ocupa su propio retranqueo."],
  ["local-hotel-eco-avenida","El porche del hotel tiene columnas, ventiladores y una cerca de madera pintada."],
  ["la-curva-de-sanguesa","La reja blanca del 22 se distingue del garaje contiguo."],
  ["local-jardines-mica","El viaje de Jardines Mica lleva al número de la finca."],
  ["la-sonrisa-del-doce","Zaldívar ocupa el escaparate junto al portal del 12. El 10 recupera los dos portones negros."],
  ["las-tres-hojas","Las ventanas de la consulta miran a la plaza y a la calle Barberà."],
  ["local-fisioterapia-y-osteopatia-maria-silvestre","La entrada está en Barberà, junto a la pequeña banderola de tres hojas."],
  ["el-chaflan-azul","La esquina azul vista en Eco desde la acera de Quatre Camins.",true],
  ["el-banco-de-ofelia","Las letras espaciadas y las flores del 20 en Eco.",true],
  ["cuatro-balcones","La serie de balcones y el zócalo de piedra en Eco.",true],
  ["las-tres-hojas","La consulta vista desde la plaza en Eco.",true]
 ]},
 cubells:{title:"Desert, Cubells y Guitarrista Tárrega",views:[
  ["los-tres-toldos","El frente granate del 35 tiene un toldo por hueco. Se distinguen las letras y la barrica."],
  ["la-terraza-del-meson","Tras la esquina, los paneles protegen el comedor y queda una franja libre para pasar."],
  ["las-puertas-de-cubells","La puerta de chapa del 32 y la banderola de Inter Disseny comparten acera."],
  ["la-casa-blanca-del-diez","Dos puertas bajo el balcón de forja en el número 10 de Mestre Cubells."],
  ["local-origen","El rótulo de Masaje Profesional se sitúa junto a la persiana del 37."],
  ["las-terrazas-del-desert","Sobre la consulta y la cristalería se alternan las lonas y los paños de obra."],
  ["local-cristaleria-benicasim","El muestrario de marcos rodea una marina. La piedra oscura se prolonga hasta el portal."],
  ["el-siete-del-desert","La placa azul del 7 y el toldo de la peluquería, junto al balcón del 9."],
  ["la-bici-de-la-barbacoa","Árboles y bicicleta en la acera ancha. La cristalera sigue la curva de la finca contigua."],
  ["local-barbacoa-cafe","Las tres partes de la lona y las mesas del café en el 11 del Desert."],
  ["local-inmuebles-benicasim","El paso de cebra lleva hasta el escaparate celeste y el garaje de chapa."],
  ["la-esquina-de-interlagos","El letrero de piscinas da a Desert y la exposición dobla hacia el aparcamiento."],
  ["la-fruteria-del-dos","La fruta del 2C se muestra como en 2018. El 2B conserva el rótulo rosa de 2024."],
  ["local-acm-nails","La banderola redonda y las nueve muestras se sitúan junto al paño de Dormoa."],
  ["dos-letreros-en-el-veinte","En la esquina se ve la entrada común del estudio y El Rincón Creativo."],
  ["local-karlos-torres","La ventana de Tattoo queda a la izquierda de la puerta del 20."],
  ["local-el-rincon-creativo","La exposición del estudio da a la calle Querol."],
  ["el-patio-del-taller","La verja de Isaac Peral deja libre el acceso al taller de chapa gris y montantes rojos."],
  ["los-tres-toldos","Los faldones del mesón conservan la letra inclinada en Eco.",true],
  ["las-terrazas-del-desert","Los paños verdes de los balcones se distinguen en Eco.",true],
  ["la-fruteria-del-dos","Las franjas del toldo se ven en Eco a la izquierda de la banderola.",true],
  ["local-barbacoa-cafe","La ventana curva y las mesas del 11 en Eco.",true]
 ]},
 mestres:{title:"Albéniz, Colón y Mestre Segarra",views:[
  ["la-bici-de-noviembre","Una bici roja con flores marca la entrada a la librería. Se ve el ladrillo sobre los libros y las puertas de cristal."],
  ["las-mesas-de-doma","La lona blanca se pliega sobre las mesas junto a la pared del mesón."],
  ["los-bancos-de-segarra","Los alcorques y los bancos alternan a ambos lados del paso central."],
  ["los-oficios-del-ocho","El portal y la fachada del 8 separan la zapatería y el panel de anuncios de la peluquería."],
  ["local-adam","Tijeras, barba en el rótulo y bandas de vinilo en las puertas de Adam."],
  ["local-roger","El escaparate tiene filas de fichas de pisos. A su izquierda quedan los zapatos de Clam."],
  ["los-tres-bajos-de-colon","De izquierda a derecha, Emily, Hello Nails y la Clínica del Pie, junto a los dos portones."],
  ["local-peluqueria-oclock","Los espejos redondos de la peluquería quedan debajo de los toldos de color naranja."],
  ["la-verja-del-bulevard","El acceso pasa entre pilares, cruza el jardín y gira hasta recepción."],
  ["los-toldos-de-colon","Al otro lado quedan las puertas de los garajes bajo los balcones grises."],
  ["la-finca-de-benivet","Las dos cristaleras blancas de Benivet, el taller y las entradas de la finca."],
  ["local-motorcasim-albeniz","El coche del taller se ve de espaldas en el hueco del elevador."],
  ["la-esquina-de-issa","La peluquería cierra la hilera de bajos de ladrillo."],
  ["dos-chaflanes-de-albeniz","Por la acera de Energy Bike se ve la hilera de Aqua entre los dos chaflanes."],
  ["local-grupo-benicassim","El rótulo azul y las fichas de pisos de Inmogrupo doblan la esquina del 16."],
  ["la-pergola-de-rebeca","En el otro extremo se leen los textos blancos de las ventanas bajo la pérgola del café."],
  ["los-arcos-del-21","La fachada de Energy Bike, el portal y las mesas de La Corretgera comparten edificio."],
  ["local-la-corretgera","Las macetas y la lona siguen la pendiente de la acera bajo los arcos."],
  ["la-bici-de-noviembre","En Eco se ven las cubiertas, los maceteros y la bicicleta roja.",true],
  ["los-tres-bajos-de-colon","En Eco las dos banderolas comparten la textura de cada local.",true],
  ["local-benivet","La fachada de la clínica conserva en Eco el toldo y el letrero que sobresale.",true],
  ["local-energy-bike","Las bicicletas de los escaparates y el rótulo vertical del 21 se distinguen en Eco.",true]
 ]},
 sequiota:{title:"La Sequiota y Secretari Chornet",views:[
  ["el-horno-de-chornet","Los toldos del horno, la puerta de la casa y el escaparate de cristales se ven desde la plaza reservada."],
  ["local-paquita-secretari-chornet","El lino ondulado cubre la reja del horno. En la planta de arriba los toldos son de rayas."],
  ["la-terraza-de-koppo","Entre dos hileras de bolardos de piedra, las mesas continúan delante del antiguo salón."],
  ["local-carioca","El escaparate iluminado y el nombre dorado sustituyen a la vieja persiana."],
  ["las-banderas-del-gimnasio","El rótulo de la sala de pesas da paso al portal del 10 y a la reja blanca."],
  ["bajo-los-balcones-del-garamar","Las barandillas dibujan las cuatro plantas del hostal sobre la marquesina curva."],
  ["local-el-mercado","Los tres toldos llevan el nombre del bar en la tela."],
  ["el-toldo-azul","El lateral de Marhhe se prolonga hasta el autoservicio, antes de Ocaso."],
  ["el-escaparate-de-valero","Las lavadoras y los frigoríficos de Tien21 se reparten a los dos lados de la entrada de la finca."],
  ["local-as-alba-soler","La firma del estudio queda sobre el cristal junto a la puerta negra."],
  ["las-letras-de-la-suculenta","El rótulo rojo en arco ayuda a identificar el acceso por La Sequiota."],
  ["las-dos-ventanas-de-kofu","La barra de Kofu da a dos huecos con perfiles negros."],
  ["los-toldos-de-pizarro","Los expositores de prensa terminan en la máquina del extremo de la tienda."],
  ["local-la-barberia-de-benicassim","La barbería está en Bad Salzdetfurth. El portal exacto es aproximado."],
  ["las-persianas-del-lavadero","Dos ilustraciones de vehículos antiguos cubren las lamas de los portones."],
  ["el-meson-de-la-sequiota","La tira de césped sigue la pendiente y los huecos en la valla dejan sitio para las sillas."],
  ["local-el-mercado","El nombre del bar en el borde de los toldos en Eco.",true],
  ["local-kofu","Las mesas y el distintivo circular se mantienen en Eco.",true],
  ["local-pizarro","En Eco siguen las dos franjas rojas y el expositor del quiosco.",true],
  ["las-persianas-del-lavadero","Se pueden distinguir los dos murales en Eco sin descargar imágenes.",true]
 ]},
 ilustracio:{title:"Il·lustració, Bodolz y Pere el Ceremoniós",views:[
  ["los-chaflanes-de-bodolz","Desde el cruce se distinguen los dos nombres del 7 y la esquina azul de Nieves."],
  ["los-murales-de-piluka","En la ochava de la peluquería, el balcón queda suspendido sobre el toldo."],
  ["local-petinats-piluka","Cuatro perfiles de peluquería enmarcan la puerta de vidrio."],
  ["local-nieves","Las dos mesas dejan libre el acceso al bar. El toldo blanco continúa sobre el ventanal lateral."],
  ["barandillas-granates","La barandilla se prolonga sobre Celia, la farmacia y la clínica veterinaria."],
  ["local-farmacia-manuel-marti","El portal de rombos separa los dos escaparates bajo el mismo vuelo."],
  ["ventanas-altas","El muro bajo frente a las academias tiene una banda de ventanas altas y la esquina ciega."],
  ["la-acera-de-las-academias","Los miradores de color marfil arrancan en la primera planta, sobre los letreros de cada bajo."],
  ["local-papeleria-aida","La persiana de Aída entre los dos centros de enseñanza."],
  ["el-numero-tres","El antiguo 3, con el portón, el paño de piedra oscura y la puerta de la consulta."],
  ["el-desert-desde-bodolz","La cristalera verde de El Desert ocupa el chaflán que da a Pere el Ceremoniós."],
  ["entre-gloria-y-correos","Las ventanas blancas se repiten en los pisos de la peluquería y de Correos."],
  ["local-oficina-de-correos","El acceso de Correos queda a la derecha del portal y junto al portón gris."],
  ["portales-de-pere","El bajo de Narsan enlaza con la acera de la avenida de Castelló."],
  ["los-chaflanes-de-bodolz","En Eco se mantienen las dos esquinas y el paso de peatones.",true],
  ["local-farmacia-manuel-marti","La farmacia y el rótulo naranja de la veterinaria en Eco.",true],
  ["la-acera-de-las-academias","La fila de miradores y los tres locales en Eco.",true],
  ["local-oficina-de-correos","El frente de la oficina de Correos en Eco.",true]
 ]},
 transversales:{title:"Querol, Estatut y Barberà",views:[
  ["los-balcones-del-33","Las dos mitades de la balaustrada se repiten en tres pisos sobre el portal y la academia de Querol."],
  ["local-dizmotors","El taller bajo el balcón. La persiana deja ver el elevador y dos bidones."],
  ["local-pescalamarsala","La tienda de pesca pasa a la acera de los impares, a la altura de la placeta."],
  ["cebos-en-la-esquina","En la cara corta de la esquina de La Mar Salà está la máquina de cebos."],
  ["cartas-en-el-41","En el chaflán de ladrillo, la puerta de tijera y la vitrina con los dados de La Carta Daurada."],
  ["local-el-gauchito","El 65 C se encuentra después del cruce. Empanadas en la vitrina y cristaleras bajo los miradores."],
  ["porche-de-la-torre","La estructura de madera del hostal se extiende por todo el frente de la acera."],
  ["las-puertas-del-37","La puerta tras el anuncio de danza y la persiana del taller ahora están en la misma acera."],
  ["toldos-de-estatut","En el 43, la cruz verde y los dos toldos de color naranja orientan hacia la esquina de Colom."],
  ["del-muro-a-las-rutas","La franja del zócalo llega hasta la puerta de Itinerantur en el 45."],
  ["las-cajas-del-gallo","Las cajas de botellas y las estanterías bajo el rótulo granate."],
  ["pizza-y-tasca","Los dos bajos del 10 y el 12 de Barberà. A la derecha, el listonado de madera de Apouquet."],
  ["local-villa-angelita","Los dos arcos de forja enmarcan la puerta de madera de Villa Angelita."],
  ["los-balcones-del-33","La misma hilera de balaustres desde el móvil en Eco.",true],
  ["toldos-de-estatut","La vista de la farmacia y el cruce en Eco.",true],
  ["pizza-y-tasca","Los dos escaparates contiguos y los bolardos en Eco.",true],
  ["local-villa-angelita","La puerta y las macetas azules en Eco.",true]
 ]},
 manzanas:{title:"Casas de Benicàssim",views:[
  ["germa-colom","Los dos pisos de ventanas horizontales, la malla verde y las chimeneas de Germà Colom."],
  ["las-quince-de-colom","Por la acera, las bandas de pavimento se repiten delante de cada entrada."],
  ["doctor-jorge-comin","Los olivos rompen la línea de muros de piedra y puertas blancas."],
  ["otro-lado-de-comin","La hilera continúa al otro lado con contraventanas y barandillas de madera."],
  ["jose-serrano","Los arcos, la celosía blanca y las escaleras hacia los porches."],
  ["casas-de-albocasser","Cipreses y persianas entre fachadas en tonos crema y salmón."],
  ["riu-millars","Cada pareja comparte la disposición de escalera y balcón. Cambian los toldos."],
  ["escultor-benlliure","Los cactus asoman detrás de la celosía del muro de color arena."],
  ["las-cinco-de-quevedo","Los setos siguen los pequeños cambios de alineación de las casas."],
  ["portales-de-querol","Tres portales, tres tonos y una línea de balcones con barandilla clara."],
  ["otras-casas-de-ferrocarril","Las dos casas ocres, con las ventanas blancas hacia la avenida."],
  ["salines-santa-pola","Un ejemplo de ajuste por dimensiones en una hilera sin referencia individual."],
  ["germa-colom","Las ventanas de la hilera y la malla verde, en Eco.",true],
  ["otro-lado-de-comin","En Eco se conserva la sucesión de balcones y contraventanas.",true],
  ["riu-millars","Los toldos de rayas, el muro blanco y las escaleras, en Eco.",true],
  ["salines-santa-pola","La misma hilera de Les Salines con el ajuste por dimensiones en Eco.",true]
 ]},
 ferrocarril:{title:"Las casas de Ferrocarril",views:[
  ["tejas-de-ferrocarril","Dos tejados y una puerta de lamas antes del cruce."],
  ["la-chumbera","Contraventanas, farol y hojas sobre el muro."],
  ["esquina-de-matilde","El seto gira en la esquina junto al paso hacia los pareados."],
  ["los-pareados","Los dos portones azul grisáceo del 57 y el 59."],
  ["bajo-los-voladizos","De la chumbera a las palmeras del siguiente jardín."],
  ["jardines-gemelos","Madera, ladrillo blanco y persianas entre palmeras."],
  ["desde-el-solar","La valla de alambre al terminar las casas."],
  ["ferrocarril","El ladrillo mantiene las hiladas y cambian las persianas y los accesos a cada parcela."],
  ["los-pareados","En Eco se repiten el dintel común y los dos portones azulados.",true],
  ["bajo-los-voladizos","Compara ambas parejas al mirar a lo largo de la acera.",true],
  ["la-chumbera","El farol sobre la puerta y la chumbera sirven de referencia en Eco.",true]
 ]},
 castello:{title:"Quatre Camins y Castelló",views:[
  ["hotel-y-quatre-camins","De la oficina de la esquina a Da Capo."],
  ["pergola-de-nibu","Palmeras y celosía roja junto al arco azul."],
  ["estrellas-de-castello","La estrella de Beni Blanc y la zapatería Soul & Feet."],
  ["la-vina-y-el-deporte","De la puerta de La Viña a la tienda de deportes."],
  ["jardin-del-19","La verja de rombos y la entrada de Kids&Us."],
  ["del-royalty-a-pasticcio","El café bajo los árboles y la puerta de la pizzería."],
  ["en-la-esquina-del-23","Del poste de Claudio a los escaparates de Inter Shopping."],
  ["miradores-del-58","Cristaleras sobre las tiendas y las barandillas de aspas."],
  ["sobre-el-31","La tienda de informática y la esquina del restaurante."],
  ["miradores-del-58","En Eco se distinguen los rótulos, los balcones en aspa y los miradores.",true],
  ["jardin-del-19","Los dos árboles enmarcan la entrada detrás de los pilares.",true],
  ["hotel-y-quatre-camins","La bandera vertical y la barandilla blanca permiten reconocer el hotel en Eco.",true]
 ]},
}
const album=Object.hasOwn(streets,route)?streets[route]:null
const routes=['costa','desert','interior','ratlla','terrers','torreon','norte','comercio','vela','casco','avenida','noches','heliopolis','eurosol','hoteles','ribalta','plaza','relieve','nitidez','villas','pinar','tomas','bayer',...Object.keys(streets)]
if(!folder||!routes.includes(route))throw Error('Uso: node scripts/comparar.mjs CARPETA [salida.html] ['+routes.join('|')+']')
const coast=route==='costa',interior=route==='interior'
const ratlla=route==='ratlla',terrers=route==='terrers',torreon=route==='torreon',norte=route==='norte'
const bayer=route==='bayer'
const tomas=route==='tomas'
const pinar=route==='pinar'
const villas=route==='villas'
const nitidez=route==='nitidez'
const relieve=route==='relieve'
const plaza=route==='plaza'
const ribalta=route==='ribalta'
const hoteles=route==='hoteles'
const eurosol=route==='eurosol'
const heliopolis=route==='heliopolis'
const noches=route==='noches'
const avenida=route==='avenida'
const casco=route==='casco'
const vela=route==='vela'
const comercio=route==='comercio'
const scenes=ratlla||interior||terrers||torreon||norte||album||bayer||tomas||pinar||villas||nitidez||relieve||plaza||ribalta||hoteles||eurosol||heliopolis||noches||avenida||casco||vela||comercio?(album?album.views:bayer?[
  ["desde-la-alameda","La terraza de La Pimienta Rosa se reconoce por las sillas verde agua, el mural y el balcón oscuro."],
  ["pimienta-bayer","La puerta de Bayer está detrás del mismo restaurante, junto a Villa Juana."],
  ["arboles-del-paseo","Entre los troncos y la pared de ladrillo queda el paso frente a Also."],
  ["mesas-velvet","Las sillas granates y los sobres de mesa negros distinguen la terraza de Velvet."],
  ["pergolas-del-paseo","Las jardineras del Mesón Estafeta siguen la hilera de plátanos."],
  ["paso-de-correus","El paso entre los coches mira hacia la bocacalle de Correus."],
  ["local-el-patio-de-la-masia","Ventanas en arco, muro de color salmón y dos macetas junto a la puerta del 59."],
  ["rosa-taina","El rótulo rosa de Dulcemelo comparte acera con la antigua agencia del Trinquet."],
  ["prensa-y-pan","El quiosco de Prensa Adela tiene dos expositores junto al obrador de José María."],
  ["dos-escaparates","Privato y Mare Nostrum quedan separados por los pilares y la placa perpendicular."],
  ["muro-comercio","Al salir del teatro se ve la valla ilustrada bajo los forjados de hormigón."],
  ["vitrinas-bayer","Del escaparate verde de Bonita Mía al toldo negro de Denny’s."],
  ["local-el-campanar","La mesa alta lleva dos taburetes azules y un reposapiés bajo el tablero."],
  ["chaflan-mejillon","El Mejillón continúa en el lateral que da a La Pau."],
  ["faroles-guindilla","La franja de baldosas blancas recorre el bajo largo de La Guindilla."],
  ["barra-azul","Fíjate en las lámparas y las olas dibujadas sobre el cristal de La Pescadería."],
  ["lunares-lola","La entrada de Lola en el número 13 se distingue por los lunares rojos."],
  ["solea-dolors","Los postigos y el rótulo perpendicular del hotel se ven desde la esquina."],
  ["las-flores-del-vino","El friso floral de La Dispensa queda junto a las baldosas de La Niña."],
  ["local-monxo-s-burger","Los dos rótulos redondos de Monxo’s se encajan en el mosaico de piezas ocres."],
  ["bancos-y-copas","En Eco se conservan las farolas dobles y las sillas de la terraza.",true],
  ["muro-flor","El dibujo de la valla se lee también al recorrer la plaza en Eco.",true],
  ["pares-de-la-pau","La hilera de taburetes une las dos tascas de los números 24 y 26.",true],
  ["ventanas-dolors","La puerta retranqueada y las franjas traslúcidas se distinguen en el extremo de Els Dolors.",true]
]:tomas?[
  ["esquina-sant-antoni","El rótulo negro llega hasta la esquina de los pares con Sant Antoni."],
  ["local-aedas-homes","La maqueta se ve a través del cristal. La búsqueda de Aloha llega a la dirección del 146."],
  ["local-hostal-beni","Celosías blancas, una placa azul y un letrero claro a todo lo ancho de la entrada."],
  ["local-yoga-beyond","La cortina clara del estudio deja la puerta de vidrio a la derecha."],
  ["macetas-gina","Los árboles recortados y las macetas lilas enmarcan el salón de peluquería."],
  ["local-madre-superiora","Dos mesas y el nombre en relieve bajo la vivienda."],
  ["cafe-131","La persiana de Gurínguré y la terraza del café comparten la misma acera."],
  ["local-beninatura","El vano azul y verde continúa la fila de negocios de la curva."],
  ["local-pata-de-elefante","Las pequeñas vitrinas blancas suben en escalera junto a la puerta."],
  ["vuelta-carmona","La franja roja de la inmobiliaria sigue el giro hacia las palmeras."],
  ["local-carmona","Una sola banda roja reúne los anuncios entre los montantes de aluminio."],
  ["local-larbequina-alimentacio","El marco verde de alimentación mira al banco del 119."],
  ["banco-119","Dos palmeras y el banco de la curva preceden a la línea de bolardos amarillos."],
  ["local-santa-lucia","Las vitrinas de Santa Lucía en la fachada lateral de Santa Àgueda."],
  ["local-benicassim-consultors","La puerta del chaflán queda separada de la tienda y del taller."],
  ["local-la-boutique","El símbolo de las tijeras enmarca la puerta del local de arreglos."],
  ["local-merca-euro-sant-tomas","Los expositores sobresalen del escaparate bajo el toldo granate."],
  ["bancos-del-115","Los dos bancos, la entrada a la finca y la esquina del bazar."],
  ["local-banco-sabadell","El cajero y el acceso se distinguen en la esquina azul clara."],
  ["local-bbva","A la derecha del portal se abre el escaparate azul oscuro."],
  ["tela-y-banco","La esquina de las viviendas separa la oficina del escaparate de ropa."],
  ["local-telamarinera","Las perchas se ven tras el cristal y el cartel blanco."],
  ["local-jose-maria-sant-tomas-103","El letrero blanco del toldo se lee desde la acera, frente a las mesas."],
  ["estudio-101","La vitrina con los retratos y el toldo rojo de la cafetería."],
  ["dos-marti","El otro rótulo del estudio se conserva en la acera de Los Jijonencos."],
  ["local-los-jijonencos-sant-tomas-88","La persiana y el mostrador se ven entre los postes de la pérgola."],
  ["puestos-femavi","Desde el muestrario de calzado se ven los toldos de la manzana."],
  ["local-femavi","Cuatro estantes junto al cristal del escaparate de zapatos."],
  ["local-sweet-tasty","Mesas claras, mostrador de dulces y pared mostaza junto a Orange."],
  ["local-marvic","La cristalera verde de la inmobiliaria ocupa su propio vano."],
  ["local-oro-benicasim","Las letras doradas y la reja del local de compra y venta."],
  ["local-futur-cas","Escaparate con las fichas de pisos entre el local de oro y Mogano."],
  ["local-orange","El letrero negro y la vitrina naranja al pie del balcón de forja."],
  ["balcon-joan","El bajo de la casa del 87 se distingue por el portón y la reja lateral."],
  ["local-mogano","El letrero alto del café sobresale de la baranda y se ve desde la plaza."],
  ["cafe-mogano","Desde el interior de la pérgola se ven las mesas cubiertas y el cortavientos."],
  ["terraza-mogano","La lona cubre la terraza del jardín, separada de los escaparates."],
  ["local-druni-sant-tomas","Una perfumería con estanterías de colores en la acera de la plaza."],
  ["local-caixabank","A un lado de la puerta, el estanco. Al otro se abre la plaza."],
  ["mesas-mamma","Las mesas de dos y la perspectiva de la plaza junto a la heladería."],
  ["local-mamma-luisa","El frontal negro de Mamma Luisa se prolonga por la esquina."],
  ["sombreros-sol","Los soportes de sombreros y cestas quedan entre el bajo de ladrillo y el árbol."],
  ["local-ta-casa","Letrero fino, reja de rombos y pizarra en la acera estrecha."],
  ["acera-cajamar","La banda turquesa se extiende por todo el frente junto a los coches aparcados."],
  ["balcon-48","Bajo las barandas blancas, la tienda de reformas y el zaguán de la clínica."],
  ["local-clinica-aparici","La clínica se anuncia con una placa en el portal de la finca."],
  ["cerveza-42","El faldón blanco y las hileras de mesas junto a La Reserva."],
  ["local-la-reserva-benicassim","La entrada se distingue entre la carta de tapas y la de vinos."],
  ["local-opticaudio","La óptica conserva la referencia a Opticalia en el buscador."],
  ["mone-lagarto","Los arcos blancos y el nombre del comercio bajo el corazón."],
  ["local-lagarto-lagarto","La puerta y la ropa expuesta tras el marco verde."],
  ["mini-esquina","El rótulo rosa de Mini’s y el caballete de la cafetería."],
  ["pergolas-28","Dos lonas de distinto color a lo largo de los bajos del 28 y el 26."],
  ["local-taj-mahal","Los platos sobre el fondo rojo marcan la línea de la terraza."],
  ["local-carniceria-26","Dos expositores con cajas dejan libre el acceso bajo la lona blanca."],
  ["macetas-pons","Las macetas de la floristería junto a las mesas de la cafetería."],
  ["faroles-asiatico","Los dos farolillos en la avenida cuando se encienden las farolas."],
  ["local-isabel","El relieve azul grisáceo recorre el bajo de la tienda de moda."],
  ["local-chalco","El escaparate contiguo a La Cullereta tiene toldo y estantes propios."],
  ["arroces-isabel","Los platos de comida preparada se distinguen desde la acera."],
  ["local-ferreteria-isabel","El letrero de la llave de tuercas y el bajo vecino de la frutería."],
  ["local-coral","La persiana de Coral y su rótulo rojo al lado del centro cultural."],
  ["cultural-y-coral","El frente oxidado se abre entre dos escaparates y la escultura."],
  ["local-melchor-zapata","Juntas verticales, reja y cartel de exposiciones junto a la puerta."],
  ["escultura-zapata","El banco bicolor y los aros sobre un pedestal de piedra frente al centro."],
  ["pizarra-barbero","Las bandas del poste, el caballete y los paneles oscuros a ras de acera."],
  ["local-marhhe","El cartel perpendicular de Marhhe queda a la vista al doblar la esquina."],
  ["terraza-charquito","Los tres faldones de lona recogen las mesas de la tasca."],
  ["local-gina-peluqueria","En Eco se distinguen el rosa de la lona y la reja del portal.",true],
  ["local-el-sol-sant-tomas-60","La silueta y la cinta de cada sombrero se conservan en Eco.",true],
  ["local-minis","El mostrador de Mini’s y la pizarra del café en Eco.",true],
  ["local-el-charquito","En Eco se mantienen las puertas, el relieve de la lona y las mesas.",true]
]:pinar?[
  ["paso-bisbe-serra","En la esquina de la heladería, la barandilla roja deja paso a la galería de teja de enfrente."],
  ["heladeria-paso","El disco azul de Ángelo sobresale de la esquina y se ve desde el paso de cebra."],
  ["local-angelo-bisbe-serra","Dos vitrinas, letras azules y la fachada blanca junto al alquiler de bicicletas."],
  ["bicis-serra","Las persianas del alquiler de bicicletas y las de la antigua tienda de moda ocupan paños distintos."],
  ["local-kassimrent","Busca el pequeño dibujo de cada bici y las persianas marrones sobre el fondo fucsia."],
  ["local-india-bisbe","El paño verde identifica la antigua tienda. La guía la conserva como recuerdo."],
  ["local-entre-sol-y-luna","Un sol y una media luna a ambos lados de la entrada."],
  ["local-vive-saludable","Mostrador blanco en la ventana verde y dos sillas bajo los toldos."],
  ["casa-arroz","La cenefa de azulejo azul enmarca el mostrador junto al supermercado."],
  ["local-la-casa-del-arroz","Dos paellas en el letrero sobre la persiana."],
  ["fruta-princi","Las cajas de fruta asoman al extremo de la fila de toldos."],
  ["local-super-princi","Cuatro toldos rotulados interrumpen la franja roja de Princicasim."],
  ["toldo-meson","Los paños de la lona y las mesas de madera del Mesón del Pollo se ven desde la esquina."],
  ["local-meson-del-pollo","Las divisiones transparentes del cerramiento dejan ver el interior de la terraza."],
  ["altas-bierzo","La franja de mesas altas separa la entrada del estacionamiento en batería."],
  ["local-bierzo-galicia","Letras azules y cristalera blanca detrás de la doble hilera de mesas."],
  ["portillo-pinarlandia","El comedor queda detrás de las barandillas verdes. Se entra por el portillo entre las pilastras."],
  ["local-pinarlandia","El toldo de lona cruda lleva el nombre del restaurante y protege el paso junto a las cristaleras."],
  ["trattoria-serra","El toldo granate y la guirnalda de la trattoria al anochecer."],
  ["local-la-clandestina","Bajo las bombillas se puede pasar a la terraza de La Clandestina."],
  ["rampa-pinarlandia","El porche y el azulejo separan las dos galerías. El portón del fondo queda cerrado."],
  ["local-pizzeria-pinarlandia","La puerta del 10 queda entre los carteles de desayunos y pizzas."],
  ["churros-pinarlandia","La misma terraza acoge la churrería de la mañana y la pizzería."],
  ["local-finca-los-pinos","El portón de Mas Vell enmarca los balcones blancos del mirador."],
  ["balaustres-pinos","Palmeras y jardineras en el eje del camino hacia la villa."],
  ["local-hotel-vista-alegre","El jardín de Vista Alegre y los mástiles corresponden a la manzana del hotel."],
  ["escalones-vista","Se puede subir por las tres gradas cerámicas entre los dos cuerpos de balcones."],
  ["verja-selma","La verja de ladrillo e hierro protege el jardín de la esquina con València."],
  ["local-selma-junior","El comedor acristalado de Selma queda en la acera opuesta al hotel."],
  ["local-lavalu","Marquesinas rojas y mangueras suspendidas sobre los tres puestos de lavado."],
  ["local-iplg","La dirección de Sardana es residencial. La fachada mantiene el acceso al garaje."],
  ["parque-vilamar","Los pinos y los bancos miran a la fachada larga de Ricas Paellas."],
  ["porche-paellas","El toldo ocre cubre las mesas del lateral que da al parque."],
  ["juegos-vilamar","El sendero entre las vallas lleva del tobogán a los soportales."],
  ["parada-vilamar","La parada queda en el borde oblicuo de la avenida con el parque a la espalda."],
  ["local-consultorio-vilamar","El consultorio figura cerrado en la información municipal. Se ha conservado la persiana."],
  ["farmacia-parque","La fachada de la farmacia da al parque y a la avenida por dos caras distintas."],
  ["local-farmacia-irene-edo","La cruz y las letras verdes sobresalen del lado corto de Vilamar."],
  ["local-mercadona-av-de-barcelona","El acceso de Gran Avinguda tiene cristalera, zócalo de piedra y bandas en el pavimento."],
  ["mercadona-barcelona","La segunda puerta de Mercadona se reconoce por la chapa plateada y las jardineras frente al camping."],
  ["bonterra-rotonda","La vuelta de la entrada deja la recepción al fondo y la zona de la piscina al lado."],
  ["local-bonterra-resort","El cartel turquesa identifica el acceso al pabellón de recepción."],
  ["agua-bonterra","La terraza del restaurante está al otro lado de la piscina y de las tumbonas."],
  ["celosia-bonterra","La celosía cerámica y los tejados se prolongan hasta Colòmbia."],
  ["local-azalea","El 41 conserva la puerta de garaje y la vegetación de la finca. No se ha supuesto una tienda abierta."],
  ["porticos-lidl","Los pórticos dan sombra a las plazas junto a Lidl y siguen el desnivel del aparcamiento."],
  ["local-lidl","El acceso acristalado y el borde gris dan al vial del parque comercial."],
  ["local-burger-king","El ladrillo y el alero blanco continúan sobre la cristalera del restaurante."],
  ["terraza-burger","El vial queda abierto entre las mesas de la pérgola y la entrada del restaurante."],
  ["pergola-euro","Una pérgola delante de Merca Euro y la barandilla de cristal en la cubierta."],
  ["local-tobiko","La esquina de Barcelona, 4 se identifica como Tasca Instinto. La búsqueda por Tobiko sigue funcionando."],
  ["local-ricas-paellas","En Eco se distinguen los dos comedores y la salida hacia el parque.",true],
  ["local-restaurante-bonterra","La terraza bajo las sombrillas está separada de la recepción también en Eco.",true],
  ["local-merca-euro-av-de-barcelona","El letrero rojo y la rampa de acceso desde el Pont de Ferro en Eco.",true]
]:villas?[
  ["villa-davalos","Los dos hastiales quedan a distinta profundidad. La pared de la finca deja una entrada central."],
  ["jardin-davalos","En el jardín se ven los arcos de piedra, los postigos granates y la galería del primer piso."],
  ["puerta-davalos","El alero del portal y la pérgola verde salvia dan al mismo paseo."],
  ["local-jimena","La puerta de Jimena queda a la derecha de la villa, libre de mesas."],
  ["veladores-jimena","Bajo la lona aparecen guirnaldas, mesas y clientes a la hora de comer."],
  ["local-jota-s","La caseta estacional de l’Almadrava abre el mostrador hacia el paseo."],
  ["caseta-almadrava","Dos pérgolas y las bombillas rodean el mostrador de madera al lado de la arena."],
  ["villa-sofia-paseo","Los toldos de color arena y los jarrones con espigas flanquean el paseo de Bernat Artola."],
  ["local-villa-sofia","La terraza se abre por el lateral de la villa entre las palmeras y el mar."],
  ["puerta-villa-sofia","Tras el paso entre las terrazas se ve la entrada bajo el emparrado."],
  ["villa-ana","De la verja del jardín a la entrada de la Biblioteca de la Mar."],
  ["biblioteca-mar","Los estantes y las mesas de lectura se sitúan en los laterales del porche."],
  ["prensa-playa","Prensa y helados se juntan frente a Villa María junto a la pasarela de madera."],
  ["local-kiosco-pizarro-playa","Las revistas quedan en la caseta a rayas, con el expositor a la izquierda."],
  ["local-gelats-villa-maria","Los helados se despachan en el puesto de al lado. El arcón y los taburetes quedan fuera."],
  ["casetas-coloma","Desde la arena se reconoce la trasera de las dos casetas."],
  ["voramar","La planta del hotel se ha girado para ajustarla a sus ocho huellas. Se abre una escalinata a la izquierda."],
  ["acceso-voramar","Las cristaleras rodean el porche. Detrás asoman los cuerpos escalonados del hotel."],
  ["escalinata-voramar","Dos escaleras de ocho peldaños rodean la palmera y se unen bajo el alero."],
  ["porche-voramar","Desde lo alto de la escalera se ve la primera línea de playa."],
  ["local-terraza-voramar","El rótulo y el borde de la terraza siguen la orientación del hotel."],
  ["levante-voramar","Los pilares del toldo llegan hasta el lado de levante y dejan un pasillo al mar."],
  ["via-verde","Las vigas del antiguo ferrocarril apoyan en dos estribos de piedra sobre el cruce."],
  ["bajo-el-puente","Los dos carriles se ven desde la salida del paso inferior."],
  ["arco-azahar","Las palmeras y las banderas indican la entrada del camping desde la Pedrera."],
  ["local-camping-azahar","La recepción queda junto al desvío de acceso, con escalones y bicicletas a la izquierda."],
  ["local-restaurante-azahar","El restaurante tiene su propio arco y balaustres al otro lado del camino."],
  ["azahar-terraza","Las mesas ocupan la franja entre la barra y el cierre."],
  ["piscina-azahar","El bancal de la piscina queda nivelado para que se vea el agua desde el camino."],
  ["parcelas-azahar","Las parcelas entre los pinos quedan a ambos lados de la entrada interior."],
  ["pedrera-al-mar","Desde la recepción se divisan las banderas y el arco de salida."],
  ["termalisme","Los estores del club y los setos del hotel acompañan la calle hacia la rotonda."],
  ["puertas-palasiet","El nombre del hotel sobre piedra, la verja y la buganvilla dan al lado de montaña."],
  ["club-patio","Las celosías de madera cierran el patio del club al otro lado de la calle."],
  ["local-club-palasiet","Una rama blanca bajo el rótulo destaca sobre la fachada de color barro."],
  ["jardin-palasiet","El pórtico resguarda la puerta del hotel entre las palmeras del jardín."],
  ["local-el-palasiet","La puerta acristalada se abre bajo el primer balcón."],
  ["local-natural","La terraza de Natural ocupa el lateral de los jardines."],
  ["local-clinica-estetica","La franja traslúcida distingue las cristaleras de la clínica."],
  ["jardin-davalos","Las vigas del hastial, el relieve de la piedra y los marcos aparecen también en Eco.",true],
  ["escalinata-voramar","En Eco se conservan los balaustres, las jardineras y el desnivel del porche.",true],
  ["arco-azahar","El acceso de vehículos mantiene el arco, las banderas y las dos palmeras en Eco.",true],
  ["terraza-natural","En Eco siguen visibles los clientes y los maceteros a la hora de comer.",true]
]:nitidez?[
  ["local-maui-sup-surf","Fíjate en las letras sobre las tablas de surf y en el número 308.",true],
  ["local-pizzeria-l-etrusquino","Sigue el dibujo de los azulejos y las sillas bajo los soportales.",true],
  ["local-coaliment","Compara las líneas del supermercado y los carteles a altura de calle.",true],
  ["local-hula-hula-bar","Observa cómo se lee el nombre desde la acera.",true],
  ["local-torreon","La madera de la terraza, el rótulo y el borde de la marquesina.",true],
  ["local-red-burger","Desplaza la línea sobre el escaparate de Sant Tomàs.",true],
  ["local-la-lluna","En la zona de pubs, fíjate en el borde de las letras y en la primera planta.",true],
  ["local-farmacia-saura","Acércate con el separador a la cruz verde y a las puertas de cristal.",true],
  ["local-merca-benisol","Busca el pequeño texto de la galería del supermercado.",true],
  ["torreon","Compara la silueta de la torre y los sillares de piedra.",true],
  ["villa-elisa","Las hojas de las palmeras y el tejado de la villa desde el paseo.",true],
  ["centro-noche","De noche se distingue mejor el contorno de los edificios y las letras iluminadas.",true]
]:relieve?[
  ["torreon","La piedra sobresale en los sillares de la esquina de la torre. Desplaza la línea hasta la entrada."],
  ["villa-elisa","Las estrías de las tejas siguen la caída del tejado. Los cristales conservan el reflejo del cielo."],
  ["sant-tomas","Observa el estuco de la pared cálida y el cambio al zócalo de piedra."],
  ["tarima","Desde el lado de la playa se distingue la textura de la torre entre las palmeras."],
  ["centro","Los escaparates y los rótulos mantienen los colores originales. El revoco se nota en las plantas superiores."],
  ["jardines-308","Las terrazas se recortan contra el cielo a ambos lados de la escalinata."],
  ["jardin-torreon","El volumen del torreón sigue visible desde el camino del jardín."],
  ["portal-montemar","El ladrillo de los paños dorados contrasta con las dos galerías de vidrio."],
  ["torres-rocas","Las dos torres de Las Rocas combinan bandas de balcones con fachadas claras."],
  ["miradores-del-250","Los miradores del Bassot y sus sombras sobre la avenida."],
  ["eivissa","La teja de las casas bajas se distingue desde la avenida."],
  ["local-maui-sup-surf","Los relieves de los materiales dejan legible el rótulo de la escuela."],
  ["local-torreon","El porche y el toldo del restaurante se ven a la altura de los peatones."],
  ["centro-noche","Comprueba que las letras y la iluminación de los comercios se conservan al caer la noche."],
  ["torreon","Los sillares conservan el grano de la piedra con sombras simplificadas.",true],
  ["villa-elisa","Desde el paseo se mantienen el color de la teja y la galería de arcos.",true],
  ["portal-montemar","La misma fachada de ladrillo y cristal con el material de menor resolución.",true],
  ["centro","Los balcones del centro en la versión ligera.",true]
]:plaza?[
  ["porches-del-paseo","Las dos palmeras y el seto dejan paso al bajo del 36."],
  ["local-b-v","El escaparate con las fichas de pisos queda junto a la consultoría."],
  ["local-audire","El nombre azul y el número de la puerta se leen debajo de los balcones."],
  ["local-giulianis-beach","Recuerdo del antiguo Giuliani’s Beach, con la persiana cerrada y el toldo de rayas."],
  ["calle-torre-sant-vicent","Sigue el balcón de hierro sobre las heladerías hasta el paseo."],
  ["local-heladeria-lolin","Bajo el rótulo verde de Lolín quedan el mostrador y las mesas de verano."],
  ["local-el-sol-torre-sant-vicent","Los helados de colores distinguen El Sol de los locales contiguos."],
  ["local-la-garnatxa-del-mar","La madera oscura de la fachada contrasta con la pared clara y las flores del macetero."],
  ["noche-garnatxa","Las letras de las fachadas se iluminan al anochecer."],
  ["helados-al-sol","Desde Ángelo se ve la salida de la calle hacia la playa."],
  ["local-angelo-torre-sant-vicent","Una marquesina roja protege la pequeña terraza."],
  ["jardin-farmacia","Frente al jardín aparecen las bandas verdes de las terrazas y los toldos de rayas."],
  ["local-farmacia-saura","La cruz verde señala la entrada de la farmacia, en la esquina junto a la piscina."],
  ["entrada-pardo","Una rampa con pasamanos conduce a la consulta."],
  ["local-centro-veterinario-maria-pardo","La portada gris y el rótulo violeta quedan al fondo del patio."],
  ["entrada-consum","La franja naranja de la pared lateral se ve desde la calle."],
  ["local-consum-torre-sant-vicent","La puerta del supermercado se reconoce por el saludo del cristal y la fila de carros."],
  ["paseo-del-torreon","La entrada del restaurante queda entre dos jardineras de flores blancas y rosas."],
  ["local-torreon","Al fondo de la pérgola queda el paso entre las dos hileras de mesas."],
  ["sombrillas-torreon","Bajo los parasoles se ve el paseo con las palmeras frente a la playa."],
  ["cena-del-torreon","Al caer la tarde el rótulo queda iluminado sobre la terraza."],
  ["tramontana-paseo","La celosía cerámica y el arbolado separan la entrada del jardín del hotel."],
  ["local-hotel-tramontana","Banderas y toldos rojos sobre la fachada del Tramontana."],
  ["pasaje-india","La cubierta blanca sigue las persianas azules hasta la esquina."],
  ["local-secretos-de-india","Dos percheros flanquean el paso bajo el rótulo dorado."],
  ["terraza-saona","Las sombrillas se abren entre el arbolado y las gramíneas de las jardineras."],
  ["local-saona","Las lámparas de fibras cuelgan delante de las cristaleras."],
  ["noche-saona","La última luz de la tarde entra de lado en la terraza del paseo."],
  ["habanero-playa","El porche oscuro y la empalizada delimitan la entrada."],
  ["local-habanero","Sobre la puerta hay un segundo rótulo frente a la avenida."],
  ["local-hanei-kibin","El buscador lleva a la finca de Mas Castell. La vivienda conserva su uso residencial."],
  ["balcones-geminis","Los edificios de apartamentos se levantan detrás de las pistas del jardín."],
  ["local-viceversa","Llegada al portal de Géminis II, domicilio de Viceversa."],
  ["jaume-i-175","Tras el murete bajo, el cartel grande hace esquina con la oficina."],
  ["local-rogesmar-gran-av-jaume-i-17","Fíjate en las fichas de inmuebles y en la reja de entrada a la izquierda."],
  ["bajos-268","El portal de teja y la escalinata separan los locales de los garajes."],
  ["local-vicente-bayo","El panel de rombos y el escaparate de fichas quedan a la izquierda del portal."],
  ["jardines-308","Dos escaleras con una jardinera central suben al rellano entre las torres."],
  ["mirador-senillar","Desde la barandilla se ve el paseo frente a la playa del Senillar."],
  ["bajada-maui","La tercera escalera baja al césped y a los dos locales del patio."],
  ["local-maui-sup-surf","Las tablas de colores se apoyan delante de la fachada turquesa de la escuela."],
  ["marquesina-308","La pérgola blanca del restaurante queda a la altura de la barandilla de la acera."],
  ["patio-etrusquino","Las hileras de mesas dejan un pasillo por debajo de la lona."],
  ["local-pizzeria-l-etrusquino","Las lámparas de fibras cuelgan sobre las mesas, frente a la barra de azulejos."],
  ["terraza-mares","Dos sombrillas de cañizo flanquean la terraza de esquina al cruzar el término municipal."],
  ["local-mares-benicassim","Las dos plantas blancas con contraventanas comparten la parcela de la Marjaleria."],
  ["atardecer-mares","Cae la tarde en la Ratlla y se encienden las lámparas de la terraza."],
  ["bajada-maui","Vista en modo Eco de las escaleras hacia el patio del 308.",true],
  ["local-torreon","Las flores y las letras del toldo vistas en modo Eco.",true]
]:ribalta?[
  ["palmeral-montemar","El supermercado del Palmeral queda al final del jardín, entre dos palmeras y seis faroles."],
  ["portal-montemar","Los dos miradores acristalados suben diez plantas sobre la rampa."],
  ["local-coaliment","El rótulo naranja de Coaliment se lee entre los bloques salientes."],
  ["galeria-152","Cuatro locales en la planta baja, dos terrazas encima y cuatro tramos de escaleras."],
  ["senia-sevilla","La marquesina azul de Hula Hula dobla la esquina hacia Sénia Sevilla."],
  ["local-hula-hula-bar","Bajo las carpas se distinguen la madera y las pantallas del bar."],
  ["terrazas-152","A un lado subes a la terraza. Al otro bajas a la galería."],
  ["balcon-sergio","El cañizo proyecta una franja de sombra sobre las mesas de Casa Sergio."],
  ["local-casa-sergio","Las lámparas negras y el zócalo de madera rodean la terraza del comedor."],
  ["bajada-paradis","La barandilla azul deja ver el friso rosa de la pastelería al fondo."],
  ["pasaje-152","Junto a las cajas de fruta empieza el paso cubierto de la galería."],
  ["local-frutas-paradis","Paradís tiene las cajas ordenadas a ambos lados de la entrada."],
  ["local-pasteleria-152","Dos pastelitos enmarcan las letras de la pastelería."],
  ["local-prensa-152","El quiosco de prensa y regalos se reconoce por el toldo verde menta."],
  ["local-estetica-152","Las margaritas del rótulo separan los tratamientos en el local de la esquina."],
  ["paso-thelma","El acceso a Thelma cruza el jardín por un pasillo entre dos muretes."],
  ["frente-158","Las dos fachadas del 158 comparten la palmera central y los balcones blancos."],
  ["palapas-158","Tres sombrillas de paja cubren las mesas de Lúcuma en el jardín."],
  ["local-lucuma-beach","La terraza de Lúcuma Beach empieza junto a los ventanales blancos."],
  ["local-thelma","El rótulo de la peluquería y los espejos ocupan el bajo de la derecha."],
  ["teja-verde","La bajada al 170 deja el pequeño garaje al lado de la celosía."],
  ["local-b-i-ptanegra","Pata Negra conserva el acceso por debajo de la acera y el toldo con ondas."],
  ["azulmar","El antiguo destino del 176 pasa al patio del 174."],
  ["cruz-azulmar","La cruz se eleva sobre el murete bajo de Azulmar."],
  ["local-farmacia-azulmar","Dos puertas en arco y una banda verde bajo los balcones del primer piso."],
  ["porton-florida","El muro calado acompaña la carretera del Sigalero."],
  ["entrada-florida","Palmeras, faroles y una barrera separan la entrada de vehículos de recepción."],
  ["local-camping-florida","La fachada de recepción conserva los tres mástiles y las pizarras."],
  ["piscina-florida","Junto al muro de ladrillo se abre la piscina con tumbonas."],
  ["parcelas-florida","Las casas móviles y las autocaravanas quedan entre los pinos del recinto."],
  ["acampada-florida","Se puede pasear desde el fondo de la zona de acampada hasta recepción."],
  ["arcos-ribalta","Celosías, palmera y dos grandes jardineras delante de Tele y Salva."],
  ["local-tele-y-salva","Dos hileras de mesas dejan libre el acceso al restaurante."],
  ["entrada-ribalta","Las adelfas y la valla de lamas señalan la entrada de Ribalta, 4."],
  ["local-autoservicio-heliopolis","El rótulo de Autoservicio Heliópolis tiene dos placas rojas en los extremos."],
  ["trinimar","Cinco plantas de balcones con barandillas oscuras y las letras magenta sobre la azotea."],
  ["piscina-trinimar","La piscina mantiene su contorno y da al comedor acristalado."],
  ["jardin-trinimar","El camino de las farolas dobles une la avenida y la terraza."],
  ["local-servigroup-trinimar","La llegada del hotel queda junto a las sombrillas del 184."],
  ["tarde-trinimar","El cielo del atardecer se refleja en las dos piscinas."]
]:hoteles?[
  ["gran-avinguda-217","Desde la acera opuesta se distinguen los tres hastiales de Les Barraques y el jardín del Bersoca."],
  ["local-les-barraques","Tras la verja roja hay sombra junto a la fachada y una franja al sol frente a la avenida."],
  ["terraza-barraques","A la hora de comer se ocupan las mesas a ambos lados del pasillo."],
  ["local-hotel-bersoca","El letrero sobre el ático y los pequeños balcones naranjas distinguen el hotel de su vecino."],
  ["jardin-bersoca","El acceso entre los dos muretes queda junto al cartel blanco del hotel."],
  ["balcones-bersoca","La galería de vidrio recorre los cuatro pisos del lado de la Gran Avinguda."],
  ["gran-avinguda-258","El jardín de enfrente abre dos filas de olivos en macetones."],
  ["local-serviverd","El camino de piedra lleva al escaparate de plantas bajo el rótulo de la nave."],
  ["local-hotel-montreal","Letras blancas, marquesina de color granate y puertas de cristal entre dos maceteros."],
  ["balcones-montreal","En Les Barraques, las adelfas asoman por encima del cañizo."],
  ["fuente-montreal","Dos pequeñas copas se superponen en la fuente de la entrada."],
  ["local-consum-gimeno-tomas","La banda naranja del 227 queda sobre las puertas automáticas y los expositores."],
  ["parking-consum","La marquesina sigue la dirección de las plazas pintadas. Los pasillos de circulación quedan libres."],
  ["hotel-bonaire","El cartel blanco anuncia el acceso entre los pinos de Gimeno Tomás, 3."],
  ["jardin-bonaire","Las macetas y los setos acompañan el camino de llegada al porche."],
  ["local-intelier-bonaire","La teja del pórtico sigue el color de la fachada y los remates de la cubierta."],
  ["hotel-orange","Los balcones del Orange giran al llegar a la escalera entre las dos alas."],
  ["local-intelier-orange","Una gran marquesina oscura, faroles dobles y palmeras en el patio del 9."],
  ["sala-opera","La marquesina ondulada se ve por encima del muro escalonado de Matilde Salvador."],
  ["local-lopera","Las puertas de cristal ocupan el centro del frente. Las palmeras enmarcan el salón de eventos."],
  ["local-art-on-you","En Azahar se reconoce la casa por la cancela blanca y las esferas sobre los pilares."],
  ["local-dinamedia","El 28 de Sénia Sevilla conserva el seto recortado y el portón bajo de madera."],
  ["guimera","Desde la otra acera, la cruz verde indica la esquina de El Cid."],
  ["local-farmacia-m-luz-guimera","La entrada se distingue por la banda violeta entre las dos persianas."],
  ["carrerassa","Desde la acera de enfrente se ven los toldos y la terraza del horno junto al paso de cebra."],
  ["local-forn-garcia","En el bajo rojo se distinguen la zona de alimentación y la puerta junto a las mesas."],
  ["entrada-frares","Puerta de dos hojas entre pilares blancos, con el frontón azul al fondo."],
  ["local-mas-dels-frares","A la derecha del camino, el nombre del club sobre el muro de juego."],
  ["mas-frares","El camino interior bordea el frontón y llega a las primeras pistas de tenis."],
  ["tenis-frares","Las pistas azules tienen red, líneas de juego y focos entre calles."],
  ["padel-frares","Los paños de cristal se interrumpen para pasar a ambos lados de la red."],
  ["minigolf","El jardín de Albacete tiene dieciséis hoyos. El trazado de los obstáculos es una interpretación libre."],
  ["local-gorilla-box-benicassim","Un pórtico negro y amarillo identifica el gimnasio. La ubicación dentro del recinto es aproximada."],
  ["futbol-frares","Desde la banda se ve el césped rayado entre los focos y las porterías."]
]:eurosol?[
  ["galeria-124","Desde el carril bici se ve la terraza de La Rosa dels Vents sobre la planta de las tiendas."],
  ["local-la-rosa-de-los-vientos","La escalera del centro llega a la pizzería. El punto de vista queda en el rellano superior."],
  ["local-el-punto","El cartel negro y amarillo y la visera color vino señalan el café del extremo norte."],
  ["local-local-souvenirs","Sombreros, bolsas y camisetas en el bajo 10, junto al café."],
  ["local-tacos-3-mexicanos","Papel picado de colores, franja violeta y pizarra en la entrada del bajo 9."],
  ["local-orca-services","Las dos marquesinas azules cubren los paneles de propiedades del lado sur."],
  ["boca-pez","El paso entre los muros blancos del 131 lleva a la terraza de madera y las palmeras."],
  ["local-boca-pez","Las lámparas cuelgan de una pérgola de listones. Las sombras dejan ver las letras doradas."],
  ["jardin-134","El escaparate del 134 está al fondo del paso entre macizos de plantas."],
  ["local-360-on-air","Las galerías blancas del edificio continúan sobre los expositores de ropa."],
  ["local-cabanero","Los espejos del salón y el letrero oscuro dan al lateral del jardín."],
  ["san-luis","Las vigas diagonales se apoyan delante de las cristaleras junto a San Luis."],
  ["local-merca-benisol","El supermercado queda dentro del porche, detrás de la estructura triangular."],
  ["la-punta","En la esquina se distinguen la parte curva de San Luis y la pérgola de la terraza."],
  ["eurosol","El cartel de las dos playas señala el inicio del camino que rodea la parcela del 135."],
  ["obras-eurosol","El acceso a la arena queda a la izquierda de la chapa, con el puesto de vigilancia al fondo."],
  ["eurosol-playa","La pasarela continúa por detrás de las obras junto al mar."],
  ["local-estanco-benisol","Se sube al estanco y a la ventanilla de loterías por la escalera de La Punta."],
  ["local-bazar-pinilla","La cornisa de Pinilla queda bajo el vuelo de la terraza del estanco."],
  ["local-el-sol-ferrandis-salvador","El Sol está en el 138 entre Pinilla y Angelo. Busca la placa negra con el motivo dorado."],
  ["local-angelo-eurosol","Panel central y dos vitrinas de helados bajo el rótulo de letras rojas."],
  ["local-marydor","El frente de la inmobiliaria queda entre las dos heladerías."],
  ["local-los-jijonencos-ferrandis-salvador","El helado de la puerta, el volante rojo y el tejadillo de la terraza identifican el extremo sur."],
  ["pasaje-benisol","En el pasaje hay bancos de mesas y una escalera central. Prueba a seguir hasta el final."],
  ["portal-villalmar","El arco blanco, el letrero azul y la barandilla de piedra en la acera de la playa."],
  ["terraza-villalmar","Mira la fila de mesas bajo el toldo del 139. Al fondo se ve la esquina de la pasarela."],
  ["paso-villalmar","La abertura de la puerta de piedra deja a la vista las palmeras y el mar."],
  ["ambassador","La escalera y la cubierta del portal verde dividen el patio comercial del 140."],
  ["local-stivan","En el extremo norte del 140 están las vitrinas de helados de Stivan."],
  ["local-dolores-cortes-playa","La tienda de baño queda entre Stivan y Regalos Eva."],
  ["local-regalos-eva","Las letras blancas se recortan sobre el toldo azul próximo al portal."],
  ["local-isa","Toldo verde lima y rótulo de regalos a la izquierda de la entrada de la finca."],
  ["local-frutas-verduras","Fruta en los estantes detrás de los cristales, con toldo verde."],
  ["terraza-goldonera","La galería gira hacia el Palmeral. Mesas y sombrillas permiten seguir la esquina."],
  ["local-iberian-kebab","El letrero negro y la reja plateada están frente a la parte baja del patio lateral."],
  ["palmeral-4","Tres pingüinos sobre la entrada de madera de Pingüin’s frente a la galería del 140."],
  ["porches-belumar","Los bastidores de los toldos, la palmera y el zócalo de olas marcan la entrada del 141."],
  ["terraza-belumar","Las dos filas de mesas están entre la avenida y la arena. Los asientos se ocupan según la hora."]
]:heliopolis?[
  ["hawai","Las galerías con toldos azules flanquean la escalera. Entra por el centro para llegar al jardín."],
  ["local-bora-bora","En el bajo del 194, dos cubiertas a dos aguas protegen las mesas sin cerrar el paso central."],
  ["local-columbretes","El chiringuito queda frente a Hawai. Fíjate en las lámparas de mimbre y las sillas verdes sobre la tarima."],
  ["local-2000","Las dos escaleras rodean el rótulo de la Pizzería 2000 y la Tasca El Pollo en el 162."],
  ["terraza-del-162","En la terraza, mira las jarras, los travesaños blancos y la sombra que dejan sobre las baldosas."],
  ["local-tasca-el-pollo-186","La persiana bajada recuerda el antiguo local de la tasca, junto a Alemi."],
  ["local-alemi","Detrás del cristal de la tienda vecina cuelgan muestras en tonos tierra."],
  ["estoril","Un cartel sobre el jardín y una pasarela con barandillas blancas señalan el acceso a Estoril."],
  ["local-orange-costa-sl","La oficina azul está al fondo de la pasarela. A la derecha asoma la peluquería."],
  ["local-cesar-ruiz","La inmobiliaria ocupa el rincón entre las dos fachadas de cristal."],
  ["local-peluqueria-estetica-unisex","Un marco color vino recorre los dos escaparates con espejos ovalados."],
  ["local-supermercado-kon-tiki","Los setos a los lados del paso llevan al supermercado bajo los balcones con toldos verdes."],
  ["local-biblioteca-del-mar-heliopolis","La caseta de la biblioteca se distingue por el tejado de teja y los libros bajo el palmeral."],
  ["biblioteca-porche","Hay cuatro mesas en el porche de lectura. La lona de franjas claras proyecta sombra sobre la madera."],
  ["xert","La pasarela ancha se abre hacia el agua, entre la cubierta de sombra y el módulo de la playa accesible."],
  ["hamacas-hawai","Las tres filas de sombrillas siguen el ángulo de la orilla junto al espigón."],
  ["torres-rocas","En los dos bloques de Las Rocas destaca la celosía blanca entre los balcones de tonos tierra."],
  ["rocas","La pista de vóley, la red y la torre de vigilancia se ven desde la arena."],
  ["local-acta2","Rótulo de letras blancas sobre fondo azul en la fachada norte del 220."],
  ["local-il-tartufo","La verja blanca se abre frente a las mesas del restaurante italiano."],
  ["comer-en-el-220","Bajo el toldo negro se ven las lámparas y los manteles de cuadros verdes."],
  ["torres-vistamar","Los chaflanes de los balcones, la carpintería roja, los toldos y las luminarias dobles distinguen Vistamar."],
  ["vistamar","En verano, al mirar al mar se ve el parque acuático frente al 226."],
  ["local-minim","Barandilla de metal, escaparate de la cafetería y rótulo rojo de letras claras."],
  ["local-sara-tiendas","La pizarra de paellas cuelga del toldo junto al anuncio de comidas para llevar."],
  ["miradores-del-250","Los cerramientos oscuros siguen los ángulos de las galerías sobre la balaustrada del paseo."],
  ["poseidon","Las hamacas se orientan al mar con dos tumbonas por cada sombrilla."],
  ["torres-del-258","Dos torres color crema con perfiles oscuros y terrazas salientes en el jardín."],
  ["futbol-playa","Dos porterías sobre la arena dejan libre la franja junto al paseo."],
  ["helio-tarde","El cielo se tiñe de rosa detrás del puesto de vigilancia del Bassot."]
]:noches?[
  ["local-el-corb","Bajo la marquesina blanca hay mesas a ambos lados del pasillo y dos jardineras azules con cactus."],
  ["local-casa-vicente","Dos paños transparentes dejan el centro de la terraza abierto. El rótulo de la lona se lee desde la calzada."],
  ["local-naturaldea","Los estantes y la franja verde ocupan el bajo entre las marquesinas de la plaza."],
  ["local-l-anden","El bar ocupa la casa baja de color menta. Las puertas blancas tienen varias filas de cristales oscuros."],
  ["local-acapulco","En el número 7 se ven dos hojas de madera labrada, una ventana enrejada y una pequeña placa junto a la puerta."],
  ["local-st-pauli","Un letrero redondo sobresale del muro blanco junto al arco azul pizarra de la cervecería."],
  ["local-el-tinglao","En Barberà las lamas de madera y el paso estrecho bajo el cartel dan al jardín."],
  ["local-tropical-surf","El rótulo con flores se enciende sobre el escaparate, bajo la persiana del número 25."],
  ["local-farmacia-ana-amoros","La cruz y las baldas de la farmacia quedan a la izquierda de la segunda entrada de El Tinglao."],
  ["local-el-tinglao-pub","En Sant Tomàs la T iluminada del pub comparte fachada con una puerta de madera y un mirador blanco."],
  ["local-fruteria-isabel","Las cajas de fruta llenan el escaparate junto al portal del número 16."],
  ["local-select","El bajo gris de Select mira a las mesas de la placeta, al lado del toldo rojo de Mala Pècora."],
  ["local-piropo","El nombre se ilumina sobre la piedra del primer piso. Una guirnalda cruza hasta el balcón."],
  ["local-la-maranya","Dos grupos de tres líneas de texto y los cristales de colores identifican el frente de La Maranya."],
  ["local-la-lluna","Tres líneas de luz azul junto a la persiana y al balcón del primer piso, sobre un zócalo de piedra."],
  ["local-jinete-palido","La piedra y la franja de madera del rótulo se ven entre dos apliques de luz cálida."],
  ["local-benicas-asesores","La placa azul queda encima de la puerta, entre las dos hileras de ventanas de la esquina de Metge Segarra."],
  ["local-kaotico","El acceso oscuro y la pequeña placa del número 3 quedan enfrente de Benicas Asesores."],
  ["local-ay-carino","El panel de hojas sube al primer piso del antiguo Bufambo en Santa Àgueda."],
  ["local-la-llar","En La Llar el balcón une los arcos sobre dos ventanales, la puerta y las macetas de la entrada."],
  ["local-pasticcio","Ladrillo visto y una franja estrecha de azulejos verdes junto al número 54 de la avenida."],
  ["local-blau","Las olas azules recorren la parte baja del muro blanco entre Neutral y Pasticcio."],
  ["local-neutral","El blanco del frente acristalado de la tienda se prolonga por el chaflán."],
  ["local-fuit-lounge","El rótulo dorado y la entrada del número 28 ocupan solo una parte de la planta baja."],
  ["local-casablanca","Las palmeras del patio dejan ver la entrada y las dos cúpulas blancas al otro lado de la verja."],
  ["local-tobiko","La fachada oscura conserva el recuerdo del antiguo restaurante japonés al lado de Casablanca."]
]:avenida?[
  ["corts","Los dos vasos de la fuente separan la avenida del barco azul y la zona infantil de la plaza."],
  ["local-templat","La terraza abre hacia el barco y el balancín. El acceso desde Estadi bordea un parterre."],
  ["local-centre-de-salut","Las puertas automáticas se retranquean tras una marquesina negra junto a la verja blanca y la palmera."],
  ["avenida-castello","Al otro lado de la avenida se distinguen los bajos del 60 y el 62 y el chaflán del restaurante."],
  ["local-abella","La terraza y el mostrador de pan quedan bajo el toldo de lona marfil."],
  ["local-antonio-mata","Las piezas del escaparate y la pizarra quedan entre Abella y el portal."],
  ["local-portal-castello-62","El portal del 62 reúne las fichas de Benicàssim Home y Zapatería Sara. Falta confirmar sus escaparates."],
  ["local-telepizza","La banda roja sobre las pizzas iluminadas termina antes del chaflán."],
  ["local-oii-sushi","Los listones claros, el zócalo de rombos y la cubierta con jardineras siguen la esquina."],
  ["local-mercadona-av-de-castello","La fachada beige del supermercado tiene un paño largo de letras verdes y el acceso junto al paso de cebra."],
  ["local-centeco-coop-v","El frente de Centeco tiene un escaparate esmerilado y un cierre de lamas."],
  ["local-reber","Carpintería negra y muestras de equipos tras el cristal."],
  ["local-alimentacion-siomara","El rótulo rojo de alimentación ocupa el chaflán de la manzana."],
  ["local-b-travel","El bajo contiguo mira a Jutge Manuel Gual."],
  ["local-casagencia-inmobiliaria","Los anuncios ocupan dos expositores bajo el rótulo negro."],
  ["local-clinica-dental","El cristal esmerilado gira alrededor de la clínica en siete paños con una franja violeta."],
  ["local-mama-bio-av-castello-56","El rótulo ocre marca la entrada entre los expositores."],
  ["local-bessones-patch","Las letras en círculos oscuros y los rollos de tela identifican la mercería."],
  ["local-casa-juan","La terraza de Cristóbal Colón se cubre con lona clara y montantes blancos."],
  ["local-nanos","Dos ventanas exponen juguetes y un oso junto a la entrada verde."],
  ["local-orbe","El cartel de Orbe tiene un marco blanco sobre el escaparate de cristal esmerilado."],
  ["local-casa-celia","Puerta numerada y carta de la brasería a cada lado de la entrada."],
  ["local-nomadas-kids","La juguetería se encuentra en García Sangüesa, 18, según la dirección publicada por el negocio."],
  ["local-la-gaira","El pub ocupa la esquina de Estatut con Josep Barberà i Ceprià."],
  ["local-de-luxe-estilistas","La vista de la peluquería se abre entre los soportes del toldo de la acera opuesta."],
  ["local-tic-toc","Tic Toc aparece más adelante en Estatut. La búsqueda conserva el nombre La Tasca Nova."],
  ["local-el-corralet","Un arco de piedra enmarca la puerta de la izquierda y dos focos iluminan los huecos de la derecha."],
  ["local-lucio","Recuerdo de la actividad del local, con la persiana bajada."],
  ["local-elvetia","El frente combina piedra gris perla y letras en cursiva."],
  ["local-bar-malaje","El nombre del bar y dos círculos con el número 22 coronan el frente color madera."],
  ["local-electricidad-fuentes","El pasaje y el rótulo de la derecha orientan la entrada."],
  ["local-muebles-bellido","La referencia del antiguo comercio se conserva en Sant Tomàs, 132."],
  ["local-caravanas-tauro","La nave de Frares tiene dos ventanas y un portón. Hay dos autocaravanas en la explanada."],
  ["local-sport-salut","El gimnasio ocupa la nave oscura junto a la cooperativa."],
  ["local-carpinteria-lopez","Se reconocen las letras azules y las dos ventanas altas con rejas."],
  ["local-heliodoro","La chapa acanalada blanca sobre la pared salmón identifica la cerrajería."],
  ["local-cooperativa-san-antonio","Dos viseras dan sombra a los expositores. El portalón queda a la derecha."],
  ["local-minim","El frontal rojo del bar se ve por encima del toldo y la barandilla de madera."],
  ["local-optica-ana-marti","El escaparate de la óptica tiene gafas en bandera y focos blancos."],
  ["local-hotel-bosquemar","El nombre del hotel se lee de arriba abajo en una banda de pizarra."]
]:casco?[
  ["local-red-burger","Los cinco ventanales y las dos balconadas de Els Dolors comparten ahora una sola fachada verde."],
  ["local-casal-jove","El frente azul de Bayer, 68 tiene un banco de colores, una puerta gris y un aparcabicis."],
  ["local-villa-juana","Las molduras arena y las jardineras de Villa Juana pasan a la esquina siguiente."],
  ["local-el-patio-de-la-masia","El Patio de la Masía ocupa el 59 de Bayer, también conocido por la antigua panadería Paquita."],
  ["local-la-piccolina","En la plaça de l’Estació, La Montgarri tiene una carta junto a la entrada."],
  ["local-taste-of-india","Una franja de platos y los postes blancos distinguen la entrada de Taste of India."],
  ["local-estanco-2","El friso granate y dorado recorre el bajo entre el expositor y el cajero."],
  ["local-asmcasas","El portal de madera queda junto a la oficina en la casa roja de Sant Tomàs, 13."],
  ["local-el-lipizano","La terraza del 15 mantiene un paso central entre las mesas."],
  ["local-la-cullereta","Una cuchara y letras cursivas sobre fondo claro presiden el escaparate."],
  ["local-symple","La pizarra en la calle y la franja de madera enmarcan la entrada."],
  ["local-hotel-canada","La fachada de La Pau combina placa vertical, rejas de rombos y esferas de luz."],
  ["local-mena","La baldosa blanca y la forja negra continúan por el chaflán que da a Sant Tomàs."],
  ["local-vin-up","El toldo de tono verdoso cubre las botellas y la pizarra de vinos."],
  ["local-floristeria-isabel","Las macetas de flores salen del escaparate a la calle."],
  ["local-asoko","Bajo el toldo claro hay un friso oscuro y faroles detrás del cristal."],
  ["local-nacher","El bajo de la droguería tiene una persiana granate junto al estudio de fotografía."],
  ["local-avi","Los retratos ocupan el escaparate con un marco gris y verde lima."],
  ["local-tecno-shop","El rótulo azul y las pantallas ocupan el número 54."],
  ["local-florencia","Letras blancas sobre coral y una vitrina con helados detrás de las mesas."],
  ["local-coloma","El toldo marfil separa la vitrina de la franja roja de Coloma."],
  ["local-vacachopo","En el bajo rojo del 66 se distingue la pizarra con el menú."],
  ["local-monasteri-de-aleix","Los perfiles negros y el rótulo crema enmarcan las barras y las tazas de café."],
  ["local-la-manduca","Tres arcos de madera, macetas y un toldo claro acompañan las mesas."],
  ["local-estanco-1","El rótulo del estanco deja sitio al portal vecino de color miel."],
  ["local-coinbe","La inmobiliaria tiene anuncios junto a la puerta y barandillas en rojo."],
  ["local-farmacia-alfredo-garcia","La cruz, las bandas de luz diagonal y la franja verde se ven al llegar a la farmacia."],
  ["local-flora-i-fauna","Natural Petshop y Flora i Fauna comparten un solo escaparate verde."],
  ["local-montesol","Las ventanas de cuadrícula y las lonas claras llegan hasta la terraza."],
  ["local-benitravel","La agencia de viajes muestra destinos alrededor de un globo azul."],
  ["local-amori-e-sapori","El escaparate del 124 se dedica al pan y los dulces bajo un único cartel."],
  ["local-red-burger","La misma esquina de Els Dolors en calidad Eco.",true]
]:vela?[
  ["escuela-de-vela","El paseo de madera cruza la arena junto a los catamaranes y la flota de vela ligera."],
  ["local-botavara","La barra queda entre dos terrazas de madera con mesas, sillas y sombrillas. El paso central lleva al mostrador."],
  ["local-el-rincon-de-paco","Una marquesina blanca recorre los dos negocios del 60. El letrero del bar va en rojo."],
  ["local-rogesmar-av-ferrandis-salva","La inmobiliaria comparte el porche con el bar. Los anuncios ocupan ambos lados de la entrada."],
  ["local-itinerantur","Al doblar la esquina se ven los mapas de rutas y la carpintería verde."],
  ["local-belgica","En el número 62 hay un comedor con rejas blancas, una pequeña terraza y un balcón corrido."],
  ["local-albergue-argentina","Los tres arcos y la carpintería verde del albergue se abren al patio al otro lado de la avenida."],
  ["pasarela-terrers","La curva sigue el límite de las parcelas. El camino enlaza con la pasarela del sur."],
  ["velas","Detrás de los veleros de Voramar se distinguen los espigones de la bahía."],
  ["local-botavara","La terraza y la barra de Botavara en calidad Eco.",true],
  ["local-el-rincon-de-paco","El juego conserva en Eco los dos letreros y las mesas del número 60.",true]
]:comercio?[
 ["local-veintiseis","Dos escaparates redondos enmarcan la entrada rosa del número 26 de Bayer. La puerta lleva el número de la calle y el balcón tiene barandilla de hierro."],
 ["local-la-taverna","La arcada encalada, la reja y las hojas verde oliva miran a Josep Barberà i Ceprià."],
 ["local-mamma-luisa","El zócalo negro recorre el chaflán. La vitrina del helado llega hasta la puerta y las mesas dejan paso en medio."],
 ["local-coloma","En Sant Tomàs, la franja roja de Coloma y su toldo marfil se distinguen de las rayas de Florencia."],
 ["local-la-manduca","Toldo de lona cruda, letras claras sobre madera y maceteros delante de la terraza."],
 ["local-cajamar","La franja turquesa se apoya en una fachada clara con ventanas, acceso y cajero."],
 ["local-4-bis-bistro","El marco turquesa, el vidrio y la persiana se adaptan al pequeño frente de Estatut."],
 ["local-vin-up","Toldo azul verdoso y paños negros en La Pau. El alumbrado y los árboles quedan en la calle."],
 ["local-la-vina","Letrero en granate, estantes de vino y un barril en la acera de la avenida de Castelló."],
 ["local-antonio-mata","Marcos burdeos, letras rojas, ventanales y una pizarra de pie junto a la entrada."],
 ["local-beni-blanc","El toldo claro y el frente negro identifican esta tienda de ropa al inicio de la avenida."],
 ["local-carmelitano","Una portada de ladrillo, pilastras y hojas de madera dan acceso visual a la bodega."],
 ["local-desierto-de-las-palmas","El borde de teja se proyecta sobre las ventanas. El frente se escalona con la pendiente del Desert."],
 ["local-bruno","En la carretera de montaña, un alero bajo arroja sombra sobre los cristales."],
 ["local-restaurante-azahar","Al norte de Voramar, el arco de entrada se abre entre faroles y un pequeño tramo de balaustrada blanca."],
 ["local-kiosco-pizarro-playa","El quiosco con toldo de rayas se sitúa detrás del murete del paseo."],
 ["local-hotel-albades","Lamas en la planta superior, revestimiento en tonos de madera y un vestíbulo de cristal."],
 ["local-jota-s","El quiosco de la playa, sus mesas y la arena de L’Almadrava comparten el mismo encuadre."],
 ["local-saona","El acceso, el toldo y el mobiliario de exterior se ven desde la explanada del Torreón."],
 ["local-hotel-montreal","Las barandillas claras de Les Barraques marcan la altura de cada planta."],
 ["local-intelier-bonaire","El conjunto de balcones blancos, revoco terracota y teja curva se reconoce desde la avenida."],
 ["local-pizzeria-san-luis","En Eurosol, el rótulo oscuro y el porche blanco con travesaños dan sombra a las mesas."],
 ["local-camping-florida","Los mástiles y las pizarras de la entrada de Sigalero sobresalen entre los paños blancos."],
 ["local-servigroup-trinimar","La galería de la costa se interpreta con cubierta plana azul y barandilla verde."],
 ["local-bora-bora","En Heliòpolis se aprecia el entramado blanco de la pérgola y las franjas de color aguamarina."],
 ["local-mares-benicassim","En la Ratlla, las mesas y el toldo se abren al paseo que sigue la playa."],
 ["mohino","Las fachadas altas de la playa alternan bandas de balcones, carpinterías y paños de color."],
 ["curva","El recorrido junto al mar conserva las marcas de calzada y cambia la piel de los bloques del fondo."],
 ["montornes","En la zona de chalés predominan el revoco de tierra, la piedra y las ventanas con contraventanas."],
 ["centro-noche","Las luces de los escaparates conviven con las ventanas de las viviendas y el alumbrado de la calle."],
 ["local-mamma-luisa","El modo Eco mantiene la esquina y los rótulos con texturas de menor resolución.",true],
 ["local-bora-bora","El patio de la costa conserva el porche en Eco.",true]
]:norte?[
 ['la-corte','Tras la bifurcación, las bandas rojas del carril bici siguen el borde del paseo.'],
 ['entrada-torreon','El cruce ciclista deja paso al tramo de aparcamiento. Hay cuatro contenedores en la acera de la izquierda.'],
 ['paso-torreon','El paso de peatones cruza el espacio entre las dos hileras de coches. Las marcas amarillas reservan la bajada a la arena.'],
 ['acceso-torreon','Sigue el camino de madera desde el cruce hasta la pasarela longitudinal.'],
 ['fin-avenida','Los coches en batería dejan libre la entrada a la rotonda de Farcha.'],
 ['bernat-artola','Un quiosco a rayas anuncia el comienzo de Bernat Artola. La pista de vóley queda en la arena.'],
 ['villa-barco','La fachada curva se abre al paseo. Los muretes dejan libre la entrada al jardín.'],
 ['canyis','El camino se estrecha entre las dos terrazas bajo los toldos de verano.'],
 ['villa-ana','Los senderos y la franja de césped se interrumpen ante el pórtico de Villa Ana.'],
 ['almadrava','Busca la caseta a rayas y la abertura del murete bajo junto a la arena.'],
 ['faroles','Las farolas de varios brazos flanquean el ensanche de la explanada junto a la playa.'],
 ['pilar-coloma','Los bancos de piedra, los faroles y los jardines siguen la curva del paseo de Pilar Coloma.'],
 ['velas','Tres catamaranes de colores esperan junto al acceso de la playa.'],
 ['villa-elisa','El paseo deja una franja libre para ver la galería de arcos y las dos torres de Villa Elisa.'],
 ['playa-voramar','La última pasarela de madera sale de la explanada hacia la arena.'],
 ['voramar','En la entrada del hotel terminan los muretes. Busca las vigas de la terraza.'],
 ['paso-torreon','En Eco se conservan el paso de peatones y la separación de las dos hileras de coches.',true],
 ['canyis','La vista de las terrazas en Eco conserva la anchura del paso peatonal.',true]
]:torreon?[
 ['farcha','La entrada al puente marca el fin de la calzada. Dos barandillas acompañan las bandas transversales hasta la primera fila de pinos.'],
 ['barranc','Vista hacia el mar desde el puente. El cauce estacional de Farcha separa el parque de la última rotonda de la avenida.'],
 ['parque-torreon','El sendero continúa entre los pinos. Los asientos blancos a la izquierda siguen la curva del paseo.'],
 ['torreon','La plaza se abre a la arena y a los nuevos jardines. Busca la hilera de palmeras junto a la tarima.'],
 ['tarima','Desde la pasarela de madera se ve la torre completa y la puerta del lado de la plaza.'],
 ['jardin-torreon','Entre los árboles, los caminos se bifurcan hacia la torre, el paseo de las villas y la playa.'],
 ['farcha','El puente con la configuración Eco y mandos táctiles emulados.',true],
 ['parque-torreon','El sendero y los pinos en Eco. La geometría de los caminos es la misma que en Alta.',true]
]:terrers?[
 ['botavara','Tras las paradas de autobús, los bancos y la doble fila de palmeras acompañan la bajada hasta la pasarela.'],
 ['eivissa','Las lamas sustituyen a los setos a la altura de Eivissa. El carril bici continúa junto a los pasos pintados.'],
 ['mirador','La pérgola enmarca el comienzo de la rampa. La cubierta de los locales forma el paseo elevado.'],
 ['bajada','Las dos hileras de palmeras bajan hacia el mar. Sigue las tablas hasta la bifurcación del paseo inferior.'],
 ['barraques','La rampa gira hacia la playa tras el mirador. Los pasamanos siguen el desnivel del paseo.'],
 ['eurosol','Una bajada en diagonal llega al espigón. El indicador de playas está junto al acceso.'],
 ['palmeral','El carril bici se acerca a la calzada tras la isleta. A partir de aquí aparece el tráfico de frente.'],
 ['senia','La esquina permite ver la galería del lado interior, el murete del paseo y las farolas curvas.'],
 ['fondo','El trazado ciclista pasa por detrás del andén y vuelve a acercarse a la calzada tras la marquesina.'],
 ['sigalero','Los bancos y los pasos se ajustan a la curva del paseo. Las vallas combinan ladrillo y celosía.'],
 ['ribalta','El paseo se ensancha entre la alineación de palmeras y los bancos frente al mar.'],
 ['anden','La vía ciclista cambia de dirección para dejar sitio a una marquesina de cubierta azul.'],
 ['mirador','La misma vista de la pérgola con la configuración Eco.',true],
 ['fondo','La dársena y el desvío del carril bici con la configuración Eco.',true]
]:ratlla?[
 ['balaguer','La banda de aparcamiento se interrumpe junto al cruce. Las franjas blancas continúan sobre el carril bici.'],
 ['parada-curva','El carril bici se aparta de la calzada y vuelve a acercarse tras la marquesina azul.'],
 ['marquesina','Busca la cubierta de arco, el horario en el respaldo y la señal amarilla de la dársena.'],
 ['curva','Compara la esquina, los cerramientos, la franja táctil y la alineación de las farolas.'],
 ['senillar','La avenida gira hacia el norte junto a los dos accesos a la arena.'],
 ['playa-senillar','La pasarela atraviesa el paseo y llega al quiosco de verano. Las embarcaciones descansan junto al segundo acceso.'],
 ['socorrismo','Fíjate en la escalera de la torre de vigilancia y en la fila de sombrillas orientadas al mar.'],
 ['palmeras','La sombra de las palmeras se alarga por el paseo y los bancos miran a la playa.'],
 ['ratlla','Desde la plaza, compara la vegetación de la isleta y el bordillo a dos colores.'],
 ['piruli','El carril bici cambia de dirección y rodea la rotonda por el lado del mar. El monolito señala el final de la avenida.'],
 ['playa-senillar','La misma pasarela en modo Eco, con el móvil en horizontal.',true]
]:[
 ['centro','Mira los toldos de las tiendas, los balcones y el arbolado junto al aparcamiento.'],
 ['plaza','Las palmeras enmarcan Sant Tomàs. El reloj marca las 17:15. En el juego, gira para ver la fuente.'],
 ['bayer','Sigue las hileras de bolardos y los adoquines hasta la pérgola.'],
 ['santa-agueda','Compara las rejas en planta baja, el color del ladrillo y el aparcamiento en cuesta.'],
 ['colegio','Fíjate en el zócalo blanco, las ventanas y la entrada del colegio en la Comba.'],
 ['estacion','El vestíbulo de ladrillo, la marquesina y el arco acristalado se levantan frente a la explanada.'],
 ['teatre','Fíjate en las lamas, las carteleras y el ventanal de la torre del teatro.'],
 ['ajuntament','Compara la galería del ayuntamiento y las palmeras vistas desde el carrer del Metge Segarra.'],
 ['moll','El antiguo almacén conserva la silueta baja de la nave, con las puertas de carga y el tejado de teja.'],
 ['la-pau','Observa el pavimento de la calle y la alternancia de comercios y viviendas en los bajos.'],
 ['calle-carrer-bayer','Busca la placa azul sobre la ventana y el rótulo del café en la esquina.'],
 ['calle-carrer-el-trinquet','Fíjate en las fachadas de la calle estrecha y en la anchura del paso junto a las tiendas.'],
 ['montornes','En el carrer Ample, compara el firme y la sombra que proyectan los pinos.'],
 ['parreta','Busca los muretes, los jardines y el borde de la calzada del Riu Tajo.'],
 ['refugi','Fíjate en el encuentro del asfalto con la ladera y en la vegetación del margen.'],
 ['horquilla','Sigue la línea central y observa el peralte, el talud y las protecciones de la curva.'],
 ['cruce-bartolo','Busca las indicaciones hacia el Bartolo y el aparcamiento de grava junto al desvío.'],
 ['pista-bartolo','Compara el hormigón de la pista, el cambio de pendiente y el apoyo del coche.'],
 ['cima','Junto a las antenas aparecen la ermita de piedra y los edificios de servicio.'],
 ['cruz','La cruz se distingue desde la explanada que bordea la pista.'],
 ['amanecer','La franja cálida del cielo se refleja sobre el agua y perfila los veleros.'],
 ['orilla','Busca la espuma en la orilla, la arena mojada y las rocas del espigón.'],
 ['atardecer','Compara la incidencia rasante del sol sobre la curva con la vista de mediodía.'],
 ['centro-noche','Observa la luz de los faroles en la acera, los escaparates encendidos y los reflejos en el GT.'],
 ['centro','En Eco se conservan las fachadas y el mobiliario con menos detalle en la distancia.',true],
 ['horquilla','En Eco se mantiene el trazado de la curva y el apoyo del coche sobre el firme.',true]
]).map(([id,note,eco])=>{
 const {name,time=655}=trips.find(t=>t.id===id)
 const hour=[Math.floor(time/60)%24,time%60].map(n=>String(n).padStart(2,'0')).join(':')
 return [name+(eco?' · Eco':''),hour,note,id,!!eco]
}):coast?[
 ['Parada de Heliòpolis','10:55','El carril bici se aparta de la calzada para pasar por detrás de la marquesina azul.','parada'],
 ['El Bassot','10:55','El paso rojo cruza la avenida. A la izquierda aparecen la balaustrada, los setos y la entrada a la calle.','bassot'],
 ['Acceso del Bassot','10:55','La pasarela atraviesa la abertura del murete. Busca el aparcabicis, el cartel y las tres palmeras.','playa-bassot'],
 ['Pintor Tasio','10:55','Los bolardos delimitan la bocacalle. La acera rojiza y las franjas blancas señalan el paso al paseo.','tasio']
]:[
 ['Desert de les Palmes','10:25','Fíjate en la inclinación del coche y en la unión entre el arcén y la ladera.'],
 ['Bajada hacia el cruce','10:25','Compara los accesos laterales, la grava y las balizas.'],
 ['En sentido contrario','10:25','El mismo tramo en el otro carril y en dirección opuesta.'],
 ['Entrada en curva','10:25','Sigue las líneas blancas a lo largo de la curva.'],
 ['Cambio de pendiente','10:25','Compara la altura del horizonte desde la cámara de seguimiento.'],
 ['Vista elevada','10:25','La franja de grava sustituye a la acera en la curva.'],
 ['Apoyo de las ruedas','10:25','Vista lateral del Levante GT sobre la calzada.'],
 ['Desert de noche','21:16','Comprueba el contraste entre la pintura, el firme y los márgenes.'],
 ['Desert en modo Eco','10:25','El mismo punto de la primera vista con menor resolución.']
]
// Use the same trip definitions in both builds. Freeze simulation time
// while the worker populates the surrounding buildings and the scene settles.
async function capture(previous){
 const {chromium}=await import('playwright-core')
 const executablePath=process.env.BRISA_CHROME
 const browser=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,args:['--enable-gpu']})
 mkdirSync(folder,{recursive:true})
 try{
   let page,touch
   const errors=[]
   const sources=[['Old',previous],['New','Brisa.html']]
   if(nitidez)sources.push(['Sharp','Brisa.html'])
   for(const [key,file] of sources)for(const [i,[name,time,,id,eco=false]] of scenes.entries()){
     // Cerramos también el contexto periódicamente para soltar las páginas
     // con su copia completa de la ciudad y los atlas de la GPU.
     if(!page||touch!==eco||i%6===0){
       await page?.close();touch=eco
       page=await browser.newPage(nitidez?
         {viewport:{width:844,height:390},hasTouch:true,isMobile:true,deviceScaleFactor:3}:
         {viewport:{width:1440,height:810},hasTouch:touch})
       await page.context().setOffline(true)
       page.on('pageerror',e=>errors.push(String(e)))
       page.on('console',m=>{
         if(m.type()==='error'||/CONTEXT_LOST|GL_INVALID|GL_OUT_OF_MEMORY/.test(m.text()))errors.push(m.text().slice(0,350))
       })
       if(nitidez)await page.addInitScript(mode=>localStorage.setItem('brisa-nitidez-1',mode),key==='Sharp'?'sharp':'auto')
       await page.addInitScript(()=>{
         const frame=window.requestAnimationFrame.bind(window)
         window.requestAnimationFrame=callback=>frame(()=>callback(100))
       })
     }
     const url=pathToFileURL(file)
     url.searchParams.set('vista',id)
     await page.goto(url.href)
     await page.locator('#load').waitFor({state:'hidden',timeout:60000})
     if(!await page.locator('#quality').isEnabled()||await page.locator('#time').textContent()!==time||
       (await page.locator('#quality').textContent())!=='Calidad '+(eco?'eco':'alta')||
       coast&&!(await page.locator('#street').textContent()).includes('Ferrandis'))throw Error('Revisa la vista '+id+' en '+file)
     await page.evaluate(()=>new Promise(resolve=>{
       let count=0
       const draw=()=>++count<120?requestAnimationFrame(draw):resolve()
       requestAnimationFrame(draw)
     }))
     if(nitidez){
       const dimensions=await page.locator('#view').evaluate(c=>c.width+'×'+c.height)
       if(dimensions!==({Old:'717×331',New:'1012×468',Sharp:'1688×780'})[key])throw Error(key+' '+dimensions)
     }
     await page.screenshot({path:join(folder,key+i+'.jpg'),quality:94,style:'#hud { visibility:hidden }'})
     if(errors.length)throw Error(errors.join('\n'))
     console.log(key,name)
   }
 }finally{await browser.close()}
}
if(route!=='desert'&&process.env.BRISA_ANTERIOR)await capture(process.env.BRISA_ANTERIOR)
const pairs=scenes.map((_,i)=>(nitidez?['Old','New','Sharp']:['Old','New']).map(key=>{
 const data=readFileSync(join(folder,key+i+'.jpg'))
 if(data.readUInt16BE()!==0xffd8)throw Error('JPEG inválido '+key+i)
 return 'data:image/jpeg;base64,'+data.toString('base64')
}))
if(relieve&&process.env.BRISA_VUELO_ANTES&&process.env.BRISA_VUELO_AHORA){
 const stops=[
  [14,"Eurosol desde el aire","Los tejados mantienen la forma de cada parcela y las torres proyectan sombra en sus jardines."],
  [4,"El Bassot","Fíjate en los bloques de primera línea y sus terrazas. Los jardines conservan la forma de los setos."],
  [12,"El casco urbano","Se alternan azoteas, tejas y patios interiores en el centro de Benicàssim."],
  [3,"La Ratlla","La Marjaleria conduce a la primera línea de torres de Heliòpolis."],
  [5,"Heliòpolis","Los parasoles y los espigones de la playa sirven de referencia para reconocer las torres."],
  [7,"Els Terrers","Sigue las manzanas de la avenida junto al espigón y la Escuela de Vela."],
  [8,"El Torreón","La plaza de la Torre de Sant Vicent se abre al paseo de Bernat Artola."],
  [9,"Les Vil·les","Casas bajas, bloques de pisos y jardines en la zona de las villas."],
  [10,"Voramar","En el giro hacia el interior cambia la mezcla de viviendas y arbolado."],
  [15,"El Palmerar","Observa los terrenos entre la avenida de Mohíno y la primera línea de la playa."]
]
 const airborne=stops.map(([n])=>[process.env.BRISA_VUELO_ANTES,process.env.BRISA_VUELO_AHORA].map(dir=>{
   const bytes=readFileSync(join(dir,'Alta-costa-'+String(n).padStart(2,'0')+'.jpg'))
   if(bytes.readUInt16BE()!==0xffd8)throw Error('JPEG aéreo inválido '+n)
   return 'data:image/jpeg;base64,'+bytes.toString('base64')
 }))
 pairs.unshift(...airborne)
 scenes.unshift(...stops.map(([n,place,note])=>[place,'Vuelo guiado',note,'aeroclub',false,n]))
}
const html=`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Brisa · Benicàssim antes y después</title>
<style>
*{box-sizing:border-box}body{margin:auto;padding:20px 4vw 32px;width:min(100%,1430px);background:#101d20;color:#fff9ed;font:16px/1.45 system-ui,sans-serif}
header,section,footer,nav{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
header{border-bottom:1px solid #405457;padding-bottom:14px;color:#afd5cb;font-size:13px;letter-spacing:.1em;text-transform:uppercase}
strong{font:italic 700 29px Georgia;color:#f5ca77;letter-spacing:-.03em;text-transform:none}
h1{font:500 clamp(25px,3vw,46px) Georgia;letter-spacing:-.03em;margin:0}section{margin:18px 0}
button,select{background:#1b3034;color:inherit;font:inherit;border:1px solid #526467;border-radius:10px;padding:8px 12px;cursor:pointer}
button:hover,button[aria-pressed=true]{background:#f5ca77;color:#172125}button:focus-visible,select:focus-visible,figure:focus-within{outline:2px solid #f5ca77;outline-offset:3px}
figure{margin:0 auto 15px;position:relative;overflow:hidden;border-radius:13px;aspect-ratio:${nitidez?'844/390':'16/9'};--p:44%;max-width:${nitidez?'146vh':'120vh'}}
figure>*{position:absolute}img,input{inset:0;width:100%;height:100%;margin:0}
#old{clip-path:inset(0 calc(100% - var(--p)) 0 0)}
input{cursor:ew-resize;opacity:0;touch-action:pan-y}i{left:var(--p);width:2px;background:white;height:100%;transform:translateX(-50%)}
i:after{content:'↔';position:absolute;top:50%;transform:translate(-50%,-50%);background:#fff;color:#102024;padding:5px 9px;border-radius:50%;font:24px system-ui}
b{top:4%;padding:5px 10px;background:#0e2024db;font-size:13px;border-radius:6px;left:2%}b+b{left:auto;right:2%}
#resolution{justify-content:flex-start;gap:6px;margin:0 0 14px}#resolution>span{margin-right:8px;color:#afd5cb}
footer{color:#bbd1d1}p{margin:0}small{color:#a1bbba}nav{gap:6px}#note{margin-top:14px;color:#f6cb80}
@media(max-width:670px){body{font-size:14px}button,select{padding:7px}b{font-size:11px}
#resolution>span{display:none}#resolution button{flex:1}
section nav{width:100%;flex-wrap:nowrap}select{min-width:0;flex:1}
section h1{font-size:23px}footer{gap:9px}figure{border-radius:8px}i:after{font-size:17px}}
</style>
<header><strong>Brisa</strong><span>Benicàssim · ${album?album.title:bayer?'Bayer, La Pau y Els Dolors':tomas?'Las dos aceras de Sant Tomàs':pinar?'De Vilamar a Pinarlandia':villas?'De Villa Sofía a Palasiet':nitidez?'Nitidez en móvil':relieve?'Cubiertas y materiales':plaza?'Las terrazas del Torreón y el Senillar':ribalta?'De Sénia Sevilla a Ribalta':hoteles?'Hoteles y Mas dels Frares':eurosol?'Las galerías de Eurosol':heliopolis?'Los jardines de Heliòpolis':noches?'Terrazas del centro':avenida?'Castelló y les Corts':casco?'Las calles del centro':vela?'La Escuela de Vela y su entorno':comercio?'Fachadas y comercios':norte?'De La Corte a Voramar':torreon?'El puente y el Torreón':terrers?'De Els Terrers a Heliòpolis':ratlla?'De Heliòpolis a la Ratlla':interior?'Centro, montaña y luz':coast?'Heliòpolis':'Carretera del Desert'}</span></header>
<section><h1 id="title"></h1><nav aria-label="Elegir destino"><button id="prev" aria-label="Vista anterior">←</button><select id="scene" aria-label="Vista"></select><button id="next" aria-label="Vista siguiente">→</button></nav></section>
${nitidez?'<nav id="resolution" aria-label="Nitidez de la nueva versión"><span>Nueva versión</span><button data-source="1" aria-pressed="true">Auto al inicio</button><button data-source="2" aria-pressed="false">Nítida</button></nav>':''}
<figure><img id="current" alt=""><img id="old" alt=""><b>Anterior</b><b id="newLabel">Actual</b><i></i><input id="divider" aria-label="Porcentaje de la imagen anterior" type="range" min="0" max="100" value="44"></figure>
<footer><nav aria-label="Modo de comparación"><button data-pos="100">Anterior</button><button data-pos="44">Comparar</button><button data-pos="0" id="newButton">Actual</button></nav><p>Arrastra el separador o usa las flechas del teclado.</p></footer>
<p id="note" aria-live="polite"></p><small id="meta"></small>
${coast||interior||ratlla||terrers||torreon||norte||album||bayer||tomas||pinar||villas||nitidez||relieve||plaza||ribalta||hoteles||eurosol||heliopolis||noches||avenida||casco||vela||comercio?'<p style="margin-top:10px"><a id="open" style="color:#eac379">Abrir esta vista en el juego ↗</a></p>':''}
<script>
const scenes=${JSON.stringify(scenes)},pairs=${JSON.stringify(pairs)}
const get=id=>document.getElementById(id),selector=get('scene'),bar=get('divider')
scenes.forEach(([name],i)=>selector.add(new Option((i+1)+' · '+name,i)))
let source=1
for(const button of document.querySelectorAll('[data-source]'))button.onclick=()=>{
 source=Number(button.dataset.source)
 for(const option of document.querySelectorAll('[data-source]'))option.setAttribute('aria-pressed',String(Number(option.dataset.source)===source))
 show(Number(selector.value))
}
function show(i){
 i=(i+scenes.length)%scenes.length
 selector.value=i
 const [name,time,note,view,eco,flight]=scenes[i]
 get('title').textContent=name
 get('note').textContent=note+(["local-frutas-paradis","local-pasteleria-152","local-prensa-152","local-estetica-152"].includes(view)?' La vista anterior retrocede hasta el borde del edificio que ocupaba el paso.':'')
 get('meta').textContent=time+' · Calidad '+(eco||!view&&i===8?'Eco':'alta')+' · Mismo destino y hora · La cámara se adapta al relieve'
 if(view){
   const open=get('open')
   open.href=(location.protocol==='file:'?'Brisa.html':'https://jordicms.github.io/gtaksim/index.html')+(flight?'?ruta=':'?vista=')+view
   open.textContent=flight?'Ir al aeroclub desde la Ratlla ↗':'Abrir esta vista en el juego ↗'
   if(flight)get('meta').textContent='Vuelo guiado · Tramo '+flight+' de 16 · Calidad alta · Obra derivada de PNOA MA 2024 CC BY 4.0 scne.es'
 }
 if(get('resolution')){
   const mode=source===1?'Auto':'Nítida'
   get('newLabel').textContent=get('newButton').textContent=mode
   get('meta').textContent=time+' · Eco en móvil emulado de 844 × 390 · Anterior 717 × 331 px · '+mode+(source===1?' 1012 × 468 px al arrancar. Auto se adapta después a la fluidez.':' 1688 × 780 px.')
 }
 get('current').src=pairs[i][source]
 get('old').src=pairs[i][0]
 get('current').alt=name+' · '+get('newLabel').textContent
 get('old').alt=name+' en la entrega anterior'
}
function slide(n){
 bar.value=n
 bar.parentNode.style.setProperty('--p',n+'%')
 document.querySelectorAll('b').forEach((b,i)=>b.hidden=i?n>82:n<18)
 document.querySelector('i').hidden=n==0||n==100
 document.querySelectorAll('[data-pos]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pos==n))
}
get('prev').onclick=()=>show(+selector.value-1)
get('next').onclick=()=>show(+selector.value+1)
selector.onchange=()=>show(+selector.value)
bar.oninput=()=>slide(bar.value)
document.addEventListener('keydown',e=>{
 if(e.target===selector||e.target===bar||e.ctrlKey||e.altKey||e.metaKey)return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault()
   slide(Math.max(0,Math.min(100,+bar.value+(e.key==='ArrowLeft'?-5:5))))
 }
})
document.querySelectorAll('[data-pos]').forEach(b=>b.onclick=()=>slide(+b.dataset.pos))
show(0);slide(44)
</script></html>`
writeFileSync(out,html)
