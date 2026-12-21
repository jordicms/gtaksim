import {senalesComba} from './comba.js'
import {peral,galileo,descenso,bodolz,
 castello,camp,carles,puerto,querol,estadi,lateral} from './trazas.js'
import {nacional} from './rasante.js'
import {detenciones} from './calle.js'

export function elementos({run,row,add,place,sign}){
 // V1–12. La línea de farolas de la rampa continúa sobre el tablero.
 sign(run(descenso),501.1,4.89,'noRight')
 senalesComba({run,add,place,sign})
 row(run(descenso),1,.61,'lamp',[566.31,544.96,523.51])
 // PNOA, V129 y V135–136. Copas del arcén interior y del talud.
 // Dejar libre la parcela detrás del vallado industrial.
 for(const [x,z,h] of [[-1557.1,433.2,6.65],[-1556.54,439.21,6.31],
   [-1553.2,447.01,6.48],[-1556.6,451.55,5.75],[-1555.01,463.36,7.17],
   [-1553.44,472.15,5.6],[-1514.45,486.9,7.92],[-1513.83,493.2,7.23],
   [-1520.73,497.13,8.36],[-1521.24,486.6,7.95],[-1524.23,503.22,7.94]])
    add('pine',[x,z],x,h)
 // La masa de pinos continúa entre la vía y el talud (V1–4).
 for(const [x,z,h] of [[-1568.44,565.03,7.71],[-1564.28,560.58,8.48],
   [-1556.54,552.63,7.3],[-1548.62,542.13,8.05],[-1542.13,539.84,6.62],
   [-1534.68,528.12,8.03],[-1535.8,514.8,7.61],[-1514.65,513.2,6.25],
   [-1548.23,575.84,7.12],[-1540.76,564.55,7.24],[-1533.22,557.08,6.45],
   [-1525.38,555.31,7.87],[-1517.24,547.56,6.16],[-1510.44,536.07,7.76]])
    add('pine',[x,z],x,h)
 row(run(24277288),1,.38,'lamp',[542.41,500.86,459.45,417.02,375.6])
 for(const [x,z,h] of [[-1443.09,443.57,6.51],[-1451.15,450.22,6.9],[-1457.3,452.34,7.58],
   [-1452.63,449.68,6.33],[-1449.44,446.01,6.94],[-1442.32,440.59,6.34],
   [-1445.64,435.31,7.32],[-1447.33,435,6.72]])add('pine',[x,z],.41*x,h)
 // V109–117. La señal queda por fuera de la baranda de la CV.
 add('lamp',[-1606.83,604.15],-.28,-1)
 add('container',[-1608.07,602.46],.22,'gray')
 add('bench',[-1603.37,602.18],1.29,-1)
 sign(run(24277651),617.4,-5.51,'limit40',true)
 // V13–19. El grupo de recogida de residuos ocupa tramos de cordón.
 place(run(peral),-1251.32,3.65,'container')
 place(run(peral),-1231.33,-2.91,'container')
 place(run(peral),-1229.78,-2.91,'container','yellow')
 place(run(galileo),-1305.9,-3.38,'container')
 place(run(galileo),-1304.14,-3.38,'container','blue')
 row(run(586081322),1,.44,'lamp',[425.54,399.71])
 // V21, V24–36. Señales antes de la cuña, no en la zona de cruce.
 sign(run(214434078),553.09,7.98,'exit80')
 // V73–75. Las reducciones solo afectan a quien abandona la N‑340.
 add('sign',nacional.at(18.5,7.85),nacional.angle,'exit60')
 sign(run(1536899606),669.96,3.8,'exit40')
 row(run(170245647),-1,.88,'mast',[643.54,680.29,716.7])
 row(run(1536899606),1,1.04,'mast',[641.97,679.62])
 sign(run(23912721),-1155.46,3.17,'straight')
 sign(run(23912713),608.93,3.34,'triangle')
 sign(run(202962503),-1061.88,2.52,'triangle')
 sign(run(202962513),555.71,2.71,'triangle')
 sign(run(202962513),561.08,2.7,'round')
 sign(run(202962520),586.75,2.52,'triangle')
 // V94–99. La P se apoya en el extremo de la isleta. A su lado
 // las balizas verdes protegen el acceso, fuera del carril y el arcén.
 sign(run(586083763),683.45,5.86,'parking')
 for(const z of [691.78,689.31,686.84,684.37])place(run(586083763),z,4.68,'peg','verde')
 add('sign',[-1186.32,619.91],3.02,'straight')
 add('sign',[-1043.21,591.64],-.16,'round')
 row(run(586083763),1,.96,'mast',[697.43,662.98])
 for(const [x,z] of [[-1060.19,622.32],[-1058.33,637],[-1054.19,643.91],[-1051.07,649.07],
    [-1077.81,617.34],[-1082.27,624.63],[-1079.48,630.98],[-1085.62,640.72],
    [-1083.88,672.5],[-1086.09,684.3],[-1084.04,653.84]])add('tree',[x,z],x)
 // Copas del talud a ambos lados de la variante, evitando los
 // carriles de entrada y la franja de la pista de ferias.
 for(const p of [[-1174.51,664.06],[-1176.34,654.82],[-1169.81,671.76],
   [-1182.63,681.11],[-1168.23,686.17],[-1162.75,673.05],[-1166.52,657.37],
   [-1152.64,691.4],[-1156.32,695.01],[-1147.64,704.43],[-1182.46,701.22],
   [-1178.32,711.91],[-1170.15,704.18],[-1167.42,700.12],[-1156.54,714.28],
   [-1152.18,711.37],[-1132.61,639.08],[-1118.33,650.63],[-1106.17,647.98],
   [-1108.63,636.41],[-1108.31,623.51],[-1098.44,621.44],[-1093.67,634.73],
   [-1118.41,627.36],[-1090.77,615.49],[-1075.56,608.81],[-1122.86,580.77],
   [-1131.67,593.23],[-1141.9,598.78],[-1153.09,572.69],[-1151.3,569.83],
   [-1147.61,591.51],[-1141.22,586.31],[-1104.24,584.11],[-1071.17,566.97]])
   add('tree',p,p[0])
 // V37–43. Naranjos pequeños en el andén junto al barranco. La
 // distancia se mide desde el fondo de la fila de estacionamiento.
 row(run(puerto),-1,.62,'tree',[420.68,410.46,395.6,382.01,371.36],'plane')
 row(run(puerto),1,.58,'tree',[416.21,400.85,384.62],'plane')
 sign(run(puerto),379,3.15,'bus')
 // V85–87. Banco frente a la curva y alcorque junto al rebaje.
 add('bench',[-1172.99,442.22],-1.144,-1)
 add('lamp',[-1177.19,439.32],-1.144,1)
 place(run(carles),-1168.09,-2.87,'tree','small')
 sign(run(bodolz),382.14,2.56,'cycleWarn')
 // V41 y V77–79. La señal norte de giro y los aparcabicis ya
 // pertenecen a la plaza. La embocadura sur se protege en diagonal.
 add('sign',[-1099.18,406.47],3.05,'access')
 add('peg',[-1098.95,431.53])
 add('peg',[-1097.37,430.04])
 add('sign',[-1096.29,428.73],-.08,'right')
 // El paseo central ya aporta las dos filas de palmeras, los bancos,
 // faroles, papeleras y naranjos de los portales a ambos lados de Gual.
 // El cruce de la plaza conserva su parada y sus farolas anteriores.
 sign(run(castello),440.34,4.28,'noLeft')
 sign(run(173660883),469.18,-6.47,'noRight',true)
 sign(run(40850412),-1019.37,-2.61,'closed',true)
 row(run(castello),-1,.61,'tree',[428.96,439.34],'plane')
 row(run(camp),-1,.47,'tree',[-997.2,-986.6,-976.2,-970.96,-954.43,-943.94,-932.52,-921.96,-911.02],'small')
 row(run(camp),1,.45,'tree',[-987.92,-974.22,-947.56,-936.61,-922.65],'small')
 row(run(camp),-1,.55,'lamp',[-992.72,-959.97,-928.44])
 place(run(camp),-949.24,4.48,'litter')
 place(run(camp),-1002.17,2.86,'container','blue')
 place(run(camp),-999.93,2.86,'container','yellow')
 // V47–50. Bancos y arbolado al otro lado de la acera ciclista.
 for(const [id,puntos,bancos,farolas] of [
   [carles,[-1105.8,-1114.51,-1123.17,-1134.76,-1146.43,-1157.11],[-1110.11,-1128.94,-1141.18],[-1117.55,-1151.3]],
   [24020083,[-1030.36,-1038.08,-1046.36,-1054.58,-1063.05,-1070.82,-1079.04,-1087.56,-1092.44],[-1034.37,-1050.48,-1074.14],[-1036.64,-1061.96,-1089.38]],
   [40850412,[-918.37,-924.35,-930.55,-936.55,-942.41,-949.56,-956.48,-964.03,-971.01,-978.41,-986.19,-994.6,-1002.08,-1009.38,-1018.19],[],[-922.1,-951.99,-982.38,-1006.27]]
 ]){
   row(run(id),-1,.75,'tree',puntos,'small')
   row(run(id),-1,.93,'bench',bancos)
   row(run(id),-1,.62,'lamp',farolas)
 }
 // V51–53. Lateral del recinto deportivo y paso frente al óvalo.
 row(run(estadi),1,.58,'tree',[-997.61,-985.74,-975.16,-965.42,-946.06,-934.33,-923.14],'small')
 row(run(estadi),1,.57,'lamp',[-1003.38,-970.31,-938.84])
 row(run(lateral),-1,.52,'tree',[605.42,595.15,581.04,568.31,551.35,541.34,529.91,515.67],'small')
 row(run(lateral),-1,.54,'lamp',[600.96,566.58,534.13])
 // V105–107. Árboles medidos por copas. La última copa pertenece
 // al mismo andén que llega al límite este de D1.
 row(run(querol),1,.58,'tree',[500.93,506.21,512.78,518.66,524.85,530.47,536.19],'plane')
 row(run(querol),1,.47,'lamp',[509.27,549.37,586.28])
 for(const [id,n] of detenciones){
   const r=run(id)
   sign(r,n,r.w/2+(id===34379223?1.05:.56),'stop')
   if(id===23970732)sign(r,n,-r.w/2-.54,'stop')
 }
}
