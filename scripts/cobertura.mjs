import {elevations} from '../src/shopStyle.js'

// Match the address of the principal door, including variants in the
// municipal directories. A corner or old shop name is still one record.
const aliases=[
 ['Av. de Castelló','Castelló','Av. Castelló','Avinguda de Castelló'],
 ['Av. de Barcelona','Av. Barcelona','Avinguda de Barcelona'],
 ['Av. de Ferrandis Salvador','Av. Ferrandis Salvador','Ferrandis Salvador','Avinguda de Ferrandis Salvador'],
 ['Gran Avinguda Jaume I','Gran Av. Jaume I','Gran Avenida'],
 ['Av. Gimeno Tomás','Gimeno Tomás'],
 ['Sant Tomàs','de Sant Tomàs'],
 ['Torre Sant Vicent','Torre San Vicente','la Torre Sant Vicent'],
 ['Bayer','Baier'],
 ['Passeig de Pérez Bayer','Paseo Pérez Bayer'],
 ['Els Dolors','Dolors','Dolores','Los Dolores'],
 ['Plaça dels Dolors','Plaza de los Dolores','Plaza los dolores'],
 ['La Pau'],['Plaça de l’Estació','Plaça de la Estació'],
 ['Il·lustració','Ilustración','Ilustració'],
 ['Secretari Chornet','Secretario Chornet'],
 ['La Sequiota','Sequiota'],
 ['Mestre Albéniz','Albéniz','Maestro Albéniz'],['Mestre Segarra','Mestre J. Segarra'],
 ['Mossèn Oliver'],['Les Oliveres'],['Les Creus','Creus','Las Cruces'],
 ['Salines de Santa Pola','Salinas de Santa Pola'],
 ['Pere II el Cerimoniós','Pere el Ceremonios','de Pere II el Cerimoniós'],
 ['Guitarrista Tárrega'],['Santa Àgueda','Sta. Àgueda'],
 ['La Sénia Sevilla','Senia Sevilla'],['García Sangüesa'],['Évian-les-Bains','Évian les Bains'],
 ['Jutge Manuel Gual','Jutge Manuel Gual i Miravet'],
 ['Passeig de Bernat Artola','Paseig Bernat Artola','Paseo Bernat Artola'],
 ['Passeig de Pilar Coloma','Paseo Pilar Coloma'],
 ['Benicàssim · sin vía indicada','Benicàssim']
]
const key=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[-’'·.]/g,' ').replace(/\s+/g,' ').trim()
const streets=new Map(aliases.flatMap(group=>group.map(name=>[key(name),group[0]])))
export function districtOf(address){
 const main=address.split(/,| · |\s+\d/)[0].replace(/^Carrer (?:de |dels? )?/i,'').trim()
 return streets.get(key(main))||main
}

export function progress(rows){
 const art=new Set(elevations),byStreet=new Map()
 for(const row of rows){
   const name=districtOf(row.address)
   if(!byStreet.has(name))byStreet.set(name,{name,total:0,drawn:0,open:0,other:0})
   const group=byStreet.get(name)
   group.total++
   if(art.has(row.id))group.drawn++
   else if(!row.wall)group.other++
   else group.open++
 }
 // Stable ordering, also on machines using a different locale.
 return [...byStreet.values()].sort((a,b)=>b.open-a.open||b.total-a.total||(a.name<b.name?-1:a.name>b.name?1:0))
}

export function coverage(rows){
 const summary=progress(rows)
 const sum=field=>summary.reduce((n,x)=>n+x[field],0)
 const open=sum('open'),drawn=sum('drawn'),other=sum('other')
 const rest=summary.slice(8).reduce((a,r)=>{for(const k of ['total','drawn','open','other'])a[k]+=r[k];return a},
   {name:'Resto del mapa',total:0,drawn:0,open:0,other:0})
 const head=['| Dirección principal | En el mapa | Fachada propia | Pendientes | Terraza sin fachada |',
   '|---|---:|---:|---:|---:|']
 const line=q=>'| '+[q.name,q.total,q.drawn,q.open,q.other].join(' | ')+' |'
 return ['## Avance por calle','',
   '**'+drawn+' fachadas dibujadas a medida** de '+(rows.length-other)+' locales con pared.'+(open?' Quedan '+open+' con escaparate genérico.':'')+' Otros '+other+' destinos son terrazas con diseño propio. Cada destino cuenta una vez, aunque tenga dos puertas, otra grafía o un nombre antiguo.','',
   'La lista cuenta los negocios y servicios de esta edición, incluidos los históricos. El número de dibujos mide el trabajo gráfico y no garantiza que el establecimiento siga abierto.','',
   ...head,...summary.slice(0,8).map(line),line(rest),line({name:'**Total del mapa**',total:rows.length,drawn,open,other}),'',
   '<details><summary>Ver las '+summary.length+' calles, plazas y zonas por número de '+(open?'fachadas pendientes':'destinos')+'</summary>','',
   ...head,...summary.map(line),'','</details>','']
}
