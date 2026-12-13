// Stable URL keys, independent of the order in the menu.
export const trips=[
 {id:'mohino',name:'Cruce de Mohino',detail:'Heliòpolis · Pasos y cerramientos',point:[362.8,3270],time:655},
 {id:'desert',name:'Desert de les Palmes',detail:'Curvas y arcenes de montaña',site:20,time:625},
 {id:'heliopolis',name:'Paseo de Heliòpolis',detail:'Parada, carril bici y palmeras',site:10,time:680},
 {id:'ferrandis',name:'Ferrandis Salvador',detail:'Fachadas y tráfico de playa',site:9,time:7935},
 {id:'torreon',name:'Torre de Sant Vicent',detail:'Plaza y paseo marítimo',visit:0},
 {id:'sant-tomas',name:'Sant Tomàs',detail:'Iglesia desde la calle Bayer',visit:5},
 {id:'villa-elisa',name:'Villa Elisa',detail:'Ruta de las villas',visit:3},
 {id:'bartolo',name:'El Bartolo',detail:'Vistas desde la cima',site:21,time:760},
 {id:'colegio',name:'Santa Àgueda',detail:'Hora punta y doble fila',site:4,time:515}
]
export function jump(s,t){
 if(t.visit!=null){s.visit(t.visit);return}
 const pt=t.point?s.net.snap(t.point,true,true):s.stops[t.site]
 s.free();s.time=t.time;s.travel(t.site,pt)
}
export function tripIndex(search){
 const key=new URLSearchParams(search).get('vista')
 return trips.findIndex(t=>t.id===key)
}
