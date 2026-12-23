// Lidl de la avenida de Barcelona, CP 1271. Catastro lo parte en dos cuerpos y
// salían como una nave ciega de 3,5 m pegada a una casa de pisos con balcones.
// La foto de fachada enseña una sola nave: chapa gris arriba, zócalo blanco con
// ventana corrida abajo y la esquina del aparcamiento acristalada. La ortofoto
// da la cubierta clara y corrida. Estimado: la altura, el reparto de la
// carpintería y las caras norte y oeste, que siguen a la del aparcamiento. El
// cartel, las rejillas y las dos puertas del sur se han situado por perspectiva.
const chapa='#99a3ae',blanco='#f0f0eb',perfil='#6b7681',vidrio='#ffffff',cubierta='#dedfdb'
// The ground drops 3.8 m from the avenue to the car park. The cornice and the
// top of the white band stay level; the glazed faces start at the lower floor.
const alto=6.2,zocalo=2.5,baja=2.16
const nave={tone:chapa,trim:perfil,roofTone:cubierta,ground:[],plain:true,
 storeys:[1,alto],align:[-817.7,-744.7]}
const patio={...nave,datum:9.45}
const remate=(l,h=alto)=>[.5,l+.3,h-.42,.46,.24,perfil]
const panos=(l,t=.5,w=l,d=0)=>[[t,w,-2,zocalo+d+2,blanco],[t,w,zocalo+d,alto-zocalo-.4,chapa,'chapaVertical']]
const ciega=l=>({...nave,patches:panos(l),ledges:[remate(l)]})
const luna=(t,w)=>[0,1,2].map(j=>[t,w,.08+2.62*j,2.6,vidrio,'vidrio'])
const travesanos=(t,w)=>[1,2].map(j=>[t,w,.03+2.62*j,.1,.09,perfil])
const fila=(bu,i,pos,spec,fuente='deducida')=>[bu,i,pos+(bu===877?'/1':'/2'),fuente,spec]
const sur=51.4,vuelta=8.6,resto=sur-vuelta
// Lienzo sur: [metros desde el cristal, ancho, base, alto, relieve, color]
const alsur=[[22.4,40.4,5.96,.72,.05,'#3d4a55'],[5,4.9,2.43,2.95,.05,'#f3ead8'],[5,4.5,2.1,1.7,.08,'#a8673a'],[14,7.6,2.78,.85,.05,'#3d4a55'],[24.6,1.2,1.13,2.2,.05,'#5b6670'],[28.3,1.05,1.13,2.2,.05,'#5b6670']]
 .map(([s,...v])=>[(resto-s)/sur,...v])
export const lidl=[
 fila(877,0,'-817.7,-744.7/-817.2,-754.7',nave),
 fila(877,1,'-817.2,-754.7/-837.7,-755.7',nave),
 fila(877,2,'-837.7,-755.7/-837.1,-767.6',ciega(11.9)),
 fila(877,3,'-837.1,-767.6/-842.1,-767.8',ciega(5)),
 fila(877,4,'-842.1,-767.8/-841.5,-778.8',ciega(11)),
 fila(877,5,'-841.5,-778.8/-839.8,-778.7',ciega(1.7)),
 fila(877,6,'-839.8,-778.7/-833.6,-778.4',ciega(6.2)),
 fila(877,7,'-833.6,-778.4/-827.7,-778.1',ciega(5.9)),
 fila(877,8,'-827.7,-778.1/-827.6,-778.1',nave),
 fila(877,9,'-827.6,-778.1/-789.4,-776',ciega(38.26)),
 fila(877,10,'-789.4,-776/-781.4,-775.6',ciega(8)),
 fila(877,11,'-781.4,-775.6/-764.6,-774.7',ciega(16.8)),
 fila(877,12,'-764.6,-774.7/-766.4,-742',{...patio,patches:luna(.5,32.6),
   ledges:[remate(32.75,alto+baja),...travesanos(.5,32.6),...Array.from({length:14},(_,j)=>[(j+.5)/14,.09,.08,7.86,.1,perfil])]},'F1271'),
 fila(877,13,'-766.4,-742/-817.7,-744.7',{...patio,
   patches:[...panos(sur,resto/2/sur,resto,baja),...luna(1-vuelta/2/sur,vuelta-.1)],
   ledges:[remate(sur,alto+baja),...alsur,...travesanos(1-vuelta/2/sur,vuelta),...[0,2.8,5.7].map(d=>[1-(vuelta-d)/sur,.12,.08,7.86,.12,perfil])]},'F1271'),
 fila(878,0,'-817.7,-744.7/-838.3,-745.8',{tone:chapa,trim:perfil,roofTone:cubierta,plain:true,ground:[],storeys:[1,alto],align:nave.align,patches:panos(20.63),ledges:[remate(20.63),[.5,20.4,3.8,.72,.05,'#3d4a55']]},'F1271'),
 fila(878,1,'-838.3,-745.8/-837.7,-755.7',ciega(9.9)),
 fila(878,2,'-837.7,-755.7/-817.2,-754.7',nave),
 fila(878,3,'-817.2,-754.7/-817.7,-744.7',nave)
]
