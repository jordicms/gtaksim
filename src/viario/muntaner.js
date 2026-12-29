// Ramón Muntaner y 25 d'Abril: aceras a paños crema y rojo, carril bici verde y arbolado
// de alineación. Los troncos se han leído en la ortofoto PNOA; la especie es estimada.
export const carrilVerde='#7d9a7a'
const vias=[25924252,25924254]
// La Comba lleva paños rojizos sobre la losa crema solo ante el colegio.
export const aceras=({runs})=>{const comba=runs.get(23970425);if(comba?.p.some(p=>p[0]<-1400))comba.tiles={ink:'#c4988b',step:3.6,tramo:1.8,entre:[-1486,-1375]}
 if(runs.has(25924252))runs.get(25924252).lit=true
 for(const id of vias)if(runs.has(id))runs.get(id).tiles={color:'#c9a599',ink:'#e7dfcf',step:3.6,tramo:2.2}}
const norte=[-1224.4,-1234,-1243.6,-1253.8,-1263.4,-1292.6,-1302.4,-1311.4,-1321.8,-1350.6,-1361.2,-1369.6]
const sur=[-1225,-1236.4,-1247.2,-1256.2,-1266.4,-1274.8,-1284.6,-1294.6,-1303.4,-1314.4,-1324,-1334.2,-1343.4,-1352.2,-1363,-1372.6,-1408.8,-1418.2]
// Al oeste del cruce, a los dos lados del colegio, los árboles son más jóvenes.
const jovenes=[[1,[-1404.4,-1415.8,-1424.5,-1432.8,-1440.1,-1454.6,-1465.3,-1474.1,-1481.8,-1489.6,-1497]],
 [-1,[-1427.4,-1436.2,-1445.9,-1455.6,-1465.3,-1475.5,-1483.8,-1494.5]]]
// Farolas altas de un brazo, una cada treinta metros, entre los árboles. El pie de las del
// norte hasta X −1407 se ve en la ortofoto; las del sur, enfrente, solo en la foto de la calle, y las
// que siguen al oeste repiten el intervalo.
const farolas=[[1,[-1229.6,-1258.4,-1287.7,-1315.9,-1346.5,-1410,-1436.4,-1468.2,-1493.3]],
 [-1,[-1230.7,-1261.3,-1289.6,-1319.2,-1347.8,-1413.5,-1439.6,-1469.6,-1492]]]
// La calle va repartida entre dos lotes: cada uno planta lo suyo.
export const arbolado=({run,row},dentro)=>{
 const r=run(25924252)
 for(const [tipo,l,talla] of [['tree',[[1,norte],[-1,sur]]],['tree',jovenes,'small'],['lamp',farolas,'alta']])for(const [k,lista] of l)row(r,k,.5,tipo,lista.filter(x=>dentro(...r.at(r.chain(x)))),talla)
}
// Retícula amarilla del cruce con Quatre Camins.
export function reticula({viario,strip,paint}){
 const r=viario.runs.get(25924252)
 if(!r)return
 const a=r.chain(-1385.6),b=r.chain(-1397.4),d=3.5,L=Math.abs(b-a),s0=Math.min(a,b),p=(u,v)=>r.at(s0+u,v),raya=(q,w)=>strip(paint,q,w,.13,0,.02,'#d9b23c')
 for(const v of [-d,d])raya(p(0,v),p(L,v))
 for(const u of [0,L])raya(p(u,-d),p(u,d))
 for(let c=2.2;c<L+2*d;c+=2.2){
   const u0=Math.max(0,c-2*d),u1=Math.min(L,c)
   raya(p(u0,-d+c-u0),p(u1,-d+c-u1))
   raya(p(u0,d-c+u0),p(u1,d-c+u1))
 }
}
