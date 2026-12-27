// Los rectángulos de cada urbanización, en metros del juego.
export const lugares=[
 {id:'heliopolis',nombre:'Heliòpolis',limites:{x0:-1200,x1:850,z0:1700,z1:4450}},
 {id:'montornes',nombre:'Montornés · La Parreta',limites:{x0:-3510,x1:-2160,z0:2340,z1:3610}},
 {id:'refugi',nombre:'El Refugi',limites:{x0:-4690,x1:-4115,z0:1590,z1:2690}},
 {id:'bartola',nombre:'La Bartola',limites:{x0:-4690,x1:-4310,z0:550,z1:1245}},
 {id:'montemolino',nombre:'Montemolino',limites:{x0:-1960,x1:-1450,z0:-150,z1:640}},
 {id:'termalisme',nombre:'Termalisme',limites:{x0:-1255,x1:-740,z0:-1920,z1:-1595}},
 // Las casas sueltas del oeste, entre huertos y al pie del monte. Va detrás: lo que ya
 // es de una urbanización se queda con ella.
 {id:'campo',nombre:'Casas de campo',campo:true,limites:{x0:-4800,x1:-1200,z0:-2500,z1:4600}},
 // Lo que no recogía ninguna otra lista, dicho edificio a edificio en sueltos.js. Solo
 // lleva fachadas: de ahí que sus límites sean la ciudad entera.
 {id:'sueltos',nombre:'Edificios sueltos',suelto:true,limites:{x0:-5000,x1:4000,z0:-4000,z1:5000}}
]
