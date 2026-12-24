import {fila} from '../../parcelasC/casco/cierres.js'
import {vallas} from './vallas.js'
import {lindes,cortesLindes,calles} from './lindes.js'

// F norte · Heliòpolis norte. vallas.js dice cómo es cada cierre y lindes.js,
// por dónde pasa y dónde abre. A la avenida de Ferrandis Salvador ya le pone
// su valla terrers.js: esos frentes no se repiten.
const delPaseo=(cp,j)=>calles.get(cp)?.[j]==='(avenida)'
// Frentes por los que se entra a un local o que ya cierra otra pieza.
// La línea catastral de la 4305 cruza la calzada de la avenida. Las demás tapan
// la boca de un callejón. El de la 4474 al Ferrocarril va en serie con el jardín
// de la 4447, que es de la zona E, y conserva la valla de los dos. Los de la 4152
// ya tenían su muro a mano: las seis casas del Ferrocarril.
const abiertos=new Set(['4305/0','4188/0','4501/0','4513/0','4496/2','4211/0','4141/0','3583/12','4474/5',
 '4152/2','4152/3','4152/4','4152/5','4152/6','4152/7','4152/8'])
// Pasos y calles interiores que cruzan el linde: [finca, x, z, medio ancho].
const pasos=[
 // Dinamedia, Agemar, las hileras de Salines y el camping Gran Avenida ya tienen
 // su muro a mano en parte del frente.
 [4337,-524.5,2138.35,8.2],[3918,-818.13,2482.93,10.2],[3947,-913.68,2690.7,32.4],[3933,-880.67,2684.14,34.4],[3933,-846.1,2688.2,5.3],
 [4224,-673.76,2310.18,20.6],
 // Tele y Salva: se entra desde Ribalta.
 [4246,-16.6,2687.2,2.3],
 // Coaliment, en el patio de los bloques del Palmeral.
 [4506,-203.6,2123.4,2.3],
 // Boca del callejón del Sigalero.
 [4176,-294.9,2573.7,2.6],
 // Almassora y Moncofa, donde acaban contra las fincas.
 [4516,-327.1,2111,2.6],[4386,-480.6,2079.6,2.6],[4386,-481.9,2079.4,2.6],
 // Calles interiores de las dos urbanizaciones.
 [4321,-411.6,2168.8,2.6],[4269,-348.7,2344.4,2.6],
 // Callejón del Palleter, entre la Gran Avinguda y el Sigalero.
 [4140,-686.6,2444.9,2.6],[4222,-701.7,2391,2.6],[4223,-700.8,2388.6,2.6],[4470,-744.2,2380.9,2],
 // Calle interior de la urbanización de la Gran Avinguda, y los finales de
 // Bailén y del callejón de Alcalà de Xivert.
 [4465,-697.8,2333.1,2.8],[3906,-955.7,2487.4,2.6],[4472,-776.3,2057.8,2.6],
]
// Un frente con un paso se parte en los trozos que quedan a cada lado.
function trozos(cp,[a,b],gates){
 const l=Math.hypot(b[0]-a[0],b[1]-a[1]),en=u=>a.map((v,i)=>+(v+(b[i]-v)*u/l).toFixed(2))
 let q=[[0,l]]
 for(const [c,x,z,r]of pasos){
   if(c!==cp)continue
   const u=((x-a[0])*(b[0]-a[0])+(z-a[1])*(b[1]-a[1]))/l,d=Math.abs((x-a[0])*(b[1]-a[1])-(z-a[1])*(b[0]-a[0]))/l
   if(d<r){const m=Math.sqrt(r*r-d*d);q=q.flatMap(([s,t])=>[[s,Math.min(t,u-m)],[Math.max(s,u+m),t]]).filter(([s,t])=>t-s>.6)}
 }
 return q.map(([s,t])=>[s||t<l?[en(s),en(t)]:[a,b],gates.filter(g=>g[1]>s&&g[1]<t).map(g=>[g[0],+(g[1]-s).toFixed(2),g[2]])])
}
export const limitesFNorte=[...lindes].flatMap(([cp,[lines,gates,yards]])=>lines.flatMap((line,j)=>delPaseo(cp,j)||abiertos.has(cp+'/'+j)?[]:trozos(cp,line,gates.filter(g=>g[0]===j)).map(([l,g],n)=>{const r=fila(cp,vallas.get(cp),l,j,g,n?undefined:yards[j],'f-norte');return n?{...r,id:r.id+'b'}:r})))
export const cortesFNorte=cortesLindes
