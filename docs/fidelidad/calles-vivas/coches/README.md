# Coches aparcados en las urbanizaciones

[Comparador](comparar.html). Antes: `cf5a4a10`. Heliòpolis, Montornés, Les Palmes, La Parreta, El Refugi y Montemolino.

**Hecho**
- 987 coches aparcados más, cada uno donde lo enseña la ortofoto (PNOA 2024), con los modelos que ya había.
- Las filas de Heliòpolis, que salían medio vacías, llevan ahora todos los coches contados.
- Ninguno tapa un portón, la puerta de una finca, una llegada fija ni la boca de una calle. Se choca con ellos, como con los demás.
- Para que no pesen, los aparcados de toda la ciudad dan ahora una sombra de una sola pieza, y se dibujan enteros a partir de 38 m (15 m en móvil).
- Diez coches de Apòstol Santiago van más pegados al bordillo que su fila, hasta 60 cm, para que quepa otro al lado.

**Estimado**
- El modelo y el color de cada coche. La ortofoto enseña dónde están, no cuáles son.
- La distancia al bordillo, ajustada a la acera del juego.

**Pendiente**
- 18 coches de la ortofoto se quitan porque no dejaban 2,3 m para otro coche: 10 en Apòstol Santiago, 4 en la calle de servicio del Jaume I, 2 en Ramón y Cajal, 1 en les Sureres y 1 en la Avinguda de la Parreta. En casi todas, la calzada del juego mide unos 4 m; en la del Jaume I, una casa del mapa pisa media calle. Están en `src/calleviva/estrechos.js`, que rehace `scripts/calleviva/hueco.mjs`.
- Tres más en el Carrer del Riu Tajo, que cortaban la ruta de Montornés, y uno en Apòstol Santiago (20,2887), que arrimado al bordillo no cabe.
- 37 coches de la ortofoto se quedan fuera porque, con las aceras del juego, tapan la puerta de una finca. Están en `src/calleviva/libres.js`.
- Otros tres tampoco caben: uno en la curva de Cerves, que taparía una acera de 70 cm; uno delante de un portón de Apòstol Santiago; y uno en la boca de Cassim.
- Dos en Termalisme, porque estrecharían un camino de 3,9 m.
- En La Bartola no se ve ninguno en la calle.
