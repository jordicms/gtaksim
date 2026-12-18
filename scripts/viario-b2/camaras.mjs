// Desde la raíz: node scripts/viario-b2/camaras.mjs
// Escribe docs/fidelidad/viario-b2/camaras.csv. Cada cámara mira a lo largo
// de su vía en el sentido almacenado, a 1,2 m y a las 15:43.
import {readFileSync,writeFileSync} from 'node:fs'
import {yaw} from '../../src/geo.js'
const map=JSON.parse(readFileSync('data/benicassim.json'))
// [nombre, vía, eje (0 = X, 1 = Z), valor]
const lista=[
 ['comba-este',23970425,0,-1220],['uruguay',215621394,0,-1200],['ausias-sur',455253324,1,-150],['oliveres-sur',23958107,1,-190],
 ['comba-oliveres',34379224,0,-1123],['montevideo',89216631,1,-283],['abril-este',25924254,1,-210],
 ['tarrega-este',25924247,0,-1225],['muntaner-este',25924252,0,-1215],['ausias-centro',25924251,1,-110],['oliveres-centro',23958107,1,-100],
 ['camins',23970224,0,-1110],['bad-salzdetfurth',23970225,0,-1100],['oliver',23977069,0,-1095],
 ['ausias-norte',23970656,1,60],['oliveres-norte',586081335,1,30],['cubells',23970101,0,-1150],['sanguesa',170564754,0,-1130],
 ['dolors-centro',23976870,1,40],['granja-este',170245641,0,-1240],['variante',170564762,1,100],
 ['desert-oeste',586081325,0,-1195],['illustracio',23957833,0,-1130],['bodolz',24020082,1,280],['ceremonios',24020081,0,-1130],
 ['antonio-puerto',170353889,1,290],['cierva',170245643,1,300],['dolors-norte',23976870,1,190],
 ['castello-sur',469742617,1,60],['estatut-sur',105892229,1,60],['tomas-fin',23911143,1,-4],['sequiota',23957692,0,-950],
 ['segarra',263078631,0,-955],['colon',23957571,0,-950],['camins-este',23970224,0,-1010],
 ['castello-norte',469742617,1,190],['castello-corts',664892717,1,315],['corts',23920895,0,-955],['estatut-norte',23946322,1,220],
 ['guitarrista',24807449,0,-960],['evian',374568960,0,-960],['desert-este',23911012,0,-1060],['albeniz',24020079,0,0]
]
const filas=['clave,nombre,via,x,z,rumbo,altura,hora']
for(const [nombre,id,eje,valor] of lista){
 const r=map.roads.find(t=>t.id===id)
 let hecho=false
 for(let i=1;i<r.p.length&&!hecho;i++){
   const a=r.p[i-1],b=r.p[i]
   const t=id===24020079?.5:(valor-a[eje])/(b[eje]-a[eje])
   if(!(t>=0&&t<=1)||id===24020079&&i>1)continue
   const p=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
   filas.push(`"${Math.floor(p[0]/180)},${Math.floor(p[1]/180)}",${nombre},${id},${p[0].toFixed(1)},${p[1].toFixed(1)},${yaw(a,b).toFixed(3)},1.2,943`)
   hecho=true
 }
 if(!hecho)throw new Error('Sin punto para '+nombre)
}
writeFileSync('docs/fidelidad/viario-b2/camaras.csv',filas.join('\n')+'\n')
console.log(filas.length-1,'cámaras')
