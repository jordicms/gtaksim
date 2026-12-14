import views from '../data/vistas-comercio.json' with {type:'json'}
import {shopGroup,trades} from '../src/shopRoutes.js'

const notes={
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
 const groups=['Comer','Tiendas','Servicios']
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
  'La selección del 14 de diciembre de 2026 cruza '+count('c')+' fichas de [Comercio](https://comercio.benicassim.es/item/), '+count('r')+' de [Restauración](https://turismo.benicassim.es/restaurantes/), '+count('h')+' de [Alojamientos](https://turismo.benicassim.es/alojamientos/) y '+count('o')+' referencias de [OpenStreetMap](https://www.openstreetmap.org/copyright) con otras publicaciones. Un local puede tener varias fuentes y una marca puede tener varias sucursales. Se han agrupado las fichas duplicadas de una misma dirección y se han omitido actividades sin un frente identificable.',
  '',
  'Las imágenes son recreaciones dibujadas para Brisa. Los directorios y las vistas de calle pueden corresponder a años distintos. Las denominaciones, las fachadas y los negocios abiertos pueden haber cambiado. Los escaparates, toldos, mesas y rótulos son interpretaciones artísticas. No se incluyen fotos, panoramas ni texturas de terceros.',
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
     entries.push('| '+[link(t.name,page+t.id),trades[t.trade],row.address,method[t.via],t.sources.map(source).join(' · ')].join(' | ')+' |')
   }
 }
 entries.push('','© Colaboradores de OpenStreetMap, [ODbL](https://opendatacommons.org/licenses/odbl/1-0/). Cartografía y direcciones de la Dirección General del Catastro. [Procedencia de la base cartográfica](README.md).')
 return entries.join('\n')+'\n'
}
