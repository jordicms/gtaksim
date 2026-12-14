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
 {id:'estacion',name:'Estació de Benicàssim',detail:'Arco de ladrillo y vestíbulo',site:6,walk:[-1545.9,-21.5],look:-1.3,time:595},
 {id:'montornes',name:'Montornés',detail:'Carrer Ample entre los pinos',site:16,time:965},
 {id:'parreta',name:'La Parreta',detail:'Carrer del Riu Tajo y los jardines',site:18,time:915},
 {id:'refugi',name:'El Refugi',detail:'Curva y muretes de les Creuetes',site:17,time:935},
 {id:'horquilla',name:'Horquilla del Desert',detail:'Peralte y barrera de la CV-147',point:[-4344.52,-529.36],time:700},
 {id:'cruce-bartolo',name:'Desvío al Bartolo',detail:'Encuentro de la pista y la CV-147',point:[-4702.83,747.94],time:675},
 {id:'pista-bartolo',name:'Pista del Bartolo',detail:'Rampa de hormigón en la subida',point:[-5185.85,955.6],time:934},
 {id:'cima',name:'Ermita de Sant Miquel',detail:'La cima del Bartolo y sus antenas',site:21,walk:[-5331.8,-291.9],look:-1.145,time:645},
 {id:'cruz',name:'Creu del Bartolo',detail:'Explanada junto a la pista',point:[-5456.96,-8.11],walk:[-5462,-2],look:-1.78,time:615},
 {id:'amanecer',name:'Amanecer en el Bassot',detail:'Desde la orilla de Heliòpolis',point:[512.89,3513.43],walk:[618.9,3500],look:.953,time:413},
 {id:'orilla',name:'Orilla de Heliòpolis',detail:'Espuma y arena húmeda',point:[512.89,3513.43],walk:[618.9,3500],look:.728,time:654},
 {id:'atardecer',name:'Atardecer en el Desert',detail:'Curvas y sombras largas',point:[-4344.52,-529.36],time:1235},
 {id:'centro-noche',name:'Sant Tomàs de noche',detail:'Escaparates, faroles y reflejos',point:[-977.53,-169.89],time:1340}
]
// The first ten indices are keyboard shortcuts. A view can belong to two tours.
export const tripGroups={
 Todos:trips.map(t=>t.id),
 Centro:['centro','plaza','sant-tomas','bayer','santa-agueda','colegio','estacion','centro-noche'],
 Montaña:['montornes','parreta','refugi','desert','horquilla','cruce-bartolo','pista-bartolo','cruz','cima','bartolo','atardecer'],
 Costa:['mohino','heliopolis','parada','bassot','playa-bassot','tasio','ferrandis','torreon','villa-elisa','amanecer','orilla'],
 Luz:['amanecer','orilla','atardecer','centro-noche'],
 Impactos:['impactos']
}
export function nextTripIndex(current,dir,group='Todos'){
 const ids=tripGroups[group],i=ids.indexOf(trips[current]?.id)
 const id=ids[i<0?(dir<0?ids.length-1:0):(i+dir+ids.length)%ids.length]
 return trips.findIndex(t=>t.id===id)
}
export function walkingPlace(p){
 const t=trips.find(t=>t.walk&&t.id!=='playa-bassot'&&Math.hypot(p[0]-t.walk[0],p[1]-t.walk[1])<12)
 return t?.id==='amanecer'||t?.id==='orilla'?'Platja d’Heliòpolis':t?.name
}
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
