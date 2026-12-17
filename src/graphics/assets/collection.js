// Source keys are stable across the three exports in Benicàssim v2.
// Direction is in the assembled glTF scene, including the root quaternion.
const rows=[
 ['banco_paseo','Banco del paseo','street','+Z'],
 ['banco_hormigon','Banco de hormigón','street','±Z'],
 ['papelera','Papelera de poste','street','-X poste'],
 ['farola','Farola de paseo','street','radial'],
 ['mesa_terraza','Mesa redonda','terrace','radial'],
 ['silla_terraza','Silla de aluminio','terrace','+Z'],
 ['sombrilla_terraza','Sombrilla de terraza','terrace','cuadrada'],
 ['mesa_picnic','Mesa de pícnic','beach','±Z'],
 ['tumbona','Tumbona','beach','+Z pies'],
 ['sombrilla_playa','Sombrilla de playa','beach','radial'],
 ['palmera','Palmera','plant','vertical'],
 ['pino','Pino','plant','vertical'],
 ['olivo','Olivo','plant','vertical'],
 ['naranjo','Naranjo','plant','vertical'],
 ['adelfa','Adelfa','plant','vertical'],
 ['utilitario','Utilitario'],['berlina','Berlina'],['taxi','Taxi'],['suv','SUV'],
 ['furgoneta','Furgoneta'],['clasico','Clásico'],['superdeportivo','Superdeportivo'],
 ['roadster','Descapotable'],['todoterreno','Todoterreno'],['muscle','Coupé deportivo']
]
export const collection=Object.freeze(Object.fromEntries(rows.map(([key,label,group='vehicle',front='+Z'])=>
 [key,Object.freeze({key,label,group,front})])))
export const styles=Object.freeze({real:'Semirrealista',low:'Low-poly',toon:'Cartoon'})
export const wheelNames=Object.freeze(['wheel_FL','wheel_FR','wheel_RL','wheel_RR'])
