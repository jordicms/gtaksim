// Llegadas de D norte. Se generan una vez sobre la base y se
// guardan en docs/fidelidad/parcelas/d-norte/camaras.json. Antes y después
// usan la misma: una llegada guardada no se recalcula.
//   node scripts/parcelas-d-norte/vistas.mjs
//   BRISA_PUNTOS=<ruta absoluta del json> BRISA_SALIDA=<carpeta> \
//     node scripts/parcelas-b4/camaras.mjs --todas
import {readFileSync as read,writeFileSync as write,existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import data from '../../data/benicassim.json' with {type:'json'}
import plots from '../../data/plots.json' with {type:'json'}
import {survey} from '../../src/survey.js'
import {simulation} from '../../src/sim.js'
import {jump} from '../../src/trips.js'
import {dist} from '../../src/geo.js'

// Nombre, dónde se está, a dónde se mira e inclinación en grados.
const puntos=[
 // -6,2
 ['62-castello-13',[-1024,456],[-1046,436],14],['62-castello-13-av',[-1022,424],[-1044,432],14],['62-gual-13',[-1062,411],[-1055,424],16],
 ['62-castello-11',[-1026,406],[-1046,388],16],['62-pere-11',[-1070,344],[-1070,358],18],['62-salut-farja',[-930,392],[-948,410],8],
 ['62-salut-urgencies',[-925,444],[-945,424],8],['62-salvador-ocre',[-957,463],[-974,448],10],['62-castello-15',[-1016,464],[-998,446],10],
 ['62-castello-tosca',[-1020,410],[-1001,424],8],['62-corts-bar',[-1003,384],[-985,366],8],['62-xalet',[-1036,508],[-1060,508],8],
 ['62-institut',[-990,484],[-950,512],8],['62-institut-est',[-892,500],[-925,512],10],
 // -7,2
 ['72-convent',[-1086,418],[-1114,418],12],['72-convent-sud',[-1086,462],[-1112,448],10],['72-bodolz-11',[-1114,404],[-1094,384],16],['72-gamma',[-1222,410],[-1242,396],12],
 // -8,2
 ['82-cooperativa',[-1222,444],[-1246,426],10],['82-peral-13',[-1272,448],[-1288,432],10],['82-peral-9',[-1300,450],[-1310,434],10],['82-peral-5',[-1326,452],[-1336,436],10],
 ['82-peral-1',[-1352,453],[-1362,437],10],['82-nau-verda',[-1390,452],[-1372,432],10],['82-morales',[-1384,385],[-1352,400],8],['82-magatzem',[-1352,352],[-1330,372],8],
 ['82-fusteria',[-1262,381],[-1285,390],12],['82-gris',[-1266,381],[-1290,376],12],['82-caseta-verda',[-1410,383],[-1424,393],10],['82-grafiti',[-1382,430],[-1388,430],4],
 // -9,2
 ['92-pou',[-1490,415],[-1512,398],6],['92-magatzem',[-1492,440],[-1512,434],6],
 // -1,2
 ['12-ferrandis-1',[-197,506],[-165,506],8],['12-ferrandis-3',[-198,482],[-170,480],8],['12-ferrandis-5',[-198,458],[-168,460],8],['12-ferrandis-7',[-199,444],[-168,446],8],
 ['12-mato',[-200,432],[-168,432],8],['12-antonita',[-200,418],[-168,418],8],['12-corte-81',[-192,372],[-175,394],8],['12-platja-nord',[-136,420],[-160,420],8],['12-platja-sud',[-138,492],[-160,490],8],
 // -2,2
 ['22-ladrillo',[-200,470],[-222,460],22],['22-ladrillo-sud',[-192,500],[-216,512],22],['22-ladrillo-boniche',[-260,436],[-262,458],14],['22-ladrillo-carrer',[-322,440],[-306,480],12],
 ['22-ladrillo-pati',[-260,488],[-270,470],16],['22-boniche-rosa',[-200,430],[-240,412],24],['22-boniche-rosa-o',[-300,438],[-262,414],24],['22-boniche-crema',[-376,446],[-350,412],24],
 ['22-ct',[-318,450],[-326,464],8],
 // -3,2
 ['32-jaume-torres',[-436,436],[-398,384],24],['32-jaume-torre-sud',[-438,462],[-400,424],24],['32-boniche-olivera',[-370,452],[-372,470],26],['32-jaume-aparcament',[-434,478],[-404,470],12],
 ['32-jaume-voramar',[-434,506],[-398,506],22],['32-boniche-62',[-490,460],[-480,474],8],['32-boniche-blanca',[-470,456],[-466,442],10],['32-gladiol-16',[-484,398],[-508,392],8],
 ['32-gladiol-13',[-490,384],[-472,384],8],['32-jaume-85',[-436,540],[-470,538],10],['32-boniche-roja',[-502,460],[-504,438],8],['32-gladiol-cantonada',[-436,374],[-462,384],8],
 // -4,2
 ['42-riu-anna',[-692,484],[-672,500],8],['42-boniche-rogenca',[-640,490],[-664,500],8],['42-cremaller-groga',[-652,516],[-626,520],8],['42-boniche-arcs',[-590,474],[-598,490],8],
 ['42-cremaller-blanca',[-650,488],[-624,494],8],['42-octubre-granate',[-644,476],[-626,458],10],['42-romerets-pergola',[-574,466],[-594,452],8],['42-romerets-22',[-566,452],[-548,440],10],
 ['42-romerets-24',[-572,430],[-552,424],8],['42-romerets-26',[-582,400],[-556,400],8],['42-romerets-28',[-590,384],[-568,382],8],['42-romerets-30',[-600,364],[-576,360],8],
 ['42-octubre-1',[-648,366],[-630,372],8],['42-octubre-3',[-648,388],[-632,390],8],['42-octubre-terrissa',[-648,412],[-630,410],8],['42-octubre-2',[-610,354],[-616,370],8],
 ['42-martos-blanca',[-710,440],[-690,446],8],['42-martos-crema',[-710,384],[-690,390],8],['42-boniche-palmeres',[-666,484],[-664,462],8],['42-octubre-teula',[-648,392],[-668,392],8],
 ['42-romerets-19',[-572,516],[-590,512],8],['42-romerets-21',[-568,546],[-590,540],8],['42-romerets-20',[-572,506],[-550,508],8],['42-boniche-ocre',[-530,470],[-530,482],8],
 // -5,2
 ['52-carbo',[-894,400],[-882,384],16],['52-ferrocarril-ambre',[-768,470],[-752,462],10],['52-ferrocarril-fila',[-768,440],[-754,436],8],['52-boniche-guilen',[-742,492],[-746,474],10],
 ['52-passeig-files',[-740,480],[-736,440],8],['52-martos-files',[-706,440],[-724,440],8],['52-martos-files-n',[-706,408],[-724,412],8],['52-martos-victoria',[-706,372],[-724,374],8],
 // Z 3
 ['63-institut-sud',[-1004,584],[-960,560],8],['83-caseta',[-1400,556],[-1420,560],6],['73-vista',[-1080,560],[-1100,600],4],['93-vista',[-1500,560],[-1540,600],4],['02-vista',[-136,450],[60,450],2],
]
const file=fileURLToPath(new URL('../../docs/fidelidad/parcelas/d-norte/camaras.json',import.meta.url))
const saved=existsSync(file)?JSON.parse(read(file,'utf8')):[]
const map={...data,street:survey(data)},s=simulation(map)
const round=p=>p.map(v=>+v.toFixed(2))
const inside=(p,x,z)=>{
 let hit=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,b]=p[i],[c,d]=p[j]
   if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)hit=!hit
 }
 return hit
}
function stand(p){
 if(s.safe(p,.42))return p
 for(let r=.15;r<12;r+=.15)for(let a=0;a<6.28;a+=.36){
   const q=round([p[0]+r*Math.sin(a),p[1]+r*Math.cos(a)])
   if(s.safe(q,.43))return q
 }
 throw Error('Sin acceso a pie '+p)
}
// The parked car stays behind the visitor, out of the picture.
function car(w,a){
 let best=Infinity,spot
 for(let r=9;r<35;r+=4)for(let k=0;k<16;k++){
   const th=a+Math.PI+Math.PI*k/8,q=s.net.snap([w[0]+r*Math.sin(th),w[1]-r*Math.cos(th)],true,true).p
   if(!s.safe(q,1.42)||dist(q,w)<8.6)continue
   const score=dist(q,w)+Math.max(0,5-(q[1]-w[1])*Math.cos(a)+(q[0]-w[0])*Math.sin(a))*.8
   if(score<best){best=score;spot=q}
 }
 return round(spot??s.net.snap(w,true,true).p)
}
for(const [id,want,at,tilt]of puntos){
 if(saved.some(v=>v.id===id))continue
 const walk=stand(want),look=+Math.atan2(at[0]-walk[0],walk[1]-at[1]).toFixed(6)
 if(dist(walk,want)>1.5)console.log(id,'movido',dist(walk,want).toFixed(1))
 const arrival={walk,point:car(walk,look),look,lift:+(5*Math.tan(tilt*Math.PI/180)-.55).toFixed(4),time:655,mode:3,first:true}
 jump(s,arrival)
 if(s.blocked(...s.player(),.32)||!s.safe(s.car))console.log('Revisar',id,arrival.point)
 saved.push({id,sector:'D.norte',group:id.slice(0,2),arrival})
}
write(file,'[\n'+saved.map(v=>JSON.stringify(v)).join(',\n')+'\n]\n')
console.log(saved.length,'llegadas')
