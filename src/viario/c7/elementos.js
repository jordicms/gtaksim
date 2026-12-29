import {move,yaw} from '../../geo.js'
import {barcelona,baladres,bau,salida,lineaBaladres,radio,estelles,rambla} from './calle.js'

export function elementos({run,place,sign,row,light,add}){
 // V5–8. Continúa por el margen de las viviendas la loseta de dos colores.
 const i=run(1231576551),v=run(443035435)
 row(i,1,1.28,'tree',[-1291.7,-1298.7,-1306.1,-1314.3,-1331],'small')
 row(i,1,.62,'lamp',[-1294.6,-1316.5,-1335])
 row(run(1231576550),1,.34,'lamp',[-699])
 row(run(1553629396),1,.105,'lamp',[-688.3,-702.5])
 for(const x of [-701.75,-703.37])place(run(1553629396),x,2.01,'bollard','stone')
 sign(v,-712.1,3.37,'cross')
 sign(i,-1321.5,4.41,'closed')
 // En las calles del conjunto deportivo se utilizan las farolas cortas
 // que se ven junto al muro, no los árboles que quedan dentro de la pista.
 row(run(estelles),-1,.105,'lamp',[-1281.3,-1312.6,-1342.7])
 row(run(estelles),1,.33,'lamp',[-1295.8,-1332.4])
 row(run(71810130),1,.105,'lamp',[-568.1,-548.5])
 row(run(24031273),1,.105,'lamp',[-524.1,-505.5])
 row(run(24031274),1,.105,'lantern',[-481.6,-466.7,-447.4])
 row(run(24031413),-1,.105,'lamp',[-412.9,-387.9,-361.7])
 row(run(24031303),-1,.105,'lantern',[-1378.5,-1402.8])
 row(run(24031305),-1,.34,'lamp',[-1431.2,-1392.4,-1369])
 row(run(519116966),1,.89,'lamp',[-513.3,-538.9,-559.9])
 row(run(24031212),-1,.105,'lamp',[-365,-392,-415.3,-438.8,-462.5,-482])
 const ra=run(radio)
 row(ra,-1,.4,'lamp',[-337,-316])
 for(const n of [-304,-302.2,-300.4])place(ra,n,-2.87,'peg','amarillo')
 // Las dos filas de pilonas no ocupan el mismo plano. V17.
 const u=yaw(rambla[0],rambla[1]),p=rambla[0]
 for(const k of [-1,1])add('bollard',move(p,u,1.66,k*1.04),u)
 for(const k of [-1,0,1])add('peg',move(p,u,3.91,k*1.36),u,'verde')
 add('lamp',move(p,u,8.17,-1.47),u)
 // Masas de sombra en la avenida. La posición de cada hueco se ajusta
 // al PNOA, descontando bocas, alcorques y las reservas de V24–31.
 const a=run(barcelona)
 row(a,-1,.51,'tree',[-1268,-1275.7,-1284,-1291.3,-1300.7,-1308,-1314.8,-1321,-1327.1,
   -1335.18,-1340,-1358.88,-1366,-1383.95,-1391,-1397.4,-1411.4,-1415.5,-1425,-1432.3,-1438.8],'plane')
 row(a,1,.51,'tree',[-1265.6,-1271.6,-1278.5,-1292.2,-1301.6,-1308.1,-1316.1,-1323.5,
   -1331.1,-1338,-1353.53,-1360,-1366.5,-1372,-1379.3,-1386.7,-1392.7,-1399.7,-1413.4,-1423.7,-1430.2,-1438],'plane')
 row(a,-1,.52,'lamp',[-1272,-1299,-1326.2,-1356.8,-1388,-1412.2,-1437.4])
 row(a,1,.53,'lamp',[-1278.9,-1307,-1334,-1364,-1393,-1428])
 place(a,-1340.5,4.08,'litter')
 sign(a,-1340.45,3.79,'cross')
 row(a,-1,.45,'litter',[-1394.7,-1421.84])
 for(const [k,z] of [[1,-1268],[1,-1275.35],[-1,-1268.96],[-1,-1273.36],[-1,-1323],[-1,-1330.2],[1,-1325.3]])place(a,z,k*3.59,'bollard','stone')
 for(const [k,z] of [[1,-1263.84],[1,-1328],[-1,-1363.7]])place(a,z,k*4.11,'container')
 for(const z of [-1372,-1375.81,-1378.61])place(a,z,-5.29,'peg','amarillo')
 sign(a,-1389.12,3.73,'noRight')
 light(a,-1398.78,1,'avenue',[2.33],3.89)
 light(a,-1422.29,-1,'avenue',[2.33],3.83)
 light(run(salida),lineaBaladres,1,'baladres',[],3.56)
 // Conde Bau y las dos partes de Baladres.
 const c=run(bau),b=run(baladres),o=run(24030904)
 row(c,1,.23,'lamp',[-1287,-1308.74,-1345.48,-1380.76])
 // Poste de hormigón junto al seto, sin farola. El cable va a otro más fino, detrás del seto.
 add('poste',[-137.5,-1270],0,[-136.6,-1258.4,'hormigon']);add('poste',[-136.6,-1258.4],0,'hormigon')
 for(const z of [-1310.2,-1311.9,-1313.6,-1315.3])place(c,z,2.752,'container')
 place(c,-1309.03,2.79,'peg','amarillo')
 for(const [k,z] of [[-1,-1311.7],[1,-1317.15],[1,-1321.26]])place(c,z,2.87*k,'planter')
 for(const x of [-131.61,-134.04])add('container',[x,-1402.99],-1.5)
 row(o,1,.38,'lamp',[-148,-181.5,-213.22])
 row(o,-1,.51,'tree',[-146.55,-160.08,-174.4,-188.82,-202.4],'small')
 place(o,-165.46,-3.04,'container')
 place(o,-164.37,-3,'peg','amarillo')
 row(b,1,.38,'lamp',[-62,-94.5,-125.2])
 row(b,-1,.51,'tree',[-55.5,-61.5,-68.5,-75,-82,-89,-98],'small')
 sign(b,-90.35,-3.7,'parking',true)
 sign(b,-53,-3.05,'access',true)
 // V42. Lado del mar, sin cerrar la salida a la arena.
 add('bench',[-38.94,-1399.42],.037,'azul')
}
