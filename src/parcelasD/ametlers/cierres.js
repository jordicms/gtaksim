import {fila} from '../../parcelasC/casco/cierres.js'
import {corre} from '../../calleviva/portones.js'
import {vallas} from './vallas.js'
import {lindes,cortesLindes} from './lindes.js'
import {pilares} from './taller.js'
import './villas.js'

// D, Ametlers y Cervantes · casillas -1,4 a -5,4 y 0,4.
// vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa y dónde abre.

// Las cuatro casas de Serra de les Santes ocupan una manzana entera. El medidor
// común no parte un contorno sin vecinos, así que su línea va aquí.
const manzana=[5002,[[[[-493,806.34],[-458.3,805.54]],[[-496.34,772.49],[-492.94,806.39]],[[-491.25,766.54],[-496.35,772.54]],[[-465.3,764.96],[-473.18,765.45]],[[-477.77,765.73],[-491.3,766.56]],[[-459.44,770.34],[-465.34,764.94]],[[-458.36,805.6],[-459.46,770.3]]],[[6,2.61,3.413],[6,17.5,1.113]],{}]]
const cortesManzana=[
 ['w',456,3,'-457.3,805.6/-473.8,806',.0606,1,'F5002'],
 ['w',457,7,'-473.8,806/-491.7,806.8',0,1,'F5002'],
 ['w',457,2,'-493.2,792.5/-495.3,773.8',0,1,'F5002'],
 ['w',455,1,'-477.9,766.4/-464.6,765.3',.3574,.9495,'F5002'],
 ['w',457,4,'-490.1,767.2/-477.9,766.4',0,1,'F5002'],
 ['w',455,2,'-464.6,765.3/-458.2,771.2',0,.8285,'F5002'],
 ['w',456,2,'-457.9,785.3/-457.3,805.6',0,1,'F5002']
]
// Cervantes 16: el medidor deja el chaflán sobre la acera al retirar solo un
// lado. Va recto de un frente al otro.
const recta=([cp,[lines,gates,yards]])=>cp!==5182?[cp,[lines,gates,yards]]:[cp,[[lines[0],[lines[4][1],lines[0][0]],lines[4]],gates,yards]]
// Los frentes a Ferrandis Salvador ya tienen su tapia medida en src/survey.js.
const alPaseo=([a,b])=>Math.min(a[0],b[0])>-165&&Math.abs(b[1]-a[1])>Math.abs(b[0]-a[0])*.7
const enPaseo=p=>{const [a,b]=p.split('/').map(q=>q.split(',').map(Number));return alPaseo([a,b])}

// Pilares de los porches en esquina: tramos cortos y altos, con su choque.
const pies=pilares.map(([cp,x,z,w,h,c],i)=>({id:`ametlers-${cp}-pilar${i}`,plot:cp,source:'F'+cp,a:[+(x-w/2).toFixed(3),+(z-w/2).toFixed(3)],b:[+(x+w/2).toFixed(3),+(z-w/2).toFixed(3)],wall:[h,w,c],b4:true}))

export const limitesDAmetlers=corre('ametlers',[...lindes,manzana]).map(recta).filter(([,[lines]])=>lines.length).flatMap(([cp,[lines,gates,yards]])=>lines.flatMap((line,j)=>alPaseo(line)?[]:[fila(cp,vallas.get(cp),line,j,gates,yards[j],'ametlers')])).concat(pies)
export const cortesDAmetlers=[...cortesLindes.filter(c=>!enPaseo(c[3])),...cortesManzana]
