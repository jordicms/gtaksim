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
 {id:'colegio',name:'Santa Àgueda',detail:'Hora punta y doble fila',site:4,time:515},
 {id:'impactos',name:'Prueba de impactos',detail:'Mohino · Rapier y motor clásico',point:[362.8,3270],time:655},
 {id:'parada',name:'Parada de Heliòpolis',detail:'Marquesina y desvío del carril bici',point:[464.91,3434],time:655},
 {id:'bassot',name:'El Bassot',detail:'Paso rojo y balaustrada',point:[518.63,3517.5],time:655},
 {id:'playa-bassot',name:'Acceso del Bassot',detail:'Pasarela hacia la arena',point:[512.89,3513.43],walk:[516.8,3499.94],time:655},
 {id:'tasio',name:'Pintor Tasio',detail:'Cruce y acera con bolardos',point:[590.13,3631],time:655},
 {id:'centro',name:'Carrer Sant Tomàs',detail:'Tiendas, balcones y faroles',point:[-977.53,-169.89],time:690},
 {id:'plaza',name:'Plaça de la Constitució',detail:'Fuente y fachada de la iglesia',site:3,walk:[-979.36,-258.62],look:1.9,time:1035},
 {id:'bayer',name:'Carrer Bayer',detail:'Adoquines, balcones y pérgola',site:3,walk:[-906.6,-233.5],look:-.067,time:763},
 {id:'santa-agueda',name:'Carrer de Santa Àgueda',detail:'Viviendas y accesos en cuesta',point:[-1040.36,-527.94],time:902},
 {id:'estacion',name:'Estació de Benicàssim',detail:'Arco de ladrillo y vestíbulo',site:6,walk:[-1545.9,-21.5],look:-1.3,time:595}
]
export function jump(s,t){
 if(t.visit!=null){s.visit(t.visit);return}
 const pt=t.point?s.net.snap(t.point,true,true):t.site
 s.free();s.time=t.time;s.travel(pt)
 if(t.walk){
   if(t.point&&s.safe(t.point,1.35))s.car=t.point.slice()
   s.foot=t.walk.slice();s.parkAngle=s.angle;s.angle=t.look??s.angle+Math.PI/2
   s.near=s.net.snap(s.foot)
 }
 if(t.id==='impactos')s.impactTrial()
}
export function tripIndex(search){
 const key=new URLSearchParams(search).get('vista')
 return trips.findIndex(t=>t.id===key)
}
export function mapLink(params,s){
 const value=params.get('punto')||''
 if(/^-?\d{1,4}(?:\.\d{1,3})?,-?\d{1,4}(?:\.\d{1,3})?$/.test(value)){
   const goal=s.net.snap(value.split(',').map(Number),true,true)
   if(goal.d<=5)return {...goal,label:goal.e.r.name||'Punto del mapa'}
 }
 const id=params.get('destino')
 if(/^\d{1,2}$/.test(id)&&s.stops[id-1])return Number(id)-1
}
